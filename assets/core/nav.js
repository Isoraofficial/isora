(function() {
  const script = document.currentScript;

  const NAV_TITLES = {
    "/": "Beranda",
    "/donate": "Donasi",
    "/preferensi": "Preferensi",
    "/tentang": "Tentang",
    "/syarat-ketentuan": "Syarat & Ketentuan",

    "/matematika": "Matematika",
    "/fisika": "Fisika",
    "/kimia": "Kimia",
    "/biologi": "Biologi",
    "/astrofisika": "Astrofisika",
    "/informatika": "Informatika",
    "/sains-kesehatan": "Sains Kesehatan",
    "/psikologi": "Psikologi",
    "/sosiologi": "Sosiologi",
    "/sejarah": "Sejarah",
    "/filsafat": "Filsafat",
    "/akuntansi": "Akuntansi",
    "/bahasa-inggris": "Bahasa Inggris"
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

  if (currentPath === '') {
    currentPath = '/';
  }

  let title = "Beranda";
  let isRoot = currentPath === '/';

  const sortedKeys = Object.keys(NAV_TITLES).sort((a, b) => b.length - a.length);

  for (const pathKey of sortedKeys) {
    if (currentPath === pathKey || (pathKey !== '/' && currentPath.startsWith(pathKey + '/'))) {
      title = NAV_TITLES[pathKey];
      if (pathKey === '/') isRoot = true;
      break;
    }
  }

  const parentPath = currentPath.slice(0, currentPath.lastIndexOf('/') + 1) || '/';

  const backBtnHTML = isRoot ? '' : `
  <a class="btn-back" href="${parentPath}">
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
