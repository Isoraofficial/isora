(function() {
 'use strict';
 
 const scriptTag = document.currentScript;
 
 if (scriptTag) {
  scriptTag.insertAdjacentHTML('beforebegin', `
   <div class="search-wrapper">
    <span class="icon-input-search"></span>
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
 
 function render(items) {
  try {
   listEl.innerHTML = '';
   
   if (countEl) countEl.textContent = `Menampilkan ${items.length} istilah`;
   
   if (items.length === 0) {
    listEl.innerHTML = '<p class="empty">Tidak ada istilah yang cocok.</p>';
    return;
   }
   
   items.forEach(t => {
    const article = document.createElement('article');
    article.className = 'card';
    article.innerHTML = `
          <h2 class="card-title">${t.name}</h2>
          <p class="card-text card-note">❝ ${t.definition} ❞</p>
          <p class="card-text">${t.description}</p>`;
    listEl.appendChild(article);
   });
   
   if (window.renderMathInElement) {
    renderMathInElement(listEl, {
     delimiters: [
      { left: '$$', right: '$$', display: true },
      { left: '$', right: '$', display: false }
     ],
     throwOnError: false
    });
   }
   
  } catch (err) {
   console.error("Render error:", err);
  }
 }
 
 function filterData(query) {
  if (typeof data === 'undefined') return [];
  const q = query.toLowerCase().trim();
  if (!q) return data;
  return data.filter(t =>
   t.name.toLowerCase().includes(q) ||
   t.definition.toLowerCase().includes(q) ||
   t.description.toLowerCase().includes(q)
  );
 }
 
 if (searchEl) {
  searchEl.addEventListener('input', e => render(filterData(e.target.value)));
 }
 
 if (typeof data !== 'undefined') {
  render(data);
 }
})();