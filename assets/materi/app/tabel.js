(function() {
 'use strict';
 
 const mainEl = document.querySelector('main');
 const listEl = document.getElementById('list-topik');
 
 if (!mainEl || !listEl) return;
 
 const { mapel: mapelId, kategori: kategoriUrl } = mainEl.dataset;
 
 if (!kategoriUrl) {
  listEl.innerHTML = '<p>Error: Atribut data kategori tidak ada.</p>';
  return;
 }
 
 if (typeof dataMapel === 'undefined') {
  listEl.innerHTML = '<p>Data mapel belum dimuat.</p>';
  return;
 }
 
 if (mapelId && dataMapel.id && dataMapel.id !== mapelId) {
  listEl.innerHTML = `<p>Data mapel tidak cocok (${dataMapel.id} ≠ ${mapelId}).</p>`;
  return;
 }
 
 const dataArray = Array.isArray(dataMapel) ? dataMapel : (dataMapel.data || []);
 const kategoriData = dataArray.find(d => d.url === kategoriUrl);
 const children = kategoriData?.children;
 
 if (!children?.length) {
  listEl.innerHTML = '<p>Belum ada topik di kategori ini.</p>';
  return;
 }
 
 listEl.innerHTML = children.map(item => `
    <a class="topic-menu-second" href="${item.url}.html">
      <span class="title-topic-menu title-topic-menu-second">${item.title}</span>
      <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" class="svg-topic-arrow" aria-hidden="true">
        <path fill-rule="evenodd" d="M6.969 2.469a.75.75 0 0 1 1.062 0l9 9a.75.75 0 0 1 0 1.062l-9 9a.75.75 0 0 1-1.062-1.062L15.44 12 6.969 3.531a.75.75 0 0 1 0-1.062" stroke-width="1.5"/>
      </svg>
    </a>
  `).join('');
})();
