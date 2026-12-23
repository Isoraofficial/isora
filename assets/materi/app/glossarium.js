(function() {
 'use strict';
 
 const scriptTag = document.currentScript;
 
 if (scriptTag) {
  scriptTag.insertAdjacentHTML('beforebegin', `
      <div class="search-wrapper">
        <svg class="icon-input-search">
        <use href="#icon-search">
       </svg>
        <input type="search" id="search" class="search-input" placeholder="Cari istilah..." autocomplete="off">
      </div>
      <p class="list-count" id="istilah-count"></p>
      <div class="container-card" id="glossary-container"></div>
    `);
 }
 
 const listEl = document.getElementById('glossary-container');
 const searchEl = document.getElementById('search');
 const countEl = document.getElementById('istilah-count');
 
 if (!listEl) return;
 
 const KATEX_OPTS = {
  delimiters: [
   { left: '$$', right: '$$', display: true },
   { left: '$', right: '$', display: false }
  ],
  throwOnError: false
 };
 
 let mathFrame = null;
 
 function renderMath() {
  if (!window.renderMathInElement) return;
  renderMathInElement(listEl, KATEX_OPTS);
 }
 
 function scheduleMathRender() {
  if (mathFrame) cancelAnimationFrame(mathFrame);
  mathFrame = requestAnimationFrame(() => {
   mathFrame = null;
   renderMath();
  });
 }
 
 function buildCard(item) {
  const article = document.createElement('article');
  article.className = 'card';
  article.innerHTML = `
      <h2 class="card-title">${item.name}</h2>
      <p class="card-text card-note">❝ ${item.definition} ❞</p>
      <p class="card-text">${item.description}</p>`;
  return article;
 }
 
 function render(items) {
  try {
   listEl.innerHTML = '';
   
   if (countEl) {
    countEl.textContent = `Menampilkan ${items.length} istilah`;
   }
   
   if (items.length === 0) {
    listEl.innerHTML = '<p class="empty">Tidak ada istilah yang cocok.</p>';
    return;
   }
   
   const fragment = document.createDocumentFragment();
   for (const item of items) {
    fragment.appendChild(buildCard(item));
   }
   listEl.appendChild(fragment);
   
   scheduleMathRender();
   
  } catch (err) {
   console.error('Render error:', err);
  }
 }
 
 function filterData(query) {
  if (typeof data === 'undefined') return [];
  const q = query.toLowerCase().trim();
  if (!q) return data;
  return data.filter(item =>
   item.name.toLowerCase().includes(q) ||
   item.definition.toLowerCase().includes(q) ||
   item.description.toLowerCase().includes(q)
  );
 }
 
 if (searchEl) {
  searchEl.addEventListener('input', (e) => {
   render(filterData(e.target.value));
  });
 }
 
 if (typeof data !== 'undefined') {
  render(data);
 }
})();


