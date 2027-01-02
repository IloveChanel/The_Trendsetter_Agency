import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const origin = 'https://www.thetrendsetteragency.com';
const products = [
 ['Field Desk','field-desk'], ['PolyVelt','polyvelt'], ['Site Tester','site-testing'],
 ['Verifyly','apps/verifyly'], ['ShipDesk','shipdesk'], ['Health Logic','healthlogic'],
 ['Field Desk Technician','field-desk-technician'], ['VerbaVelt','verbavelt'],
 ['AUREA','aurea'], ['Holdem Pro Trainer','holdem-pro-trainer'], ['SewFit','products/sewfit'],
 ['OwnHub','apps/ownhub'], ['ChefMaster','apps/chefmaster'], ['AutoApply AI','apps/autoapply-ai'],
 ['LeadClip','leadclip'], ['Flow Pilot','extensions/flow-pilot'], ['CatalogCheck','extensions/catalogcheck'],
 ['ClauseVelt','extensions/clausevelt'], ['ApproveFrame','extensions/approveframe'],
 ['SkuVelt','extensions/skuvelt'], ['RuleGuard','extensions/ruleguard'], ['AriaVelt','extensions/ariavelt'],
 ['PixelManifest','extensions/pixelmanifest'], ['DomVelt','extensions/domvelt'], ['QaPlinth','extensions/qaplinth'],
 ['DomainGuard','extensions/domainguard'], ['GridVelt','extensions/gridvelt'], ['JsonBolt','extensions/jsonbolt'],
 ['StoreVelt','extensions/storevelt'], ['Custom AI Agents','custom-ai-agents'], ['Mobile App Development','mobile-app-development']
];
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const decode = s => s.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>');
const tag = (html, re) => decode((html.match(re)?.[1] || '').trim());
const json = obj => JSON.stringify(obj).replace(/</g,'\\u003c');
const faq = {
 'field-desk': [
  ['What does Field Desk do?', 'Field Desk connects booking, dispatch, technician job updates, invoicing and job profitability for field service teams.'],
  ['Can technicians use Field Desk on mobile?', 'The Field Desk Technician app gives assigned technicians mobile access to their work. Availability and account requirements are on the technician page.'],
  ['What does Field Desk cost?', 'The Solo plan starts at $99 per month. Other plans and billing terms are listed on this page.']
 ],
 'polyvelt': [
  ['What does PolyVelt translate?', 'PolyVelt translates website pages into 124 languages using a website license.'],
  ['How much does PolyVelt cost?', 'The monthly plan is $199.98 per month for one website with unlimited pages. An annual plan is also available.'],
  ['How do I get started?', 'Choose a plan on this page and follow the installation instructions after checkout.']
 ],
 'site-testing': [
  ['What can Site Tester test?', 'Site Tester helps check software and website interfaces, including links, forms, controls and user workflows.'],
  ['Where are test reports stored?', 'Run data is stored locally in your browser. You choose whether to export or share a report.']
 ]
};
function meta(html, key, value, property=false) {
 const attr=property?'property':'name';
 const re=new RegExp('<meta\\s+[^>]*'+attr+'=["\']'+key.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'["\'][^>]*>','i');
 const t='<meta '+attr+'="'+key+'" content="'+esc(value)+'">';
 return re.test(html)?html.replace(re,t):html.replace(/<\/head>/i,t+'\n</head>');
}
const catalog=[];
for(const [name, slug] of products) {
 const file=path.join(root,slug,'index.html');
 if(!fs.existsSync(file)) {console.warn('Missing product page:',slug);continue;}
 let html=fs.readFileSync(file,'utf8');
 const url=origin+'/'+slug+'/';
 const title=tag(html,/<title[^>]*>([\s\S]*?)<\/title>/i);
 const description=tag(html,/<meta\s+name=["']description["']\s+content=["']([^"']*)["'][^>]*>/i);
 if(!title||!description) throw Error('Missing product metadata: '+slug);
 catalog.push({name,url,description,title});
 // Keep existing social artwork where it is product-specific.
 const image=tag(html,/<meta\s+property=["']og:image["']\s+content=["']([^"']*)["']/i) || origin+'/assets/foundry-social.png';
 for(const [k,v] of Object.entries({'og:type':'website','og:title':title,'og:description':description,'og:url':url,'og:site_name':'The Trendsetter Agency','og:image':image,'og:image:alt':name+' by The Trendsetter Agency'})) html=meta(html,k,v,true);
 for(const [k,v] of Object.entries({'twitter:card':'summary_large_image','twitter:title':title,'twitter:description':description,'twitter:image':image})) html=meta(html,k,v);
 if(!/<link[^>]+rel=["']icon["']/i.test(html)) html=html.replace(/<\/head>/i,'<link rel="icon" href="/assets/foundry-icon.svg" type="image/svg+xml">\n<link rel="apple-touch-icon" href="/assets/foundry-icon.png">\n</head>');
 // Visible navigation and FAQ content are the source of their structured data.
 if(!html.includes('id="foundry-seo-details"')) {
  const entries=faq[slug]||[];
  const crumb={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:origin+'/'},{'@type':'ListItem',position:2,name,item:url}]};
  const graph=[crumb];
  if(entries.length) graph.push({'@context':'https://schema.org','@type':'FAQPage',mainEntity:entries.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))});
  const section='<section id="foundry-seo-details" style="max-width:1040px;margin:24px auto;padding:20px;color:inherit"><nav aria-label="Breadcrumb"><a href="/">Home</a> / '+esc(name)+'</nav>'+(entries.length?'<h2>Frequently asked questions</h2>'+entries.map(([q,a])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p></details>').join(''):'')+'</section>';
  html=html.replace(/<\/body>/i,section+'\n'+graph.map(x=>'<script type="application/ld+json">'+json(x)+'</script>').join('\n')+'\n</body>');
 }
 if(!html.includes('"SoftwareApplication"') && !['custom-ai-agents','mobile-app-development'].includes(slug)) {
  const app={'@context':'https://schema.org','@type':'SoftwareApplication','@id':url+'#software',name,url,description,applicationCategory:slug.startsWith('extensions/')?'BrowserApplication':'BusinessApplication',publisher:{'@id':origin+'/#org','@type':'Organization',name:'The Trendsetter Agency LLC',url:origin+'/'}};
  html=html.replace(/<\/head>/i,'<script type="application/ld+json">'+json(app)+'</script>\n</head>');
 }
 if(!/<link[^>]+rel=["']canonical["']/i.test(html)) html=html.replace(/<\/head>/i,'<link rel="canonical" href="'+url+'">\n</head>');
 fs.writeFileSync(file,html);
}
const lines=catalog.map(p=>'- ['+p.name+']('+p.url+'): '+p.description);
const intro='# The Trendsetter Agency\n\n> B2B software foundry and product studio building proprietary platforms, apps, AI agents and browser extensions.\n\n';
fs.writeFileSync(path.join(root,'llms.txt'),intro+'## Product catalog\n\n'+lines.join('\n')+'\n\n## Contact\n\n- [Contact]('+origin+'/contact/)\n');
fs.writeFileSync(path.join(root,'llms-full.txt'),intro+'## Product catalog\n\n'+catalog.map(p=>'### '+p.name+'\n\nURL: '+p.url+'\n\nTitle: '+p.title+'\n\n'+p.description).join('\n\n')+'\n');
// Preserve existing sitemap entries and their real modification dates.
const sitemap=path.join(root,'sitemap.xml');
let xml=fs.readFileSync(sitemap,'utf8').replace(/^\uFEFF/,'');
for(const p of catalog) if(!xml.includes('<loc>'+p.url+'</loc>')) xml=xml.replace('</urlset>','  <url><loc>'+p.url+'</loc></url>\n</urlset>');
fs.writeFileSync(sitemap,xml);
console.log('SEO catalog verified:',catalog.length,'product pages');
