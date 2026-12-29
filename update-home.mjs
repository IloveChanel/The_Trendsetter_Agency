import fs from 'node:fs';
import { execSync } from 'node:child_process';

const homeFile = 'index.html';
const extFile = 'chrome-extensions/index.html';
if (!fs.existsSync(homeFile) || !fs.existsSync(extFile)) {
  console.error('Run this from the root of The_Trendsetter_Agency repo.');
  process.exit(1);
}

function replaceOnce(s, a, b) {
  if (!s.includes(a)) throw new Error('Missing expected text: ' + a.slice(0, 80));
  return s.replace(a, b);
}

// ---------- Homepage ----------
let home = fs.readFileSync(homeFile, 'utf8').replace(/\r\n/g, '\n');
if (!home.includes('class="pill-desc"')) {
  home = replaceOnce(home,
    'content="We build custom software, automation, dashboards, mobile apps and privacy-first Chrome extensions on our own technology. Field Desk is on the Microsoft Store. Flow Pilot and CatalogCheck live; more releasing soon."',
    'content="We build custom software, automation, dashboards, mobile apps, PolyVelt website conversion, and privacy-first Chrome and Edge extensions on our own technology. Field Desk is on the Microsoft Store. Flow Pilot, CatalogCheck, and LeadClip are live on Chrome; Flow Pilot, AutoApply AI, and ApproveFrame are live on Edge."'
  );
  home = replaceOnce(home,
    'content="proprietary software studio, Field Desk Microsoft Store, Chrome extensions, Flow Pilot, CatalogCheck, LeadClip, AutoApply AI, SkuVelt, RuleGuard, AriaVelt, PixelManifest, DomVelt, QaPlinth, DomainGuard, GridVelt, JsonBolt, The Trendsetter Agency"',
    'content="proprietary software studio, Field Desk Microsoft Store, PolyVelt, Chrome and Edge extensions, Flow Pilot, CatalogCheck, LeadClip, AutoApply AI, ClauseVelt, ApproveFrame, SkuVelt, RuleGuard, AriaVelt, PixelManifest, DomVelt, QaPlinth, DomainGuard, GridVelt, JsonBolt, The Trendsetter Agency"'
  );
  const oldCss = `  .live-pills{display:flex;flex-wrap:wrap;gap:10px;margin:0}
  .live-pills a{
    display:inline-flex;align-items:center;justify-content:center;
    min-width:148px;height:42px;padding:0 14px;box-sizing:border-box;
    border-radius:999px;border:1px solid rgba(125,211,252,.55);
    background:rgba(5,15,39,.78);color:#e7f9ff!important;
    font-size:14.5px;font-weight:800;letter-spacing:.015em;
    text-decoration:none;text-shadow:none;white-space:nowrap;
    transition:border-color .15s, background .15s, transform .15s;
  }
  .live-pills a:hover{border-color:#fff;background:rgba(14,40,72,.95);transform:translateY(-1px)}
`;
  const newCss = `  .live-pills{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;margin:0}
  .live-pills a{
    display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-start;
    min-width:0;height:auto;padding:10px 14px;box-sizing:border-box;gap:3px;
    border-radius:14px;border:1px solid rgba(125,211,252,.55);
    background:rgba(5,15,39,.78);color:#e7f9ff!important;
    font-size:14.5px;font-weight:800;letter-spacing:.015em;
    text-decoration:none;text-shadow:none;white-space:normal;text-align:left;
    transition:border-color .15s, background .15s, transform .15s;
  }
  .live-pills a:hover{border-color:#fff;background:rgba(14,40,72,.95);transform:translateY(-1px)}
  .pill-desc{display:block;font-size:12px;line-height:1.35;font-weight:500;color:#b9d7e8;letter-spacing:0}
  .pill-status{display:block;font-size:11px;line-height:1.3;font-weight:700;letter-spacing:.02em;color:#9fe8ff;margin-top:2px}
  .ext-live .pill-status{color:#5eead4}
  .ext-review .pill-status{color:#fbbf24}
`;
  home = replaceOnce(home, oldCss, newCss);

  const link = ([href, name, desc, status, cls, blank]) => {
    const c = cls ? ` class="${cls}"` : '';
    const b = blank ? ' target="_blank" rel="noopener"' : '';
    const st = status ? `<span class="pill-status">${status}</span>` : '';
    return `              <a${c} href="${href}"${b}><strong>${name}</strong><span class="pill-desc">${desc}</span>${st}</a>`;
  };
  const makeNav = (label, items) =>
    `<nav class="live-pills" aria-label="${label}">\n${items.map(link).join('\n')}\n            </nav>`;

  const apps = [
    ['/apps/health-logic/', 'Health Logic', 'Scan food, beauty, and pet products. See the chemicals on the label.'],
    ['/apps/verifyly/', 'Verifyly', 'Check messages, links, emails, and delivery notices for fraud.'],
    ['/apps/ownhub/', 'OwnHub', 'Barcode inventory helper for your phone.'],
    ['/apps/chefmaster/', 'ChefMaster', 'Photograph your fridge and get a recipe from what you have.'],
  ];
  const soft = [
    ['https://polyvelt.autoapplyai.workers.dev/', 'PolyVelt', '124-language website converter. One script converts every page.', '', '', true],
    ['/aurea', 'AUREA', 'Desktop readings for Life Path, Four Pillars, planetary hours, and name scores.'],
    ['/shipdesk/', 'ShipDesk', 'Windows shipping desk for the App Store and Google Play.'],
    ['/sewsnap', 'SewSnap', 'Turn a clothing photo into a printable sewing pattern.'],
    ['/pos/', 'POS', 'Point-of-sale system built on our own technology.'],
    ['/field-desk/', 'Field Desk', 'Booking, dispatch, invoicing, and profit tracking for field teams.'],
    ['/special.html', '12+12 Special', '12 professional videos and 12 social posts for $495.'],
    ['/custom-ai-agents/', 'Agents', 'Custom AI agents that read, sort, and act for one job.'],
  ];
  const ext = [
    ['/chrome-extensions/#flowpilot', 'Flow Pilot', 'Save and run repeatable AI prompt workflows.', 'Live on Chrome &amp; Edge', 'ext ext-live'],
    ['/chrome-extensions/#catalogcheck', 'CatalogCheck', 'Score product listings and get fixes that raise sales.', 'Live on Chrome · Submitted to Edge', 'ext ext-live'],
    ['/chrome-extensions/#leadclip', 'LeadClip', 'Capture profile and company leads in one click; export CSV or JSON.', 'Live on Chrome · Submitted to Edge', 'ext ext-live'],
    ['/chrome-extensions/#autoapply', 'AutoApply AI', 'Fill job applications with saved details. It never presses Submit.', 'Live on Edge · Chrome in review', 'ext ext-live'],
    ['/chrome-extensions/#clausevelt', 'ClauseVelt', 'Review contract clauses and flag risky terms before you sign.', 'Submitted to Edge', 'ext ext-review'],
    ['/chrome-extensions/#approveframe', 'ApproveFrame', 'Review and approve web pages and creative work in one place.', 'Live on Edge', 'ext ext-live'],
    ['/chrome-extensions/#skuvelt', 'SkuVelt', 'Find pricing gaps and listing issues in product catalogs.', 'Submitted to Edge', 'ext ext-review'],
    ['/chrome-extensions/#ruleguard', 'RuleGuard', 'Scan messages and drafts for compliance and spam risks.', 'Submitted to Edge', 'ext ext-review'],
    ['/chrome-extensions/#ariavelt', 'AriaVelt', 'Accessibility audits for agency websites and client work.', 'Submitted to Edge', 'ext ext-review'],
    ['/chrome-extensions/#pixelmanifest', 'PixelManifest', 'Audit pixels, tags, and scripts across client websites.', 'Submitted to Edge', 'ext ext-review'],
    ['/chrome-extensions/#domvelt', 'DomVelt', 'Monitor website changes and alert your team.', 'Submitted to Edge', 'ext ext-review'],
    ['/chrome-extensions/#qaplinth', 'QaPlinth', 'Catch broken links, form issues, and visual regressions.', 'Submitted to Edge', 'ext ext-review'],
    ['/chrome-extensions/#domainguard', 'DomainGuard', 'Check DNS, SPF, DKIM, and DMARC before email fails.', 'Submitted to Edge', 'ext ext-review'],
    ['/chrome-extensions/#gridvelt', 'GridVelt', 'Turn messy tables and PDFs into clean, usable data.', 'Submitted to Edge', 'ext ext-review'],
    ['/chrome-extensions/#jsonbolt', 'JsonBolt', 'Offline JSON viewer and API inspector.', 'Submitted to Edge', 'ext ext-review'],
  ];
  home = home.replace(/<nav class="live-pills" aria-label="Apps">[\s\S]*?<\/nav>/, makeNav('Apps', apps));
  home = home.replace(/<nav class="live-pills" aria-label="Software and platforms">[\s\S]*?<\/nav>/, makeNav('Software and platforms', soft));
  home = home.replace(/<nav class="live-pills" aria-label="Chrome extensions">[\s\S]*?<\/nav>/, makeNav('Chrome and Edge extensions', ext));
  home = replaceOnce(home, '<span class="live-group-label">Chrome Extensions · Live / In review / Soon</span>', '<span class="live-group-label">Chrome &amp; Edge Extensions · 15 tools</span>');
  home = home.replace('privacy-first Chrome extensions. Every system', 'privacy-first Chrome and Edge extensions. Every system');
  home = home.replace('and our Chrome extensions.', 'and our Chrome and Edge extensions.');
  const oldCard = `          <span class="eco-tag">Chrome Extensions</span>
          <h3>Chrome Extensions Suite</h3>
          <p>Flow Pilot and CatalogCheck are live. LeadClip and AutoApply AI are in review. SkuVelt, RuleGuard, AriaVelt, PixelManifest, DomVelt, QaPlinth, DomainGuard, GridVelt and JsonBolt releasing soon. Manifest V3. Privacy-first. One page for all of them.</p>`;
  const newCard = `          <span class="eco-tag">Chrome &amp; Edge Extensions</span>
          <h3>Chrome &amp; Edge Extensions Suite</h3>
          <p>15 privacy-first extensions. Flow Pilot, CatalogCheck, and LeadClip are live on Chrome. Flow Pilot, AutoApply AI, and ApproveFrame are live on Edge. ClauseVelt, SkuVelt, RuleGuard, AriaVelt, PixelManifest, DomVelt, QaPlinth, DomainGuard, GridVelt, and JsonBolt are submitted to Edge. One page for all of them.</p>`;
  home = replaceOnce(home, oldCard, newCard);
  home = home.replace('Software, agents, platforms and Chrome extensions. Built to', 'Software, agents, platforms and Chrome and Edge extensions. Built to');
  home = home.replace('<a href="/chrome-extensions/">Chrome Extensions</a>', '<a href="/chrome-extensions/">Chrome &amp; Edge Extensions</a>');
  fs.writeFileSync(homeFile, home, 'utf8');
}

// ---------- Chrome extensions page ----------
let extHtml = fs.readFileSync(extFile, 'utf8').replace(/\r\n/g, '\n');
if (!extHtml.includes('id="clausevelt"')) {
  const reps = [
    ['<title>Chrome Extensions | Flow Pilot, CatalogCheck, LeadClip, AutoApply AI & More | The Trendsetter Agency</title>',
     '<title>Chrome &amp; Edge Extensions | Flow Pilot, CatalogCheck, LeadClip, ClauseVelt, ApproveFrame &amp; More | The Trendsetter Agency</title>'],
    ['content="Privacy-first Manifest V3 Chrome extensions from The Trendsetter Agency. Flow Pilot and CatalogCheck are live. LeadClip and AutoApply AI are in review. SkuVelt, RuleGuard, AriaVelt, PixelManifest, DomVelt, QaPlinth, DomainGuard, GridVelt and JsonBolt releasing soon."',
     'content="Privacy-first Manifest V3 Chrome and Edge extensions from The Trendsetter Agency. Flow Pilot, CatalogCheck, and LeadClip are live on Chrome. Flow Pilot, AutoApply AI, and ApproveFrame are live on Edge. ClauseVelt, SkuVelt, RuleGuard, AriaVelt, PixelManifest, DomVelt, QaPlinth, DomainGuard, GridVelt, and JsonBolt are submitted to Edge."'],
    ['content="Chrome extensions, Flow Pilot, CatalogCheck, LeadClip, AutoApply AI, SkuVelt, RuleGuard, AriaVelt, PixelManifest, DomVelt, QaPlinth, DomainGuard, GridVelt, JsonBolt, Manifest V3, privacy-first, The Trendsetter Agency"',
     'content="Chrome and Edge extensions, Flow Pilot, CatalogCheck, LeadClip, AutoApply AI, ClauseVelt, ApproveFrame, SkuVelt, RuleGuard, AriaVelt, PixelManifest, DomVelt, QaPlinth, DomainGuard, GridVelt, JsonBolt, Manifest V3, privacy-first, The Trendsetter Agency"'],
    ['<meta property="og:title" content="Chrome Extensions by The Trendsetter Agency" />', '<meta property="og:title" content="Chrome &amp; Edge Extensions by The Trendsetter Agency" />'],
    ['<meta property="og:description" content="Live: Flow Pilot & CatalogCheck. In review: LeadClip & AutoApply AI. More Manifest V3 tools coming — all privacy-first." />', '<meta property="og:description" content="Live on Chrome: Flow Pilot, CatalogCheck, LeadClip. Live on Edge: Flow Pilot, AutoApply AI, ApproveFrame. More Manifest V3 tools submitted to Edge." />'],
    ['<meta name="twitter:title" content="Chrome Extensions by The Trendsetter Agency" />', '<meta name="twitter:title" content="Chrome &amp; Edge Extensions by The Trendsetter Agency" />'],
    ['<meta name="twitter:description" content="Flow Pilot, CatalogCheck, LeadClip, AutoApply AI and more. Built privacy-first." />', '<meta name="twitter:description" content="Flow Pilot, CatalogCheck, LeadClip, AutoApply AI, ClauseVelt, ApproveFrame and more. Built privacy-first for Chrome and Edge." />'],
    ['"name": "Chrome Extensions | The Trendsetter Agency"', '"name": "Chrome & Edge Extensions | The Trendsetter Agency"'],
    ['"description": "Collection of Manifest V3 Chrome extensions built by The Trendsetter Agency. Privacy-first."', '"description": "Collection of Manifest V3 Chrome and Edge extensions built by The Trendsetter Agency. Privacy-first."'],
    ['<span class="ext-pill">Chrome Extensions • Manifest V3</span>', '<span class="ext-pill">Chrome &amp; Edge Extensions • Manifest V3</span>'],
    ['<p class="ext-lead">Chrome extensions that save real work time. Each one does one job exceptionally well, asks for the fewest permissions Chrome allows, and keeps your data on your device unless you choose otherwise. Two are live in the Chrome Web Store today. Two more are in review. The rest ship next.</p>',
     '<p class="ext-lead">15 Chrome and Edge extensions that save real work time. Each one does one job exceptionally well, asks for the fewest permissions the browser allows, and keeps your data on your device unless you choose otherwise. Flow Pilot, CatalogCheck, and LeadClip are live on Chrome. Flow Pilot, AutoApply AI, and ApproveFrame are live on Edge. The rest are submitted to Edge.</p>'],
    ['<span><i class="dot-live"></i> Live on Chrome Web Store</span>\n        <span><i class="dot-review"></i> In review / submitted</span>\n        <span><i class="dot-soon"></i> Soon released</span>',
     '<span><i class="dot-live"></i> Live on Chrome or Edge</span>\n        <span><i class="dot-review"></i> Submitted to Edge</span>\n        <span><i class="dot-soon"></i> Coming soon</span>'],
    ['<span class="ext-badge live">Live on Chrome Web Store</span>\n        <h2>Flow Pilot</h2>', '<span class="ext-badge live">Live on Chrome &amp; Edge</span>\n        <h2>Flow Pilot</h2>'],
    ['<span class="ext-badge live">Live on Chrome Web Store</span>\n        <h2>CatalogCheck</h2>', '<span class="ext-badge live">Live on Chrome · Submitted to Edge</span>\n        <h2>CatalogCheck</h2>'],
    ['<article class="ext-card review" id="leadclip">\n        <span class="ext-badge review">In Chrome Web Store review</span>', '<article class="ext-card live" id="leadclip">\n        <span class="ext-badge live">Live on Chrome · Submitted to Edge</span>'],
    ['<article class="ext-card review" id="autoapply">\n        <span class="ext-badge review">Submitted to Chrome Web Store</span>', '<article class="ext-card live" id="autoapply">\n        <span class="ext-badge live">Live on Edge · Chrome in review</span>'],
    ['<!-- IN REVIEW -->', '<!-- LIVE ON CHROME / EDGE -->'],
    ['<h2>Privacy policy for every extension</h2>', '<h2>Privacy policy for every Chrome and Edge extension</h2>'],
    ['<span>Chrome Extensions by The Trendsetter Agency LLC</span>', '<span>Chrome &amp; Edge Extensions by The Trendsetter Agency LLC</span>'],
  ];
  for (const [a, b] of reps) extHtml = replaceOnce(extHtml, a, b);

  const newCards = `      <!-- SUBMITTED TO EDGE -->
      <article class="ext-card review" id="clausevelt">
        <span class="ext-badge review">Submitted to Microsoft Edge Add-ons</span>
        <h2>ClauseVelt</h2>
        <div class="ext-market">Legal &amp; Business</div>
        <p>Review contract clauses and flag risky terms before you sign. ClauseVelt reads the text on the page and gives you a clear summary of what each clause means, so you can ask better questions before you agree.</p>
        <div class="ext-actions">
          <span class="ext-btn ext-btn-ghost ext-btn-disabled">Submitted to Microsoft Edge Add-ons</span>
          <a class="ext-btn ext-btn-ghost" href="#privacy">Privacy policy</a>
        </div>
      </article>

      <!-- LIVE ON EDGE -->
      <article class="ext-card live" id="approveframe">
        <span class="ext-badge live">Live on Microsoft Edge Add-ons</span>
        <h2>ApproveFrame</h2>
        <div class="ext-market">Agencies &amp; Creative Teams</div>
        <p>Review and approve web pages and creative work in one place. Mark up a page, leave clear notes, and get a simple approval record without long email threads or screenshots.</p>
        <div class="ext-actions">
          <span class="ext-btn ext-btn-ghost ext-btn-disabled">Live on Microsoft Edge Add-ons</span>
          <a class="ext-btn ext-btn-ghost" href="#privacy">Privacy policy</a>
        </div>
      </article>

`;
  extHtml = replaceOnce(extHtml, '      <!-- SOON -->', newCards + '      <!-- SOON -->');
  for (const cid of ['skuvelt', 'ruleguard', 'ariavelt', 'pixelmanifest', 'domvelt', 'qaplinth', 'domainguard', 'gridvelt', 'jsonbolt']) {
    extHtml = extHtml.replace(`<article class="ext-card" id="${cid}">`, `<article class="ext-card review" id="${cid}">`);
  }
  extHtml = extHtml.replaceAll('<span class="ext-badge soon">Soon released</span>', '<span class="ext-badge review">Submitted to Microsoft Edge Add-ons</span>');
  extHtml = extHtml.replaceAll('<span class="ext-btn ext-btn-ghost ext-btn-disabled">Coming to Chrome Web Store</span>', '<span class="ext-btn ext-btn-ghost ext-btn-disabled">Submitted to Microsoft Edge Add-ons</span>');
  extHtml = extHtml.replace(/<p class="ext-sub">Live extensions install from the official Chrome Web Store with one click\.[\s\S]*?<\/p>/,
    '<p class="ext-sub">Live Chrome extensions install from the Chrome Web Store with one click. Live Edge extensions install from the Microsoft Edge Add-ons store. Extensions submitted to Edge show their status above. Loading unpacked source is possible for development but is not the public install path.</p>');
  fs.writeFileSync(extFile, extHtml, 'utf8');
}

console.log('Updated homepage and Chrome & Edge extensions page.');
fs.unlinkSync(new URL(import.meta.url));
execSync('git add -A', { stdio: 'inherit' });
execSync('git commit -m "feat: add PolyVelt, product descriptions, ClauseVelt and ApproveFrame"', { stdio: 'inherit' });
execSync('git push', { stdio: 'inherit' });
