(function() {
 'use strict';
 
 const scriptTag = document.currentScript;
 
 if (scriptTag) {
  scriptTag.insertAdjacentHTML('beforebegin', `
      <div class="search-wrapper">
        <svg class="icon-input-search">
        <use href="#icon-search"/>
        </svg>
        <input type="search" id="searchInput" class="search-input" placeholder="Cari materi..." autocomplete="off">
      </div>
      <div class="tag-scroll">
        <div class="tag-row" id="tagRow"></div>
      </div>
      <p class="list-count" id="materialCount"></p>
      <div class="container-card" id="materialList"></div>
    `);
 }
 
 const mainEl = document.querySelector('main');
 const mapelId = mainEl.dataset.mapel;
 const kategoriUrl = mainEl.dataset.kategori;
 
 const searchInput = document.getElementById('searchInput');
 const tagRowEl = document.getElementById('tagRow');
 const materialList = document.getElementById('materialList');
 const materialCount = document.getElementById('materialCount');
 
 if (!mapelId || !kategoriUrl) {
  materialList.innerHTML = '<p class="empty">Data mapel atau kategori tidak ada di HTML.</p>';
  return;
 }
 
 if (typeof dataMapel === 'undefined') {
  materialList.innerHTML = '<p class="empty">Data mapel belum dimuat.</p>';
  return;
 }
 
 if (dataMapel.id && dataMapel.id !== mapelId) {
  materialList.innerHTML = `<p class="empty">Data mapel tidak cocok (${dataMapel.id} ≠ ${mapelId}).</p>`;
  return;
 }
 
 const dataArray = Array.isArray(dataMapel) ? dataMapel : (dataMapel.data || []);
 const kategoriData = dataArray.find(d => d.url === kategoriUrl);
 
 if (!kategoriData || !kategoriData.children) {
  materialList.innerHTML = '<p class="empty">Data kategori tidak ditemukan.</p>';
  return;
 }
 
 const data = kategoriData.children;
 const uniqueTags = [...new Set(data.flatMap(item => item.tag || []))].sort();
 const allTags = ['Semua', ...uniqueTags];
 
 const state = { category: 'Semua', query: '' };
 
 function renderTags() {
  tagRowEl.innerHTML = allTags.map(cat => `
      <button type="button" class="tag-btn${cat === state.category ? ' active' : ''}" data-category="${cat}">${cat}</button>
    `).join('');
 }
 
 function filterData() {
  const q = state.query.trim().toLowerCase();
  
  return data.filter(item => {
   const tagList = item.tag || [];
   const matchCategory = state.category === 'Semua' || tagList.includes(state.category);
   const matchQuery = !q ||
    (item.title || '').toLowerCase().includes(q) ||
    (item.desc || '').toLowerCase().includes(q) ||
    tagList.some(t => t.toLowerCase().includes(q));
   return matchCategory && matchQuery;
  });
 }
 
 function renderMaterials() {
  const items = filterData();
  materialList.innerHTML = '';
  materialCount.textContent = `Menampilkan ${items.length} materi`;
  
  if (items.length === 0) {
   materialList.innerHTML = '<p class="empty">Tidak ada materi yang cocok.</p>';
   return;
  }
  
  const frag = document.createDocumentFragment();
  
  items.forEach(item => {
   const link = document.createElement('a');
   link.className = 'card';
   link.href = item.url + '.html';
   link.innerHTML = `
        <h3 class="card-title">${item.title}</h3>
        <p class="card-text">${item.desc || ''}</p>
        <div class="box-tag-chip">${(item.tag || []).map(t => `<span class="tag-chip">${t}</span>`).join('')}</div>
      `;
   frag.appendChild(link);
  });
  
  materialList.appendChild(frag);
 }
 
 tagRowEl.addEventListener('click', e => {
  const btn = e.target.closest('.tag-btn');
  if (!btn) return;
  if (btn.dataset.category === state.category) return;
  
  state.category = btn.dataset.category;
  state.query = '';
  searchInput.value = '';
  
  renderTags();
  renderMaterials();
 });
 
 let searchTimer;
 searchInput.addEventListener('input', e => {
  state.query = e.target.value;
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => renderMaterials(), 120);
 });
 
 renderTags();
 renderMaterials();
})();