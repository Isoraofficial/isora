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
      <svg class="svg-topic-arrow" aria-hidden="true">
        <use href="#icon-chevron-right"/>
      </svg>
    </a>
  `).join('');
})();