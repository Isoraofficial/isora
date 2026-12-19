(function() {
 function renderBranch() {
  const mainEl = document.querySelector('main');
  const listEl = document.getElementById('list-topik');
  if (!mainEl || !listEl) return;
  
  const { mapel: mapelId, kategori: kategoriId } = mainEl.dataset;
  
  if (!mapelId || !kategoriId) {
   listEl.innerHTML = '<p>Error: Atribut data-mapel atau data-kategori tidak ada.</p>';
   return;
  }
  
  if (typeof dataMapel === 'undefined') {
   listEl.innerHTML = '<p>Error: data mapel belum dimuat.</p>';
   return;
  }
  
  const mapelData = dataMapel;
  const kategoriData = mapelData?.data?.find(d => d.url === kategoriId);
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
 }
 
 if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderBranch);
 } else {
  renderBranch();
 }
})();
