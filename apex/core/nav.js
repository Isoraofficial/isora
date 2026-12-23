(function() {
 const script = document.currentScript;
 
 const NAV = {
  "404": { title: "Error", href: "/" },
  "dukungan-dan-donasi": { title: "Dukungan & Donasi" },
  "preferensi": { title: "Preferensi" },
  "tentang": { title: "Tentang Isora" },
  "syarat-dan-ketentuan": { title: "Syarat & Ketentuan" },
  "kebijakan-privasi": { title: "Kebijakan & Privasi" },
  "progres-materi": { title: "Peta Progres" },
  
  "game": {
   title: "Game",
   children: {
    "kuis": { title: "Kuis" },
   },
  },
  
  "materi": {
   title: "Materi",
   children: {
    "matematika": { title: "Matematika" },
    "fisika": { title: "Fisika" },
    "kimia": { title: "Kimia" },
    "biologi": { title: "Biologi" },
    "astrofisika": { title: "Astrofisika" },
    "informatika": { title: "Informatika" },
    "sains-kesehatan": { title: "Sains Kesehatan" },
    "psikologi": { title: "Psikologi" },
    "sosiologi": { title: "Sosiologi" },
    "sejarah": { title: "Sejarah" },
    "filsafat": { title: "Filsafat" },
    "akuntansi": { title: "Akuntansi" },
    "bahasa-inggris": { title: "Bahasa Inggris" },
   },
  },
 };
 
 // -----------------------------------------------------------------
 // Normalisasi path
 // -----------------------------------------------------------------
 let currentPath = location.pathname;
 if (currentPath.endsWith('/index.html')) currentPath = currentPath.slice(0, -10);
 else if (currentPath.endsWith('.html')) currentPath = currentPath.slice(0, -5);
 if (currentPath.length > 1 && currentPath.endsWith('/')) {
  currentPath = currentPath.slice(0, -1);
 }
 
 // -----------------------------------------------------------------
 // Resolve: title + href
 // -----------------------------------------------------------------
 function resolveNav(path) {
  const segs = path.split('/').filter(Boolean);
  let node = { children: NAV };
  let title = '';
  let href = '/';
  const acc = [];
  
  for (const seg of segs) {
   const child = node.children && node.children[seg];
   if (!child) break;
   acc.push(seg);
   node = child;
   if (node.title) {
    title = node.title;
    href = node.href || ('/' + acc.join('/') + '/');
   }
  }
  return { title, href };
 }
 
 const { title: navTitle, href: titleHref } = resolveNav(currentPath);
 const title = navTitle || document.title || "Isora";
 
 const parentPath =
  currentPath.slice(0, currentPath.lastIndexOf('/') + 1) || '/';
 const showBack = parentPath !== currentPath;
 
 const backBtnHTML = showBack ?
  `<a class="btn-back" href="${parentPath}">
         <svg class="icon-back"><use href="#icon-back"/></svg>
       </a>` :
  '';
 
 const nav = document.createElement('nav');
 nav.className = 'nav-page';
 nav.innerHTML = `
    ${backBtnHTML}
    <a class="title-nav" href="${titleHref}">${title}</a>
  `;
 
 if (script) script.replaceWith(nav);
})();
