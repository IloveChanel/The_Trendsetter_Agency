import { createSign } from 'node:crypto';
import fs from 'node:fs';
const origin='https://www.thetrendsetteragency.com';
const mode=process.argv[2]||'report';
const b64=x=>Buffer.from(typeof x==='string'?x:JSON.stringify(x)).toString('base64url');
async function request(url,options){
 const r=await fetch(url,options);
 if(!r.ok) throw Error('Request failed with HTTP '+r.status);
 return r;
}
if(mode==='report'){
 if(!process.env.GSC_SERVICE_ACCOUNT_JSON || !process.env.GSC_PROPERTY){
  console.log('Search Console reporting is not configured. Set GSC_SERVICE_ACCOUNT_JSON and GSC_PROPERTY to enable it.');
  process.exit(0);
 }
 const account=JSON.parse(process.env.GSC_SERVICE_ACCOUNT_JSON);
 const now=Math.floor(Date.now()/1000);
 const claim=b64({alg:'RS256',typ:'JWT'})+'.'+b64({iss:account.client_email,scope:'https://www.googleapis.com/auth/webmasters.readonly',aud:'https://oauth2.googleapis.com/token',iat:now,exp:now+3600});
 const signer=createSign('RSA-SHA256');signer.update(claim);
 const assertion=claim+'.'+signer.sign(account.private_key,'base64url');
 const token=await (await request('https://oauth2.googleapis.com/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',assertion})})).json();
 const date=days=>new Date(Date.now()-days*86400000).toISOString().slice(0,10);
 const property=process.env.GSC_PROPERTY;
 const data=await (await request('https://www.googleapis.com/webmasters/v3/sites/'+encodeURIComponent(property)+'/searchAnalytics/query',{method:'POST',headers:{Authorization:'Bearer '+token.access_token,'Content-Type':'application/json'},body:JSON.stringify({startDate:date(30),endDate:date(3),dimensions:['query','page'],rowLimit:25000})})).json();
 const rows=(data.rows||[]).filter(r=>r.position>=6&&r.position<=25).sort((a,b)=>b.impressions-a.impressions).slice(0,50);
 const clean=s=>String(s).replace(/[|\r\n]/g,' ');
 let report='## Search Console opportunities\n\nReview these suggestions before editing pages. Data covers days 30 through 3 ago.\n\n| Query | Page | Impressions | Position | Clicks |\n|---|---|---:|---:|---:|\n';
 for(const r of rows) report+='| '+clean(r.keys[0])+' | '+clean(r.keys[1])+' | '+r.impressions+' | '+r.position.toFixed(1)+' | '+r.clicks+' |\n';
 if(process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,report);
 else console.log(report);
} else if(mode==='indexnow'){
 const key=process.env.INDEXNOW_KEY;
 if(!key || !/^[a-zA-Z0-9-]{8,128}$/.test(key)) throw Error('Configure a valid INDEXNOW_KEY and publish its matching key file on the domain first.');
 const keyLocation=origin+'/'+key+'.txt';
 const published=(await (await request(keyLocation)).text()).trim();
 if(published!==key) throw Error('Published IndexNow key file does not match.');
 const xml=fs.readFileSync('sitemap.xml','utf8');
 const urls=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1].replace(/&amp;/g,'&')).filter(u=>new URL(u).origin===origin);
 const response=await request('https://api.indexnow.org/indexnow',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({host:new URL(origin).hostname,key,keyLocation,urlList:[...new Set(urls)]})});
 console.log('IndexNow accepted the sitemap URL list. HTTP '+response.status);
} else throw Error('Unknown mode');
