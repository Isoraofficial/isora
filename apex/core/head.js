(function() {
 const ROOT = document.documentElement;
 
 const THEME_KEY = 'isora:theme';
 const FONT_KEY = 'isora:font-scale';
 const THEME_DEFAULT = 'dark';
 const FONT_DEFAULT = 1;
 const FONT_STEPS = [0.875, 0.9375, 1, 1.0625, 1.125];
 
 const get = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
 const set = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
 
 // -----------------------------------------------------------------
 // 1. INIT THEME + FONT SCALE
 // -----------------------------------------------------------------
 const savedTheme = get(THEME_KEY);
 ROOT.dataset.theme =
  (savedTheme === 'light' || savedTheme === 'dark') ? savedTheme : THEME_DEFAULT;
 
 let scale = parseFloat(get(FONT_KEY));
 if (!Number.isFinite(scale) || !FONT_STEPS.some(s => Math.abs(s - scale) < 1e-4)) {
  scale = FONT_DEFAULT;
 }
 ROOT.style.setProperty('--font-scale', String(scale));
 
 // -----------------------------------------------------------------
 // 2. CSS & FONT 
 // -----------------------------------------------------------------
 const HEAD_HTML = `
    <link rel="icon" type="image/svg+xml" href="/favicon.svg">
    <link rel="preload" href="/apex/vendor/fonts/atkinson.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="/apex/vendor/fonts/atkinson-italic.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="/apex/vendor/fonts/bricolage.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="/apex/vendor/fonts/audiowide.woff2" as="font" type="font/woff2" crossorigin>
  `;
 
 if (document.readyState === 'loading') {
  document.write(HEAD_HTML);
 } else {
  document.head.insertAdjacentHTML('beforeend', HEAD_HTML);
 }
 
 // -----------------------------------------------------------------
 // 3. GOOGLE ANALYTICS (GA4)
 // -----------------------------------------------------------------
 const GA_ID = 'G-4DYSRYY47J';
 const gtagScript = document.createElement('script');
 gtagScript.async = true;
 gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
 document.head.appendChild(gtagScript);
 
 window.dataLayer = window.dataLayer || [];
 window.gtag = function() { window.dataLayer.push(arguments); };
 window.gtag('js', new Date());
 window.gtag('config', GA_ID);
 
 // -----------------------------------------------------------------
 // 4. PUBLIC API
 // -----------------------------------------------------------------
 const api = {
  getTheme: () => ROOT.dataset.theme,
  
  setTheme(t) {
   if (t !== 'dark' && t !== 'light') return;
   ROOT.dataset.theme = t;
   set(THEME_KEY, t);
  },
  
  toggleTheme() {
   api.setTheme(ROOT.dataset.theme === 'light' ? 'dark' : 'light');
  },
  
  getFontScale() {
   return parseFloat(ROOT.style.getPropertyValue('--font-scale')) || scale;
  },
  
  setFontScale(v) {
   if (!Number.isFinite(v)) return;
   scale = v;
   ROOT.style.setProperty('--font-scale', String(v));
   set(FONT_KEY, String(v));
  },
  
  stepFont(dir) {
   const cur = api.getFontScale();
   let idx = FONT_STEPS.findIndex(s => Math.abs(s - cur) < 1e-4);
   if (idx === -1) idx = FONT_STEPS.indexOf(FONT_DEFAULT);
   idx = Math.max(0, Math.min(FONT_STEPS.length - 1, idx + dir));
   api.setFontScale(FONT_STEPS[idx]);
  },
  
  resetFont() { api.setFontScale(FONT_DEFAULT); },
  fontAtMin() { return api.getFontScale() <= FONT_STEPS[0] + 1e-4; },
  fontAtMax() { return api.getFontScale() >= FONT_STEPS[FONT_STEPS.length - 1] - 1e-4; },
 };
 
 window.Isora = api;
 
 // -----------------------------------------------------------------
 // 5. CROSS-TAB SYNC
 // -----------------------------------------------------------------
 window.addEventListener('storage', (e) => {
  if (e.key === THEME_KEY) {
   ROOT.dataset.theme =
    (e.newValue === 'light' || e.newValue === 'dark') ? e.newValue : THEME_DEFAULT;
  }
  if (e.key === FONT_KEY) {
   const v = parseFloat(e.newValue);
   if (Number.isFinite(v)) {
    scale = v;
    ROOT.style.setProperty('--font-scale', String(v));
   }
  }
 });
})();
