(function () {
  'use strict';

  if (typeof data === 'undefined') return;

  const scriptTag = document.currentScript;

  if (scriptTag) {
    scriptTag.insertAdjacentHTML('beforebegin', `
      <div class="search-wrapper">
        <span class="icon-input-search"></span>
        <input type="search" id="application-search" class="search-input" placeholder="Cari penerapan..." autocomplete="off">
      </div>
      <div class="tag-scroll">
        <div class="tag-rows">
          <div class="tag-row" id="application-tag-row-1"></div>
          <div class="tag-row" id="application-tag-row-2"></div>
        </div>
      </div>
      <p class="list-count" id="application-count"></p>
      <div class="container-card" id="application-list"></div>
    `);
  }

  const listEl = document.getElementById('application-list');
  const searchEl = document.getElementById('application-search');
  const tagRow1El = document.getElementById('application-tag-row-1');
  const tagRow2El = document.getElementById('application-tag-row-2');
  const countEl = document.getElementById('application-count');

  if (!listEl || !searchEl || !tagRow1El || !tagRow2El) return;

  const tagRowsEl = tagRow1El.parentElement;
  const uniqueTags = [...new Set(data.flatMap(t => t.tag || []))].sort();
  const allTags = ['Semua', ...uniqueTags];

  const state = { category: 'Semua', query: '' };

  function stripHTML(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  }

  function renderTags() {
    const scrollEl = tagRow1El.closest('.tag-scroll');
    const savedScroll = scrollEl ? scrollEl.scrollLeft : 0;

    tagRow1El.innerHTML = '';
    tagRow2El.innerHTML = '';
    if (allTags.length === 0) return;

    const buttons = allTags.map(cat => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tag-btn' + (cat === state.category ? ' active' : '');
      btn.dataset.category = cat;
      btn.textContent = cat;
      return btn;
    });

    buttons.forEach(btn => tagRow1El.appendChild(btn));

    requestAnimationFrame(() => {
      const gap = 8;
      const widths = buttons.map(b => b.getBoundingClientRect().width);
      const totalWidth = widths.reduce((sum, w) => sum + w + gap, 0);

      let splitIndex = Math.ceil(buttons.length / 2);
      if (totalWidth > 0 && buttons.length > 1) {
        const half = totalWidth / 2;
        let acc = 0;
        for (let i = 0; i < buttons.length; i++) {
          acc += widths[i] + gap;
          if (acc >= half) {
            splitIndex = i + 1;
            break;
          }
        }
      }

      buttons.slice(splitIndex).forEach(btn => tagRow2El.appendChild(btn));

      if (scrollEl) scrollEl.scrollLeft = savedScroll;
    });
  }

  function filterData() {
    const q = state.query.trim().toLowerCase();

    return data.filter(t => {
      const matchCategory = state.category === 'Semua' || (t.tag && t.tag.includes(state.category));

      const matchQuery =
        !q ||
        (t.name && t.name.toLowerCase().includes(q)) ||
        (t.tag && t.tag.some(tag => tag.toLowerCase().includes(q))) ||
        (t.formula && stripHTML(t.formula).toLowerCase().includes(q)) ||
        (t.variables && t.variables.some(v =>
          stripHTML(v.symbol || '').toLowerCase().includes(q) ||
          stripHTML(v.meaning || '').toLowerCase().includes(q)
        )) ||
        (t.description && stripHTML(t.description).toLowerCase().includes(q)) ||
        (t.example && stripHTML(t.example).toLowerCase().includes(q));

      return matchCategory && matchQuery;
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
            <ul class="card-variabel-list">
              ${t.variables.map(v => `<li><span class="card-variabel-simbol">${v.symbol}</span> — ${v.meaning}</li>`).join('')}
            </ul>
          </div>
        `;
      }

      let exampleHTML = t.example ? `<p class="card-text"><strong style="color:var(--850)">Contoh:</strong> ${t.example}</p>` : '';

      article.innerHTML = `
        <h2 class="card-title">${t.name}</h2>
        ${formulaHTML}
        ${variablesHTML}
        <p class="card-text">${t.description || ''}</p>
        ${exampleHTML}
      `;
      
      frag.appendChild(article);
    });

    listEl.appendChild(frag);

    if (window.renderMathInElement) {
      renderMathInElement(listEl, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    }
  }

  tagRowsEl.addEventListener('click', e => {
    const btn = e.target.closest('.tag-btn');
    if (!btn) return;
    if (btn.dataset.category === state.category) return;

    state.category = btn.dataset.category;
    state.query = '';
    searchEl.value = '';

    renderTags();
    render(filterData());
  });

  let searchTimer;
  searchEl.addEventListener('input', e => {
    state.query = e.target.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => render(filterData()), 120);
  });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(renderTags, 200);
  });

  renderTags();
  render(filterData());

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(renderTags);
  }
})();