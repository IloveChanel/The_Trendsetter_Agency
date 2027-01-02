import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const origin='https://www.thetrendsetteragency.com';
const icons='<link rel="icon" type="image/svg+xml" href="/assets/foundry-icon.svg"><link rel="apple-touch-icon" href="/assets/foundry-icon.png"><link rel="manifest" href="/manifest.webmanifest">';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function setMeta(html,attr,key,value){
 const re=new RegExp('<meta\\s+[^>]*'+attr+'=["\']'+key+'["\'][^>]*>','i');
 const tag='<meta '+attr+'="'+key+'" content="'+esc(value)+'">';
 return re.test(html)?html.replace(re,tag):html.replace(/<\/head>/i,tag+'\n</head>');
}
function withIcons(html){
 if(!html.includes('/assets/foundry-icon.svg')) html=html.replace(/<\/head>/i,icons+'\n</head>');
 return html;
}
const home=path.join(root,'index.html');
let h=withIcons(fs.readFileSync(home,'utf8'));
for(const [key,value] of Object.entries({'og:image':origin+'/assets/foundry-social.png','og:image:alt':'The Trendsetter Agency B2B software foundry','og:image:width':'1200','og:image:height':'630'})) h=setMeta(h,'property',key,value);
for(const [key,value] of Object.entries({'twitter:card':'summary_large_image','twitter:image':origin+'/assets/foundry-social.png'})) h=setMeta(h,'name',key,value);
fs.writeFileSync(home,h);
const field=`<section class="foundry-tool" id="field-buyer-tool"><h2>Field Desk time-value calculator</h2><p>Estimate the annual value of time your team could redirect. Enter your own assumptions. Actual savings depend on your workflow.</p><form id="field-scenario"><label>Technicians<input name="techs" type="number" min="0" max="100000" step="1" placeholder="Team size"></label><label>Hours saved per technician / week<input name="hours" type="number" min="0" max="168" step="0.1" placeholder="Your estimate"></label><label>Hourly labor cost ($)<input name="rate" type="number" min="0" max="100000" step="0.01" placeholder="Your cost"></label><output aria-live="polite">Enter your assumptions to see the estimate.</output></form></section>`;
const poly=`<section class="foundry-tool" id="poly-buyer-tool"><h2>PolyVelt revenue scenario</h2><p>Explore a hypothetical change in orders using your own assumptions. This is not a forecast or a guaranteed increase.</p><form id="poly-scenario"><label>Monthly visits<input name="visits" type="number" min="0" max="100000000" step="1" placeholder="Visits"></label><label>Current conversion rate (%)<input name="conversion" type="number" min="0" max="100" step="0.01" placeholder="Rate"></label><label>Average order value ($)<input name="order" type="number" min="0" max="1000000" step="0.01" placeholder="Order value"></label><label>Assumed relative lift (%)<input name="lift" type="number" min="0" max="100" step="0.1" placeholder="Your assumption"></label><output aria-live="polite">Enter your assumptions to see the scenario.</output></form></section>`;
const scope=`<section class="foundry-tool" id="foundry-scope-tool"><h2>Scope an enterprise build or license</h2><p>Describe your project to prepare an email to our team. You can review it in your email app before sending.</p><form id="build-scope"><label>Surface<select name="surface"><option>Web platform</option><option>Mobile app</option><option>Desktop software</option><option>Browser extension</option><option>AI agent</option><option>Integration</option></select></label><label>Project type<select name="type"><option>Custom build</option><option>License proprietary technology</option><option>Deploy a flagship platform</option><option>White-label discussion</option></select></label><label>Timeline<select name="timeline"><option>Exploring options</option><option>Within 3 months</option><option>3–6 months</option><option>6+ months</option></select></label><label class="wide">Project details<textarea name="notes" rows="3" placeholder="Tell us about your business needs"></textarea></label><button type="submit">Prepare inquiry email</button></form></section>`;
for(const [slug,marker,section] of [['field-desk','field-buyer-tool',field],['polyvelt','poly-buyer-tool',poly],['contact','foundry-scope-tool',scope]]){
 const f=path.join(root,slug,'index.html'); if(!fs.existsSync(f)) continue;
 let s=withIcons(fs.readFileSync(f,'utf8'));
 if(!s.includes('id="'+marker+'"')){
  s=s.replace(/<\/body>/i,section+'\n<link rel="stylesheet" href="/assets/buyer-tools.css"><script src="/assets/buyer-tools.js" defer></script>\n</body>');
 }
 fs.writeFileSync(f,s);
}
// Keep published PolyVelt offers consistent with the visible monthly and annual plans.
const polyFile=path.join(root,'polyvelt','index.html');
if(fs.existsSync(polyFile)){
 let s=fs.readFileSync(polyFile,'utf8');
 s=s.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi,(whole,body)=>{
  let obj;try{obj=JSON.parse(body)}catch{return whole}
  if(obj['@type']!=='SoftwareApplication' || obj.name!=='PolyVelt') return whole;
  obj.operatingSystem='Web';
  obj.offers=[['Monthly','199.98','P1M'],['Annual','1999.98','P1Y']].map(([name,price,duration])=>({'@type':'Offer',name,price,priceCurrency:'USD',url:origin+'/polyvelt/',priceSpecification:{'@type':'UnitPriceSpecification',price,priceCurrency:'USD',billingDuration:duration}}));
  return '<script type="application/ld+json">'+JSON.stringify(obj).replace(/</g,'\\u003c')+'</script>';
 });
 fs.writeFileSync(polyFile,s);
}
