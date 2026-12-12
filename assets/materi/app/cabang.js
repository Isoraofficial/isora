async function renderBranch() {
 const mainEl = document.querySelector('main');
 const listEl = document.getElementById('list-topik');
 
 if (!mainEl || !listEl) return;
 
 const mapelId = mainEl.dataset.mapel;
 const kategoriId = mainEl.dataset.kategori;
 
 if (!mapelId || !kategoriId) {
  listEl.innerHTML = '<p>Error: Atribut data-mapel atau data-kategori tidak ada.</p>';
  return;
 }
 
 try {
  const res = await fetch(`/assets/materi/data/${mapelId}.json`);
  if (!res.ok) throw new Error(`Gagal load data ${mapelId}`);
  
  const mapelData = await res.json();
  const kategoriData = mapelData.data.find(d => d.url === kategoriId);
  
  if (!kategoriData || !kategoriData.children) {
   listEl.innerHTML = '<p>Belum ada topik di kategori ini.</p>';
   return;
  }
  
  const branchIcon = `/assets/materi/icon/cabang/${mapelData.id}.svg`;
  
  listEl.innerHTML = kategoriData.children.map(item => `
   <a class="topic-menu" href="${item.url}.html">
    <svg class="svg-topic-menu">
     <use href="${branchIcon}#${item.icon}"></use>
    </svg>
    <span class="title-topic-menu title-topic-menu-second">${item.title}</span>
   </a>
  `).join('');
  
 } catch (err) {
  console.error(err);
  listEl.innerHTML = '<p>Gagal memuat data.</p>';
 }
}

document.addEventListener('DOMContentLoaded', renderBranch);