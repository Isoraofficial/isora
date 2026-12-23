  (function() {
    'use strict';

    if (typeof data === 'undefined') return;

    const scriptTag = document.currentScript;

    if (scriptTag) {
      scriptTag.insertAdjacentHTML('beforebegin', `
        <div class="search-wrapper">
          <svg class="icon-input-search">
          <use href="#icon-search"/>
          </svg>
          <input type="search" class="search-input" id="discovery-search" placeholder="Cari penemuan..." autocomplete="off">
        </div>
        <p class="list-count" id="discovery-count"></p>
        <section class="container-card" id="discovery-list"></section>
      `);
    }

    const listEl = document.getElementById('discovery-list');
    const searchEl = document.getElementById('discovery-search');
    const countEl = document.getElementById('discovery-count');

    if (!listEl || !searchEl) return;

    const KATEX_OPTS = {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false,
      ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code']
    };

    let mathFrame = null;

    function scheduleMathRender() {
      if (mathFrame) cancelAnimationFrame(mathFrame);
      mathFrame = requestAnimationFrame(() => {
        mathFrame = null;
        if (window.renderMathInElement) {
          renderMathInElement(listEl, KATEX_OPTS);
        }
      });
    }

    function render(items) {
      listEl.innerHTML = '';

      if (countEl) {
        countEl.textContent = `Menampilkan ${items.length} penemuan`;
      }

      if (items.length === 0) {
        listEl.innerHTML = '<p class="empty">Tidak ada hasil.</p>';
        return;
      }

      const fragment = document.createDocumentFragment();

      items.forEach(p => {
        const card = document.createElement('article');
        card.className = 'card';
        card.innerHTML = `
          <h2 class="card-title">${p.title}</h2>
          <div class="spacer-12"></div>
          <div class="box-tag-chip">
            ${(p.tag || []).map(t => `<span class="tag-chip">${t}</span>`).join('')}
          </div>
          <div class="spacer-4"></div>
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

        fragment.appendChild(card);
      });

      listEl.appendChild(fragment);
      scheduleMathRender();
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
