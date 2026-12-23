(function () {
  const ROOT = document.documentElement;
  const PREFS_KEY = 'isora:preferensi';
  const FAVICON = { href: '/favicon.svg', type: 'image/svg+xml' };

  // -----------------------------------------------------------------
  // 1. SCHEMA
  // -----------------------------------------------------------------
  const PREF_SCHEMA = [
    {
      id: 'theme',
      type: 'string',
      allowed: ['dark', 'light'],
      default: 'dark',
      apply: (v) => { ROOT.dataset.theme = v; },
    },
    {
      id: 'font-scale',
      type: 'number',
      allowed: [0.875, 0.9375, 1, 1.0625, 1.125],
      default: 1,
      apply: (v) => { ROOT.style.setProperty('--font-scale', String(v)); },
    },
  ];

  const SCHEMA_BY_ID = new Map(PREF_SCHEMA.map((s) => [s.id, s]));

  // -----------------------------------------------------------------
  // 2. STORAGE
  // -----------------------------------------------------------------
  const read  = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  const write = (k, v) => { try { localStorage.setItem(k, v); } catch {} };

  function isValid(spec, v) {
    if (spec.type === 'number') {
      const n = Number(v);
      return Number.isFinite(n) && spec.allowed.some((a) => Math.abs(a - n) < 1e-4);
    }
    return spec.allowed.includes(v);
  }

  function normalize(spec, v) {
    return isValid(spec, v) ? v : spec.default;
  }

  function parseStored(raw) {
    const map = new Map();
    if (!raw) return map;
    try {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) {
        for (const entry of arr) {
          if (entry && typeof entry.id === 'string') {
            map.set(entry.id, entry.value);
          }
        }
      }
    } catch {}
    return map;
  }

  // -----------------------------------------------------------------
  // 3. MIGRASI LEGACY
  // -----------------------------------------------------------------
  (function migrateLegacy() {
    if (read(PREFS_KEY) !== null) return;
    const legacy = new Map([
      ['theme',      read('isora:theme')],
      ['font-scale', read('isora:font-scale')],
    ]);
    if ([...legacy.values()].every((v) => v === null)) return;
    const arr = PREF_SCHEMA.map((spec) => ({
      id: spec.id,
      value: normalize(spec, legacy.get(spec.id)),
    }));
    write(PREFS_KEY, JSON.stringify(arr));
  })();

  // -----------------------------------------------------------------
  // 4. INIT STATE + APPLY
  // -----------------------------------------------------------------
  const state = new Map();
  {
    const stored = parseStored(read(PREFS_KEY));
    for (const spec of PREF_SCHEMA) {
      const value = normalize(spec, stored.get(spec.id));
      state.set(spec.id, value);
      spec.apply(value);
    }
  }

  function persist() {
    const arr = [];
    for (const spec of PREF_SCHEMA) {
      arr.push({ id: spec.id, value: state.get(spec.id) });
    }
    write(PREFS_KEY, JSON.stringify(arr));
  }

  // -----------------------------------------------------------------
  // 5. FAVICON
  // -----------------------------------------------------------------
  document.head.insertAdjacentHTML('beforeend',
    `<link rel="icon" type="${FAVICON.type}" href="${FAVICON.href}">`
  );

  // -----------------------------------------------------------------
  // 6. PUBLIC API
  // -----------------------------------------------------------------
  const prefs = {
    get(id) { return state.get(id); },

    set(id, value) {
      const spec = SCHEMA_BY_ID.get(id);
      if (!spec) return;
      const v = normalize(spec, value);
      if (v === state.get(id)) return;
      state.set(id, v);
      spec.apply(v);
      persist();
    },

    toggle(id) {
      const spec = SCHEMA_BY_ID.get(id);
      if (!spec || spec.type !== 'string' || spec.allowed.length !== 2) return;
      const cur = state.get(id);
      const next = spec.allowed.find((a) => a !== cur);
      if (next !== undefined) prefs.set(id, next);
    },

    step(id, dir) {
      const spec = SCHEMA_BY_ID.get(id);
      if (!spec || spec.type !== 'number') return;
      const cur = state.get(id);
      let idx = spec.allowed.findIndex((a) => Math.abs(a - cur) < 1e-4);
      if (idx === -1) idx = spec.allowed.indexOf(spec.default);
      idx = Math.max(0, Math.min(spec.allowed.length - 1, idx + dir));
      prefs.set(id, spec.allowed[idx]);
    },

    reset(id) {
      const spec = SCHEMA_BY_ID.get(id);
      if (!spec) return;
      prefs.set(id, spec.default);
    },

    atMin(id) {
      const spec = SCHEMA_BY_ID.get(id);
      if (!spec || spec.type !== 'number') return false;
      return state.get(id) <= spec.allowed[0] + 1e-4;
    },

    atMax(id) {
      const spec = SCHEMA_BY_ID.get(id);
      if (!spec || spec.type !== 'number') return false;
      return state.get(id) >= spec.allowed[spec.allowed.length - 1] - 1e-4;
    },

    all() { return Object.fromEntries(state); },
  };

  window.Isora = { prefs };

  // Compat shims
  Object.assign(window.Isora, {
    getTheme:      () => prefs.get('theme'),
    setTheme:      (v) => prefs.set('theme', v),
    toggleTheme:   () => prefs.toggle('theme'),
    getFontScale:  () => prefs.get('font-scale'),
    setFontScale:  (v) => prefs.set('font-scale', v),
    stepFont:      (d) => prefs.step('font-scale', d),
    resetFont:     () => prefs.reset('font-scale'),
    fontAtMin:     () => prefs.atMin('font-scale'),
    fontAtMax:     () => prefs.atMax('font-scale'),
  });

  // -----------------------------------------------------------------
  // 7. CROSS-TAB SYNC
  // -----------------------------------------------------------------
  window.addEventListener('storage', (e) => {
    if (e.key !== PREFS_KEY) return;
    const stored = parseStored(e.newValue);
    for (const spec of PREF_SCHEMA) {
      const value = normalize(spec, stored.get(spec.id));
      if (value === state.get(spec.id)) continue;
      state.set(spec.id, value);
      spec.apply(value);
    }
  });

  // -----------------------------------------------------------------
  // 8. GA4
  // -----------------------------------------------------------------
  const GA_ID = 'G-4DYSRYY47J';
  const gtagScript = document.createElement('script');
  gtagScript.async = true;
  gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(gtagScript);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);
})();
