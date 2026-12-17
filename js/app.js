/* RYTHMOS · demo navegable (v2: reservas, clases, asistencias y pagos)
   Cada pantalla se registra con RX.screen(id, def) y se dibuja según el hash (#/id).
   def = {
     layout: 'phone' | 'desk' | 'adaptive',  // adaptive = panel admin: barra lateral en la compu, pestañas abajo en el celu
     tab:  pestaña del socio ('clases'|'reservas'|'pagos')
     adminTab: sección del admin ('resumen'|'clases'|'asistencias'|'pagos')
     init(), render(s), actions{}, overlay(s), mount()
   }
   data-act="nombre" → actions[nombre](s, el, ev) y redibuja (salvo que devuelva false).
   data-model="k" guarda el valor del campo en s[k]. */
window.RX = (function () {
  const screens = {};
  const state = {};
  let timers = [];
  let toastMsg = '';
  let toastTimer = null;

  const IMG = {
    wordmark: 'img/wordmark.png',
    fauno: 'img/fauno-blanco.png',
    faunoTerra: 'img/fauno-terracota.png',
    faunoCrema: 'img/fauno-crema.png'
  };
  const MAPS = {
    oeste: 'https://maps.app.goo.gl/6qLAdXxPgapAZYhC6',
    este: 'https://maps.app.goo.gl/QDthVYmgKYo2cRmQ8',
    oesteNombre: 'Punto Oeste',
    esteNombre: 'Punto Este'
  };
  const C = { accent: '#D9774E', crema: '#F4E4D2', ink: '#04132A', ok: '#5FD49A', warn: '#F2C46B', bad: '#FF8A7A' };

  const svg = (d, size, sw) => `<svg width="${size || 22}" height="${size || 22}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw || 2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    home: '<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"></path>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"></rect><path d="M16 3v4M8 3v4M3 10h18"></path>',
    ticket: '<path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v8a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2z"></path><path d="m9 12 2 2 4-4"></path>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"></rect><path d="M2 10h20"></path>',
    users: '<circle cx="9" cy="8" r="3.5"></circle><path d="M2.5 20c.8-3.5 3.3-5.5 6.5-5.5s5.7 2 6.5 5.5"></path><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c2 .7 3.2 2.5 3.6 5.2"></path>',
    check: '<rect x="3" y="3" width="18" height="18" rx="2"></rect><path d="m8 12 3 3 5-6"></path>',
    tick: '<path d="M5 12.5 10 17 19 7"></path>',
    x: '<path d="M6 6l12 12M18 6 6 18"></path>',
    grid: '<rect x="3" y="3" width="7" height="9" rx="1.5"></rect><rect x="14" y="3" width="7" height="5" rx="1.5"></rect><rect x="14" y="12" width="7" height="9" rx="1.5"></rect><rect x="3" y="16" width="7" height="5" rx="1.5"></rect>',
    back: '<path d="M15 18l-6-6 6-6"></path>',
    chev: '<path d="M9 6l6 6-6 6"></path>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"></path><circle cx="12" cy="10" r="2.5"></circle>',
    clock: '<circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5"></path><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"></path>',
    ext: '<path d="M14 4h6v6M20 4l-9 9"></path><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"></path>',
    plus: '<path d="M12 5v14M5 12h14"></path>',
    wa: '<path d="M4 20l1.3-4A8 8 0 1 1 8.4 19z"></path>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"></path><circle cx="12" cy="12" r="3"></circle>',
    file: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"></path><path d="M14 3v5h5M9 13h6M9 17h4"></path>',
    swap: '<path d="M7 7h13l-4-4M17 17H4l4 4"></path>',
    userplus: '<circle cx="9" cy="8" r="3.5"></circle><path d="M2.5 20c.8-3.5 3.3-5.5 6.5-5.5s5.7 2 6.5 5.5"></path><path d="M19 8v6M16 11h6"></path>',
    share: '<circle cx="18" cy="5" r="2.5"></circle><circle cx="6" cy="12" r="2.5"></circle><circle cx="18" cy="19" r="2.5"></circle><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"></path>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"></rect><path d="M5 15V5a1 1 0 0 1 1-1h10"></path>',
    mountain: '<path d="m3 20 6-11 4 6 3-4 5 9z"></path>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"></path>'
  };
  const icon = (name, size, sw) => svg(ICON[name] || '', size, sw);

  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const each = (list, fn) => (list || []).map(fn).join('');

  const logo = (h) => {
    h = h || 13;
    return `<span class="rx-logo" style="display:flex;align-items:center;gap:${Math.round(h * 0.75)}px"><img src="${IMG.fauno}" alt="" style="height:${Math.round(h * 2.3)}px;width:auto"><img src="${IMG.wordmark}" alt="RYTHMOS" style="height:${h}px;width:auto"></span>`;
  };

  const SOCIO_TABS = [
    ['clases', '#/clases', 'calendar', 'Clases'],
    ['reservas', '#/reservas', 'ticket', 'Mis reservas'],
    ['pagos', '#/pagos', 'card', 'Pagos']
  ];
  const ADMIN = [
    ['resumen', '#/admin', 'grid', 'Resumen'],
    ['clases', '#/admin/clases', 'calendar', 'Clases'],
    ['asistencias', '#/admin/asistencias', 'check', 'Asistencias'],
    ['pagos', '#/admin/pagos', 'card', 'Pagos'],
    ['pruebas', '#/admin/pruebas', 'userplus', 'Clases de prueba', 'Pruebas']
  ];

  const tabBar = (items, active, label, badges) => `<nav class="rx-tabs" aria-label="${label}" style="grid-template-columns:repeat(${items.length},minmax(0,1fr))">${each(items, ([id, href, ic, txt, short]) =>
    `<a href="${href}" ${id === active ? 'aria-current="page" class="on"' : ''}><span style="position:relative">${icon(ic)}${badges && badges[id] ? `<span class="rx-dot">${badges[id]}</span>` : ''}</span>${short || txt}</a>`)}</nav>`;

  const sidebar = (active, badges) => `<aside class="rx-side" aria-label="Menú del panel">
    <div class="rx-side-head">${logo(12)}<span class="rx-admin-chip">ADMIN</span></div>
    <nav aria-label="Secciones del panel" class="rx-side-nav">${each(ADMIN, ([id, href, ic, txt]) =>
      `<a href="${href}" ${id === active ? 'aria-current="page" class="on"' : ''}>${icon(ic, 18)}<span style="flex:1">${txt}</span>${badges && badges[id] ? `<span class="rx-count">${badges[id]}</span>` : ''}</a>`)}</nav>
    <div class="rx-side-foot">
      <div style="display:flex;align-items:center;gap:10px"><span class="rx-av">MK</span><span style="font-size:13.5px;font-weight:600">Marki · Admin</span></div>
      <a href="#/clases" style="display:flex;align-items:center;gap:8px;font-size:13px;color:${C.accent}">${icon('swap', 16)}Ver como socio</a>
      <a href="#/demo" style="font-size:12.5px;color:#93A6C6">Volver al inicio de la demo</a>
    </div>
  </aside>`;

  const isWide = () => window.innerWidth >= 760;

  function currentId() {
    const h = location.hash.replace(/^#\/?/, '').split('?')[0];
    return h || 'intro';
  }

  let lastWide = isWide();
  function render() {
    timers.forEach(clearTimeout); timers = [];
    const id = currentId();
    const key = screens[id] ? id : 'demo';
    const def = screens[key];
    if (!state[key]) state[key] = def.init ? def.init() : {};
    const s = state[key];
    const app = document.getElementById('app');
    const sc0 = document.querySelector('.rx-scroll');
    const prevScroll = app.dataset.screen === key ? ((sc0 && sc0.scrollTop) || window.scrollY) : 0;
    const sameScreen = app.dataset.screen === key;
    app.dataset.screen = key;
    let layout = def.layout || 'phone';
    if (layout === 'adaptive') layout = isWide() ? 'desk' : 'phone';
    document.body.dataset.layout = layout;
    const badges = RX.badges ? RX.badges() : {};
    const toast = toastMsg ? `<div class="rx-toast" role="status">${icon('tick', 18, 2.6)}<span>${toastMsg}</span></div>` : '';
    const ov = def.overlay ? def.overlay(s) || '' : '';
    const still = sameScreen && document.querySelector('.rx-ov') ? ' still' : '';
    let html;
    if (layout === 'desk') {
      html = `<div class="rx-desk">${sidebar(def.adminTab, badges)}<main class="rx-main rx-scroll">${def.render(s)}</main>${ov ? `<div class="rx-ov rx-ov-desk${still}">${ov}</div>` : ''}${toast}</div>`;
    } else {
      const bar = def.tab ? tabBar(SOCIO_TABS, def.tab, 'Navegación principal', badges.socio) : def.adminTab ? tabBar(ADMIN, def.adminTab, 'Navegación del panel', badges) : '';
      html = `<div class="rx-phone"><div class="rx-screen rx-scroll">${def.render(s)}</div>${bar}${ov ? `<div class="rx-ov${still}">${ov}</div>` : ''}${toast}</div>`;
    }
    app.innerHTML = html;
    const sc = document.querySelector('.rx-scroll');
    if (prevScroll) { if (sc && sc.scrollHeight > sc.clientHeight) sc.scrollTop = prevScroll; else window.scrollTo(0, prevScroll); }
    if (def.mount) def.mount(app, s);
  }

  document.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-act]');
    if (!el) return;
    const key = document.getElementById('app').dataset.screen;
    const def = screens[key];
    if (!def || !def.actions || !def.actions[el.dataset.act]) return;
    ev.preventDefault();
    const r = def.actions[el.dataset.act](state[key], el, ev);
    if (r !== false) render();
  });
  const onModel = (ev) => {
    const el = ev.target;
    if (!el || !el.dataset || !el.dataset.model) return;
    const key = document.getElementById('app').dataset.screen;
    const s = state[key];
    if (el.type === 'file') return;
    s[el.dataset.model] = el.type === 'checkbox' ? el.checked : el.value;
    if (el.hasAttribute('data-rerender') && ev.type === 'change') render();
  };
  document.addEventListener('input', onModel);
  document.addEventListener('change', onModel);

  window.addEventListener('hashchange', () => {
    render();
    window.scrollTo(0, 0);
    const sc = document.querySelector('.rx-scroll'); if (sc) sc.scrollTop = 0;
  });
  window.addEventListener('resize', () => { if (isWide() !== lastWide) { lastWide = isWide(); render(); } });

  function toast(msg) {
    toastMsg = msg;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastMsg = ''; const t = document.querySelector('.rx-toast'); if (t) t.remove(); }, 2800);
  }

  return {
    screen: (id, def) => { screens[id] = def; },
    start: render,
    render,
    go: (id) => { location.hash = '#/' + id; },
    later: (fn, ms) => { timers.push(setTimeout(fn, ms)); },
    reset: (id) => { delete state[id]; },
    resetAll: () => { Object.keys(state).forEach((k) => delete state[k]); },
    toast,
    param: (k) => new URLSearchParams((location.hash.split('?')[1]) || '').get(k),
    base: () => location.origin + location.pathname,
    IMG, MAPS, C, icon, esc, each, logo
  };
})();
