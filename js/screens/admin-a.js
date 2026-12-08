/* Panel admin (escritorio): Dashboard, Socios, Ficha de socio, Cobros */
(function () {
  const { MAPS, C, esc, each } = RX;
  const accent = C.accent;
  const WA_PATH = 'M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5z';
  const wa = (txt) => 'https://wa.me/?text=' + encodeURIComponent(txt);
  const ext = (href) => /^https?:/.test(href) ? ' target="_blank" rel="noopener"' : '';

  /* ---------------- Dashboard ---------------- */
  RX.screen('admin/dashboard', {
    layout: 'desk',
    side: 'dashboard',
    init: () => ({ done: {} }),
    render(s) {
      const msg = (n, v) => wa('Hola ' + n + '! ¿Cómo andás? Te quería avisar que el ' + v + ' se te venció la cuota. La podés abonar por este link: link.mercadopago.com.ar/rythmos. Cualquier duda me escribís. ¡Abrazo!');
      const phone = 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2';
      const check = 'M4 4h16v16H4zM8 12l3 3 5-6';
      const red = 'color: #FF8A7A; border: 1px solid rgba(255,138,122,.45)';
      const trial = 'color: ' + accent + '; border: 1px solid ' + accent;
      const raw = [
        { id: 'v1', title: 'Tomi Acuña · cuota vencida', sub: 'Debe noviembre · venció el 10/11', chip: 'VENCIDA', chipStyle: red, cta: 'WhatsApp', icon: WA_PATH, href: msg('Tomi', '10 de noviembre') },
        { id: 'v2', title: 'Caro Díaz · cuota vencida', sub: 'Debe noviembre · venció el 10/11', chip: 'VENCIDA', chipStyle: red, cta: 'WhatsApp', icon: WA_PATH, href: msg('Caro', '10 de noviembre') },
        { id: 'v3', title: 'Nico Peralta · cuota vencida', sub: 'Debe noviembre · venció el 10/11', chip: 'VENCIDA', chipStyle: red, cta: 'WhatsApp', icon: WA_PATH, href: msg('Nico', '10 de noviembre') },
        { id: 'p1', title: 'Vale Sosa pidió clase de prueba', sub: 'Quiere probar Running Este · llegó ayer', chip: 'PRUEBA', chipStyle: trial, cta: 'Contactar', icon: phone, href: '#/admin/socios' },
        { id: 'p2', title: 'Lu Benítez pidió clase de prueba', sub: 'Quiere probar Running Oeste · hace 2 días', chip: 'PRUEBA', chipStyle: trial, cta: 'Contactar', icon: phone, href: '#/admin/socios' },
        { id: 'a1', title: 'Tomar asistencia de Running Oeste', sub: 'Hoy 18:30 · ' + MAPS.oesteNombre + ' · 14 anotados', chip: 'HOY', chipStyle: 'color: #04132A; background: #EEF3FB', cta: 'Tomar lista', icon: check, href: '#/admin/asistencia' }
      ];
      const done = s.done || {};
      const todos = raw.map(t => {
        const d = !!done[t.id];
        return {
          ...t, done: d,
          checkLabel: d ? 'Desmarcar: ' + t.title : 'Marcar como hecho: ' + t.title,
          rowStyle: d ? 'opacity: .55' : '',
          titleStyle: d ? 'text-decoration: line-through' : '',
          boxStyle: d ? 'background: #5FD49A; border: 1px solid #5FD49A' : 'background: transparent; border: 1.5px solid rgba(190,215,255,.5)'
        };
      });
      const pendientes = todos.filter(t => !t.done).length;
      const o = [14, 16, 13, 18, 17, 19, 20, 21];
      const e = [9, 11, 10, 12, 14, 13, 15, 16];
      const labels = ['19/10', '26/10', '2/11', '9/11', '16/11', '23/11', '30/11', '7/12'];
      const weeks = labels.map((label, i) => ({
        label,
        tip: 'Semana del ' + label + ': Oeste ' + o[i] + ', Este ' + e[i],
        oStyle: 'height: ' + Math.round(o[i] / 30 * 100) + '%',
        eStyle: 'height: ' + Math.round(e[i] / 30 * 100) + '%'
      }));
      const chartLabel = 'Asistencia de las últimas 8 semanas. ' + weeks.map(w => w.tip).join('. ');
      const acts = [
        { dow: 'MAR', day: '8', name: 'Running Oeste', meta: '18:30 · ' + MAPS.oesteNombre, n: 14, cap: 25 },
        { dow: 'MIÉ', day: '9', name: 'Running Este', meta: '19:00 · ' + MAPS.esteNombre, n: 11, cap: 25 },
        { dow: 'SÁB', day: '12', name: 'Fondo Cerro Otto', meta: '8:30 · 16 km · Media', n: 19, cap: 30 },
        { dow: 'VIE', day: '19', name: 'Cena de fin de año', meta: '21:00 · con acompañantes', n: 34, cap: 50 }
      ].map(a => ({ ...a, count: a.n + ' / ' + a.cap + ' anotados', barStyle: 'width: ' + Math.round(a.n / a.cap * 100) + '%' }));

      const kpi = (href, label, big, small, color, note) => `
        <a href="${href}" style="border-radius: 16px; padding: 16px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); display: flex; flex-direction: column; gap: 8px">
          <span style="font-size: 13px; color: #93A6C6">${label}</span>
          <span style="font-size: 30px; font-weight: 800; font-stretch: 118%; line-height: 1; font-variant-numeric: tabular-nums">${big}${small ? ` <span style="font-size: 14px; font-weight: 600; color: #93A6C6; font-stretch: 100%">${small}</span>` : ''}</span>
          <span style="font-size: 12.5px; color: ${color}; display: flex; align-items: center; gap: 6px"><span style="width: 7px; height: 7px; border-radius: 50%; background: ${color}"></span>${note}</span>
        </a>`;

      return `
    <div style="max-width: 1160px; margin: 0 auto; display: flex; flex-direction: column; gap: 24px">

      <header style="display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px">
        <div style="display: flex; flex-direction: column; gap: 4px">
          <span style="font-size: 11px; letter-spacing: .28em; text-transform: uppercase; font-stretch: 125%; color: #E8D3BC; font-weight: 600">Dashboard</span>
          <h1 style="margin: 0; font-size: 32px; line-height: 1.05; font-weight: 800; font-stretch: 125%; letter-spacing: -0.01em">Buen día, Marki</h1>
          <p style="margin: 0; color: #C9D8F2">Martes 8 de diciembre · la cuota vence el jueves 10</p>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 10px">
          <a href="#/admin/socio" style="background: #F4E4D2; color: #04132A; font-weight: 800; font-stretch: 115%; font-size: 13.5px; letter-spacing: .04em; border-radius: 999px; padding: 0 20px; min-height: 42px; box-sizing: border-box; display: flex; align-items: center; gap: 8px">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>REGISTRAR PAGO</a>
          <a href="#/admin/actividades" style="border: 1px solid rgba(190,215,255,.4); color: #EEF3FB; font-weight: 700; font-size: 13.5px; border-radius: 999px; padding: 0 18px; min-height: 42px; box-sizing: border-box; display: flex; align-items: center">Crear actividad</a>
          <a href="#/admin/socios" style="border: 1px solid rgba(190,215,255,.4); color: #EEF3FB; font-weight: 700; font-size: 13.5px; border-radius: 999px; padding: 0 18px; min-height: 42px; box-sizing: border-box; display: flex; align-items: center">Nuevo socio</a>
        </div>
      </header>

      <section aria-label="Números del mes" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 14px">
        <div style="border-radius: 16px; padding: 16px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); display: flex; flex-direction: column; gap: 8px">
          <span style="font-size: 13px; color: #93A6C6">Socios activos</span>
          <span style="font-size: 30px; font-weight: 800; font-stretch: 118%; line-height: 1; font-variant-numeric: tabular-nums">27 <span style="font-size: 14px; font-weight: 600; color: #93A6C6; font-stretch: 100%">/ meta 100</span></span>
          <div role="progressbar" aria-label="Avance hacia la meta de 100 socios" aria-valuenow="27" aria-valuemin="0" aria-valuemax="100" style="height: 6px; border-radius: 999px; background: rgba(150,180,230,.16); overflow: hidden"><div style="width: 27%; height: 100%; border-radius: 999px; background: ${accent}"></div></div>
        </div>
        ${kpi('#/admin/cobros', 'Pagaron diciembre', '18', 'de 27', '#5FD49A', 'Al día · 1 becado')}
        ${kpi('#/admin/cobros', 'Vencen esta semana', '5', '', '#F2C46B', 'Por vencer · jueves 10')}
        ${kpi('#/admin/cobros', 'Vencidas', '3', '', '#FF8A7A', 'Deben noviembre')}
        ${kpi('#/admin/socios', 'Clases de prueba', '2', '', accent, 'Pendientes de contactar')}
      </section>

      <div style="display: flex; flex-wrap: wrap; gap: 20px; align-items: flex-start">

        <section aria-labelledby="hoy-tit" style="flex: 1 1 460px; min-width: 0; border-radius: 16px; padding: 18px 20px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); display: flex; flex-direction: column; gap: 4px">
          <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 6px">
            <h2 id="hoy-tit" style="margin: 0; font-size: 19px; font-weight: 800; font-stretch: 118%">Para hacer hoy</h2>
            <span style="font-size: 13px; color: #93A6C6; font-variant-numeric: tabular-nums">${pendientes} pendientes</span>
          </div>
          ${each(todos, t => `
            <div style="display: flex; align-items: center; gap: 12px; padding: 11px 0; border-top: 1px solid rgba(150,180,230,.12); ${t.rowStyle}">
              <button type="button" data-act="toggle" data-id="${t.id}" aria-label="${esc(t.checkLabel)}" style="width: 24px; height: 24px; flex: none; border-radius: 7px; cursor: pointer; display: flex; align-items: center; justify-content: center; padding: 0; ${t.boxStyle}">
                ${t.done ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#04132A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"></path></svg>' : ''}
              </button>
              <div style="flex: 1; min-width: 0; display: flex; flex-direction: column">
                <span style="font-weight: 600; ${t.titleStyle}">${t.title}</span>
                <span style="font-size: 13px; color: #93A6C6">${t.sub}</span>
              </div>
              <span style="font-size: 11.5px; font-weight: 700; border-radius: 999px; padding: 2px 9px; white-space: nowrap; ${t.chipStyle}">${t.chip}</span>
              <a href="${esc(t.href)}"${ext(t.href)} style="border: 1px solid rgba(190,215,255,.4); border-radius: 999px; padding: 0 14px; min-height: 36px; box-sizing: border-box; display: flex; align-items: center; gap: 7px; font-size: 13px; font-weight: 700; white-space: nowrap">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${t.icon}"></path></svg>${t.cta}</a>
            </div>`)}
        </section>

        <div style="flex: 1 1 460px; min-width: 0; display: flex; flex-direction: column; gap: 20px">
          <section aria-labelledby="asis-tit" style="border-radius: 16px; padding: 18px 20px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); display: flex; flex-direction: column; gap: 12px">
            <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 8px">
              <h2 id="asis-tit" style="margin: 0; font-size: 19px; font-weight: 800; font-stretch: 118%">Asistencia semanal</h2>
              <div style="display: flex; gap: 14px; font-size: 12.5px; color: #C9D8F2">
                <span style="display: flex; align-items: center; gap: 6px"><span style="width: 10px; height: 10px; border-radius: 3px; background: ${accent}"></span>Running Oeste</span>
                <span style="display: flex; align-items: center; gap: 6px"><span style="width: 10px; height: 10px; border-radius: 3px; background: #4F7FC4"></span>Running Este</span>
              </div>
            </div>
            <div style="display: flex; gap: 8px">
              <div aria-hidden="true" style="height: 150px; display: flex; flex-direction: column; justify-content: space-between; font-size: 11px; color: #93A6C6; font-variant-numeric: tabular-nums; text-align: right; width: 20px; margin-top: -6px">
                <span>30</span><span>20</span><span>10</span><span>0</span>
              </div>
              <div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 6px">
                <div role="img" aria-label="${esc(chartLabel)}" style="height: 150px; display: flex; align-items: flex-end; gap: 6px; border-bottom: 1px solid rgba(150,180,230,.3); background: linear-gradient(to bottom, rgba(150,180,230,.1) 1px, transparent 1px) 0 0 / 100% 50px">
                  ${each(weeks, w => `
                    <div title="${esc(w.tip)}" style="flex: 1; height: 100%; display: flex; align-items: flex-end; justify-content: center; gap: 3px">
                      <div style="width: 40%; max-width: 18px; border-radius: 4px 4px 0 0; background: ${accent}; ${w.oStyle}"></div>
                      <div style="width: 40%; max-width: 18px; border-radius: 4px 4px 0 0; background: #4F7FC4; ${w.eStyle}"></div>
                    </div>`)}
                </div>
                <div aria-hidden="true" style="display: flex; gap: 6px">
                  ${each(weeks, w => `<span style="flex: 1; text-align: center; font-size: 11px; color: #93A6C6; font-variant-numeric: tabular-nums">${w.label}</span>`)}
                </div>
              </div>
            </div>
            <span style="font-size: 12.5px; color: #C9D8F2">Personas por semana. Esta semana: 21 en Oeste y 16 en Este, el mejor registro desde que arrancamos.</span>
          </section>

          <section aria-labelledby="prox-tit" style="border-radius: 16px; padding: 18px 20px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); display: flex; flex-direction: column; gap: 4px">
            <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 4px">
              <h2 id="prox-tit" style="margin: 0; font-size: 19px; font-weight: 800; font-stretch: 118%">Próximas actividades</h2>
              <a href="#/admin/actividades" style="font-size: 13px; color: ${accent}">Ver todas</a>
            </div>
            ${each(acts, a => `
              <a href="#/admin/actividades" style="display: flex; align-items: center; gap: 14px; padding: 10px 0; border-top: 1px solid rgba(150,180,230,.12)">
                <div style="width: 40px; text-align: center; display: flex; flex-direction: column"><span style="font-size: 11px; color: #93A6C6">${a.dow}</span><span style="font-size: 20px; font-weight: 800; line-height: 1; font-variant-numeric: tabular-nums">${a.day}</span></div>
                <div style="flex: 1; min-width: 0; display: flex; flex-direction: column"><span style="font-weight: 600">${a.name}</span><span style="font-size: 13px; color: #93A6C6">${a.meta}</span></div>
                <div style="width: 120px; display: flex; flex-direction: column; gap: 5px; align-items: flex-end">
                  <span style="font-size: 13px; font-weight: 700; font-variant-numeric: tabular-nums">${a.count}</span>
                  <div style="width: 100%; height: 5px; border-radius: 999px; background: rgba(150,180,230,.16); overflow: hidden"><div style="height: 100%; border-radius: 999px; background: ${accent}; ${a.barStyle}"></div></div>
                </div>
              </a>`)}
          </section>
        </div>
      </div>
    </div>`;
    },
    actions: {
      toggle(s, el) { const id = el.dataset.id; s.done = { ...s.done, [id]: !s.done[id] }; }
    }
  });

  /* ---------------- Socios ---------------- */
  const SOCIOS = [
    ['Sofi Lagos', 'Melipal', 'aldia', '10/01', '02/12 · Mercado Pago', 7, '1.240'],
    ['Juli Ferrán', 'Centro', 'aldia', '10/01', '05/12 · Transferencia', 6, '980'],
    ['Pato Ríos', 'Km 4 · becado', 'aldia', '10/01', 'Bonificado 100%', 8, '1.410'],
    ['Agus Molina', 'Las Victorias', 'porvencer', 'jue 10/12', '08/11 · Efectivo', 5, '760'],
    ['Flor Paz', 'Barrio Jardín', 'porvencer', 'jue 10/12', '07/11 · Mercado Pago', 3, '590'],
    ['Tomi Acuña', 'Belgrano', 'vencido', '10/11', '12/10 · Transferencia', 1, '310'],
    ['Caro Díaz', 'Centro', 'vencido', '10/11', '10/10 · Mercado Pago', 2, '450'],
    ['Nico Peralta', 'El Cóndor', 'vencido', '10/11', '06/10 · Efectivo', 0, '280'],
    ['Vale Sosa', 'Pinar de Festa · quiere Este', 'prueba', '—', 'Clase gratis sin usar', 0, '—'],
    ['Lu Benítez', 'Playa Bonita · quiere Oeste', 'prueba', '—', 'Clase gratis sin usar', 0, '—'],
    ['Meli Ortiz', 'Km 8', 'aldia', '10/01', '01/12 · Mercado Pago', 6, '1.050'],
    ['Joaco Vidal', 'Centro', 'aldia', '10/01', '30/11 · Transferencia', 7, '1.120'],
    ['Santi Bravo', 'Melipal', 'inactivo', '—', '08/09 · Mercado Pago', 0, '540']
  ];

  RX.screen('admin/socios', {
    layout: 'desk',
    side: 'socios',
    init: () => ({ f: 'todos', q: '', conv: {}, toastName: '' }),
    render(s) {
      const f = s.f || 'todos';
      const q = s.q || '';
      const conv = s.conv || {};
      const S = {
        aldia: { label: 'Al día', c: '#5FD49A' },
        porvencer: { label: 'Por vencer', c: '#F2C46B' },
        vencido: { label: 'Vencida', c: '#FF8A7A' },
        prueba: { label: 'Prueba', c: accent },
        inactivo: { label: 'Inactivo', c: '#93A6C6' }
      };
      const filters = [
        ['todos', 'Todos', 33, '#EEF3FB'], ['aldia', 'Al día', 19, '#5FD49A'], ['porvencer', 'Por vencer', 5, '#F2C46B'],
        ['vencido', 'Vencidos', 3, '#FF8A7A'], ['prueba', 'Prueba', 2, accent], ['inactivo', 'Inactivos', 4, '#93A6C6']
      ].map(([id, label, n, c]) => ({
        id, label, n,
        pressed: f === id ? 'true' : 'false',
        dot: 'background: ' + c,
        style: f === id ? 'background: rgba(217,119,78,.16); color: #FFFFFF; border: 1px solid ' + accent : 'background: transparent; color: #C9D8F2; border: 1px solid rgba(150,180,230,.24)'
      }));
      const tones = ['#1C3D70', '#3B6DB3', '#5B86C4', '#2A4F8A'];
      const ql = q.trim().toLowerCase();
      const rows = SOCIOS
        .filter(d => (f === 'todos' || d[2] === f) && (!ql || (d[0] + ' ' + d[1]).toLowerCase().includes(ql)))
        .map((d, i) => {
          const [name, zona, st, vence, pago, as, pts] = d;
          const first = name.split(' ')[0];
          const isConv = !!conv[name];
          const c = S[st].c;
          return {
            name, zona, vence, pago, pts,
            ini: name.split(' ').map(w => w[0]).join(''),
            estado: isConv ? 'Socia nueva' : S[st].label,
            chipStyle: 'color: ' + (isConv ? '#5FD49A' : c) + '; background: rgba(150,180,230,.08); border: 1px solid ' + (isConv ? '#5FD49A' : c),
            venceStyle: st === 'vencido' ? 'color: #FF8A7A; font-weight: 700' : (st === 'porvencer' ? 'color: #F2C46B; font-weight: 700' : 'color: #EEF3FB'),
            avStyle: st === 'inactivo' ? 'background: #142846; color: #93A6C6' : 'background: ' + tones[i % 4] + '; color: #FFFFFF',
            asis: st === 'prueba' ? '—' : as + ' de 8',
            asStyle: 'width: ' + Math.round(as / 8 * 100) + '%',
            isTrial: st === 'prueba',
            converted: isConv ? 'true' : 'false',
            convLabel: isConv ? 'Convertida' : 'Convertir en socio',
            convStyle: isConv ? 'background: transparent; color: #5FD49A; border: 1px solid rgba(95,212,154,.5); cursor: default' : 'background: #F4E4D2; color: #04132A; border: 0',
            wa: wa('Hola ' + first + '! ¿Cómo andás? Te escribo de Rythmos.'),
            waLabel: 'Escribirle por WhatsApp a ' + name,
            fichaLabel: 'Ver ficha de ' + name
          };
        });
      const total = f === 'todos' ? 33 : filters.find(x => x.pressed === 'true').n;
      const toast = (s.toastName || '') + ' ya es parte de Rythmos. Pasa a Activo cuando registres su primer pago.';
      const COLS = 'minmax(210px, 2fr) 128px 92px minmax(170px, 1.4fr) 120px 70px 290px';

      return `
    <div style="max-width: 1160px; margin: 0 auto; display: flex; flex-direction: column; gap: 20px">

      <header style="display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px">
        <div style="display: flex; flex-direction: column; gap: 4px">
          <span style="font-size: 11px; letter-spacing: .28em; text-transform: uppercase; font-stretch: 125%; color: #E8D3BC; font-weight: 600">Socios</span>
          <h1 style="margin: 0; font-size: 32px; line-height: 1.05; font-weight: 800; font-stretch: 125%; letter-spacing: -0.01em">La tribu, de a uno</h1>
          <p style="margin: 0; color: #C9D8F2">27 socios activos · meta 100 · 2 personas esperando su clase de prueba</p>
        </div>
        <a href="#/admin/socio" style="background: #F4E4D2; color: #04132A; font-weight: 800; font-stretch: 115%; font-size: 13.5px; letter-spacing: .04em; border-radius: 999px; padding: 0 22px; min-height: 44px; box-sizing: border-box; display: flex; align-items: center; gap: 8px">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>NUEVO SOCIO</a>
      </header>

      <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px">
        <label style="flex: 1 1 280px; max-width: 380px; display: flex; align-items: center; gap: 10px; height: 44px; box-sizing: border-box; padding: 0 14px; border-radius: 12px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.22); color: #93A6C6">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>
          <span style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0)">Buscar socio</span>
          <input type="search" value="${esc(q)}" data-model="q" data-rerender="input" placeholder="Buscar por nombre o barrio" style="flex: 1; min-width: 0; background: transparent; border: 0; outline: none; color: #EEF3FB; font: inherit">
        </label>
        <div role="group" aria-label="Filtrar por estado" style="display: flex; flex-wrap: wrap; gap: 8px">
          ${each(filters, x => `
            <button type="button" data-act="pick" data-id="${x.id}" aria-pressed="${x.pressed}" style="height: 36px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 7px; ${x.style}">
              <span style="width: 7px; height: 7px; border-radius: 50%; ${x.dot}"></span>${x.label}<span style="font-variant-numeric: tabular-nums; opacity: .8">${x.n}</span>
            </button>`)}
        </div>
      </div>

      ${s.toastName ? `
        <div role="status" style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 16px; border-radius: 14px; background: rgba(95,212,154,.1); border: 1px solid rgba(95,212,154,.4)">
          <span style="display: flex; align-items: center; gap: 10px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5FD49A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"></path></svg>${esc(toast)}</span>
          <a href="#/admin/socio" style="font-size: 13px; font-weight: 700; color: ${accent}">Registrar primer pago</a>
        </div>` : ''}

      <div style="border-radius: 16px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); overflow-x: auto">
        <div role="table" aria-label="Socios" style="min-width: 1120px; font-size: 14px">
          <div role="row" style="display: grid; grid-template-columns: ${COLS}; gap: 10px; align-items: center; padding: 14px 18px; color: #93A6C6; font-size: 11px; letter-spacing: .2em; text-transform: uppercase; font-stretch: 125%; font-weight: 600">
            <span role="columnheader">Socio</span><span role="columnheader">Estado</span><span role="columnheader">Vence</span><span role="columnheader">Último pago</span><span role="columnheader">Asist. dic</span><span role="columnheader" style="text-align: right">Puntos</span><span role="columnheader" style="text-align: right">Acciones</span>
          </div>
          ${each(rows, r => `
            <div role="row" style="display: grid; grid-template-columns: ${COLS}; gap: 10px; align-items: center; padding: 9px 18px; border-top: 1px solid rgba(150,180,230,.12)">
              <div role="cell" style="display: flex; align-items: center; gap: 12px; min-width: 0">
                <span style="width: 34px; height: 34px; flex: none; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; ${r.avStyle}">${r.ini}</span>
                <div style="display: flex; flex-direction: column; line-height: 1.25; min-width: 0"><span style="font-weight: 600">${r.name}</span><span style="font-size: 12.5px; color: #93A6C6">${r.zona}</span></div>
              </div>
              <div role="cell"><span style="display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 700; border-radius: 999px; padding: 3px 10px; white-space: nowrap; ${r.chipStyle}"><span style="width: 6px; height: 6px; border-radius: 50%; background: currentColor"></span>${r.estado}</span></div>
              <span role="cell" style="font-variant-numeric: tabular-nums; ${r.venceStyle}">${r.vence}</span>
              <span role="cell" style="color: #C9D8F2; font-variant-numeric: tabular-nums">${r.pago}</span>
              <div role="cell" style="display: flex; align-items: center; gap: 8px">
                <div style="width: 56px; height: 5px; border-radius: 999px; background: rgba(150,180,230,.16); overflow: hidden"><div style="height: 100%; border-radius: 999px; background: ${accent}; ${r.asStyle}"></div></div>
                <span style="font-size: 13px; color: #C9D8F2; font-variant-numeric: tabular-nums">${r.asis}</span>
              </div>
              <span role="cell" style="text-align: right; font-weight: 700; font-variant-numeric: tabular-nums">${r.pts}</span>
              <div role="cell" style="display: flex; justify-content: flex-end; align-items: center; gap: 8px">
                ${r.isTrial ? `<button type="button" data-act="convert" data-name="${esc(r.name)}" aria-disabled="${r.converted}" style="height: 34px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 12.5px; font-weight: 800; font-stretch: 115%; cursor: pointer; white-space: nowrap; ${r.convStyle}">${r.convLabel}</button>` : ''}
                <a href="${esc(r.wa)}" target="_blank" rel="noopener" aria-label="${esc(r.waLabel)}" style="height: 34px; padding: 0 12px; border-radius: 999px; border: 1px solid rgba(190,215,255,.4); display: flex; align-items: center; gap: 6px; font-size: 12.5px; font-weight: 700">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${WA_PATH}"></path></svg>WhatsApp</a>
                <a href="#/admin/socio" aria-label="${esc(r.fichaLabel)}" style="width: 34px; height: 34px; flex: none; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: ${accent}; background: rgba(217,119,78,.1)">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"></path></svg></a>
              </div>
            </div>`)}
        </div>
        ${rows.length === 0 ? '<p style="margin: 0; padding: 28px; text-align: center; color: #93A6C6">No encontramos a nadie con esa búsqueda. Probá con otro nombre o barrio.</p>' : ''}
      </div>
      <p style="margin: 0; font-size: 13px; color: #93A6C6">Mostrando ${rows.length} de ${total} · Los inactivos conservan su historial y sus puntos por si vuelven.</p>
    </div>`;
    },
    actions: {
      pick(s, el) { s.f = el.dataset.id; },
      convert(s, el) {
        const n = el.dataset.name;
        if (s.conv[n]) return false;
        s.conv = { ...s.conv, [n]: true };
        s.toastName = n;
      }
    }
  });

  /* ---------------- Ficha de socio ---------------- */
  const UNTIL = { 'Diciembre 2026': '10 de enero', 'Enero 2027': '10 de febrero', 'Febrero 2027': '10 de marzo' };
  const PERS = Object.keys(UNTIL);

  RX.screen('admin/socio', {
    layout: 'desk',
    side: 'socios',
    init: () => ({ open: true, paid: false, per: 'Enero 2027', medio: 'Mercado Pago', importe: '$ [CUOTA] − 10%', fecha: '2026-12-08', ref: '' }),
    render(s) {
      const { open, paid, per, medio } = s;
      const medios = ['Mercado Pago', 'Transferencia', 'Efectivo'].map(l => ({
        l, on: l === medio ? 'true' : 'false',
        style: l === medio ? 'background: ' + accent + '; color: #04132A' : 'background: transparent; color: #C9D8F2'
      }));
      const base = [
        { per: 'Diciembre 2026', fecha: '02/12/2026', medio: 'Mercado Pago', ref: '#88213411' },
        { per: 'Noviembre 2026', fecha: '06/11/2026', medio: 'Mercado Pago', ref: '#87650922' },
        { per: 'Octubre 2026', fecha: '09/10/2026', medio: 'Transferencia', ref: 'Alias de Mati' },
        { per: 'Septiembre 2026', fecha: '10/09/2026', medio: 'Efectivo', ref: 'En la salida' }
      ];
      const pagos = (paid ? [{ per, fecha: '08/12/2026', medio, ref: 'Recién cargado', rowStyle: 'background: rgba(95,212,154,.08)' }] : []).concat(base).map(p => ({ rowStyle: '', ...p }));
      const meses = [['JUL', 5], ['AGO', 7], ['SEP', 8], ['OCT', 6], ['NOV', 8], ['DIC', 3]].map(([l, n], i) => ({
        l, n, style: 'height: ' + Math.round(n / 8 * 72) + 'px; background: ' + (i === 5 ? 'rgba(217,119,78,.45)' : accent)
      }));
      const badges = [
        { t: 'Racha de 6 semanas', icon: 'M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-3.5 2-5 1 1.5 2 2 3 2-1-2.5-1-4.5 0-7z' },
        { t: 'Cerro Otto', icon: 'm3 20 6-10 4 6 3-4 5 8z' },
        { t: 'Madrugadora', icon: 'M12 3v3M5.6 5.6l2 2M3 13h3M18 13h3M16.4 7.6l2-2M7 17a5 5 0 0 1 10 0M3 21h18' },
        { t: 'Trajo una amiga', icon: 'M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 5.5-7 10-7 10z' }
      ];
      const hasta = paid ? 'Al día hasta el ' + UNTIL[per] : 'Al día hasta el 10 de enero';
      const confirm = 'Sofi queda al día hasta el ' + UNTIL[per] + '. Cargado como ' + medio + ' por Marki.';
      const waOk = wa('Hola Sofi! Ya registramos tu pago de ' + per.toLowerCase() + '. Quedás al día hasta el ' + UNTIL[per] + '. ¡Gracias y nos vemos en la salida!');
      const H2 = 'margin: 0; font-size: 11px; letter-spacing: .28em; text-transform: uppercase; font-stretch: 125%; color: #E8D3BC; font-weight: 600';
      const CARD = 'border-radius: 16px; padding: 16px 18px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); display: flex; flex-direction: column';
      const HG = 'display: grid; grid-template-columns: 1.3fr 1fr 1.1fr 1.2fr 1.2fr; gap: 8px';

      return `
    <div style="max-width: 1160px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 24px; align-items: flex-start">

      <div style="flex: 1 1 520px; min-width: 0; display: flex; flex-direction: column; gap: 18px">
        <a href="#/admin/socios" style="align-self: flex-start; display: flex; align-items: center; gap: 6px; font-size: 13px; color: #93A6C6">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"></path></svg>Socios</a>

        <header style="display: flex; flex-wrap: wrap; align-items: center; gap: 18px">
          <span style="width: 64px; height: 64px; border-radius: 50%; background: #1C3D70; border: 1px solid rgba(190,215,255,.3); display: flex; align-items: center; justify-content: center; font-size: 22px; font-weight: 800; font-stretch: 118%">SL</span>
          <div style="flex: 1; min-width: 200px; display: flex; flex-direction: column; gap: 4px">
            <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 10px">
              <h1 style="margin: 0; font-size: 32px; line-height: 1.05; font-weight: 800; font-stretch: 125%; letter-spacing: -0.01em">Sofi Lagos</h1>
              <span style="display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 700; border-radius: 999px; padding: 3px 10px; color: #5FD49A; border: 1px solid #5FD49A"><span style="width: 6px; height: 6px; border-radius: 50%; background: currentColor"></span>Al día</span>
            </div>
            <span style="color: #C9D8F2">Socia desde marzo 2026 · Melipal · corre en Running Oeste</span>
          </div>
          ${!open ? `<button type="button" data-act="openPanel" style="background: #F4E4D2; color: #04132A; font: inherit; font-weight: 800; font-stretch: 115%; font-size: 13.5px; letter-spacing: .04em; border: 0; border-radius: 999px; padding: 0 20px; min-height: 42px; cursor: pointer">REGISTRAR PAGO</button>` : ''}
        </header>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 14px">
          <section aria-labelledby="datos-tit" style="${CARD}; gap: 10px">
            <h2 id="datos-tit" style="${H2}">Datos</h2>
            <dl style="margin: 0; display: grid; grid-template-columns: auto 1fr; gap: 7px 14px; font-size: 13.5px">
              <dt style="color: #93A6C6">WhatsApp</dt><dd style="margin: 0; font-variant-numeric: tabular-nums">+54 9 294 455-1203</dd>
              <dt style="color: #93A6C6">Email</dt><dd style="margin: 0">sofi.lagos@correo.com</dd>
              <dt style="color: #93A6C6">Emergencia</dt><dd style="margin: 0">Marta Lagos (mamá) · 294 452-8810</dd>
              <dt style="color: #93A6C6">Socia desde</dt><dd style="margin: 0; font-variant-numeric: tabular-nums">14/03/2026</dd>
              <dt style="color: #93A6C6">Zona</dt><dd style="margin: 0">Melipal · Running Oeste</dd>
            </dl>
          </section>
          <section aria-labelledby="memb-tit" style="${CARD}; gap: 10px">
            <h2 id="memb-tit" style="${H2}">Membresía</h2>
            <div style="display: flex; flex-direction: column; gap: 2px">
              <span style="font-size: 22px; font-weight: 800; font-stretch: 118%; line-height: 1.1">${hasta}</span>
              <span style="font-size: 13px; color: #93A6C6">Cuota mensual $ [CUOTA] · vence el 10 de cada mes</span>
            </div>
            <div style="border-radius: 12px; padding: 10px 12px; background: rgba(217,119,78,.08); border: 1px dashed rgba(217,119,78,.45); display: flex; align-items: center; justify-content: space-between; gap: 10px">
              <div style="display: flex; flex-direction: column"><span style="font-size: 12px; color: #93A6C6">Bonificación</span><span style="font-weight: 700">10% · amiga de la casa · hasta mar 2027</span></div>
              <button type="button" aria-label="Editar bonificación" style="width: 34px; height: 34px; flex: none; border-radius: 50%; border: 1px solid rgba(190,215,255,.4); background: transparent; color: #EEF3FB; cursor: pointer; display: flex; align-items: center; justify-content: center"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"></path></svg></button>
            </div>
          </section>
        </div>

        <section aria-labelledby="hist-tit" style="${CARD}; gap: 6px">
          <h2 id="hist-tit" style="margin: 0 0 4px; font-size: 11px; letter-spacing: .28em; text-transform: uppercase; font-stretch: 125%; color: #E8D3BC; font-weight: 600">Historial de pagos</h2>
          <div style="overflow-x: auto">
            <div role="table" aria-label="Historial de pagos" style="min-width: 480px; font-size: 13.5px; font-variant-numeric: tabular-nums">
              <div role="row" style="${HG}; padding: 6px 0; color: #93A6C6; font-size: 12px; font-weight: 600"><span role="columnheader">Período</span><span role="columnheader">Fecha</span><span role="columnheader">Medio</span><span role="columnheader">Importe</span><span role="columnheader">Referencia</span></div>
              ${each(pagos, p => `<div role="row" style="${HG}; padding: 8px 0; border-top: 1px solid rgba(150,180,230,.12); ${p.rowStyle}"><span role="cell" style="font-weight: 600">${p.per}</span><span role="cell">${p.fecha}</span><span role="cell" style="color: #C9D8F2">${p.medio}</span><span role="cell">$ [CUOTA] − 10%</span><span role="cell" style="color: #93A6C6">${p.ref}</span></div>`)}
            </div>
          </div>
        </section>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 14px">
          <section aria-labelledby="asis-tit" style="${CARD}; gap: 10px">
            <div style="display: flex; justify-content: space-between; align-items: baseline"><h2 id="asis-tit" style="${H2}">Asistencia</h2><span style="font-size: 12px; color: #93A6C6">salidas por mes, de 8</span></div>
            <div role="img" aria-label="Asistencia: julio 5, agosto 7, septiembre 8, octubre 6, noviembre 8, diciembre 3 hasta hoy" style="display: flex; align-items: flex-end; gap: 10px; height: 96px">
              ${each(meses, m => `
                <div style="flex: 1; height: 100%; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; gap: 4px">
                  <span style="font-size: 11.5px; font-weight: 700; font-variant-numeric: tabular-nums">${m.n}</span>
                  <div style="width: 100%; max-width: 26px; border-radius: 5px 5px 0 0; ${m.style}"></div>
                </div>`)}
            </div>
            <div aria-hidden="true" style="display: flex; gap: 10px; margin-top: -4px">
              ${each(meses, m => `<span style="flex: 1; text-align: center; font-size: 11px; color: #93A6C6">${m.l}</span>`)}
            </div>
          </section>
          <section aria-labelledby="pts-tit" style="${CARD}; gap: 10px">
            <h2 id="pts-tit" style="${H2}">Puntos e insignias</h2>
            <div style="display: flex; align-items: baseline; gap: 10px"><span style="font-size: 28px; font-weight: 800; font-stretch: 118%; line-height: 1; font-variant-numeric: tabular-nums">1.240</span><span style="font-size: 13px; color: #C9D8F2">4.º en la temporada</span></div>
            <div style="display: flex; flex-wrap: wrap; gap: 8px">
              ${each(badges, b => `
                <span style="display: flex; align-items: center; gap: 6px; font-size: 12.5px; font-weight: 600; border-radius: 999px; padding: 5px 11px; background: rgba(217,119,78,.1); border: 1px solid rgba(150,180,230,.24)">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${b.icon}"></path></svg>${b.t}</span>`)}
            </div>
          </section>
        </div>
      </div>

      ${open ? `
        <aside aria-labelledby="pago-tit" style="flex: 1 1 320px; max-width: 400px; box-sizing: border-box; border-radius: 18px; padding: 20px; background: linear-gradient(170deg, #12305E 0%, #0B1D3D 60%); border: 1px solid rgba(190,215,255,.26); display: flex; flex-direction: column; gap: 16px">
          <div style="display: flex; justify-content: space-between; align-items: center">
            <h2 id="pago-tit" style="margin: 0; font-size: 21px; font-weight: 800; font-stretch: 118%">Registrar pago</h2>
            <button type="button" data-act="closePanel" aria-label="Cerrar registrar pago" style="width: 34px; height: 34px; border-radius: 50%; border: 1px solid rgba(190,215,255,.3); background: transparent; color: #C9D8F2; cursor: pointer; display: flex; align-items: center; justify-content: center"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg></button>
          </div>

          ${paid ? `
            <div role="status" style="border-radius: 14px; padding: 16px; background: rgba(95,212,154,.12); border: 1px solid rgba(95,212,154,.5); display: flex; flex-direction: column; gap: 8px">
              <span style="display: flex; align-items: center; gap: 8px; font-weight: 800; font-stretch: 115%; color: #5FD49A"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"></path></svg>Pago registrado</span>
              <span style="color: #EEF3FB">${confirm}</span>
              <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 4px">
                <a href="${esc(waOk)}" target="_blank" rel="noopener" style="border: 1px solid rgba(190,215,255,.4); border-radius: 999px; padding: 0 14px; min-height: 38px; display: flex; align-items: center; gap: 7px; font-size: 13px; font-weight: 700"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${WA_PATH}"></path></svg>WhatsApp</a>
                <button type="button" data-act="again" style="border: 0; background: transparent; color: ${accent}; font: inherit; font-size: 13px; font-weight: 700; cursor: pointer; padding: 0 8px">Registrar otro</button>
              </div>
            </div>` : `
            <div style="display: flex; flex-direction: column; gap: 14px">
              <label style="display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #C9D8F2">Importe
                <input type="text" value="${esc(s.importe)}" data-model="importe" style="height: 44px; box-sizing: border-box; padding: 0 12px; border-radius: 10px; background: #04132A; border: 1px solid rgba(150,180,230,.3); color: #EEF3FB; font: inherit; font-weight: 700; font-variant-numeric: tabular-nums"></label>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px">
                <label style="display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #C9D8F2">Fecha
                  <input type="date" value="${esc(s.fecha)}" data-model="fecha" style="height: 44px; box-sizing: border-box; padding: 0 10px; border-radius: 10px; background: #04132A; border: 1px solid rgba(150,180,230,.3); color: #EEF3FB; font: inherit; color-scheme: dark"></label>
                <div style="display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #C9D8F2">Período
                  <div style="height: 44px; box-sizing: border-box; display: flex; align-items: center; justify-content: space-between; border-radius: 10px; background: #04132A; border: 1px solid rgba(150,180,230,.3)">
                    <button type="button" data-act="prevPer" aria-label="Mes anterior" style="width: 34px; height: 100%; border: 0; background: transparent; color: #C9D8F2; cursor: pointer; font: inherit; font-size: 16px">&lsaquo;</button>
                    <span aria-live="polite" style="color: #EEF3FB; font-weight: 700">${per}</span>
                    <button type="button" data-act="nextPer" aria-label="Mes siguiente" style="width: 34px; height: 100%; border: 0; background: transparent; color: #C9D8F2; cursor: pointer; font: inherit; font-size: 16px">&rsaquo;</button>
                  </div></div>
              </div>
              <div role="radiogroup" aria-label="Medio de pago" style="display: flex; flex-direction: column; gap: 6px">
                <span style="font-size: 13px; color: #C9D8F2">Medio</span>
                <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; padding: 4px; border-radius: 12px; background: #04132A; border: 1px solid rgba(150,180,230,.22)">
                  ${each(medios, m => `<button type="button" role="radio" aria-checked="${m.on}" data-act="medio" data-v="${m.l}" style="height: 38px; border: 0; border-radius: 9px; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; ${m.style}">${m.l}</button>`)}
                </div>
              </div>
              <label style="display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #C9D8F2">Referencia <span style="color: #93A6C6">(opcional)</span>
                <input type="text" value="${esc(s.ref)}" data-model="ref" placeholder="N.º de operación o comentario" style="height: 44px; box-sizing: border-box; padding: 0 12px; border-radius: 10px; background: #04132A; border: 1px solid rgba(150,180,230,.3); color: #EEF3FB; font: inherit"></label>
              <p style="margin: 0; display: flex; gap: 8px; font-size: 13px; color: #F2C46B; line-height: 1.4"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none; margin-top: 1px"><circle cx="12" cy="12" r="9"></circle><path d="M12 8v5M12 16.5v.01"></path></svg>Esto confirma el pago. Abrir el link no cuenta.</p>
              <button type="button" data-act="register" style="background: #F4E4D2; color: #04132A; font: inherit; font-weight: 800; font-stretch: 115%; font-size: 15px; letter-spacing: .04em; border: 0; border-radius: 999px; min-height: 48px; cursor: pointer">REGISTRAR PAGO</button>
            </div>`}
        </aside>` : ''}
    </div>`;
    },
    actions: {
      openPanel(s) { s.open = true; },
      closePanel(s) { s.open = false; },
      register(s) { s.paid = true; },
      again(s) { s.paid = false; },
      medio(s, el) { s.medio = el.dataset.v; },
      prevPer(s) { s.per = PERS[Math.max(0, PERS.indexOf(s.per) - 1)]; },
      nextPer(s) { s.per = PERS[Math.min(PERS.length - 1, PERS.indexOf(s.per) + 1)]; }
    }
  });

  /* ---------------- Cobros ---------------- */
  const LINK = 'mpago.la/rythmos-cuota';
  const TPL_DEF = {
    pv: 'Hola {nombre}! ¿Cómo andás? Te quería avisar que el próximo {vencimiento} se te vence la cuota. Si querés ir adelantando, la podés abonar por este link: {link}. Cualquier duda me escribís. ¡Abrazo!',
    ve: 'Hola {nombre}! ¿Todo bien? Te escribo porque la cuota venció el {vencimiento} y todavía no nos figura el pago. Son {importe} y la podés abonar acá: {link}. Si ya pagaste, avisame y lo cargo. ¡Abrazo!',
    ad: 'Hola {nombre}! Ya registramos tu pago de {importe}. Quedás al día hasta el {vencimiento}. ¡Gracias por bancar a la tribu!'
  };
  const IMP = '$ [CUOTA]';
  const COBROS = {
    pv: [
      ['Agus Molina', 'Las Victorias', 'jue 10/12', IMP, 'en 2 días', 'jueves 10 de diciembre'],
      ['Flor Paz', 'Barrio Jardín', 'jue 10/12', IMP, 'en 2 días', 'jueves 10 de diciembre'],
      ['Fede Quiroga', 'Km 8', 'jue 10/12', IMP + ' − 10%', 'en 2 días', 'jueves 10 de diciembre'],
      ['Mica Herrera', 'Centro', 'jue 10/12', IMP, 'en 2 días', 'jueves 10 de diciembre'],
      ['Juanchi Ledesma', 'Melipal', 'jue 10/12', IMP, 'en 2 días', 'jueves 10 de diciembre']
    ],
    ve: [
      ['Tomi Acuña', 'Debe noviembre', '10/11', IMP, 'hace 28 días', '10 de noviembre'],
      ['Caro Díaz', 'Debe noviembre', '10/11', IMP, 'hace 28 días', '10 de noviembre'],
      ['Nico Peralta', 'Debe noviembre', '10/11', IMP, 'hace 28 días', '10 de noviembre']
    ],
    ad: [
      ['Sofi Lagos', 'Mercado Pago · 02/12', '10/01', IMP + ' − 10%', 'quedan 33', '10 de enero'],
      ['Juli Ferrán', 'Transferencia · 05/12', '10/01', IMP, 'quedan 33', '10 de enero'],
      ['Meli Ortiz', 'Mercado Pago · 01/12', '10/01', IMP, 'quedan 33', '10 de enero'],
      ['Joaco Vidal', 'Transferencia · 30/11', '10/01', IMP, 'quedan 33', '10 de enero'],
      ['Pato Ríos', 'Becado 100%', '10/01', '$ 0', 'quedan 33', '10 de enero']
    ],
    hi: [
      ['Juli Ferrán', 'Diciembre · Transferencia', '05/12', IMP, 'hace 3 días', '10 de enero'],
      ['Sofi Lagos', 'Diciembre · Mercado Pago', '02/12', IMP + ' − 10%', 'hace 6 días', '10 de enero'],
      ['Meli Ortiz', 'Diciembre · Mercado Pago', '01/12', IMP, 'hace 7 días', '10 de enero'],
      ['Joaco Vidal', 'Diciembre · Transferencia', '30/11', IMP, 'hace 8 días', '10 de enero'],
      ['Lauti Gómez', 'Diciembre · Efectivo', '28/11', IMP, 'hace 10 días', '10 de enero']
    ]
  };
  const TABS = [
    ['pv', 'Por vencer', 5, '#F2C46B', 'Vencen en los próximos 7 días. Un recordatorio a tiempo ahorra persecuciones.', 'Vence'],
    ['ve', 'Vencidas', 3, '#FF8A7A', 'Pasaron los 7 días de gracia. Escribiles con buena onda antes de pasarlos a inactivos.', 'Venció'],
    ['ad', 'Al día', 19, '#5FD49A', 'Pagaron diciembre o están becados. Les toca de nuevo el 10 de enero.', 'Próx. venc.'],
    ['hi', 'Historial', 18, '#C9D8F2', 'Últimos pagos registrados, del más nuevo al más viejo.', 'Pagó']
  ];
  const tplKey = (tab) => tab === 've' ? 've' : (tab === 'pv' ? 'pv' : 'ad');

  RX.screen('admin/cobros', {
    layout: 'desk',
    side: 'cobros',
    init: () => ({ tab: 'pv', sel: 0, tpl_pv: TPL_DEF.pv, tpl_ve: TPL_DEF.ve, tpl_ad: TPL_DEF.ad }),
    render(s) {
      const tab = s.tab;
      const key = tplKey(tab);
      const tpl = s['tpl_' + key];
      const cur = TABS.find(t => t[0] === tab);
      const tabs = TABS.map(([id, l, n, c]) => ({
        id, l, n, sel: id === tab ? 'true' : 'false',
        style: id === tab ? 'color: #FFFFFF; box-shadow: inset 0 -2px 0 ' + accent : 'color: #93A6C6',
        countStyle: 'color: #04132A; background: ' + c
      }));
      const list = COBROS[tab];
      const selIdx = Math.min(s.sel || 0, list.length - 1);
      const fill = (d) => tpl
        .split('{nombre}').join(d[0].split(' ')[0])
        .split('{vencimiento}').join(d[5])
        .split('{link}').join(LINK)
        .split('{importe}').join(d[3]);
      const waOf = (d) => wa(fill(d));
      const dayColor = tab === 've' ? '#FF8A7A' : (tab === 'pv' ? '#F2C46B' : '#93A6C6');
      const rows = list.map((d, i) => ({
        i, name: d[0], sub: d[1], date: d[2], imp: d[3], days: d[4],
        ini: d[0].split(' ').map(w => w[0]).join(''),
        sel: i === selIdx ? 'true' : 'false',
        rowStyle: i === selIdx ? 'background: rgba(217,119,78,.1); box-shadow: inset 0 0 0 1px rgba(217,119,78,.4)' : 'background: transparent',
        daysStyle: 'color: ' + dayColor,
        pickLabel: 'Ver vista previa para ' + d[0],
        wa: waOf(d),
        waLabel: 'Mandarle WhatsApp a ' + d[0]
      }));
      const vars = ['{nombre}', '{vencimiento}', '{link}', '{importe}'];
      const sd = list[selIdx];
      const extra = { ad: 14, hi: 13 }[tab];
      const tplFor = key === 'pv' ? 'Recordatorio' : (key === 've' ? 'Cuota vencida' : 'Agradecimiento');
      const COLS = 'minmax(160px, 1.6fr) 1fr 1fr 0.8fr 120px';

      return `
    <div style="max-width: 1160px; margin: 0 auto; display: flex; flex-direction: column; gap: 20px">

      <header style="display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px">
        <div style="display: flex; flex-direction: column; gap: 4px">
          <span style="font-size: 11px; letter-spacing: .28em; text-transform: uppercase; font-stretch: 125%; color: #E8D3BC; font-weight: 600">Cobros</span>
          <h1 style="margin: 0; font-size: 32px; line-height: 1.05; font-weight: 800; font-stretch: 125%; letter-spacing: -0.01em">Cobros y vencimientos</h1>
          <p style="margin: 0; color: #C9D8F2">La cuota vence el 10 de cada mes. Los pagos se cargan a mano desde la ficha de cada socio.</p>
        </div>
        <a href="#/admin/socio" style="background: #F4E4D2; color: #04132A; font-weight: 800; font-stretch: 115%; font-size: 13.5px; letter-spacing: .04em; border-radius: 999px; padding: 0 20px; min-height: 42px; box-sizing: border-box; display: flex; align-items: center; gap: 8px">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>REGISTRAR PAGO</a>
      </header>

      <section aria-label="Resumen de diciembre" style="border-radius: 16px; padding: 16px 20px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); display: flex; flex-wrap: wrap; align-items: center; gap: 14px 28px">
        <div style="display: flex; align-items: baseline; gap: 10px">
          <span style="font-size: 30px; font-weight: 800; font-stretch: 118%; line-height: 1; font-variant-numeric: tabular-nums">18 de 27</span>
          <span style="color: #C9D8F2">pagaron diciembre</span>
        </div>
        <div style="flex: 1 1 300px; display: flex; flex-direction: column; gap: 8px">
          <div role="img" aria-label="De 27 socios: 18 pagaron, 1 becado, 5 por vencer, 3 vencidas" style="display: flex; height: 10px; border-radius: 999px; overflow: hidden; gap: 2px">
            <div style="flex: 18; background: #5FD49A"></div><div style="flex: 1; background: rgba(95,212,154,.45)"></div><div style="flex: 5; background: #F2C46B"></div><div style="flex: 3; background: #FF8A7A"></div>
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: 6px 16px; font-size: 12.5px; color: #C9D8F2; font-variant-numeric: tabular-nums">
            <span style="display: flex; align-items: center; gap: 6px"><span style="width: 8px; height: 8px; border-radius: 50%; background: #5FD49A"></span>Pagaron 18</span>
            <span style="display: flex; align-items: center; gap: 6px"><span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(95,212,154,.45)"></span>Becado 1</span>
            <span style="display: flex; align-items: center; gap: 6px"><span style="width: 8px; height: 8px; border-radius: 50%; background: #F2C46B"></span>Por vencer 5</span>
            <span style="display: flex; align-items: center; gap: 6px"><span style="width: 8px; height: 8px; border-radius: 50%; background: #FF8A7A"></span>Vencidas 3</span>
          </div>
        </div>
      </section>

      <div style="display: flex; flex-wrap: wrap; gap: 20px; align-items: flex-start">

        <section aria-label="Lista de cobros" style="flex: 1 1 520px; min-width: 0; border-radius: 16px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); display: flex; flex-direction: column">
          <div role="tablist" aria-label="Estado de las cuotas" style="display: flex; gap: 4px; padding: 10px 12px 0; border-bottom: 1px solid rgba(150,180,230,.16); overflow-x: auto">
            ${each(tabs, t => `<button type="button" role="tab" aria-selected="${t.sel}" data-act="tab" data-id="${t.id}" style="height: 44px; padding: 0 14px; border: 0; background: transparent; font: inherit; font-size: 13.5px; font-weight: 700; cursor: pointer; white-space: nowrap; display: flex; align-items: center; gap: 8px; ${t.style}">${t.l}<span style="font-size: 11.5px; border-radius: 999px; padding: 1px 8px; font-variant-numeric: tabular-nums; ${t.countStyle}">${t.n}</span></button>`)}
          </div>
          <div style="padding: 8px 12px 4px; font-size: 12.5px; color: #93A6C6">${cur[4]}</div>
          <div style="overflow-x: auto">
            <div role="tabpanel" style="min-width: 520px; display: flex; flex-direction: column; padding: 0 8px 8px">
              <div aria-hidden="true" style="display: grid; grid-template-columns: ${COLS}; gap: 10px; padding: 8px 10px; color: #93A6C6; font-size: 11px; letter-spacing: .2em; text-transform: uppercase; font-stretch: 125%">
                <span>Socio</span><span>${cur[5]}</span><span>Importe</span><span>Días</span><span></span>
              </div>
              ${each(rows, r => `
                <div style="display: grid; grid-template-columns: ${COLS}; gap: 10px; align-items: center; padding: 8px 10px; border-radius: 12px; ${r.rowStyle}">
                  <button type="button" data-act="sel" data-i="${r.i}" aria-pressed="${r.sel}" aria-label="${esc(r.pickLabel)}" style="display: flex; align-items: center; gap: 10px; padding: 0; border: 0; background: transparent; color: #EEF3FB; font: inherit; text-align: left; cursor: pointer">
                    <span style="width: 32px; height: 32px; flex: none; border-radius: 50%; background: #1C3D70; display: flex; align-items: center; justify-content: center; font-size: 11.5px; font-weight: 700">${r.ini}</span>
                    <span style="display: flex; flex-direction: column; line-height: 1.25"><span style="font-weight: 600">${r.name}</span><span style="font-size: 12px; color: #93A6C6">${r.sub}</span></span>
                  </button>
                  <span style="font-variant-numeric: tabular-nums">${r.date}</span>
                  <span style="font-variant-numeric: tabular-nums; color: #C9D8F2">${r.imp}</span>
                  <span style="font-size: 12.5px; font-weight: 700; font-variant-numeric: tabular-nums; ${r.daysStyle}">${r.days}</span>
                  <a href="${esc(r.wa)}" target="_blank" rel="noopener" aria-label="${esc(r.waLabel)}" style="justify-self: end; height: 34px; padding: 0 12px; border-radius: 999px; border: 1px solid rgba(190,215,255,.4); display: flex; align-items: center; gap: 6px; font-size: 12.5px; font-weight: 700">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${WA_PATH}"></path></svg>WhatsApp</a>
                </div>`)}
              ${extra ? `<a href="#/admin/socios" style="padding: 10px; font-size: 13px; color: ${accent}">Y ${extra} más · ver en Socios</a>` : ''}
            </div>
          </div>
        </section>

        <aside aria-label="Mensaje de WhatsApp" style="flex: 1 1 340px; max-width: 440px; min-width: 0; display: flex; flex-direction: column; gap: 14px">
          <div style="border-radius: 16px; padding: 14px 16px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); display: flex; align-items: center; gap: 12px">
            <span style="width: 36px; height: 36px; flex: none; border-radius: 10px; background: rgba(217,119,78,.12); display: flex; align-items: center; justify-content: center; color: ${accent}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"></path><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"></path></svg></span>
            <div style="flex: 1; min-width: 0; display: flex; flex-direction: column"><span style="font-size: 12px; color: #93A6C6">Link de pago de Mercado Pago</span><span style="font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap">${LINK}</span></div>
            <a href="#/admin/config" style="font-size: 13px; font-weight: 700; color: ${accent}">Cambiar</a>
          </div>

          <section aria-labelledby="tpl-tit" style="border-radius: 16px; padding: 16px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); display: flex; flex-direction: column; gap: 10px">
            <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 8px">
              <h2 id="tpl-tit" style="margin: 0; font-size: 17px; font-weight: 800; font-stretch: 118%">Plantilla del mensaje</h2>
              <span style="font-size: 12px; color: #93A6C6">${tplFor}</span>
            </div>
            <label for="tpl" style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0)">Texto de la plantilla</label>
            <textarea id="tpl" data-model="tpl_${key}" data-rerender="input" rows="5" style="resize: vertical; box-sizing: border-box; width: 100%; padding: 12px; border-radius: 12px; background: #04132A; border: 1px solid rgba(150,180,230,.3); color: #EEF3FB; font: inherit; font-size: 13.5px; line-height: 1.5">${esc(tpl)}</textarea>
            <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 6px">
              <span style="font-size: 12px; color: #93A6C6; margin-right: 2px">Insertar</span>
              ${each(vars, v => `<button type="button" data-act="addVar" data-v="${v}" style="height: 30px; padding: 0 10px; border-radius: 999px; border: 1px solid rgba(217,119,78,.45); background: rgba(217,119,78,.08); color: ${accent}; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer">${v}</button>`)}
            </div>
            <span style="font-size: 12px; color: #93A6C6">Se puede retocar antes de mandarlo: el botón abre WhatsApp con el texto listo.</span>
          </section>

          <section aria-labelledby="prev-tit" style="border-radius: 16px; padding: 16px; background: #071833; border: 1px solid rgba(150,180,230,.16); display: flex; flex-direction: column; gap: 12px">
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px">
              <h2 id="prev-tit" style="margin: 0; font-size: 11px; letter-spacing: .28em; text-transform: uppercase; font-stretch: 125%; color: #E8D3BC; font-weight: 600">Vista previa</h2>
              <span style="font-size: 12.5px; color: #C9D8F2">Para ${sd[0]}</span>
            </div>
            <div style="align-self: flex-end; max-width: 92%; border-radius: 16px 16px 4px 16px; padding: 12px 14px; background: #1C3D70; border: 1px solid rgba(190,215,255,.22); display: flex; flex-direction: column; gap: 6px">
              <span style="font-size: 14px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere">${esc(fill(sd))}</span>
              <span style="align-self: flex-end; font-size: 11px; color: #93A6C6">Marki · 10:42</span>
            </div>
            <a href="${esc(waOf(sd))}" target="_blank" rel="noopener" style="align-self: flex-start; background: #F4E4D2; color: #04132A; font-weight: 800; font-stretch: 115%; font-size: 13.5px; letter-spacing: .04em; border-radius: 999px; padding: 0 18px; min-height: 42px; display: flex; align-items: center; gap: 8px">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${WA_PATH}"></path></svg>ABRIR EN WHATSAPP</a>
          </section>
        </aside>
      </div>
    </div>`;
    },
    actions: {
      tab(s, el) { s.tab = el.dataset.id; s.sel = 0; },
      sel(s, el) { s.sel = Number(el.dataset.i); },
      addVar(s, el) {
        const k = 'tpl_' + tplKey(s.tab);
        const t = s[k] || '';
        s[k] = t + (t.endsWith(' ') ? '' : ' ') + el.dataset.v;
      }
    }
  });
})();
