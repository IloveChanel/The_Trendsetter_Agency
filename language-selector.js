(function () {
  'use strict';
  const API = 'https://polyvelt.autoapplyai.workers.dev';
  const KEY = '191a098526c7b8a4ed401148a24b9520eb51ee63938fe605';
  const languages = [{"code":"ace","name":"Acehnese","nativeName":"Bahsa Acèh","flag":"🇮🇩","rtl":false},{"code":"af","name":"Afrikaans","nativeName":"Afrikaans","flag":"🇿🇦","rtl":false},{"code":"sq","name":"Albanian","nativeName":"Shqip","flag":"🇦🇱","rtl":false},{"code":"am","name":"Amharic","nativeName":"አማርኛ","flag":"🇪🇹","rtl":false},{"code":"ar","name":"Arabic","nativeName":"العربية","flag":"🇸🇦","rtl":true},{"code":"hy","name":"Armenian","nativeName":"Հայերեն","flag":"🇦🇲","rtl":false},{"code":"as","name":"Assamese","nativeName":"অসমীয়া","flag":"🇮🇳","rtl":false},{"code":"az","name":"Azerbaijani","nativeName":"Azərbaycan dili","flag":"🇦🇿","rtl":false},{"code":"ban","name":"Balinese","nativeName":"Basa Bali","flag":"🇮🇩","rtl":false},{"code":"eu","name":"Basque","nativeName":"Euskara","flag":"🇪🇸","rtl":false},{"code":"be","name":"Belarusian","nativeName":"Беларуская","flag":"🇧🇾","rtl":false},{"code":"bn","name":"Bengali","nativeName":"বাংলা","flag":"🇧🇩","rtl":false},{"code":"bs","name":"Bosnian","nativeName":"Bosanski","flag":"🇧🇦","rtl":false},{"code":"br","name":"Breton","nativeName":"Brezhoneg","flag":"🇫🇷","rtl":false},{"code":"bg","name":"Bulgarian","nativeName":"Български","flag":"🇧🇬","rtl":false},{"code":"my","name":"Burmese","nativeName":"မြန်မာ","flag":"🇲🇲","rtl":false},{"code":"yue-HK","name":"Cantonese","nativeName":"廣東話","flag":"🇭🇰","rtl":false},{"code":"ca","name":"Catalan","nativeName":"Català","flag":"🇪🇸","rtl":false},{"code":"ceb-PH","name":"Cebuano","nativeName":"Bisaya","flag":"🇵🇭","rtl":false},{"code":"zh-CN","name":"Chinese (Simplified)","nativeName":"简体中文","flag":"🇨🇳","rtl":false},{"code":"zh-TW","name":"Chinese (Traditional)","nativeName":"繁體中文","flag":"🇹🇼","rtl":false},{"code":"hr","name":"Croatian","nativeName":"Hrvatski","flag":"🇭🇷","rtl":false},{"code":"cs","name":"Czech","nativeName":"Čeština","flag":"🇨🇿","rtl":false},{"code":"da","name":"Danish","nativeName":"Dansk","flag":"🇩🇰","rtl":false},{"code":"nl","name":"Dutch","nativeName":"Nederlands","flag":"🇳🇱","rtl":false},{"code":"dz-BT","name":"Dzongkha","nativeName":"རྫོང་ཁ","flag":"🇧🇹","rtl":false},{"code":"en","name":"English","nativeName":"English","flag":"🇬🇧","rtl":false},{"code":"eo","name":"Esperanto","nativeName":"Esperanto","flag":"🌍","rtl":false},{"code":"et","name":"Estonian","nativeName":"Eesti","flag":"🇪🇪","rtl":false},{"code":"fo","name":"Faroese","nativeName":"Føroyskt","flag":"🇫🇴","rtl":false},{"code":"fi","name":"Finnish","nativeName":"Suomi","flag":"🇫🇮","rtl":false},{"code":"fr","name":"French","nativeName":"Français","flag":"🇫🇷","rtl":false},{"code":"gl","name":"Galician","nativeName":"Galego","flag":"🇪🇸","rtl":false},{"code":"ka","name":"Georgian","nativeName":"ქართული","flag":"🇬🇪","rtl":false},{"code":"de","name":"German","nativeName":"Deutsch","flag":"🇩🇪","rtl":false},{"code":"el","name":"Greek","nativeName":"Ελληνικά","flag":"🇬🇷","rtl":false},{"code":"gu","name":"Gujarati","nativeName":"ગુજરાતી","flag":"🇮🇳","rtl":false},{"code":"ht","name":"Haitian Creole","nativeName":"Kreyòl ayisyen","flag":"🇭🇹","rtl":false},{"code":"ha","name":"Hausa","nativeName":"Hausa","flag":"🇳🇬","rtl":false},{"code":"haw","name":"Hawaiian","nativeName":"ʻŌlelo Hawaiʻi","flag":"🇺🇸","rtl":false},{"code":"he","name":"Hebrew","nativeName":"עברית","flag":"🇮🇱","rtl":true},{"code":"hi","name":"Hindi","nativeName":"हिन्दी","flag":"🇮🇳","rtl":false},{"code":"hu","name":"Hungarian","nativeName":"Magyar","flag":"🇭🇺","rtl":false},{"code":"is","name":"Icelandic","nativeName":"Íslenska","flag":"🇮🇸","rtl":false},{"code":"ig","name":"Igbo","nativeName":"Igbo","flag":"🇳🇬","rtl":false},{"code":"id","name":"Indonesian","nativeName":"Bahasa Indonesia","flag":"🇮🇩","rtl":false},{"code":"ga-IE","name":"Irish","nativeName":"Gaeilge","flag":"🇮🇪","rtl":false},{"code":"it","name":"Italian","nativeName":"Italiano","flag":"🇮🇹","rtl":false},{"code":"ja","name":"Japanese","nativeName":"日本語","flag":"🇯🇵","rtl":false},{"code":"jv-ID","name":"Javanese","nativeName":"Basa Jawa","flag":"🇮🇩","rtl":false},{"code":"kn","name":"Kannada","nativeName":"ಕನ್ನಡ","flag":"🇮🇳","rtl":false},{"code":"kk","name":"Kazakh","nativeName":"Қазақ тілі","flag":"🇰🇿","rtl":false},{"code":"km","name":"Khmer","nativeName":"ខ្មែរ","flag":"🇰🇭","rtl":false},{"code":"rw","name":"Kinyarwanda","nativeName":"Ikinyarwanda","flag":"🇷🇼","rtl":false},{"code":"rn","name":"Kirundi","nativeName":"Ikirundi","flag":"🇧🇮","rtl":false},{"code":"ko","name":"Korean","nativeName":"한국어","flag":"🇰🇷","rtl":false},{"code":"ku","name":"Kurdish","nativeName":"Kurdî","flag":"🇹🇷","rtl":false},{"code":"ckb","name":"Kurdish (Sorani)","nativeName":"کوردی","flag":"🇮🇶","rtl":true},{"code":"ky","name":"Kyrgyz","nativeName":"Кыргызча","flag":"🇰🇬","rtl":false},{"code":"lo","name":"Lao","nativeName":"ລາວ","flag":"🇱🇦","rtl":false},{"code":"la","name":"Latin","nativeName":"Latina","flag":"🏛️","rtl":false},{"code":"lv","name":"Latvian","nativeName":"Latviešu","flag":"🇱🇻","rtl":false},{"code":"lt","name":"Lithuanian","nativeName":"Lietuvių","flag":"🇱🇹","rtl":false},{"code":"lb","name":"Luxembourgish","nativeName":"Lëtzebuergesch","flag":"🇱🇺","rtl":false},{"code":"mk","name":"Macedonian","nativeName":"Македонски","flag":"🇲🇰","rtl":false},{"code":"mg","name":"Malagasy","nativeName":"Malagasy","flag":"🇲🇬","rtl":false},{"code":"ms","name":"Malay","nativeName":"Bahasa Melayu","flag":"🇲🇾","rtl":false},{"code":"ml","name":"Malayalam","nativeName":"മലയാളം","flag":"🇮🇳","rtl":false},{"code":"dv","name":"Maldivian","nativeName":"ދިވެހި","flag":"🇲🇻","rtl":true},{"code":"mt","name":"Maltese","nativeName":"Malti","flag":"🇲🇹","rtl":false},{"code":"gv","name":"Manx Gaelic","nativeName":"Gaelg","flag":"🇮🇲","rtl":false},{"code":"mi","name":"Māori","nativeName":"Te Reo Māori","flag":"🇳🇿","rtl":false},{"code":"mr","name":"Marathi","nativeName":"मराठी","flag":"🇮🇳","rtl":false},{"code":"mh","name":"Marshallese","nativeName":"Kajin M̧ajeļ","flag":"🇲🇭","rtl":false},{"code":"min","name":"Minangkabau","nativeName":"Baso Minang","flag":"🇮🇩","rtl":false},{"code":"mn","name":"Mongolian","nativeName":"Монгол","flag":"🇲🇳","rtl":false},{"code":"ne","name":"Nepali","nativeName":"नेपाली","flag":"🇳🇵","rtl":false},{"code":"no","name":"Norwegian","nativeName":"Norsk","flag":"🇳🇴","rtl":false},{"code":"ny","name":"Nyanja (Chichewa)","nativeName":"Chichewa","flag":"🇲🇼","rtl":false},{"code":"or","name":"Odia","nativeName":"ଓଡ଼ିଆ","flag":"🇮🇳","rtl":false},{"code":"ps","name":"Pashto","nativeName":"پښتو","flag":"🇦🇫","rtl":true},{"code":"fa","name":"Persian","nativeName":"فارسی","flag":"🇮🇷","rtl":true},{"code":"pl","name":"Polish","nativeName":"Polski","flag":"🇵🇱","rtl":false},{"code":"pt","name":"Portuguese","nativeName":"Português","flag":"🇵🇹","rtl":false},{"code":"pa","name":"Punjabi","nativeName":"ਪੰਜਾਬੀ","flag":"🇮🇳","rtl":false},{"code":"qu","name":"Quechua","nativeName":"Runasimi","flag":"🇵🇪","rtl":false},{"code":"ro","name":"Romanian","nativeName":"Română","flag":"🇷🇴","rtl":false},{"code":"ru","name":"Russian","nativeName":"Русский","flag":"🇷🇺","rtl":false},{"code":"sm","name":"Samoan","nativeName":"Gagana Samoa","flag":"🇼🇸","rtl":false},{"code":"sa","name":"Sanskrit","nativeName":"संस्कृतम्","flag":"🇮🇳","rtl":false},{"code":"gd","name":"Scots Gaelic","nativeName":"Gàidhlig","flag":"🇬🇧","rtl":false},{"code":"sr","name":"Serbian","nativeName":"Српски","flag":"🇷🇸","rtl":false},{"code":"sn","name":"Shona","nativeName":"ChiShona","flag":"🇿🇼","rtl":false},{"code":"sd","name":"Sindhi","nativeName":"سنڌي","flag":"🇵🇰","rtl":true},{"code":"si","name":"Sinhala","nativeName":"සිංහල","flag":"🇱🇰","rtl":false},{"code":"sk","name":"Slovak","nativeName":"Slovenčina","flag":"🇸🇰","rtl":false},{"code":"sl","name":"Slovenian","nativeName":"Slovenščina","flag":"🇸🇮","rtl":false},{"code":"so","name":"Somali","nativeName":"Soomaali","flag":"🇸🇴","rtl":false},{"code":"st","name":"Southern Sotho","nativeName":"Sesotho","flag":"🇱🇸","rtl":false},{"code":"es","name":"Spanish","nativeName":"Español","flag":"🇪🇸","rtl":false},{"code":"su","name":"Sundanese","nativeName":"Basa Sunda","flag":"🇮🇩","rtl":false},{"code":"sw","name":"Swahili","nativeName":"Kiswahili","flag":"🇰🇪","rtl":false},{"code":"sv","name":"Swedish","nativeName":"Svenska","flag":"🇸🇪","rtl":false},{"code":"tl","name":"Tagalog","nativeName":"Filipino","flag":"🇵🇭","rtl":false},{"code":"tg","name":"Tajik","nativeName":"Тоҷикӣ","flag":"🇹🇯","rtl":false},{"code":"ta","name":"Tamil","nativeName":"தமிழ்","flag":"🇮🇳","rtl":false},{"code":"te","name":"Telugu","nativeName":"తెలుగు","flag":"🇮🇳","rtl":false},{"code":"th","name":"Thai","nativeName":"ไทย","flag":"🇹🇭","rtl":false},{"code":"bo","name":"Tibetan","nativeName":"བོད་སྐད་","flag":"🇨🇳","rtl":false},{"code":"ti","name":"Tigrinya","nativeName":"ትግርኛ","flag":"🇪🇷","rtl":false},{"code":"to","name":"Tongan","nativeName":"Lea Faka-Tonga","flag":"🇹🇴","rtl":false},{"code":"tn","name":"Tswana","nativeName":"Setswana","flag":"🇧🇼","rtl":false},{"code":"tr","name":"Turkish","nativeName":"Türkçe","flag":"🇹🇷","rtl":false},{"code":"tk","name":"Turkmen","nativeName":"Türkmençe","flag":"🇹🇲","rtl":false},{"code":"uk","name":"Ukrainian","nativeName":"Українська","flag":"🇺🇦","rtl":false},{"code":"ur","name":"Urdu","nativeName":"اردو","flag":"🇵🇰","rtl":true},{"code":"uz","name":"Uzbek","nativeName":"Oʻzbekcha","flag":"🇺🇿","rtl":false},{"code":"vi","name":"Vietnamese","nativeName":"Tiếng Việt","flag":"🇻🇳","rtl":false},{"code":"cy","name":"Welsh","nativeName":"Cymraeg","flag":"🇬🇧","rtl":false},{"code":"wo","name":"Wolof","nativeName":"Wolof","flag":"🇸🇳","rtl":false},{"code":"xh","name":"Xhosa","nativeName":"isiXhosa","flag":"🇿🇦","rtl":false},{"code":"yi","name":"Yiddish","nativeName":"ייִדיש","flag":"🇮🇱","rtl":true},{"code":"yo","name":"Yoruba","nativeName":"Yorùbá","flag":"🇳🇬","rtl":false},{"code":"zu","name":"Zulu","nativeName":"isiZulu","flag":"🇿🇦","rtl":false}];
  const storageKey = 'polyvelt_lang';
  const originals = new WeakMap();
  const translated = new WeakMap();
  const excluded = 'script,style,noscript,code,pre,kbd,samp,textarea,select,option,input,[contenteditable]:not([contenteditable="false"]),[translate="no"],[data-polyvelt-ignore]';
  let current = 'en', controller = null, observer = null, debounce;
  const safeRead = () => { try { return localStorage.getItem(storageKey) || 'en'; } catch (_) { return 'en'; } };
  const save = code => { try { localStorage.setItem(storageKey, code); } catch (_) {} };
  const style = document.createElement('style');
  style.textContent = `
    #pv-language-bar{box-sizing:border-box;display:flex;align-items:center;flex-wrap:wrap;gap:10px 12px;width:100%;padding:7px 16px;background:#111b2b;color:#fff;border-bottom:1px solid #34465d;font:700 15px/1.35 system-ui,Segoe UI,sans-serif;position:relative;z-index:10000;direction:ltr;text-align:left}
    #pv-language-bar *{box-sizing:border-box;font-family:inherit}
    #pv-language-bar label{white-space:nowrap;color:#fff}
    #pv-language-bar select{width:min(360px,100%);min-width:160px;max-width:100%;height:36px;padding:4px 10px;border:1px solid #b7c4d2;border-radius:6px;background:#f8fafc;color:#172133;font-size:15px;cursor:pointer}
    #pv-language-bar button{height:36px;padding:5px 14px;border:1px solid #52667d;border-radius:6px;background:#162338;color:#fff;font-size:14px;font-weight:700;cursor:pointer}
    #pv-language-bar #pv-save{background:#38bdf8;color:#092034;border-color:#38bdf8}
    #pv-language-bar button:disabled{opacity:.65;cursor:wait}
    #pv-language-bar :focus-visible{outline:2px solid #67e8f9;outline-offset:2px}
    #pv-language-status{font-size:13px;font-weight:500;color:#c7e4f6}
    @media(max-width:600px){#pv-language-bar{padding:8px 10px;gap:7px}#pv-language-bar select{flex:1 1 180px;width:auto}#pv-language-bar label{width:100%}}
  `;
  document.head.appendChild(style);
  const bar = document.createElement('div');
  bar.id = 'pv-language-bar';
  bar.setAttribute('data-polyvelt-ignore', '');
  bar.setAttribute('translate', 'no');
  const label = document.createElement('label');
  label.htmlFor = 'pv-language-select';
  label.textContent = 'Choose your language:';
  const select = document.createElement('select');
  select.id = 'pv-language-select';
  const ordered = [...languages.filter(l => l.code === 'en'), ...languages.filter(l => l.code !== 'en')];
  ordered.forEach(l => {
    const option = document.createElement('option');
    option.value = l.code;
    option.textContent = l.flag + ' ' + l.name + ' — ' + l.nativeName;
    select.appendChild(option);
  });
  const saveButton = document.createElement('button');
  saveButton.type = 'button'; saveButton.id = 'pv-save'; saveButton.textContent = 'Save';
  const reset = document.createElement('button');
  reset.type = 'button'; reset.textContent = 'Back to English';
  const status = document.createElement('span');
  status.id = 'pv-language-status'; status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite');
  bar.append(label, select, saveButton, reset, status);
  document.body.insertBefore(bar, document.body.firstChild);
  function nodes() {
    const result = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        return n.parentElement && !n.parentElement.closest(excluded) && n.textContent.trim()
          ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    let n;
    while ((n = walker.nextNode())) result.push(n);
    return result;
  }
  function restore() {
    for (const n of nodes()) {
      if (originals.has(n)) n.textContent = originals.get(n);
      translated.delete(n);
    }
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
  }
  function busy(on) {
    saveButton.disabled = on;
    select.disabled = on;
  }
  async function apply(code, automatic = false) {
    controller?.abort();
    controller = new AbortController();
    const signal = controller.signal;
    if (code === 'en') {
      observer?.disconnect(); restore(); current = 'en'; select.value = 'en'; save('en');
      busy(false); status.textContent = automatic ? '' : 'Back to English.'; return;
    }
    busy(true); status.textContent = 'Changing language…';
    observer?.disconnect();
    try {
      // Check the registered domain before sending any page text.
      const config = await fetch(API + '/api/widget-config?key=' + encodeURIComponent(KEY), { signal });
      if (!config.ok) throw new Error('Domain authorization unavailable');
      const meta = languages.find(l => l.code === code);
      if (!meta) throw new Error('Unsupported language');
      if (current !== code) { restore(); current = 'en'; }
      const pending = nodes().filter(n => translated.get(n) !== code);
      // Prioritize text in the viewport so visitors see a change immediately.
      const inView = n => {
        const r = n.parentElement?.getBoundingClientRect();
        return !!r && r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight;
      };
      const visible = [], remaining = [];
      for (const n of pending) (inView(n) ? visible : remaining).push(n);
      const orderedNodes = visible.concat(remaining);
      const batches = [];
      for (let i = 0; i < orderedNodes.length; i += 8) batches.push(orderedNodes.slice(i, i + 8));
      let next = 0, completed = 0, changed = 0, meaningful = 0;
      async function translateNext() {
        while (next < batches.length && !signal.aborted) {
          const batch = batches[next++];
          const texts = batch.map(n => {
            if (!originals.has(n)) originals.set(n, n.textContent);
            return originals.get(n);
          });
          const response = await fetch(API + '/api/translate-batch', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ texts, targetLang: code, sourceLang: 'en', siteKey: KEY }), signal
          });
          if (!response.ok) throw new Error('Translation unavailable');
          const data = await response.json();
          if (!Array.isArray(data.translations) || data.translations.length !== batch.length) throw new Error('Incomplete translation');
          if (signal.aborted) return;
          batch.forEach((n, j) => {
            const value = data.translations[j], original = originals.get(n);
            if (typeof value !== 'string') throw new Error('Incomplete translation');
            if (original.trim().length > 10) {
              meaningful++;
              if (value !== original) changed++;
            }
            n.textContent = value;
            translated.set(n, code);
          });
          completed += batch.length;
          status.textContent = 'Changing language… ' + Math.round(completed / orderedNodes.length * 100) + '%';
        }
      }
      await Promise.all(Array.from({ length: Math.min(4, batches.length) }, translateNext));
      if (signal.aborted) return;
      if (meaningful && !changed) throw new Error('Translation returned unchanged text');
      current = code; select.value = code; save(code);
      document.documentElement.lang = code;
      document.documentElement.dir = meta.rtl ? 'rtl' : 'ltr';
      status.textContent = automatic ? '' : 'Language changed.';
    } catch (err) {
      if (signal.aborted) return;
      controller.abort(); restore(); current = 'en'; busy(false);
      status.textContent = 'Translation is temporarily unavailable. Please try again.';
      select.value = current;
      if (current === 'en') save('en');
    } finally {
      if (!signal.aborted) {
        busy(false);
        if (current !== 'en' && observer) observer.observe(document.body, { childList: true, characterData: true, subtree: true });
      }
    }
  }
  saveButton.addEventListener('click', () => apply(select.value));
  reset.addEventListener('click', () => apply('en'));
  observer = new MutationObserver(records => {
    if (current === 'en' || records.every(r => bar.contains(r.target))) return;
    clearTimeout(debounce);
    debounce = setTimeout(() => apply(current, true), 500);
  });
  const saved = safeRead();
  select.value = languages.some(l => l.code === saved) ? saved : 'en';
  if (select.value !== 'en') apply(select.value, true);
})();
