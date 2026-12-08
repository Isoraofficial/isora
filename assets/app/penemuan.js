(function() {
 'use strict';
 
 if (typeof data === 'undefined') return;
 
 const scriptTag = document.currentScript;
 
 if (scriptTag) {
  scriptTag.insertAdjacentHTML('beforebegin', `
   <div class="search-wrapper">
    <span class="icon-input-search"></span>
    <input type="search" class="search-input" id="discovery-search" placeholder="Cari penemuan..." autocomplete="off">
   </div>
   <section class="container-card" id="discovery-list"></section>
    `);
 }
 
 const listEl = document.getElementById('discovery-list');
 const searchEl = document.getElementById('discovery-search');
 
 if (!listEl || !searchEl) return;
 
 function render(items) {
  listEl.innerHTML = '';
  
  if (items.length === 0) {
   listEl.innerHTML = '<p class="empty">Tidak ada hasil.</p>';
   return;
  }
  
  items.forEach(p => {
   const card = document.createElement('article');
   card.className = 'card';
   card.innerHTML = `
        <h2 class="card-title">${p.title}</h2>
        <div class="spacer-ss"></div>
        <div class="box-tag-chip">
          ${(p.tag || []).map(t => `<span class="tag-chip">${t}</span>`).join('')}
        </div>
        <div class="card-box-item">
          <p class="card-subtext">Ringkasan</p>
          <p class="card-text">${p.summary}</p>
        </div>
        <div class="card-box-item">
          <p class="card-subtext">Dampak / Kegunaan</p>
          <ul class="card-list">${(p.impacts || []).map(k => `<li>${k}</li>`).join('')}</ul>
        </div>
        <div class="card-box-item">
          <p class="card-subtext">Fakta Unik</p>
          <ul class="card-list">${(p.facts || []).map(s => `<li>${s}</li>`).join('')}</ul>
        </div>
        <p class="text-meta">${p.year}</p>
      `;
   
   listEl.appendChild(card);
  });
  
  if (window.renderMathInElement) {
   renderMathInElement(listEl, {
    delimiters: [
     { left: '$$', right: '$$', display: true },
     { left: '$', right: '$', display: false }
    ],
    throwOnError: false,
    ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code']
   });
  }
 }
 
 function filterData(query) {
  const q = query.toLowerCase().trim();
  if (!q) return data;
  return data.filter(p => p.title.toLowerCase().includes(q));
 }
 
 searchEl.addEventListener('input', e => {
  render(filterData(e.target.value));
 });
 
 render(data);
})();