(function () {
  'use strict';

  if (typeof data === 'undefined') return;

  const scriptTag = document.currentScript;

  if (scriptTag) {
    scriptTag.insertAdjacentHTML('beforebegin', `
     <div class="search-wrapper">
      <svg class="icon-input-search">
      <use href="#icon-search"/>
      </svg>
      <input type="search" id="formula-search" class="search-input" placeholder="Cari rumus..." autocomplete="off">
     </div>
     <div class="tag-scroll">
      <div class="tag-rows">
       <div class="tag-row" id="formula-tag-row-1"></div>
       <div class="tag-row" id="formula-tag-row-2"></div>
      </div>
     </div>
     <p class="list-count" id="formula-count"></p>
     <div class="container-card" id="formula-list"></div>
   `);
  }

  const listEl = document.getElementById('formula-list');
  const searchEl = document.getElementById('formula-search');
  const tagRow1El = document.getElementById('formula-tag-row-1');
  const tagRow2El = document.getElementById('formula-tag-row-2');
  const countEl = document.getElementById('formula-count');

  if (!listEl || !searchEl || !tagRow1El || !tagRow2El) return;

  const tagRowsEl = tagRow1El.parentElement;
  const uniqueTags = [...new Set(data.flatMap(t => t.tag))].sort();
  const allTags = ['Semua', ...uniqueTags];

  const state = { category: 'Semua', query: '' };

  const KATEX_OPTIONS = {
    delimiters: [
      { left: '$$', right: '$$', display: true },
      { left: '$', right: '$', display: false }
    ],
    throwOnError: false
  };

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
          if (acc >= half) { splitIndex = i + 1; break; }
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
        t.name.toLowerCase().includes(q) ||
        (t.tag && t.tag.some(tag => tag.toLowerCase().includes(q))) ||
        stripHTML(t.formula || '').toLowerCase().includes(q) ||
        (t.variables || []).some(v =>
          stripHTML(v.symbol || '').toLowerCase().includes(q) ||
          stripHTML(v.meaning || '').toLowerCase().includes(q)
        ) ||
        stripHTML(t.description || '').toLowerCase().includes(q) ||
        stripHTML(t.example || '').toLowerCase().includes(q);

      return matchCategory && matchQuery;
    });
  }

  function buildCard(t) {
    const article = document.createElement('article');
    article.className = 'card';
    article.innerHTML = `
      <h2 class="card-title">${t.name}</h2>
      <div class="card-rumus">${t.formula}</div>
      <div class="card-box-variabel">
        <p class="card-label-variabel">Variabel</p>
        <ul class="card-variabel-list">
          ${(t.variables || []).map(v => `<li><span class="card-variabel-simbol">${v.symbol}</span> — ${v.meaning}</li>`).join('')}
        </ul>
      </div>
      <p class="card-text">${t.description}</p>
      <p class="card-text">
       <strong style="color:var(--850);">Contoh:</strong> ${t.example}</p>
    `;
    return article;
  }

  async function render(items) {
    listEl.innerHTML = '';

    if (countEl) {
      countEl.textContent = `Menampilkan ${items.length} rumus`;
    }

    if (items.length === 0) {
      listEl.innerHTML = '<p class="empty">Tidak ada rumus yang cocok.</p>';
      return;
    }

    const BATCH_SIZE = 15;

    for (let i = 0; i < items.length; i += BATCH_SIZE) {
      const batch = items.slice(i, i + BATCH_SIZE);
      const frag = document.createDocumentFragment();
      const newCards = [];

      batch.forEach(t => {
        const card = buildCard(t);
        frag.appendChild(card);
        newCards.push(card);
      });

      listEl.appendChild(frag);

      if (window.renderMathInElement) {
        newCards.forEach(card => {
          renderMathInElement(card, KATEX_OPTIONS);
        });
      }

      if (i + BATCH_SIZE < items.length) {
        await new Promise(r => requestAnimationFrame(() => setTimeout(r, 0)));
      }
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
    searchTimer = setTimeout(() => render(filterData()), 200);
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