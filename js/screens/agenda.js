/* Inicio del socio, Agenda, Actividad, Trivia y Cena */
(function () {
  const { IMG, MAPS, C, icon, esc, each, logo } = RX;
  window.RXDemo = window.RXDemo || {};
  const accent = C.accent;

  const CHECK = (size, sw) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5 10 17 19 7"></path></svg>`;
  const BACK = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"></path></svg>`;
  const mapLink = 'color: #F4E4D2; text-decoration: underline; text-decoration-color: rgba(244,228,210,.45); text-underline-offset: 3px';

  /* ---------- INICIO ---------- */
  RX.screen('inicio', {
    layout: 'phone',
    tab: 'inicio',
    render: () => {
      const anotada = !!window.RXDemo.anotada;
      return `
<div style="position: relative">
  <div style="padding: 16px 20px 20px; display: flex; flex-direction: column; gap: 16px">

    <div style="display: flex; align-items: center; justify-content: space-between; height: 40px">
      ${logo(13)}
      <a href="#/perfil" aria-label="Mi perfil" style="width: 38px; height: 38px; border-radius: 50%; background: #1C3D70; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 14px; border: 1px solid rgba(190,215,255,.3)">SL</a>
    </div>

    <div style="display: flex; flex-direction: column; gap: 4px">
      <h1 style="margin: 0; font-size: 30px; line-height: 1.05; font-weight: 800; font-stretch: 125%; letter-spacing: -0.01em">Hola, Sofi</h1>
      <p style="margin: 0; color: #93A6C6; font-size: 14px">Martes 8 de diciembre · hoy se corre</p>
    </div>

    <div style="border-radius: 20px; padding: 18px; background: linear-gradient(160deg, #1C3D70 0%, #0E2550 55%, #0A1C3C 100%); border: 1px solid rgba(190,215,255,.22); position: relative; z-index: 0; overflow: hidden; display: flex; flex-direction: column; gap: 14px">
      <img src="${IMG.faunoTerra}" alt="" aria-hidden="true" style="position: absolute; right: -18px; bottom: -26px; height: 190px; width: auto; opacity: .22; z-index: -1; pointer-events: none">
      <div style="display: flex; justify-content: space-between; align-items: center">
        <span style="font-size: 11px; letter-spacing: .28em; text-transform: uppercase; font-stretch: 125%; color: #E8D3BC; font-weight: 600">Tu próxima salida</span>
        <span style="font-size: 12px; font-weight: 700; color: #04132A; background: ${accent}; border-radius: 999px; padding: 3px 10px">HOY</span>
      </div>
      <div style="display: flex; flex-direction: column; gap: 2px">
        <span style="font-size: 26px; font-weight: 800; font-stretch: 118%; line-height: 1.05">Running Oeste</span>
        <span style="color: #C9D8F2; font-size: 14.5px">18:30 · <a href="${MAPS.oeste}" target="_blank" rel="noopener" style="${mapLink}">${MAPS.oesteNombre}</a> · 1 h 30</span>
      </div>
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px">
        <div style="display: flex; align-items: center; gap: 8px">
          <div style="display: flex">
            <span style="width: 28px; height: 28px; border-radius: 50%; background: #3B6DB3; border: 2px solid #0E2550; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center">MA</span>
            <span style="width: 28px; height: 28px; border-radius: 50%; background: #5B86C4; border: 2px solid #0E2550; margin-left: -8px; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center">JP</span>
            <span style="width: 28px; height: 28px; border-radius: 50%; background: #7FA3D6; border: 2px solid #0E2550; margin-left: -8px; font-size: 11px; font-weight: 700; color: #04132A; display: flex; align-items: center; justify-content: center">LU</span>
          </div>
          <span style="font-size: 13.5px; color: #C9D8F2">${anotada ? '15 van' : '14 van'}</span>
        </div>
        ${anotada
          ? `<span role="status" style="display: flex; align-items: center; gap: 6px; font-size: 15px; font-weight: 800; font-stretch: 115%; color: ${accent}; border: 1px solid ${accent}; border-radius: 999px; padding: 12px 20px; min-height: 44px; box-sizing: border-box">Anotada ${CHECK(18, 2.4)}</span>`
          : `<a href="#/trivia" style="background: #F4E4D2; color: #04132A; font-weight: 800; font-stretch: 115%; font-size: 15px; letter-spacing: .04em; border-radius: 999px; padding: 12px 26px; min-height: 44px; box-sizing: border-box; display: flex; align-items: center">VOY</a>`}
      </div>
    </div>

    <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px">
      <a href="#/play" style="border-radius: 16px; padding: 14px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); display: flex; flex-direction: column; gap: 6px">
        <div style="display: flex; align-items: center; gap: 6px; color: #93A6C6; font-size: 12.5px">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-3.5 2-5 1 1.5 2 2 3 2-1-2.5-1-4.5 0-7z"></path></svg>
          Racha
        </div>
        <span style="font-size: 24px; font-weight: 800; font-stretch: 118%; line-height: 1">6 semanas</span>
        <span style="font-size: 12px; color: #93A6C6">1 comodín disponible</span>
      </a>
      <a href="#/play" style="border-radius: 16px; padding: 14px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); display: flex; flex-direction: column; gap: 6px">
        <div style="display: flex; align-items: center; gap: 6px; color: #93A6C6; font-size: 12.5px">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"></path></svg>
          Puntos
        </div>
        <span style="font-size: 24px; font-weight: 800; font-stretch: 118%; line-height: 1; font-variant-numeric: tabular-nums">1.240</span>
        <span style="font-size: 12px; color: #93A6C6">4.º en la temporada</span>
      </a>
    </div>

    <div style="border-radius: 16px; padding: 14px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); display: flex; flex-direction: column; gap: 10px">
      <div style="display: flex; justify-content: space-between; align-items: baseline">
        <span style="font-size: 13px; color: #93A6C6">Meta del club · diciembre</span>
        <span style="font-size: 13px; font-weight: 700; font-variant-numeric: tabular-nums">212 / 300</span>
      </div>
      <div style="height: 8px; border-radius: 999px; background: rgba(150,180,230,.16); overflow: hidden">
        <div style="width: 71%; height: 100%; border-radius: 999px; background: ${accent}"></div>
      </div>
      <span style="font-size: 12.5px; color: #C9D8F2">Entre todos, 300 salidas este mes. Faltan 88.</span>
    </div>

    <div style="display: flex; flex-direction: column; gap: 8px">
      <div style="display: flex; justify-content: space-between; align-items: center">
        <span style="font-size: 11px; letter-spacing: .28em; text-transform: uppercase; font-stretch: 125%; color: #E8D3BC; font-weight: 600">Se viene</span>
        <a href="#/agenda" style="font-size: 13px; color: ${accent}">Ver agenda</a>
      </div>
      <a href="#/actividad" style="display: flex; align-items: center; gap: 12px; padding: 10px 0; border-bottom: 1px solid rgba(150,180,230,.14)">
        <div style="width: 44px; text-align: center; display: flex; flex-direction: column"><span style="font-size: 11px; color: #93A6C6">SÁB</span><span style="font-size: 20px; font-weight: 800; line-height: 1">12</span></div>
        <div style="flex: 1; display: flex; flex-direction: column"><span style="font-weight: 600">Fondo Cerro Otto</span><span style="font-size: 13px; color: #93A6C6">8:30 · 16 km · Media</span></div>
        <span style="font-size: 11px; font-weight: 700; color: #04132A; background: #EEF3FB; border-radius: 999px; padding: 3px 9px">FONDO</span>
      </a>
      <a href="#/cena" style="display: flex; align-items: center; gap: 12px; padding: 10px 0">
        <div style="width: 44px; text-align: center; display: flex; flex-direction: column"><span style="font-size: 11px; color: #93A6C6">VIE</span><span style="font-size: 20px; font-weight: 800; line-height: 1">18</span></div>
        <div style="flex: 1; display: flex; flex-direction: column"><span style="font-weight: 600">Cena de fin de año</span><span style="font-size: 13px; color: #93A6C6">21:00 · se puede ir con acompañante</span></div>
        <span style="font-size: 11px; font-weight: 700; color: #EEF3FB; border: 1px solid rgba(190,215,255,.4); border-radius: 999px; padding: 2px 9px">CENA</span>
      </a>
    </div>
  </div>
</div>`;
    }
  });

  /* ---------- AGENDA ---------- */
  const WEEKS = [
    { label: 'Semana del 7 al 13 dic', sub: 'Martes 8 · hoy se corre en el Oeste', days: [['LUN', 7, 1, 1], ['MAR', 8, 1, 0], ['MIÉ', 9, 1, 0], ['JUE', 10, 1, 0], ['VIE', 11, 0, 0], ['SÁB', 12, 1, 0], ['DOM', 13, 1, 0]] },
    { label: 'Semana del 14 al 20 dic', sub: 'La semana de la cena. Ojo con el postre', days: [['LUN', 14, 1, 0], ['MAR', 15, 1, 0], ['MIÉ', 16, 1, 0], ['JUE', 17, 1, 0], ['VIE', 18, 1, 0], ['SÁB', 19, 0, 0], ['DOM', 20, 0, 0]] }
  ];
  const OESTE = MAPS.oesteNombre;
  const ESTE = MAPS.esteNombre;
  const DATA = [
    [
      { dow: 'MAR', num: 8, today: true, items: [{ kind: 'running', title: 'Running Oeste', meta: `18:30 · ${OESTE} · 14 van`, going: true, href: '#/actividad' }] },
      { dow: 'MIÉ', num: 9, items: [{ kind: 'running', title: 'Running Este', meta: `18:30 · ${ESTE} · 9 van`, going: false, href: '#/actividad' }] },
      { dow: 'SÁB', num: 12, items: [{ kind: 'fondos', title: 'Fondo Cerro Otto', meta: '8:30 · 16 km · Media · 18 van', going: false, href: '#/actividad' }] },
      { dow: 'DOM', num: 13, items: [{ kind: 'eventos', title: 'Circuito Chico 12K', meta: '9:00 · Llao Llao · 11 del club', going: true, href: '#/actividad' }] }
    ],
    [
      { dow: 'LUN', num: 14, items: [{ kind: 'running', title: 'Running Este', meta: `18:30 · ${ESTE} · 6 van`, going: false, href: '#/actividad' }] },
      { dow: 'MAR', num: 15, items: [{ kind: 'running', title: 'Running Oeste', meta: `18:30 · ${OESTE} · 4 van`, going: false, href: '#/actividad' }] },
      { dow: 'JUE', num: 17, items: [{ kind: 'running', title: 'Running Oeste', meta: `18:30 · ${OESTE} · 3 van`, going: false, href: '#/actividad' }] },
      { dow: 'VIE', num: 18, items: [{ kind: 'cenas', title: 'Cena de fin de año', meta: '21:00 · en lo de Juli · 22 de 30', going: false, href: '#/cena' }] }
    ]
  ];
  const TYPE_LABEL = { running: 'RUNNING', fondos: 'FONDO', cenas: 'CENA', eventos: 'EVENTO' };
  const CHIP_BASE = 'font-size: 10.5px; font-weight: 700; letter-spacing: .04em; border-radius: 999px; padding: 2px 8px; flex-shrink: 0; white-space: nowrap; ';
  const CHIP = {
    running: CHIP_BASE + 'color: ' + accent + '; border: 1px solid ' + accent + ';',
    fondos: CHIP_BASE + 'color: #04132A; background: #EEF3FB; border: 1px solid #EEF3FB;',
    cenas: CHIP_BASE + 'color: #EEF3FB; border: 1px solid rgba(190,215,255,.4);',
    eventos: CHIP_BASE + 'color: #F2C46B; border: 1px solid #F2C46B;'
  };
  const FILTERS = [['todo', 'Todo'], ['running', 'Running'], ['fondos', 'Fondos'], ['cenas', 'Cenas'], ['eventos', 'Eventos']];
  const FILTER_NAME = { todo: 'actividades', running: 'salidas de running', fondos: 'fondos', cenas: 'cenas', eventos: 'eventos' };

  RX.screen('agenda', {
    layout: 'phone',
    tab: 'agenda',
    init: () => ({ week: 0, filter: 'todo' }),
    render: (s) => {
      const week = s.week;
      const filter = s.filter;
      const anotada = !!window.RXDemo.anotada;
      const groups = DATA[week].map(g => ({
        dow: g.dow,
        num: g.num,
        numStyle: 'font-size: 20px; font-weight: 800; line-height: 1; font-variant-numeric: tabular-nums; color: ' + (g.today ? accent : '#EEF3FB') + ';',
        items: g.items.filter(it => filter === 'todo' || it.kind === filter).map(it => ({
          ...it,
          type: TYPE_LABEL[it.kind],
          chipStyle: CHIP[it.kind],
          voyHref: it.kind === 'cenas' ? '#/cena' : '#/trivia',
          voyLabel: 'Voy a ' + it.title
        }))
      })).filter(g => g.items.length > 0);
      const days = WEEKS[week].days.map(([dow, num, has, past]) => {
        const today = week === 0 && num === 8;
        return {
          dow,
          num,
          style: 'height: 54px; border-radius: 14px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; ' + (today ? 'background: ' + accent + '; color: #04132A;' : 'background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); color: ' + (past ? '#93A6C6' : '#EEF3FB') + ';'),
          dotStyle: 'width: 5px; height: 5px; border-radius: 50%; background: ' + (has ? (today ? '#04132A' : accent) : 'transparent') + ';'
        };
      });
      const prevColor = week === 0 ? '#5A6E8F' : '#EEF3FB';
      const nextColor = week === 1 ? '#5A6E8F' : '#EEF3FB';
      return `
<div style="padding: 16px 20px 20px; display: flex; flex-direction: column; gap: 14px">

  <div style="display: flex; align-items: center; justify-content: space-between; height: 40px">
    ${logo(13)}
    <a href="#/perfil" aria-label="Mi perfil" style="width: 38px; height: 38px; border-radius: 50%; background: #1C3D70; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 14px; border: 1px solid rgba(190,215,255,.3)">SL</a>
  </div>

  <div style="display: flex; flex-direction: column; gap: 4px">
    <h1 style="margin: 0; font-size: 30px; line-height: 1.05; font-weight: 800; font-stretch: 125%; letter-spacing: -0.01em">Agenda</h1>
    <p style="margin: 0; color: #93A6C6; font-size: 14px">${WEEKS[week].sub}</p>
  </div>

  <div style="display: flex; flex-direction: column; gap: 8px">
    <div style="display: flex; align-items: center; justify-content: space-between; height: 28px">
      <span style="font-size: 11px; letter-spacing: .28em; text-transform: uppercase; font-stretch: 125%; color: #E8D3BC; font-weight: 600">${WEEKS[week].label}</span>
      <div style="display: flex; gap: 6px">
        <button type="button" data-act="week" data-w="0" aria-label="Semana anterior" style="width: 32px; height: 28px; border-radius: 999px; border: 1px solid rgba(190,215,255,.4); background: transparent; color: ${prevColor}; display: flex; align-items: center; justify-content: center; cursor: pointer; padding: 0">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg>
        </button>
        <button type="button" data-act="week" data-w="1" aria-label="Semana siguiente" style="width: 32px; height: 28px; border-radius: 999px; border: 1px solid rgba(190,215,255,.4); background: transparent; color: ${nextColor}; display: flex; align-items: center; justify-content: center; cursor: pointer; padding: 0">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg>
        </button>
      </div>
    </div>
    <div style="display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 6px">
      ${each(days, d => `
      <div style="${d.style}">
        <span style="font-size: 10.5px; letter-spacing: .08em; font-weight: 600">${d.dow}</span>
        <span style="font-size: 17px; font-weight: 800; line-height: 1; font-variant-numeric: tabular-nums">${d.num}</span>
        <span style="${d.dotStyle}"></span>
      </div>`)}
    </div>
  </div>

  <div role="group" aria-label="Filtrar actividades" style="display: flex; gap: 6px; overflow-x: auto">
    ${each(FILTERS, ([key, label]) => {
      const on = key === filter;
      return `<button type="button" data-act="filter" data-f="${key}" aria-pressed="${on ? 'true' : 'false'}" style="height: 36px; padding: 0 12px; border-radius: 999px; font-family: inherit; font-size: 13px; cursor: pointer; flex-shrink: 0; ${on ? 'background: #F4E4D2; color: #04132A; font-weight: 800; border: 1px solid #FFFFFF;' : 'background: transparent; color: #C9D8F2; font-weight: 600; border: 1px solid rgba(190,215,255,.4);'}">${label}</button>`;
    })}
  </div>

  <div style="display: flex; flex-direction: column; gap: 10px">
    ${each(groups, g => `
    <div style="display: flex; gap: 10px; align-items: flex-start">
      <div style="width: 40px; flex-shrink: 0; text-align: center; display: flex; flex-direction: column; padding-top: 10px">
        <span style="font-size: 11px; color: #93A6C6">${g.dow}</span>
        <span style="${g.numStyle}">${g.num}</span>
      </div>
      <div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 8px">
        ${each(g.items, it => `
        <div style="border-radius: 16px; padding: 10px 10px 10px 12px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); display: flex; align-items: center; gap: 8px; min-height: 64px; box-sizing: border-box">
          <a href="${it.href}" style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px">
            <span style="display: flex; align-items: center; gap: 7px; min-width: 0">
              <span style="${it.chipStyle}">${it.type}</span>
              <span style="font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">${esc(it.title)}</span>
            </span>
            <span style="font-size: 12.5px; color: #93A6C6; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">${esc(it.meta)}</span>
          </a>
          ${it.going ? `
          <span style="display: flex; align-items: center; gap: 4px; font-size: 12.5px; font-weight: 700; color: ${accent}; padding-right: 4px">
            ${CHECK(16, 2.4)}Anotada</span>` : `
          <a href="${it.voyHref}" aria-label="${esc(it.voyLabel)}" style="background: #F4E4D2; color: #04132A; font-weight: 800; font-stretch: 115%; font-size: 13.5px; letter-spacing: .04em; border-radius: 999px; padding: 0 16px; min-height: 44px; box-sizing: border-box; display: flex; align-items: center; flex-shrink: 0">VOY</a>`}
        </div>`)}
      </div>
    </div>`)}
    ${groups.length === 0 ? `
    <div style="border-radius: 16px; padding: 18px; background: #0B1D3D; border: 1px dashed rgba(150,180,230,.3); display: flex; flex-direction: column; gap: 4px">
      <span style="font-weight: 700">Esta semana no hay ${FILTER_NAME[filter]}.</span>
      <span style="font-size: 13px; color: #93A6C6">Probá con la otra semana o con "Todo". Las zapatillas esperan.</span>
    </div>` : ''}
  </div>
</div>`;
    },
    actions: {
      week(s, el) { s.week = Number(el.dataset.w) === 1 ? 1 : 0; },
      filter(s, el) { s.filter = el.dataset.f || 'todo'; }
    }
  });

  /* ---------- ACTIVIDAD ---------- */
  const STATS = [
    { label: 'Distancia', value: '16 km' },
    { label: 'Desnivel', value: '+650 m' },
    { label: 'Dificultad', value: 'Media' },
    { label: 'Duración', value: '2 h 30' }
  ];
  const PEOPLE = [['MA', '#3B6DB3', '#EEF3FB'], ['MK', '#5B86C4', '#EEF3FB'], ['JU', '#7FA3D6', '#04132A'], ['LU', '#A9C2E6', '#04132A']];

  RX.screen('actividad', {
    layout: 'phone',
    render: () => `
<div style="position: relative; min-height: 100%; display: flex; flex-direction: column">
  <div style="padding: 12px 20px 20px; display: flex; flex-direction: column; gap: 12px">

    <div style="display: flex; align-items: center; gap: 12px; height: 44px">
      <a href="#/agenda" aria-label="Volver a la agenda" style="width: 44px; height: 44px; border-radius: 50%; border: 1px solid rgba(190,215,255,.4); display: flex; align-items: center; justify-content: center; flex-shrink: 0">
        ${BACK}
      </a>
      <span style="font-size: 11px; letter-spacing: .28em; text-transform: uppercase; font-stretch: 125%; color: #E8D3BC; font-weight: 600">Fondo de finde</span>
    </div>

    <div style="display: flex; flex-direction: column; gap: 6px">
      <div style="display: flex; align-items: center; gap: 8px">
        <span style="font-size: 11px; font-weight: 700; color: #04132A; background: #EEF3FB; border-radius: 999px; padding: 3px 9px">FONDO</span>
        <span style="font-size: 13.5px; color: #C9D8F2">Sábado 12 de diciembre · 8:30</span>
      </div>
      <h1 style="margin: 0; font-size: 30px; line-height: 1.05; font-weight: 800; font-stretch: 125%; letter-spacing: -0.01em">Fondo Cerro Otto</h1>
    </div>

    <div style="position: relative; height: 150px; border-radius: 16px; overflow: hidden; background: #0A1C3C; border: 1px solid rgba(150,180,230,.16)">
      <svg width="350" height="150" viewBox="0 0 350 150" fill="none" role="img" aria-label="Mapa del recorrido: sube por el camino del teleférico y vuelve por Piedras Blancas" style="display: block">
        <path d="M-10 120 C 60 100, 120 130, 190 110 S 300 70, 360 90" stroke="rgba(150,180,230,.12)" stroke-width="1"></path>
        <path d="M-10 95 C 50 80, 110 105, 180 85 S 290 45, 360 62" stroke="rgba(150,180,230,.12)" stroke-width="1"></path>
        <path d="M60 70 C 110 30, 210 20, 260 50 C 290 70, 240 95, 180 92 C 120 90, 70 95, 60 70 Z" stroke="rgba(150,180,230,.16)" stroke-width="1"></path>
        <path d="M110 66 C 140 45, 200 40, 228 56 C 240 66, 210 78, 170 76 C 135 75, 105 80, 110 66 Z" stroke="rgba(150,180,230,.2)" stroke-width="1"></path>
        <path d="M0 140 L 350 140" stroke="rgba(150,180,230,.1)" stroke-width="6"></path>
        <path d="M44 128 C 70 120, 80 104, 98 92 S 130 74, 150 66 S 186 52, 200 58" stroke="${accent}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M200 58 C 224 70, 240 88, 232 104 S 190 118, 150 122 S 76 132, 44 128" stroke="${accent}" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 7"></path>
        <circle cx="44" cy="128" r="6" fill="#04132A" stroke="#FFFFFF" stroke-width="2.5"></circle>
        <circle cx="200" cy="58" r="4" fill="${accent}"></circle>
        <text x="208" y="50" fill="#C9D8F2" font-size="11" font-family="Archivo, sans-serif">Cumbre 1.405 m</text>
        <text x="56" y="120" fill="#C9D8F2" font-size="11" font-family="Archivo, sans-serif">Largada</text>
      </svg>
      <a href="https://www.google.com/maps/search/?api=1&amp;query=Teleferico+Cerro+Otto+Bariloche" target="_blank" rel="noopener" style="position: absolute; right: 10px; top: 10px; display: flex; align-items: center; gap: 6px; min-height: 36px; padding: 0 12px; border-radius: 999px; background: rgba(4,19,42,.88); border: 1px solid rgba(190,215,255,.4); font-size: 12.5px; font-weight: 700">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"></path></svg>Abrir en Google Maps</a>
    </div>

    <div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px">
      ${each(STATS, st => `
      <div style="border-radius: 14px; padding: 10px 8px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); display: flex; flex-direction: column; gap: 4px">
        <span style="font-size: 11px; color: #93A6C6">${st.label}</span>
        <span style="font-size: 16px; font-weight: 800; font-stretch: 108%; line-height: 1; font-variant-numeric: tabular-nums; white-space: nowrap">${st.value}</span>
      </div>`)}
    </div>

    <div style="border-radius: 16px; padding: 12px 14px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); display: flex; align-items: center; gap: 12px">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink: 0"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"></path><circle cx="12" cy="9.5" r="2.5"></circle></svg>
      <div style="display: flex; flex-direction: column">
        <span style="font-size: 12.5px; color: #93A6C6">Punto de encuentro · 8:15</span>
        <span style="font-weight: 600">Base del Teleférico Cerro Otto</span>
      </div>
    </div>

    <p style="margin: 0; font-size: 14px; color: #C9D8F2; line-height: 1.45">Subimos por el camino del teleférico y bajamos por Piedras Blancas. La bajada tiene partes técnicas: vamos a paso charlable y nadie queda atrás. Al final, mate en la base.</p>

    <div style="border-radius: 14px; padding: 10px 14px; border: 1px solid rgba(242,196,107,.35); background: rgba(242,196,107,.07); display: flex; align-items: center; gap: 10px">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F2C46B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink: 0"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"></path></svg>
      <span style="font-size: 13.5px">Llevá agua y rompevientos. Arriba el viento no perdona.</span>
    </div>

    <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px">
      <div style="display: flex; align-items: center; gap: 8px">
        <div style="display: flex">
          ${each(PEOPLE, ([ini, bg, fg], i) => `<span style="width: 28px; height: 28px; border-radius: 50%; background: ${bg}; color: ${fg}; border: 2px solid #04132A; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center; box-sizing: border-box; ${i > 0 ? 'margin-left: -8px;' : ''}">${ini}</span>`)}
        </div>
        <span style="display: flex; flex-direction: column; line-height: 1.25"><span style="font-size: 14px; font-weight: 700">18 van</span><span style="font-size: 12px; color: #93A6C6">Guían Mati y Marki</span></span>
      </div>
      <span style="display: flex; align-items: center; gap: 4px; font-size: 11px; font-weight: 700; color: #EEF3FB; border: 1px solid rgba(190,215,255,.4); border-radius: 999px; padding: 2px 9px; white-space: nowrap">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path></svg>Solo socios</span>
    </div>
  </div>

  <div style="position: sticky; bottom: 0; z-index: 10; margin-top: auto; height: 96px; box-sizing: border-box; padding: 12px 20px 28px; background: rgba(4,19,42,.96); border-top: 1px solid rgba(150,180,230,.16); display: flex; align-items: center; gap: 14px">
    <div style="display: flex; flex-direction: column; flex-shrink: 0">
      <span style="font-size: 12px; color: #93A6C6">Incluido en la cuota</span>
      <span style="font-size: 14px; font-weight: 700">Sin cupo, sumate</span>
    </div>
    <a href="#/trivia" style="flex: 1; background: #F4E4D2; color: #04132A; font-weight: 800; font-stretch: 115%; font-size: 16px; letter-spacing: .04em; border-radius: 999px; min-height: 52px; box-sizing: border-box; display: flex; align-items: center; justify-content: center">VOY</a>
  </div>
</div>`
  });

  /* ---------- TRIVIA ---------- */
  const OK = '#5FD49A';
  const BAD = '#FF8A7A';
  const ANSWER = 0;
  const TEXTS = ['42.195 metros', '42.000 metros', '41.295 metros', '42.915 metros'];
  const LETTERS = ['A', 'B', 'C', 'D'];

  RX.screen('trivia', {
    layout: 'phone',
    tab: 'agenda',
    init: () => ({ picked: null }),
    render: (s) => {
      const picked = s.picked;
      const answered = picked !== null && picked !== undefined;
      const correct = answered && picked === ANSWER;
      const options = TEXTS.map((text, i) => {
        const isAnswer = i === ANSWER;
        const isPicked = i === picked;
        let border = 'rgba(150,180,230,.16)';
        let bg = '#0B1D3D';
        let tag = '';
        let tagColor = '#93A6C6';
        let badgeBg = 'rgba(150,180,230,.16)';
        let badgeFg = '#C9D8F2';
        if (answered && isAnswer) {
          border = OK; bg = 'rgba(95,212,154,.12)'; badgeBg = OK; badgeFg = '#04132A';
          tag = isPicked ? '+10 pts' : 'Era esta'; tagColor = OK;
        } else if (answered && isPicked) {
          border = BAD; bg = 'rgba(255,138,122,.08)'; badgeBg = BAD; badgeFg = '#04132A';
          tag = 'Tu respuesta'; tagColor = BAD;
        }
        const dim = answered && !isAnswer && !isPicked;
        return {
          i, text, letter: LETTERS[i], tag, tagColor,
          disabled: answered ? 'true' : 'false',
          pressed: isPicked ? 'true' : 'false',
          badgeStyle: 'width: 28px; height: 28px; border-radius: 50%; flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-size: 12.5px; font-weight: 800; background: ' + badgeBg + '; color: ' + badgeFg + ';',
          style: 'display: flex; align-items: center; gap: 12px; width: 100%; min-height: 52px; padding: 0 14px 0 10px; border-radius: 16px; font-family: inherit; font-size: 15.5px; font-weight: 600; color: ' + (dim ? '#93A6C6' : '#EEF3FB') + '; background: ' + bg + '; border: 1px solid ' + border + '; cursor: ' + (answered ? 'default' : 'pointer') + '; text-align: left;'
        };
      });
      const rank = correct ? '3.ª' : '4.ª';
      const feedback = correct ? '¡Bien ahí! +10 pts y ya vas 3.ª en la trivia' : 'Casi. Era 42.195. Igual quedaste anotada';
      const feedbackColor = correct ? OK : '#F2C46B';
      return `
<div style="padding: 12px 20px 20px; display: flex; flex-direction: column; gap: 14px">

  <div style="display: flex; align-items: center; justify-content: space-between; height: 44px">
    <a href="#/agenda" aria-label="Volver a la agenda" style="width: 44px; height: 44px; border-radius: 50%; border: 1px solid rgba(190,215,255,.4); display: flex; align-items: center; justify-content: center">
      ${BACK}
    </a>
    <a href="#/play" style="display: flex; align-items: center; gap: 6px; font-size: 12.5px; font-weight: 700; color: #EEF3FB; border: 1px solid rgba(190,215,255,.4); border-radius: 999px; padding: 0 12px; min-height: 34px">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 6h3v2a3 3 0 0 1-3 3M7 6H4v2a3 3 0 0 0 3 3"></path></svg>Leaderboard trivia: vas ${rank}</a>
  </div>

  <div style="border-radius: 16px; padding: 12px 14px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); display: flex; align-items: center; gap: 12px">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink: 0"><rect x="3" y="5" width="18" height="16" rx="2"></rect><path d="M16 3v4M8 3v4M3 10h18"></path></svg>
    <div style="display: flex; flex-direction: column">
      <span style="font-size: 12.5px; color: #93A6C6">Te estás anotando a</span>
      <span style="font-weight: 700">Running Oeste · hoy 18:30 · ${MAPS.oesteNombre}</span>
    </div>
  </div>

  <div style="display: flex; flex-direction: column; gap: 6px">
    <span style="font-size: 11px; letter-spacing: .28em; text-transform: uppercase; font-stretch: 125%; color: #E8D3BC; font-weight: 600">Antes de anotarte, una rápida</span>
    <h1 id="pregunta" style="margin: 0; font-size: 26px; line-height: 1.1; font-weight: 800; font-stretch: 118%">¿Cuántos metros tiene una maratón?</h1>
    <p style="margin: 0; font-size: 13.5px; color: #93A6C6">Respondas lo que respondas, quedás anotada. Si acertás, sumás puntos.</p>
  </div>

  <div role="group" aria-labelledby="pregunta" style="display: flex; flex-direction: column; gap: 8px">
    ${each(options, o => `
    <button type="button" data-act="pick" data-i="${o.i}" aria-disabled="${o.disabled}" aria-pressed="${o.pressed}" style="${o.style}">
      <span style="${o.badgeStyle}">${o.letter}</span>
      <span style="flex: 1; text-align: left; font-variant-numeric: tabular-nums">${o.text}</span>
      <span style="font-size: 12.5px; font-weight: 700; color: ${o.tagColor}">${o.tag}</span>
    </button>`)}
  </div>

  ${answered ? `
  <div role="status" style="border-radius: 20px; padding: 16px; background: linear-gradient(160deg, #1C3D70 0%, #0E2550 55%, #0A1C3C 100%); border: 1px solid rgba(190,215,255,.22); display: flex; flex-direction: column; gap: 10px">
    <div style="display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 700; color: ${feedbackColor}">
      ${correct ? CHECK(18, 2.4) : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 8v5M12 16.5v.01"></path></svg>`}
      <span>${feedback}</span>
    </div>
    <span style="font-size: 19px; font-weight: 800; font-stretch: 115%; line-height: 1.15">Listo, estás anotada para Running Oeste · hoy 18:30</span>
    <a href="#/inicio" data-act="volver" style="background: #F4E4D2; color: #04132A; font-weight: 800; font-stretch: 115%; font-size: 15px; letter-spacing: .04em; border-radius: 999px; min-height: 48px; box-sizing: border-box; display: flex; align-items: center; justify-content: center">VOLVER AL INICIO</a>
  </div>` : ''}
</div>`;
    },
    actions: {
      pick(s, el) {
        if (s.picked !== null && s.picked !== undefined) return false;
        const i = Number(el.dataset.i);
        if (!(i >= 0 && i < TEXTS.length)) return false;
        s.picked = i;
        window.RXDemo.anotada = true;
      },
      volver() {
        window.RXDemo.anotada = true;
        RX.reset('trivia');
        RX.go('inicio');
        return false;
      }
    }
  });

  /* ---------- CENA ---------- */
  const MAX_GUESTS = 2;
  const PLACEHOLDERS = ['Ej: Caro Méndez', 'Ej: Nico Ferreyra', 'Ej: Ana Ruiz'];
  const stepBtn = (off) => 'width: 44px; height: 44px; border-radius: 50%; padding: 0; display: flex; align-items: center; justify-content: center; background: transparent; border: 1px solid ' + (off ? 'rgba(150,180,230,.16)' : 'rgba(190,215,255,.4)') + '; color: ' + (off ? '#5A6E8F' : '#EEF3FB') + '; cursor: ' + (off ? 'default' : 'pointer') + ';';

  RX.screen('cena', {
    layout: 'phone',
    tab: 'agenda',
    init: () => ({ count: 1, g1: '', g2: '' }),
    render: (s) => {
      const count = s.count;
      const persons = count + 1;
      const decOff = count <= 0;
      const incOff = count >= MAX_GUESTS;
      const guests = Array.from({ length: count }, (_, i) => ({
        id: 'acompanante-' + (i + 1),
        key: 'g' + (i + 1),
        label: 'Nombre del acompañante ' + (i + 1),
        placeholder: PLACEHOLDERS[i] || 'Nombre y apellido'
      }));
      const totalText = persons + (persons === 1 ? ' persona' : ' personas') + ' · $ [PRECIO] c/u';
      return `
<div style="padding: 12px 20px 20px; display: flex; flex-direction: column; gap: 12px">

  <div style="display: flex; align-items: center; gap: 12px; height: 44px">
    <a href="#/agenda" aria-label="Volver a la agenda" style="width: 44px; height: 44px; border-radius: 50%; border: 1px solid rgba(190,215,255,.4); display: flex; align-items: center; justify-content: center; flex-shrink: 0">
      ${BACK}
    </a>
    <span style="font-size: 11px; letter-spacing: .28em; text-transform: uppercase; font-stretch: 125%; color: #E8D3BC; font-weight: 600">Cena del club</span>
  </div>

  <div style="display: flex; flex-direction: column; gap: 6px">
    <div style="display: flex; align-items: center; gap: 8px">
      <span style="font-size: 11px; font-weight: 700; color: #EEF3FB; border: 1px solid rgba(190,215,255,.4); border-radius: 999px; padding: 2px 9px">CENA</span>
      <span style="font-size: 13.5px; color: #C9D8F2">Viernes 18 de diciembre · 21:00</span>
    </div>
    <h1 style="margin: 0; font-size: 28px; line-height: 1.05; font-weight: 800; font-stretch: 122%; letter-spacing: -0.01em">Cena de fin de año</h1>
  </div>

  <div style="border-radius: 20px; padding: 14px 16px; background: linear-gradient(160deg, #1C3D70 0%, #0E2550 55%, #0A1C3C 100%); border: 1px solid rgba(190,215,255,.22); display: flex; flex-direction: column; gap: 12px">
    <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px">
      <div style="display: flex; flex-direction: column">
        <span style="font-size: 12px; color: #93A6C6">Dónde</span>
        <span style="font-weight: 700">Casa de Juli, Melipal</span>
        <span style="font-size: 12px; color: #C9D8F2">La organiza: Juli</span>
      </div>
      <div style="display: flex; flex-direction: column">
        <span style="font-size: 12px; color: #93A6C6">Por persona</span>
        <span style="font-weight: 700">$ [PRECIO]</span>
        <span style="font-size: 12px; color: #C9D8F2">Aparte de la cuota</span>
      </div>
    </div>
    <div style="display: flex; flex-direction: column; gap: 6px">
      <div style="display: flex; justify-content: space-between; font-size: 13px">
        <span style="color: #C9D8F2">Cupo</span>
        <span style="font-weight: 700; font-variant-numeric: tabular-nums">22 de 30 lugares</span>
      </div>
      <div style="height: 6px; border-radius: 999px; background: rgba(150,180,230,.16); overflow: hidden">
        <div style="width: 73%; height: 100%; border-radius: 999px; background: ${accent}"></div>
      </div>
    </div>
    <div style="display: flex; align-items: center; gap: 8px; font-size: 13px; color: #F2C46B; font-weight: 600">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>
      Anotate hasta el miércoles 16
    </div>
  </div>

  <div style="border-radius: 16px; padding: 14px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); display: flex; flex-direction: column; gap: 10px">
    <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px">
      <div style="display: flex; flex-direction: column">
        <span style="font-weight: 700">¿Venís con alguien?</span>
        <span style="font-size: 12px; color: #93A6C6">Hasta ${MAX_GUESTS} acompañantes. No necesitan cuenta.</span>
      </div>
      <div role="group" aria-label="Cantidad de acompañantes" style="display: flex; align-items: center; gap: 4px; flex-shrink: 0">
        <button type="button" data-act="dec" aria-label="Quitar acompañante" aria-disabled="${decOff ? 'true' : 'false'}" style="${stepBtn(decOff)}">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"></path></svg>
        </button>
        <span aria-live="polite" style="width: 28px; text-align: center; font-size: 20px; font-weight: 800; font-variant-numeric: tabular-nums">${count}</span>
        <button type="button" data-act="inc" aria-label="Sumar acompañante" aria-disabled="${incOff ? 'true' : 'false'}" style="${stepBtn(incOff)}">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>
        </button>
      </div>
    </div>
    ${each(guests, g => `
    <div style="display: flex; flex-direction: column; gap: 4px">
      <label for="${g.id}" style="font-size: 12px; color: #C9D8F2">${g.label}</label>
      <input id="${g.id}" data-model="${g.key}" value="${esc(s[g.key] || '')}" type="text" autocomplete="off" placeholder="${esc(g.placeholder)}" style="height: 44px; box-sizing: border-box; border-radius: 12px; border: 1px solid rgba(190,215,255,.3); background: #04132A; color: #EEF3FB; padding: 0 12px; font-family: inherit; font-size: 15px" />
    </div>`)}
  </div>

  <div style="display: flex; flex-direction: column; gap: 4px">
    <div style="display: flex; justify-content: space-between; align-items: baseline">
      <span style="font-size: 13px; color: #93A6C6">Total</span>
      <span style="font-size: 16px; font-weight: 800; font-stretch: 115%">${totalText}</span>
    </div>
    <span style="font-size: 12.5px; color: #C9D8F2">Se paga aparte: por el link de pago que comparte Juli o en mano a ella antes del 17.</span>
  </div>

  <a href="#/trivia" style="background: #F4E4D2; color: #04132A; font-weight: 800; font-stretch: 115%; font-size: 15px; letter-spacing: .04em; border-radius: 999px; min-height: 48px; box-sizing: border-box; display: flex; align-items: center; justify-content: center">ME ANOTO</a>
</div>`;
    },
    actions: {
      dec(s) { if (s.count <= 0) return false; s.count -= 1; },
      inc(s) { if (s.count >= MAX_GUESTS) return false; s.count += 1; }
    }
  });
})();
