(function() {
 const script = document.currentScript;
 
 const NAV_TITLES = {
  "/404": "Error",
  "/dukungan-dan-donasi": "Dukungan & Donasi",
  "/preferensi": "Preferensi",
  "/tentang-kami": "Tentang Kami",
  "/syarat-dan-ketentuan": "Syarat & Ketentuan",
  "/kebijakan-privasi": "Kebijakan & Privasi",
  
  "/game": "Game",
  "/game/kuis": "Kuis",
  "/materi": "Materi",
  
  "/materi/matematika": "Matematika",
  "/materi/fisika": "Fisika",
  "/materi/kimia": "Kimia",
  "/materi/biologi": "Biologi",
  "/materi/astrofisika": "Astrofisika",
  "/materi/informatika": "Informatika",
  "/materi/sains-kesehatan": "Sains Kesehatan",
  "/materi/psikologi": "Psikologi",
  "/materi/sosiologi": "Sosiologi",
  "/materi/sejarah": "Sejarah",
  "/materi/filsafat": "Filsafat",
  "/materi/akuntansi": "Akuntansi",
  "/materi/bahasa-inggris": "Bahasa Inggris"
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
 
 let title = "";
 
 const sortedKeys = Object.keys(NAV_TITLES).sort((a, b) => b.length - a.length);
 
 for (const pathKey of sortedKeys) {
  if (currentPath === pathKey || currentPath.startsWith(pathKey + '/')) {
   title = NAV_TITLES[pathKey];
   break;
  }
 }
 
 const parentPath = currentPath.slice(0, currentPath.lastIndexOf('/') + 1) || '/';
 
 const backBtnHTML = `
  <a class="btn-back" href="${parentPath}">
   <svg class="icon-back" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
  </a>`;
 
 const nav = document.createElement('nav');
 nav.className = "nav-page";
 nav.innerHTML = `
  ${backBtnHTML}
  <a class="title-nav" href="${parentPath}">${title}</a>`;
 
 if (script && script.parentNode) {
  script.parentNode.insertBefore(nav, script);
 }
})();
