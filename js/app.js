/* RYTHMOS · demo navegable
   Motor mínimo: cada pantalla se registra con RX.screen(id, def) y se dibuja según el hash (#/id).
   def = {
     layout: 'phone' | 'desk',      // phone = celular (socio y admin en la calle); desk = panel de escritorio con barra lateral
     tab: 'inicio'|'agenda'|'play'|'cuota'|'perfil',   // barra inferior del socio (opcional)
     adminTab: 'hoy'|'asistencia'|'socios'|'mas',      // barra inferior del admin en el celu (opcional)
     side: 'dashboard'|'socios'|'cobros'|'actividades'|'asistencia'|'play'|'config', // ítem activo de la barra lateral (desk)
     init(): estado inicial,
     render(s): devuelve el HTML (string) de la pantalla,
     actions: { nombre(s, el, ev) {...} },  // data-act="nombre" en un elemento → se llama y se vuelve a dibujar
     mount(root, s): opcional, corre después de dibujar (timers, foco)
   }
   Formularios: data-model="clave" en <input>/<textarea>/<select> guarda el valor en s[clave] (checkbox → true/false).
   Si además tiene data-rerender, vuelve a dibujar al cambiar. */
window.RX = (function () {
  const screens = {};
  const state = {};
  let timers = [];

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
  const C = { accent: '#D9774E', crema: '#F4E4D2', ink: '#04132A' };

  const svg = (d, size) => `<svg width="${size || 22}" height="${size || 22}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    home: '<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"></path>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"></rect><path d="M16 3v4M8 3v4M3 10h18"></path>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"></path>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"></rect><path d="M2 10h20"></path>',
    user: '<circle cx="12" cy="8" r="4"></circle><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"></path>',
    grid: '<rect x="3" y="3" width="7" height="9" rx="1.5"></rect><rect x="14" y="3" width="7" height="5" rx="1.5"></rect><rect x="14" y="12" width="7" height="9" rx="1.5"></rect><rect x="3" y="16" width="7" height="5" rx="1.5"></rect>',
    users: '<circle cx="9" cy="8" r="3.5"></circle><path d="M2.5 20c.8-3.5 3.3-5.5 6.5-5.5s5.7 2 6.5 5.5"></path><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c2 .7 3.2 2.5 3.6 5.2"></path>',
    check: '<rect x="3" y="3" width="18" height="18" rx="2"></rect><path d="m8 12 3 3 5-6"></path>',
    sliders: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"></path><circle cx="15" cy="6" r="2"></circle><circle cx="9" cy="12" r="2"></circle><circle cx="17" cy="18" r="2"></circle>',
    dots: '<circle cx="5" cy="12" r="1.5"></circle><circle cx="12" cy="12" r="1.5"></circle><circle cx="19" cy="12" r="1.5"></circle>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"></path><circle cx="12" cy="12" r="3"></circle>',
    back: '<path d="M15 18l-6-6 6-6"></path>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"></path><circle cx="12" cy="10" r="2.5"></circle>'
  };
  const icon = (name, size) => svg(ICON[name] || '', size);

  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const each = (list, fn) => (list || []).map(fn).join('');

  // Logo: fauno + palabra, ambos en blanco
  const logo = (h) => {
    h = h || 13;
    return `<span class="rx-logo" style="display:flex;align-items:center;gap:${Math.round(h * 0.75)}px"><img src="${IMG.fauno}" alt="" style="height:${Math.round(h * 2.3)}px;width:auto"><img src="${IMG.wordmark}" alt="RYTHMOS" style="height:${h}px;width:auto"></span>`;
  };

  const SOCIO_TABS = [
    ['inicio', '#/inicio', 'home', 'Inicio'],
    ['agenda', '#/agenda', 'calendar', 'Agenda'],
    ['play', '#/play', 'bolt', 'Play'],
    ['cuota', '#/cuota', 'card', 'Cuota'],
    ['perfil', '#/perfil', 'user', 'Perfil']
  ];
  const ADMIN_TABS = [
    ['hoy', '#/admin/movil', 'home', 'Hoy'],
    ['asistencia', '#/admin/asistencia', 'check', 'Asistencia'],
    ['socios', '#/admin/socios', 'users', 'Socios'],
    ['mas', '#/admin/config', 'dots', 'Más']
  ];
  const SIDE = [
    ['dashboard', '#/admin/dashboard', 'grid', 'Dashboard'],
    ['socios', '#/admin/socios', 'users', 'Socios'],
    ['cobros', '#/admin/cobros', 'card', 'Cobros'],
    ['actividades', '#/admin/actividades', 'calendar', 'Actividades'],
    ['asistencia', '#/admin/asistencia', 'check', 'Asistencia'],
    ['play', '#/admin/play', 'bolt', 'Rythmos Play'],
    ['config', '#/admin/config', 'sliders', 'Configuración']
  ];

  const tabBar = (items, active, label) => `<nav class="rx-tabs" aria-label="${label}" style="grid-template-columns:repeat(${items.length},minmax(0,1fr))">${each(items, ([id, href, ic, txt]) =>
    `<a href="${href}" ${id === active ? 'aria-current="page" class="on"' : ''}>${icon(ic)}${txt}</a>`)}</nav>`;

  const sidebar = (active) => `<aside class="rx-side" aria-label="Menú del panel">
    <div class="rx-side-head">${logo(12)}<span class="rx-admin-chip">ADMIN</span></div>
    <nav aria-label="Secciones del panel" class="rx-side-nav">${each(SIDE, ([id, href, ic, txt]) =>
      `<a href="${href}" ${id === active ? 'aria-current="page" class="on"' : ''}>${icon(ic, 18)}${txt}</a>`)}</nav>
    <div class="rx-side-foot">
      <div style="display:flex;align-items:center;gap:10px"><span class="rx-av">MK</span><span style="font-size:13.5px;font-weight:600">Marki · Admin</span></div>
      <a href="#/inicio" style="display:flex;align-items:center;gap:8px;font-size:13px;color:${C.accent}">${icon('eye', 16)}Ver como socio</a>
      <a href="#/demo" style="font-size:12.5px;color:#93A6C6">Volver al inicio de la demo</a>
    </div>
  </aside>`;

  function currentId() {
    const h = location.hash.replace(/^#\/?/, '');
    return h || 'intro';
  }

  function render() {
    timers.forEach(clearTimeout); timers = [];
    const id = currentId();
    const def = screens[id] || screens.demo;
    const key = screens[id] ? id : 'demo';
    if (!state[key]) state[key] = def.init ? def.init() : {};
    const s = state[key];
    const app = document.getElementById('app');
    const prevScroll = app.dataset.screen === key ? (document.querySelector('.rx-scroll') || {}).scrollTop || window.scrollY : 0;
    app.dataset.screen = key;
    document.body.dataset.layout = def.layout || 'phone';
    let html;
    if (def.layout === 'desk') {
      html = `<div class="rx-desk">${sidebar(def.side)}<main class="rx-main rx-scroll">${def.render(s)}</main></div>`;
    } else {
      const bar = def.tab ? tabBar(SOCIO_TABS, def.tab, 'Navegación principal') : def.adminTab ? tabBar(ADMIN_TABS, def.adminTab, 'Navegación del panel') : '';
      html = `<div class="rx-phone ${def.bare ? 'bare' : ''}"><div class="rx-screen rx-scroll">${def.render(s)}</div>${bar}</div>`;
    }
    app.innerHTML = html;
    const sc = document.querySelector('.rx-scroll');
    if (prevScroll) { if (sc && sc.scrollHeight > sc.clientHeight) sc.scrollTop = prevScroll; else window.scrollTo(0, prevScroll); }
    if (def.mount) def.mount(app, s);
  }

  function rerenderKeep() { render(); }

  document.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-act]');
    if (!el) return;
    const def = screens[document.getElementById('app').dataset.screen];
    if (!def || !def.actions || !def.actions[el.dataset.act]) return;
    ev.preventDefault();
    const s = state[document.getElementById('app').dataset.screen];
    const r = def.actions[el.dataset.act](s, el, ev);
    if (r !== false) rerenderKeep();
  });
  const onModel = (ev) => {
    const el = ev.target;
    if (!el || !el.dataset || !el.dataset.model) return;
    const s = state[document.getElementById('app').dataset.screen];
    s[el.dataset.model] = el.type === 'checkbox' ? el.checked : el.value;
    if (el.hasAttribute('data-rerender') && ev.type === 'change') rerenderKeep();
    if (el.hasAttribute('data-rerender') && ev.type === 'input' && el.dataset.rerender === 'input') {
      const pos = el.selectionStart; const name = el.dataset.model;
      rerenderKeep();
      const again = document.querySelector(`[data-model="${name}"]`);
      if (again) { again.focus(); try { again.setSelectionRange(pos, pos); } catch (e) {} }
    }
  };
  document.addEventListener('input', onModel);
  document.addEventListener('change', onModel);

  window.addEventListener('hashchange', () => {
    render();
    window.scrollTo(0, 0);
    const sc = document.querySelector('.rx-scroll'); if (sc) sc.scrollTop = 0;
  });

  return {
    screen: (id, def) => { screens[id] = def; },
    start: render,
    go: (id) => { location.hash = '#/' + id; },
    later: (fn, ms) => { timers.push(setTimeout(fn, ms)); },
    reset: (id) => { delete state[id]; },
    IMG, MAPS, C, icon, esc, each, logo
  };
})();
