(function() {
 const script = document.currentScript;
 
 const isLocalhost = location.hostname === 'localhost' || location.hostname === '127.0.0.1' || location.protocol === 'file:';
 const BASE = isLocalhost ? "" : "/isora";
 
 const NAV_TITLES = {
  [BASE]: "Beranda",
  [`${BASE}/donate`]: "Donasi",
  [`${BASE}/preferensi`]: "Preferensi",
  [`${BASE}/tentang`]: "Tentang",
  [`${BASE}/syarat-ketentuan`]: "Syarat & Ketentuan",
  
  [`${BASE}/matematika`]: "Matematika",
  [`${BASE}/fisika`]: "Fisika",
  [`${BASE}/kimia`]: "Kimia",
  [`${BASE}/biologi`]: "Biologi",
  [`${BASE}/astrofisika`]: "Astrofisika",
  [`${BASE}/informatika`]: "Informatika",
  [`${BASE}/sains-kesehatan`]: "Sains Kesehatan",
  [`${BASE}/psikologi`]: "Psikologi",
  [`${BASE}/sosiologi`]: "Sosiologi",
  [`${BASE}/sejarah`]: "Sejarah",
  [`${BASE}/filsafat`]: "Filsafat",
  [`${BASE}/akuntansi`]: "Akuntansi",
  [`${BASE}/bahasa-inggris`]: "Bahasa Inggris"
 };
 
 let currentPath = location.pathname;
 
 if (currentPath.endsWith('/index.html')) {
  currentPath = currentPath.slice(0, -10);
 } else if (currentPath.endsWith('.html')) {
  currentPath = currentPath.slice(0, -5);
 }
 
 if (currentPath.length > 1 && currentPath.endsWith('/')) {
  currentPath = currentPath.slice(0, -1);
 }
 
 if (currentPath === '/') {
  currentPath = '';
 }
 
 let title = "Beranda";
 let isRoot = currentPath === BASE;
 
 const sortedKeys = Object.keys(NAV_TITLES).sort((a, b) => b.length - a.length);
 
 for (const pathKey of sortedKeys) {
  if (currentPath === pathKey || (pathKey && currentPath.startsWith(pathKey + '/'))) {
   title = NAV_TITLES[pathKey];
   if (pathKey === BASE) isRoot = true;
   break;
  }
 }
 
 const backBtnHTML = isRoot ? '' : `
  <a class="btn-back" href="../">
   <svg class="icon-back" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
  </a>`;
 
 const nav = document.createElement('nav');
 nav.className = "nav-page";
 nav.innerHTML = `
  ${backBtnHTML}
  <div class="title-nav">${title}</div>`;
 
 if (script && script.parentNode) {
  script.parentNode.insertBefore(nav, script);
 }
})();