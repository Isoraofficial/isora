(async function() {
 'use strict';

 const mainEl = document.querySelector('main');
 const listEl = document.getElementById('list-topik');
 
 if (!mainEl || !listEl) return;

 const mapelId = mainEl.dataset.mapel;
 const kategoriUrl = mainEl.dataset.kategori;

 if (!mapelId || !kategoriUrl) {
  listEl.innerHTML = '<p>Error: Atribut data tidak lengkap.</p>';
  return;
 }

 try {
  const res = await fetch(`/assets/data/${mapelId}.json`);
  if (!res.ok) throw new Error('Gagal load JSON');

  const mapelData = await res.json();
  const kategoriData = mapelData.data.find(d => d.url === kategoriUrl);

  if (!kategoriData || !kategoriData.children) {
   listEl.innerHTML = '<p>Data tabel tidak ditemukan.</p>';
   return;
  }

  const listItems = kategoriData.children;
  const baseIconPath = mapelData.path_icon.split('/menu-')[0];
  const iconFile = `menu-${kategoriUrl}.svg`;

  listEl.innerHTML = listItems.map(item => `
   <a class="topic-menu" href="${item.url}.html">
    <svg class="svg-topic-menu">
     <use href="${baseIconPath}/${iconFile}#${item.icon}"></use>
    </svg>
    <div class="title-topic-menu">${item.title}</div>
   </a>`).join('');

 } catch (err) {
  console.error(err);
  listEl.innerHTML = '<p>Gagal memuat data.</p>';
 }
})();
