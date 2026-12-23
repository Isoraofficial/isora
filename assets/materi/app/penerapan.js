(function () { 'use strict';

if (typeof data === 'undefined') return;

const scriptTag = document.currentScript;

if (scriptTag) {
 scriptTag.insertAdjacentHTML('beforebegin', `
  <div class="search-wrapper">
   <svg class="icon-input-search">
   <use href="#icon-search"/>
   </svg>
   <input type="search" id="application-search" class="search-input" placeholder="Cari penerapan..." autocomplete="off">
  </div>
  <p class="list-count" id="application-count"></p>
  <div class="container-card" id="application-list"></div>`);
}

const listEl = document.getElementById('application-list');
const searchEl = document.getElementById('application-search');
const countEl = document.getElementById('application-count');

if (!listEl || !searchEl) return;

const state = { query: '' };

function stripHTML(html) {
 const tmp = document.createElement('div');
 tmp.innerHTML = html;
 return tmp.textContent || tmp.innerText || '';
}

function filterData() {
 const q = state.query.trim().toLowerCase();

 return data.filter(t => {
  const matchQuery = !q || (t.name && t.name.toLowerCase().includes(q)) || (t.tag && t.tag.some(tag => tag.toLowerCase().includes(q))) || (t.formula && stripHTML(t.formula).toLowerCase().includes(q)) || (t.variables && t.variables.some(v => stripHTML(v.symbol || '').toLowerCase().includes(q) || stripHTML(v.meaning || '').toLowerCase().includes(q) )) || (t.description && stripHTML(t.description).toLowerCase().includes(q)) || (t.example && stripHTML(t.example).toLowerCase().includes(q));

  return matchQuery;
 });
}

function render(items) {
 listEl.innerHTML = '';

 if (countEl) {
  countEl.textContent = `Menampilkan ${items.length} penerapan`;
 }

 if (items.length === 0) {
  listEl.innerHTML = '<p class="empty">Tidak ada penerapan yang cocok.</p>';
   return;
 }
 
 const frag = document.createDocumentFragment();

 items.forEach(t => {
  const article = document.createElement('article');
  article.className = 'card';

  let formulaHTML = t.formula ? `<div class="card-rumus">${t.formula}</div>` : '';
      
  let variablesHTML = '';
  if (t.variables && t.variables.length > 0) {
   variablesHTML = `
    <div class="card-box-variabel">
     <p class="card-label-variabel">Variabel</p>
     <ul class="card-variabel-list">${t.variables.map(v => `<li><span class="card-variabel-simbol">${v.symbol}</span> — ${v.meaning}</li>`).join('')}
     </ul>
    </div>`;
  }

 let exampleHTML = t.example ? `<p class="card-text"><strong style="color:var(--850)">Contoh:</strong> ${t.example}</p>` : '';

 article.innerHTML = `
  <h2 class="card-title">${t.name}</h2>
  ${formulaHTML} ${variablesHTML}
  <p class="card-text">${t.description || ''}</p>
  ${exampleHTML}`;
      
  frag.appendChild(article);
 });

listEl.appendChild(frag);

 if (window.renderMathInElement) {
  renderMathInElement(listEl, {
   delimiters: [
    { left: '$$', right: '$$', display: true },
    { left: '$', right: '$', display: false }
   ], throwOnError: false
  });
 }
}

 let searchTimer;
 searchEl.addEventListener('input', e => {
  state.query = e.target.value;
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => render(filterData()), 120);
 });

  render(filterData());
})();