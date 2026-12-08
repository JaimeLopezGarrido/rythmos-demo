/* Admin (parte B): Actividades, Rythmos Play y Configuración (escritorio) + Asistencia y Hoy (celular) */
(function () {
  const { IMG, MAPS, C, icon, esc, each, logo } = RX;
  const A = C.accent;

  const sw = (on) => ({ checked: on ? 'true' : 'false', lado: on ? 'flex-end' : 'flex-start', fondo: on ? A : 'rgba(150,180,230,.24)', perilla: on ? '#04132A' : '#C9D8F2' });
  const val = (s, k, d) => (s[k] === undefined ? d : s[k]);
  const wa = (txt) => 'https://wa.me/?text=' + encodeURIComponent(txt);
  const abrir = (el) => { try { if (typeof window.open === 'function') window.open(el.getAttribute('href'), '_blank', 'noopener'); } catch (e) {} };

  const inputSt = 'font-family: inherit; font-size: 14.5px; color: #EEF3FB; background: rgba(8,22,48,.72); border: 1px solid rgba(190,215,255,.34); border-radius: 10px; padding: 11px 13px';
  const eyebrow = 'font-size: 11px; letter-spacing: .28em; text-transform: uppercase; font-stretch: 125%; color: #E8D3BC; font-weight: 600';

  /* ======================= ACTIVIDADES (escritorio) ======================= */
  const DEFAULTS = {
    Entrenamiento: { incluida: true, cupo: false, acomp: false, soloSocios: true, limite: false, puntos: true, trivia: true },
    Fondo: { incluida: true, cupo: false, acomp: false, soloSocios: true, limite: true, puntos: true, trivia: false },
    Cena: { incluida: false, cupo: true, acomp: true, soloSocios: true, limite: true, puntos: false, trivia: false },
    Evento: { incluida: false, cupo: true, acomp: true, soloSocios: false, limite: true, puntos: true, trivia: false }
  };
  const CAMPOS = {
    Fondo: [
      { label: 'Distancia (km)', valor: '16' },
      { label: 'Desnivel (m)', valor: '620' },
      { label: 'Recorrido (Strava, Wikiloc o GPX)', ph: 'Pegá el link del recorrido', col: '1 / -1' }
    ],
    Cena: [
      { label: 'Precio por persona', valor: '$ [PRECIO]' },
      { label: 'Acompañantes por socio', valor: '1' },
      { label: 'Cupo total', valor: '40' },
      { label: 'Anotarse hasta', valor: 'Mié 16/12 · 20:00' }
    ]
  };
  const AYUDA = {
    Entrenamiento: 'Salida de todos los días. Va incluida en la cuota y suma puntos.',
    Fondo: 'Salida larga de fin de semana: cargá distancia, desnivel y recorrido.',
    Cena: 'Se paga aparte, se puede ir con acompañante y tiene cupo.',
    Evento: 'Carreras, charlas o lo que se arme. Definí las reglas a mano.'
  };
  const CHIP = {
    ENTRENAMIENTO: { chipFg: A, chipBg: 'rgba(217,119,78,.12)', chipBorde: 'rgba(217,119,78,.3)' },
    FONDO: { chipFg: '#04132A', chipBg: '#EEF3FB', chipBorde: '#EEF3FB' },
    CENA: { chipFg: '#EEF3FB', chipBg: 'transparent', chipBorde: 'rgba(190,215,255,.4)' },
    EVENTO: { chipFg: '#F2C46B', chipBg: 'transparent', chipBorde: 'rgba(242,196,107,.5)' }
  };
  const SEMANA = [
    { dia: 'LUN', num: '7', titulo: 'Running Este', tipo: 'ENTRENAMIENTO', detalle: '18:30 · ' + MAPS.esteNombre, anotados: '11 anotados', estado: 'Publicada' },
    { dia: 'MAR', num: '8', titulo: 'Running Oeste', tipo: 'ENTRENAMIENTO', detalle: 'Hoy · 18:30 · ' + MAPS.oesteNombre, anotados: '14 anotados', estado: 'Publicada', hoy: true },
    { dia: 'MIÉ', num: '9', titulo: 'Running Este', tipo: 'ENTRENAMIENTO', detalle: '18:30 · ' + MAPS.esteNombre, anotados: '9 anotados', estado: 'Publicada' },
    { dia: 'JUE', num: '10', titulo: 'Running Oeste', tipo: 'ENTRENAMIENTO', detalle: '18:30 · ' + MAPS.oesteNombre, anotados: '13 anotados', estado: 'Publicada' },
    { dia: 'SÁB', num: '12', titulo: 'Fondo Cerro Otto', tipo: 'FONDO', detalle: '8:30 · 16 km · Media', anotados: '22 anotados', estado: 'Publicada' },
    { dia: 'VIE', num: '18', titulo: 'Cena de fin de año', tipo: 'CENA', detalle: '21:00 · con acompañante', anotados: '31 / 40', estado: 'Publicada' },
    { dia: 'DOM', num: '20', titulo: 'Charla de hidratación', tipo: 'EVENTO', detalle: '11:00 · ' + MAPS.esteNombre, anotados: 'Sin publicar', estado: 'Borrador' }
  ].map(a => ({ ...a, ...CHIP[a.tipo], diaColor: a.hoy ? A : '#93A6C6', estadoColor: a.estado === 'Publicada' ? '#5FD49A' : '#F2C46B' }));
  const LUGARES_ACT = [
    { v: 'oeste', label: MAPS.oesteNombre, url: MAPS.oeste },
    { v: 'este', label: MAPS.esteNombre, url: MAPS.este },
    { v: 'otto', label: 'Base Cerro Otto', url: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Cerro Otto, Bariloche') },
    { v: 'otro', label: 'Otro lugar nuevo…', url: '' }
  ];

  const swBtn = (x, act, id, label) => `<button type="button" role="switch" aria-checked="${x.checked}" aria-label="${esc(label)}" data-act="${act}"${id ? ` data-id="${id}"` : ''} style="width: 44px; height: 26px; flex: none; border-radius: 999px; border: 0; padding: 3px; cursor: pointer; display: flex; justify-content: ${x.lado}; background: ${x.fondo}">
                  <span style="width: 20px; height: 20px; border-radius: 50%; background: ${x.perilla}"></span>
                </button>`;

  RX.screen('admin/actividades', {
    layout: 'desk',
    side: 'actividades',
    init: () => ({ tipo: 'Fondo', reglas: { ...DEFAULTS.Fondo }, push: null, dif: 'Media', lugar: 'oeste' }),
    render(s) {
      const tipo = s.tipo;
      const reglas = s.reglas;
      const pushOn = s.push === null ? (tipo === 'Fondo' || tipo === 'Cena') : s.push;
      const push = sw(pushOn);
      const defs = [
        { key: 'incluida', label: 'Incluida en la cuota', ayuda: reglas.incluida ? 'El socio no paga nada extra' : 'Se cobra aparte', valorLabel: 'Precio', valor: '$ [PRECIO]', inv: true },
        { key: 'cupo', label: 'Cupo', ayuda: 'Cuando se llena, queda lista de espera', valorLabel: 'Lugares', valor: '40' },
        { key: 'acomp', label: 'Admite acompañantes', ayuda: 'Cuántos puede traer cada socio', valorLabel: 'Acompañantes por socio', valor: '1' },
        { key: 'soloSocios', label: 'Solo socios', ayuda: 'Si lo apagás, también puede anotarse gente de afuera' },
        { key: 'limite', label: 'Fecha límite para anotarse', ayuda: 'Después de esa hora se cierra la lista', valorLabel: 'Fecha límite', valor: 'Mié 16 · 20:00' },
        { key: 'puntos', label: 'Suma puntos', ayuda: 'Para el ranking de Rythmos Play', valorLabel: 'Puntos', valor: tipo === 'Fondo' ? '20' : '10' },
        { key: 'trivia', label: 'Pide trivia al anotarse', ayuda: 'Una pregunta rápida antes de confirmar' }
      ];
      const lista = defs.map(d => {
        const on = !!reglas[d.key];
        return { ...d, ...sw(on), mostrarValor: !!d.valor && (d.inv ? !on : on) && !(tipo === 'Cena' && d.key !== 'puntos') };
      });
      const hayDatos = tipo === 'Fondo' || tipo === 'Cena';
      const campos = (CAMPOS[tipo] || []).map(c => ({ valor: '', ph: '', col: 'auto', ...c }));
      const fecha = { Entrenamiento: 'Mar 15/12', Fondo: 'Sáb 19/12', Cena: 'Vie 18/12', Evento: 'Dom 20/12' }[tipo];
      const hora = { Entrenamiento: '18:30 · 1 h 30', Fondo: '8:30 · 3 h', Cena: '21:00', Evento: '11:00 · 1 h' }[tipo];
      const phTitulo = { Entrenamiento: 'Ej.: Running Oeste', Fondo: 'Ej.: Fondo Cerro Otto', Cena: 'Ej.: Cena de fin de año', Evento: 'Ej.: Charla de hidratación' }[tipo];
      const phDesc = tipo === 'Cena' ? 'Qué se come, quién cocina y qué hay que llevar.' : 'Ritmo, qué llevar, si hay agua en el camino…';
      const lugar = LUGARES_ACT.find(l => l.v === s.lugar) || LUGARES_ACT[0];
      return `
    <div style="max-width: 1160px; display: flex; flex-direction: column; gap: 24px">

      <header style="display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px">
        <div style="display: flex; flex-direction: column; gap: 4px">
          <span style="${eyebrow}">Agenda del club</span>
          <h1 style="margin: 0; font-size: 32px; line-height: 1.05; font-weight: 800; font-stretch: 122%">Actividades</h1>
          <p style="margin: 0; color: #C9D8F2">Entrenamientos, fondos, cenas y eventos. Todo se arma igual: elegís el tipo y ajustás las reglas.</p>
        </div>
        <div style="display: flex; gap: 8px; font-size: 13px; color: #C9D8F2">
          <span style="border: 1px solid rgba(150,180,230,.16); border-radius: 999px; padding: 6px 12px"><span style="font-weight: 700; color: #FFFFFF; font-variant-numeric: tabular-nums">6</span> publicadas</span>
          <span style="border: 1px solid rgba(150,180,230,.16); border-radius: 999px; padding: 6px 12px"><span style="font-weight: 700; color: #F2C46B; font-variant-numeric: tabular-nums">1</span> borrador</span>
        </div>
      </header>

      <div style="display: flex; flex-wrap: wrap; gap: 24px; align-items: flex-start">

        <section aria-labelledby="sem-tit" style="flex: 1 1 340px; min-width: 0; border-radius: 16px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); padding: 18px; display: flex; flex-direction: column; gap: 12px">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px">
            <h2 id="sem-tit" style="margin: 0; font-size: 17px; font-weight: 800; font-stretch: 118%">Semana del 8 al 14 de dic.</h2>
            <div style="display: flex; gap: 6px">
              <button type="button" aria-label="Semana anterior" style="width: 34px; height: 34px; border-radius: 10px; background: transparent; border: 1px solid rgba(190,215,255,.4); color: #EEF3FB; display: flex; align-items: center; justify-content: center; cursor: pointer"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg></button>
              <button type="button" aria-label="Semana siguiente" style="width: 34px; height: 34px; border-radius: 10px; background: transparent; border: 1px solid rgba(190,215,255,.4); color: #EEF3FB; display: flex; align-items: center; justify-content: center; cursor: pointer"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg></button>
            </div>
          </div>
          <ul style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column">
            ${each(SEMANA, a => `
              <li style="display: flex; align-items: center; gap: 12px; padding: 12px 0; border-bottom: 1px solid rgba(150,180,230,.12)">
                <div style="width: 42px; text-align: center; display: flex; flex-direction: column; flex: none">
                  <span style="font-size: 11px; color: ${a.diaColor}; font-weight: 600">${a.dia}</span>
                  <span style="font-size: 20px; font-weight: 800; line-height: 1; font-variant-numeric: tabular-nums">${a.num}</span>
                </div>
                <div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px">
                  <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap">
                    <span style="font-weight: 700">${a.titulo}</span>
                    <span style="font-size: 10.5px; font-weight: 700; letter-spacing: .04em; border-radius: 999px; padding: 2px 8px; color: ${a.chipFg}; background: ${a.chipBg}; border: 1px solid ${a.chipBorde}">${a.tipo}</span>
                  </div>
                  <span style="font-size: 13px; color: #93A6C6">${a.detalle}</span>
                </div>
                <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 3px; flex: none">
                  <span style="font-size: 13px; font-weight: 700; font-variant-numeric: tabular-nums">${a.anotados}</span>
                  <span style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${a.estadoColor}"><span style="width: 7px; height: 7px; border-radius: 50%; background: ${a.estadoColor}"></span>${a.estado}</span>
                </div>
              </li>`)}
          </ul>
          <div style="display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 12px; background: rgba(217,119,78,.08); font-size: 13px; color: #C9D8F2">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${A}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none"><path d="M17 2l4 4-4 4"></path><path d="M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4"></path><path d="M21 13v2a3 3 0 0 1-3 3H3"></path></svg>
            Running Oeste (mar y jue) y Running Este (lun y mié) se crean solos cada semana.
          </div>
        </section>

        <section aria-labelledby="form-tit" style="flex: 1.5 1 460px; min-width: 0; border-radius: 16px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); padding: 22px; display: flex; flex-direction: column; gap: 20px">
          <div style="display: flex; flex-direction: column; gap: 2px">
            <h2 id="form-tit" style="margin: 0; font-size: 22px; font-weight: 800; font-stretch: 120%">Nueva actividad</h2>
            <span style="font-size: 13px; color: #93A6C6">${AYUDA[tipo]}</span>
          </div>

          <div style="display: flex; flex-direction: column; gap: 8px">
            <span id="tipo-lbl" style="${eyebrow}">Tipo</span>
            <div role="group" aria-labelledby="tipo-lbl" style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; padding: 4px; border-radius: 999px; background: rgba(8,22,48,.72); border: 1px solid rgba(190,215,255,.2)">
              ${each(['Entrenamiento', 'Fondo', 'Cena', 'Evento'], label => {
                const on = label === tipo;
                return `<button type="button" aria-pressed="${on}" data-act="tipo" data-id="${label}" style="min-height: 38px; border-radius: 999px; border: 0; cursor: pointer; font-family: inherit; font-size: 13.5px; font-weight: 700; background: ${on ? '#FFFFFF' : 'transparent'}; color: ${on ? '#04132A' : '#C9D8F2'}">${label}</button>`;
              })}
            </div>
          </div>

          <div style="display: flex; flex-direction: column; gap: 8px">
            <span style="${eyebrow}">Deporte</span>
            <div style="display: flex; flex-wrap: wrap; gap: 6px">
              <button type="button" aria-pressed="true" style="min-height: 34px; padding: 0 14px; border-radius: 999px; border: 1px solid ${A}; background: rgba(217,119,78,.14); color: #FFFFFF; font-family: inherit; font-size: 13px; font-weight: 700">Running</button>
              ${each(['MTB', 'Kayak', 'SUP', 'Wingfoil'], d => `
                <span style="min-height: 34px; box-sizing: border-box; padding: 0 12px; border-radius: 999px; border: 1px dashed rgba(150,180,230,.3); color: #93A6C6; font-size: 13px; display: flex; align-items: center; gap: 6px">${d} <span style="font-size: 10.5px; color: #93A6C6">próximamente</span></span>`)}
            </div>
          </div>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 14px">
            <label style="display: flex; flex-direction: column; gap: 6px; grid-column: 1 / -1; font-size: 13px; color: #C9D8F2">Título
              <input type="text" data-model="titulo" value="${esc(s.titulo || '')}" placeholder="${phTitulo}" style="${inputSt}"></label>
            <label style="display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #C9D8F2">Fecha
              <input type="text" data-model="fecha_${tipo}" value="${esc(val(s, 'fecha_' + tipo, fecha))}" style="${inputSt}; font-variant-numeric: tabular-nums"></label>
            <label style="display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #C9D8F2">Hora y duración
              <input type="text" data-model="hora_${tipo}" value="${esc(val(s, 'hora_' + tipo, hora))}" style="${inputSt}; font-variant-numeric: tabular-nums"></label>
          </div>

          ${tipo === 'Entrenamiento' ? `
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 14px; border-radius: 12px; border: 1px solid rgba(150,180,230,.16)">
              <span style="font-size: 13.5px; color: #C9D8F2">Se repite todas las semanas</span>
              <span style="font-size: 13px; font-weight: 700">Martes y jueves</span>
            </div>` : ''}

          ${hayDatos ? `
            <div style="display: flex; flex-direction: column; gap: 12px; padding: 16px; border-radius: 14px; background: rgba(8,22,48,.5); border: 1px solid rgba(150,180,230,.16)">
              <span style="${eyebrow}">${tipo === 'Cena' ? 'Datos de la cena' : 'Datos del fondo'}</span>
              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px">
                ${each(campos, (c, i) => `
                  <label style="display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #C9D8F2; grid-column: ${c.col}">${c.label}
                    <input type="text" data-model="campo_${tipo}_${i}" value="${esc(val(s, 'campo_' + tipo + '_' + i, c.valor))}" placeholder="${esc(c.ph)}" style="${inputSt}; font-variant-numeric: tabular-nums"></label>`)}
              </div>
              ${tipo === 'Fondo' ? `
                <div role="group" aria-label="Dificultad" style="display: flex; flex-wrap: wrap; align-items: center; gap: 6px">
                  <span style="font-size: 13px; color: #C9D8F2; margin-right: 6px">Dificultad</span>
                  ${each(['Tranqui', 'Media', 'Exigente'], label => {
                    const on = label === s.dif;
                    return `<button type="button" aria-pressed="${on}" data-act="dif" data-id="${label}" style="min-height: 34px; padding: 0 14px; border-radius: 999px; border: 1px solid ${on ? '#FFFFFF' : 'rgba(190,215,255,.4)'}; background: ${on ? '#FFFFFF' : 'transparent'}; color: ${on ? '#04132A' : '#C9D8F2'}; font-family: inherit; font-size: 13px; font-weight: 700; cursor: pointer">${label}</button>`;
                  })}
                </div>` : ''}
            </div>` : ''}

          <div style="display: flex; flex-direction: column; gap: 8px">
            <label for="lugar" style="font-size: 13px; color: #C9D8F2">Punto de encuentro</label>
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: stretch">
              <div style="flex: 1 1 200px; display: flex; flex-direction: column; gap: 8px">
                <select id="lugar" data-model="lugar" data-rerender style="${inputSt}">
                  ${each(LUGARES_ACT, l => `<option value="${l.v}"${l.v === lugar.v ? ' selected' : ''}>${l.label}</option>`)}
                </select>
                ${lugar.url ? `<a href="${lugar.url}" target="_blank" rel="noopener" style="font-size: 13px; color: ${A}; display: flex; align-items: center; gap: 6px">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3h7v7M21 3l-9 9M19 14v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h6"></path></svg>Abrir en Google Maps</a>` : ''}
              </div>
              <div role="img" aria-label="Mapa de ${esc(lugar.v === 'otro' ? 'un lugar nuevo' : lugar.label)}" style="flex: 1 1 200px; height: 104px; border-radius: 12px; overflow: hidden; border: 1px solid rgba(150,180,230,.16); background: #0E2550">
                <svg width="100%" height="104" viewBox="0 0 300 104" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                  <path d="M0 70 C60 58 110 84 170 66 S260 40 300 52 V104 H0z" fill="#16407A"></path>
                  <path d="M0 40 C80 30 140 48 300 26" fill="none" stroke="rgba(190,215,255,.35)" stroke-width="3"></path>
                  <path d="M120 0 L135 104" fill="none" stroke="rgba(190,215,255,.18)" stroke-width="2"></path>
                  <circle cx="150" cy="44" r="16" fill="rgba(217,119,78,.2)"></circle>
                  <path d="M150 28c-6 0-10 4.5-10 10 0 7.5 10 16 10 16s10-8.5 10-16c0-5.5-4-10-10-10z" fill="${A}"></path>
                  <circle cx="150" cy="38" r="3.5" fill="#04132A"></circle>
                </svg>
              </div>
            </div>
          </div>

          <label style="display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #C9D8F2">Descripción
            <textarea rows="3" data-model="desc" placeholder="${phDesc}" style="${inputSt}; line-height: 1.45; resize: vertical">${esc(s.desc || '')}</textarea></label>

          <div style="display: flex; flex-direction: column; gap: 4px">
            <span style="${eyebrow}">Reglas</span>
            ${each(lista, r => `
              <div style="display: flex; align-items: center; gap: 12px; min-height: 52px; padding: 6px 0; border-bottom: 1px solid rgba(150,180,230,.12)">
                <div style="flex: 1; min-width: 0; display: flex; flex-direction: column">
                  <span style="font-weight: 600">${r.label}</span>
                  <span style="font-size: 12.5px; color: #93A6C6">${r.ayuda}</span>
                </div>
                ${r.mostrarValor ? `<input type="text" aria-label="${r.valorLabel}" data-model="regla_${tipo}_${r.key}" value="${esc(val(s, 'regla_' + tipo + '_' + r.key, r.valor))}" style="width: 110px; font-family: inherit; font-size: 14px; color: #EEF3FB; background: rgba(8,22,48,.72); border: 1px solid rgba(190,215,255,.34); border-radius: 10px; padding: 8px 11px; font-variant-numeric: tabular-nums">` : ''}
                ${swBtn(r, 'regla', r.key, r.label)}
              </div>`)}
          </div>

          <div style="display: flex; align-items: center; gap: 12px; padding: 14px; border-radius: 14px; background: rgba(217,119,78,.08); border: 1px solid rgba(217,119,78,.22)">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${A}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path></svg>
            <div style="flex: 1; display: flex; flex-direction: column">
              <span style="font-weight: 700">Avisar por push a los socios</span>
              <span style="font-size: 12.5px; color: #C9D8F2">${pushOn ? 'Les llega una notificación apenas publiques.' : 'Se publica sin notificar. Igual aparece en la agenda.'}</span>
            </div>
            ${swBtn(push, 'push', '', 'Avisar por push a los socios')}
          </div>

          <div style="display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 10px">
            <button type="button" style="min-height: 44px; padding: 0 22px; border-radius: 999px; background: transparent; border: 1px solid rgba(190,215,255,.4); color: #EEF3FB; font-family: inherit; font-size: 14px; font-weight: 700; font-stretch: 115%; letter-spacing: .04em; cursor: pointer">GUARDAR BORRADOR</button>
            <button type="button" style="min-height: 44px; padding: 0 28px; border-radius: 999px; background: #F4E4D2; border: 0; color: #04132A; font-family: inherit; font-size: 14px; font-weight: 800; font-stretch: 115%; letter-spacing: .04em; cursor: pointer">PUBLICAR</button>
          </div>
        </section>
      </div>
    </div>`;
    },
    actions: {
      tipo(s, el) { s.tipo = el.dataset.id; s.reglas = { ...DEFAULTS[s.tipo] }; s.push = null; },
      dif(s, el) { s.dif = el.dataset.id; },
      regla(s, el) { const k = el.dataset.id; s.reglas = { ...s.reglas, [k]: !s.reglas[k] }; },
      push(s) { const def = s.tipo === 'Fondo' || s.tipo === 'Cena'; const on = s.push === null ? def : s.push; s.push = !on; }
    }
  });

  /* ======================= RYTHMOS PLAY (escritorio) ======================= */
  const CANJES = [
    { id: '1', ini: 'JP', socio: 'Juampi Ferreyra', premio: 'Buff térmico', pts: '600', cuando: 'hace 2 días' },
    { id: '2', ini: 'LU', socio: 'Lucía Benítez', premio: '2×1 en café', pts: '250', cuando: 'ayer' },
    { id: '3', ini: 'NA', socio: 'Nahuel Quiroga', premio: 'Medias de running', pts: '400', cuando: 'hoy, 9:12' }
  ];
  const OPCIONES = ['Nada, con agua al final alcanza', 'Agua y algo de hidratos cada 30–45 min', 'Solo bebida isotónica antes de salir', 'Un plato de fideos a mitad de camino'];
  const PREGUNTAS = [
    { texto: '¿Qué es un fartlek?', cat: 'Running', pts: 10, uso: 'cargada por Mati', estado: 'Sin usar' },
    { texto: '¿En qué playa arranca Running Oeste?', cat: 'Rythmos', pts: 10, uso: 'cargada por Marki', estado: 'Sin usar' },
    { texto: '¿Cada cuánto conviene cambiar las zapatillas?', cat: 'Running', pts: 10, uso: '91 % acertó', estado: 'Usada 4/12' },
    { texto: '¿Qué significa “ritmo conversacional”?', cat: 'Running', pts: 10, uso: '78 % acertó', estado: 'Usada 2/12' },
    { texto: '¿En qué año se fundó Rythmos?', cat: 'Rythmos', pts: 20, uso: '64 % acertó', estado: 'Usada 27/11' }
  ].map(p => ({ ...p, color: p.estado === 'Sin usar' ? A : '#93A6C6' }));
  const PREMIOS = [
    { nombre: 'Buff térmico', pts: '600', stock: 4 },
    { nombre: 'Medias de running', pts: '400', stock: 7 },
    { nombre: '2×1 en café', pts: '250', stock: 12 },
    { nombre: 'Sesión de kinesio', pts: '1.500', stock: 1 },
    { nombre: 'Gorra Rythmos', pts: '900', stock: 0 }
  ].map(p => ({
    ...p,
    stockTxt: p.stock === 0 ? 'Sin stock' : (p.stock === 1 ? 'Queda 1' : 'Quedan ' + p.stock),
    stockColor: p.stock === 0 ? '#FF8A7A' : (p.stock <= 1 ? '#F2C46B' : '#C9D8F2')
  }));
  const TOP_ACTUAL = [
    { nombre: 'Martina Sosa', ini: 'MS', detalle: '18 salidas · 7 trivias', pts: '1.880' },
    { nombre: 'Juampi Ferreyra', ini: 'JP', detalle: '17 salidas · 8 trivias', pts: '1.760' },
    { nombre: 'Lucía Benítez', ini: 'LU', detalle: '15 salidas · trajo 1 amigo', pts: '1.590' },
    { nombre: 'Sofi Lagos', ini: 'SL', detalle: '14 salidas · 6 trivias', pts: '1.240' },
    { nombre: 'Tomi Aguirre', ini: 'TA', detalle: '13 salidas · cocinó 1 cena', pts: '1.180' }
  ];
  const HISTORIAL = [
    { nombre: 'Primavera 2026 · Juampi Ferreyra', ini: 'JP', detalle: 'Podio: Juampi, Martina, Nahuel', pts: '2.410' },
    { nombre: 'Invierno 2026 · Martina Sosa', ini: 'MS', detalle: 'Podio: Martina, Tomi, Lucía', pts: '2.150' },
    { nombre: 'Otoño 2026 · Nahuel Quiroga', ini: 'NA', detalle: 'Podio: Nahuel, Sofi, Juampi', pts: '1.970' }
  ];

  RX.screen('admin/play', {
    layout: 'desk',
    side: 'play',
    init: () => ({ tab: 'Trivias', correcta: 1, cat: 'Running', ok: {}, hist: false, pregunta: '¿Cuánto conviene tomar en un fondo de más de 90 minutos?', ptsPregunta: '10' }),
    render(s) {
      const tab = s.tab;
      const pendientes = CANJES.filter(c => !s.ok[c.id]).length;
      const top = (s.hist ? HISTORIAL : TOP_ACTUAL).map((r, i) => ({ ...r, pos: s.hist ? '' : String(i + 1), posColor: i === 0 ? A : '#93A6C6' }));
      return `
    <div style="max-width: 1160px; display: flex; flex-direction: column; gap: 22px">

      <header style="display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px">
        <div style="display: flex; flex-direction: column; gap: 4px">
          <span style="${eyebrow}">Rythmos Play</span>
          <h1 style="margin: 0; font-size: 32px; line-height: 1.05; font-weight: 800; font-stretch: 122%">Trivias y premios</h1>
          <p style="margin: 0; color: #C9D8F2">El juego que mantiene a todos corriendo. Ustedes cargan preguntas y premios; la app hace el resto.</p>
        </div>
        <div style="display: flex; gap: 8px; font-size: 13px; color: #C9D8F2">
          <span style="border: 1px solid rgba(150,180,230,.16); border-radius: 999px; padding: 6px 12px"><span style="font-weight: 700; color: #FFFFFF; font-variant-numeric: tabular-nums">24</span> jugando</span>
          <span style="border: 1px solid rgba(150,180,230,.16); border-radius: 999px; padding: 6px 12px"><span style="font-weight: 700; color: #FFFFFF; font-variant-numeric: tabular-nums">82 %</span> acierta</span>
        </div>
      </header>

      <div style="overflow-x: auto">
      <div role="tablist" aria-label="Secciones de Rythmos Play" style="display: flex; flex-wrap: wrap; gap: 4px; border-bottom: 1px solid rgba(150,180,230,.16)">
        ${each(['Trivias', 'Premios', 'Canjes', 'Temporada'], label => {
          const on = label === tab;
          const badge = label === 'Canjes' && pendientes ? String(pendientes) : '';
          return `<button type="button" role="tab" aria-selected="${on}" data-act="tab" data-id="${label}" style="min-height: 44px; padding: 0 16px; background: transparent; border: 0; border-bottom: 2px solid ${on ? A : 'transparent'}; margin-bottom: -1px; color: ${on ? '#FFFFFF' : '#93A6C6'}; font-family: inherit; font-size: 14.5px; font-weight: ${on ? '700' : '500'}; cursor: pointer; display: flex; align-items: center; gap: 8px">${label}
            ${badge ? `<span style="font-size: 11.5px; font-weight: 800; color: #04132A; background: #F2C46B; border-radius: 999px; padding: 1px 7px; font-variant-numeric: tabular-nums">${badge}</span>` : ''}
          </button>`;
        })}
      </div>
      </div>

      ${tab === 'Trivias' ? `
        <div style="display: flex; flex-wrap: wrap; gap: 24px; align-items: flex-start">
          <section aria-labelledby="np-tit" style="flex: 1 1 400px; min-width: 0; border-radius: 16px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); padding: 22px; display: flex; flex-direction: column; gap: 16px">
            <h2 id="np-tit" style="margin: 0; font-size: 20px; font-weight: 800; font-stretch: 120%">Nueva pregunta</h2>
            <label style="display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #C9D8F2">Pregunta
              <textarea rows="2" data-model="pregunta" style="${inputSt}; line-height: 1.45; resize: vertical">${esc(s.pregunta)}</textarea></label>
            <div role="radiogroup" aria-label="Opciones; marcá la correcta" style="display: flex; flex-direction: column; gap: 8px">
              <span style="font-size: 13px; color: #C9D8F2">Opciones <span style="color: #93A6C6">· tocá el círculo de la correcta</span></span>
              ${each(OPCIONES, (texto, i) => {
                const on = i === s.correcta;
                return `
                <div style="display: flex; align-items: center; gap: 10px">
                  <button type="button" role="radio" aria-checked="${on}" aria-label="Marcar la opción ${i + 1} como correcta" data-act="correcta" data-id="${i}" style="width: 30px; height: 30px; flex: none; border-radius: 50%; background: transparent; border: 2px solid ${on ? '#5FD49A' : 'rgba(190,215,255,.45)'}; padding: 0; cursor: pointer; display: flex; align-items: center; justify-content: center">
                    <span style="width: 14px; height: 14px; border-radius: 50%; background: ${on ? '#5FD49A' : 'transparent'}"></span>
                  </button>
                  <input type="text" aria-label="Opción ${i + 1}" data-model="op${i}" value="${esc(val(s, 'op' + i, texto))}" style="flex: 1; min-width: 0; font-family: inherit; font-size: 14.5px; color: #EEF3FB; background: rgba(8,22,48,.72); border: 1px solid ${on ? 'rgba(95,212,154,.6)' : 'rgba(190,215,255,.34)'}; border-radius: 10px; padding: 11px 13px">
                </div>`;
              })}
            </div>
            <div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-end">
              <div style="display: flex; flex-direction: column; gap: 6px">
                <span id="cat-lbl" style="font-size: 13px; color: #C9D8F2">Categoría</span>
                <div role="group" aria-labelledby="cat-lbl" style="display: flex; gap: 4px; padding: 4px; border-radius: 999px; background: rgba(8,22,48,.72); border: 1px solid rgba(190,215,255,.2)">
                  ${each(['Running', 'Rythmos'], label => {
                    const on = label === s.cat;
                    return `<button type="button" aria-pressed="${on}" data-act="cat" data-id="${label}" style="min-height: 34px; padding: 0 16px; border-radius: 999px; border: 0; background: ${on ? '#FFFFFF' : 'transparent'}; color: ${on ? '#04132A' : '#C9D8F2'}; font-family: inherit; font-size: 13.5px; font-weight: 700; cursor: pointer">${label}</button>`;
                  })}
                </div>
              </div>
              <label style="display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #C9D8F2">Puntos
                <input type="text" data-model="ptsPregunta" value="${esc(s.ptsPregunta)}" style="width: 90px; ${inputSt}; font-variant-numeric: tabular-nums"></label>
            </div>
            <div style="display: flex; justify-content: flex-end">
              <button type="button" style="min-height: 44px; padding: 0 26px; border-radius: 999px; background: #F4E4D2; border: 0; color: #04132A; font-family: inherit; font-size: 14px; font-weight: 800; font-stretch: 115%; letter-spacing: .04em; cursor: pointer">GUARDAR PREGUNTA</button>
            </div>
          </section>

          <section aria-labelledby="banco-tit" style="flex: 1 1 400px; min-width: 0; display: flex; flex-direction: column; gap: 14px">
            <div style="display: flex; align-items: center; gap: 14px; padding: 16px 18px; border-radius: 16px; background: rgba(242,196,107,.08); border: 1px solid rgba(242,196,107,.35)">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F2C46B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none"><circle cx="12" cy="12" r="9"></circle><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01"></path></svg>
              <div style="flex: 1; display: flex; flex-direction: column">
                <span style="font-weight: 700">Quedan 9 sin usar · cargá más</span>
                <span style="font-size: 13px; color: #C9D8F2">Alcanzan para unas 2 semanas de entrenamientos.</span>
              </div>
            </div>
            <div style="border-radius: 16px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); padding: 18px; display: flex; flex-direction: column">
              <div style="display: flex; justify-content: space-between; align-items: baseline; padding-bottom: 8px">
                <h2 id="banco-tit" style="margin: 0; font-size: 17px; font-weight: 800; font-stretch: 118%">Banco de preguntas</h2>
                <span style="font-size: 13px; color: #93A6C6; font-variant-numeric: tabular-nums">47 en total</span>
              </div>
              ${each(PREGUNTAS, p => `
                <div style="display: flex; gap: 12px; align-items: flex-start; padding: 12px 0; border-top: 1px solid rgba(150,180,230,.12)">
                  <div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px">
                    <span style="font-weight: 600">${p.texto}</span>
                    <span style="font-size: 12.5px; color: #93A6C6">${p.cat} · ${p.pts} pts · ${p.uso}</span>
                  </div>
                  <span style="font-size: 12px; font-weight: 700; color: ${p.color}; white-space: nowrap">${p.estado}</span>
                </div>`)}
            </div>
          </section>
        </div>` : ''}

      ${tab === 'Premios' ? `
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 18px">
          ${each(PREMIOS, p => `
            <article style="border-radius: 16px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); overflow: hidden; display: flex; flex-direction: column">
              <div role="img" aria-label="Foto de ${p.nombre}" style="height: 130px; background: linear-gradient(150deg, #1C3D70 0%, #0E2550 70%); display: flex; align-items: center; justify-content: center; color: rgba(190,215,255,.55)">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><circle cx="9" cy="10" r="2"></circle><path d="m21 16-5-5-9 8"></path></svg>
              </div>
              <div style="padding: 14px; display: flex; flex-direction: column; gap: 8px; flex: 1">
                <div style="display: flex; flex-direction: column">
                  <span style="font-size: 11px; letter-spacing: .2em; font-stretch: 125%; color: #93A6C6; font-weight: 600">[MARCA]</span>
                  <span style="font-weight: 700; font-size: 15.5px">${p.nombre}</span>
                </div>
                <div style="display: flex; justify-content: space-between; font-size: 13px; font-variant-numeric: tabular-nums">
                  <span style="font-weight: 800; color: ${A}">${p.pts} pts</span>
                  <span style="color: ${p.stockColor}">${p.stockTxt}</span>
                </div>
                <button type="button" aria-label="Editar ${p.nombre}" style="margin-top: auto; min-height: 40px; border-radius: 999px; background: transparent; border: 1px solid rgba(190,215,255,.4); color: #EEF3FB; font-family: inherit; font-size: 13px; font-weight: 700; cursor: pointer">Editar</button>
              </div>
            </article>`)}
          <button type="button" style="min-height: 280px; border-radius: 16px; background: transparent; border: 1px dashed rgba(190,215,255,.4); color: #C9D8F2; font-family: inherit; font-size: 14px; font-weight: 700; cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="${A}" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>
            Cargar premio nuevo
            <span style="font-size: 12.5px; font-weight: 400; color: #93A6C6; max-width: 180px; text-align: center">Foto, marca amiga, costo en puntos y stock</span>
          </button>
        </div>` : ''}

      ${tab === 'Canjes' ? `
        <section aria-label="Canjes pendientes" style="border-radius: 16px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); padding: 6px 20px">
          ${each(CANJES, c => `
            <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 14px; padding: 14px 0; border-bottom: 1px solid rgba(150,180,230,.12)">
              <span style="width: 38px; height: 38px; border-radius: 50%; background: #1C3D70; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; flex: none">${c.ini}</span>
              <div style="flex: 1 1 220px; min-width: 0; display: flex; flex-direction: column">
                <span style="font-weight: 700">${c.socio} canjeó ${c.premio}</span>
                <span style="font-size: 13px; color: #93A6C6">${c.pts} pts · ${c.cuando}</span>
              </div>
              ${!s.ok[c.id] ? `<button type="button" data-act="confirmar" data-id="${c.id}" style="min-height: 44px; padding: 0 22px; border-radius: 999px; background: #F4E4D2; border: 0; color: #04132A; font-family: inherit; font-size: 13.5px; font-weight: 800; font-stretch: 115%; letter-spacing: .04em; cursor: pointer">CONFIRMAR ENTREGA</button>` : `
                <span style="display: flex; align-items: center; gap: 6px; color: #5FD49A; font-weight: 700; font-size: 13.5px">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"></path></svg>Entregado</span>`}
            </div>`)}
          <p style="margin: 0; padding: 14px 0; font-size: 13px; color: #93A6C6">Los puntos se descuentan al canjear. Si no se puede entregar, cancelalo desde la ficha del socio y se le devuelven.</p>
        </section>` : ''}

      ${tab === 'Temporada' ? `
        <div style="display: flex; flex-wrap: wrap; gap: 24px; align-items: flex-start">
          <section aria-labelledby="temp-tit" style="flex: 1 1 300px; min-width: 0; border-radius: 20px; padding: 22px; background: linear-gradient(160deg, #1C3D70 0%, #0E2550 55%, #0A1C3C 100%); border: 1px solid rgba(190,215,255,.22); display: flex; flex-direction: column; gap: 14px">
            <span style="${eyebrow}">Temporada actual</span>
            <h2 id="temp-tit" style="margin: 0; font-size: 28px; line-height: 1.05; font-weight: 800; font-stretch: 122%">Verano 2027</h2>
            <span style="color: #C9D8F2">1 dic → termina 28 feb · faltan 82 días</span>
            <div style="height: 8px; border-radius: 999px; background: rgba(150,180,230,.2); overflow: hidden">
              <div style="width: 9%; height: 100%; border-radius: 999px; background: ${A}"></div>
            </div>
            <span style="font-size: 13px; color: #C9D8F2">Al cerrar, el podio se guarda en el historial y los puntos vuelven a cero. Los premios ya canjeados no se tocan.</span>
            <button type="button" aria-expanded="${s.hist}" data-act="hist" style="align-self: flex-start; min-height: 44px; padding: 0 22px; border-radius: 999px; background: transparent; border: 1px solid rgba(190,215,255,.4); color: #EEF3FB; font-family: inherit; font-size: 13.5px; font-weight: 700; font-stretch: 115%; letter-spacing: .04em; cursor: pointer">${s.hist ? 'VOLVER AL TOP ACTUAL' : 'VER HISTORIAL'}</button>
          </section>

          <section aria-labelledby="top-tit" style="flex: 1.4 1 380px; min-width: 0; border-radius: 16px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); padding: 18px 20px; display: flex; flex-direction: column">
            <h2 id="top-tit" style="margin: 0 0 6px; font-size: 17px; font-weight: 800; font-stretch: 118%">${s.hist ? 'Temporadas anteriores' : 'Top 5 de la temporada'}</h2>
            ${each(top, r => `
              <div style="display: flex; align-items: center; gap: 14px; padding: 11px 0; border-top: 1px solid rgba(150,180,230,.12)">
                <span style="width: 26px; font-size: 18px; font-weight: 800; font-stretch: 118%; color: ${r.posColor}; font-variant-numeric: tabular-nums">${r.pos}</span>
                <span style="width: 34px; height: 34px; border-radius: 50%; background: #1C3D70; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; flex: none">${r.ini}</span>
                <div style="flex: 1; min-width: 0; display: flex; flex-direction: column">
                  <span style="font-weight: 600">${r.nombre}</span>
                  <span style="font-size: 12.5px; color: #93A6C6">${r.detalle}</span>
                </div>
                <span style="font-weight: 800; font-variant-numeric: tabular-nums">${r.pts}</span>
              </div>`)}
          </section>
        </div>` : ''}
    </div>`;
    },
    actions: {
      tab(s, el) { s.tab = el.dataset.id; },
      correcta(s, el) { s.correcta = Number(el.dataset.id); },
      cat(s, el) { s.cat = el.dataset.id; },
      confirmar(s, el) { s.ok = { ...s.ok, [el.dataset.id]: true }; },
      hist(s) { s.hist = !s.hist; }
    }
  });

  /* ======================= CONFIGURACIÓN (escritorio) ======================= */
  const PLANTILLAS = {
    'Recordatorio de vencimiento': 'Hola {nombre}! Te recordamos que la cuota de Rythmos vence el {vence}. Son {monto} y la podés pagar acá: {link}. Gracias por sumar kilómetros con nosotros.',
    'Cuota vencida': 'Hola {nombre}, ¿cómo va? Vemos que la cuota del {mes} quedó pendiente. Si ya pagaste, avisanos y lo corregimos. Si no, este es el link: {link}. Cualquier cosa, hablamos.',
    'Bienvenida': '¡Bienvenido/a a Rythmos, {nombre}! Ya podés entrar a la app, anotarte a las salidas y jugar a Rythmos Play. Nos vemos en el próximo entrenamiento.',
    'Clase de prueba': 'Hola {nombre}! Te esperamos en tu clase de prueba el {fecha} a las {hora} en {lugar}. Traé agua y ganas. Cualquier duda, escribinos por acá.'
  };
  const PL_KEYS = Object.keys(PLANTILLAS);
  const CUOTA_F = [
    { label: 'Valor de la cuota', valor: '$ [CUOTA]' },
    { label: 'Día de vencimiento', valor: '10' },
    { label: 'Días de gracia', valor: '7' }
  ];
  const MEDIOS = [
    { k: 'mp', label: 'Mercado Pago', ayuda: 'Se acredita solo con el link' },
    { k: 'transf', label: 'Transferencia', ayuda: 'El socio sube el comprobante y ustedes lo confirman' },
    { k: 'efectivo', label: 'Efectivo', ayuda: 'Se registra a mano desde la ficha del socio' }
  ];
  const PUNTOS_F = [
    { label: 'Asistir a una salida', valor: '10' },
    { label: 'Trivia correcta', valor: '10' },
    { label: 'Traer un amigo que se asocia', valor: '200' },
    { label: 'Cocinar en una cena', valor: '50' },
    { label: 'Comodines por mes', valor: '1' },
    { label: 'Duración de la temporada', valor: '3 meses' }
  ];
  const PUSH = [
    { k: 'act', label: 'Actividades nuevas', ayuda: 'Fondos, cenas y eventos al publicarse' },
    { k: 'rec', label: 'Recordatorio de salida', ayuda: '2 horas antes de cada entrenamiento' },
    { k: 'cuota', label: 'Cuota', ayuda: 'Aviso de vencimiento y confirmación de pago' },
    { k: 'play', label: 'Rythmos Play', ayuda: 'Trivias nuevas, premios y fin de temporada' },
    { k: 'clima', label: 'Cambios de último momento', ayuda: 'Suspensiones por viento o lluvia' }
  ];
  const LUGARES_CFG = [
    { nombre: MAPS.oesteNombre, uso: 'Running Oeste · mar y jue 18:30', url: MAPS.oeste },
    { nombre: MAPS.esteNombre, uso: 'Running Este · lun y mié 18:30', url: MAPS.este },
    { nombre: 'Base Cerro Otto', uso: 'Fondos de fin de semana', url: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Base Cerro Otto, Bariloche') }
  ];
  const ADMINS = [
    { ini: 'MT', nombre: 'Mati', mail: 'Admin · mati@[DOMINIO]' },
    { ini: 'MK', nombre: 'Marki', mail: 'Admin · marki@[DOMINIO]' }
  ];

  const swRow = (m, s, minH) => {
    const x = sw(!s.off[m.k]);
    return `
            <div style="display: flex; align-items: center; gap: 12px; min-height: ${minH}px; border-bottom: 1px solid rgba(150,180,230,.12)">
              <div style="flex: 1; display: flex; flex-direction: column"><span style="font-weight: 600">${m.label}</span><span style="font-size: 12.5px; color: #93A6C6">${m.ayuda}</span></div>
              <button type="button" role="switch" aria-checked="${x.checked}" aria-label="${m.label}" data-act="flip" data-id="${m.k}" style="width: 44px; height: 26px; flex: none; border-radius: 999px; border: 0; padding: 3px; cursor: pointer; display: flex; justify-content: ${x.lado}; background: ${x.fondo}"><span style="width: 20px; height: 20px; border-radius: 50%; background: ${x.perilla}"></span></button>
            </div>`;
  };
  const numInput = (key, f, s) => `
              <label style="display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #C9D8F2">${f.label}
                <input type="text" data-model="${key}" value="${esc(val(s, key, f.valor))}" style="min-width: 0; ${inputSt}; font-variant-numeric: tabular-nums"></label>`;

  RX.screen('admin/config', {
    layout: 'desk',
    side: 'config',
    init: () => ({ pl: 0, off: { efectivo: true }, guardado: false, mp: 'https://mpago.la/[LINK]' }),
    render(s) {
      const plName = PL_KEYS[s.pl];
      return `
    <div style="max-width: 1160px; display: flex; flex-direction: column; gap: 22px">

      <header style="display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px">
        <div style="display: flex; flex-direction: column; gap: 4px">
          <span style="${eyebrow}">Ajustes del club</span>
          <h1 style="margin: 0; font-size: 32px; line-height: 1.05; font-weight: 800; font-stretch: 122%">Configuración</h1>
          <p style="margin: 0; color: #C9D8F2">Lo que cambies acá vale para todo el club desde el próximo ciclo de cobro.</p>
        </div>
        <div style="display: flex; align-items: center; gap: 14px">
          <span role="status" style="font-size: 13px; color: ${s.guardado ? '#5FD49A' : '#93A6C6'}">${s.guardado ? 'Cambios guardados' : 'Último cambio: Mati, ayer 21:40'}</span>
          <button type="button" data-act="guardar" style="min-height: 44px; padding: 0 26px; border-radius: 999px; background: #F4E4D2; border: 0; color: #04132A; font-family: inherit; font-size: 14px; font-weight: 800; font-stretch: 115%; letter-spacing: .04em; cursor: pointer">GUARDAR CAMBIOS</button>
        </div>
      </header>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); gap: 20px; align-items: start">

        <section aria-labelledby="c1" style="min-width: 0; border-radius: 16px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); padding: 20px; display: flex; flex-direction: column; gap: 14px">
          <h2 id="c1" style="margin: 0; font-size: 18px; font-weight: 800; font-stretch: 118%">Cuota y vencimientos</h2>
          <div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px">
            ${each(CUOTA_F, (f, i) => numInput('cuota' + i, f, s))}
          </div>
          <p style="margin: 0; padding: 10px 12px; border-radius: 10px; background: rgba(217,119,78,.08); font-size: 13px; color: #C9D8F2">Así queda: se paga hasta el <strong style="color: #FFFFFF">10</strong> de cada mes, el recordatorio sale el 7 y la cuota se marca vencida el <strong style="color: #FFFFFF">17</strong>.</p>
        </section>

        <section aria-labelledby="c2" style="min-width: 0; border-radius: 16px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); padding: 20px; display: flex; flex-direction: column; gap: 14px">
          <h2 id="c2" style="margin: 0; font-size: 18px; font-weight: 800; font-stretch: 118%">Cobros</h2>
          <label style="display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #C9D8F2">Link de pago de Mercado Pago
            <input type="text" data-model="mp" value="${esc(s.mp)}" style="${inputSt}"></label>
          <span style="font-size: 13px; color: #C9D8F2">Medios aceptados</span>
          ${each(MEDIOS, m => swRow(m, s, 44))}
        </section>

        <section aria-labelledby="c3" style="grid-column: 1 / -1; min-width: 0; border-radius: 16px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); padding: 20px; display: flex; flex-direction: column; gap: 14px">
          <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 8px">
            <h2 id="c3" style="margin: 0; font-size: 18px; font-weight: 800; font-stretch: 118%">Mensajes de WhatsApp</h2>
            <span style="font-size: 13px; color: #93A6C6">Se abren en tu WhatsApp ya escritos; vos solo tocás enviar.</span>
          </div>
          <div role="tablist" aria-label="Plantillas" style="display: flex; flex-wrap: wrap; gap: 6px">
            ${each(PL_KEYS, (label, i) => {
              const on = i === s.pl;
              return `<button type="button" role="tab" aria-selected="${on}" data-act="pl" data-id="${i}" style="min-height: 36px; padding: 0 14px; border-radius: 999px; border: 1px solid ${on ? '#FFFFFF' : 'rgba(190,215,255,.4)'}; background: ${on ? '#FFFFFF' : 'transparent'}; color: ${on ? '#04132A' : '#C9D8F2'}; font-family: inherit; font-size: 13px; font-weight: 700; cursor: pointer">${label}</button>`;
            })}
          </div>
          <label style="display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #C9D8F2">Texto de “${plName}”
            <textarea rows="3" data-model="pltxt${s.pl}" style="${inputSt}; line-height: 1.5; resize: vertical">${esc(val(s, 'pltxt' + s.pl, PLANTILLAS[plName]))}</textarea></label>
          <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-size: 12.5px; color: #93A6C6">Variables:
            ${each(['{nombre}', '{monto}', '{vence}', '{link}', '{fecha}', '{lugar}'], v => `<span style="font-family: ui-monospace, monospace; color: ${A}; background: rgba(217,119,78,.1); border-radius: 6px; padding: 2px 7px">${v}</span>`)}
          </div>
        </section>

        <section aria-labelledby="c4" style="min-width: 0; border-radius: 16px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); padding: 20px; display: flex; flex-direction: column; gap: 14px">
          <h2 id="c4" style="margin: 0; font-size: 18px; font-weight: 800; font-stretch: 118%">Puntos y juego</h2>
          <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px">
            ${each(PUNTOS_F, (f, i) => numInput('pts' + i, f, s))}
          </div>
        </section>

        <section aria-labelledby="c5" style="min-width: 0; border-radius: 16px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); padding: 20px; display: flex; flex-direction: column; gap: 6px">
          <h2 id="c5" style="margin: 0 0 6px; font-size: 18px; font-weight: 800; font-stretch: 118%">Avisos push</h2>
          ${each(PUSH, m => swRow(m, s, 50))}
          <span style="font-size: 12.5px; color: #93A6C6; padding-top: 6px">Cada socio puede apagar categorías desde su perfil.</span>
        </section>

        <section aria-labelledby="c6" style="min-width: 0; border-radius: 16px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); padding: 20px; display: flex; flex-direction: column; gap: 12px">
          <div style="display: flex; justify-content: space-between; align-items: center">
            <h2 id="c6" style="margin: 0; font-size: 18px; font-weight: 800; font-stretch: 118%">Lugares de encuentro</h2>
            <button type="button" style="min-height: 36px; padding: 0 14px; border-radius: 999px; background: transparent; border: 1px solid rgba(190,215,255,.4); color: #EEF3FB; font-family: inherit; font-size: 13px; font-weight: 700; cursor: pointer">Agregar lugar</button>
          </div>
          ${each(LUGARES_CFG, l => `
            <div style="display: flex; align-items: center; gap: 12px; padding: 8px 0; border-top: 1px solid rgba(150,180,230,.12)">
              <div role="img" aria-label="Mapa de ${l.nombre}" style="width: 64px; height: 48px; flex: none; border-radius: 10px; overflow: hidden; background: #0E2550; border: 1px solid rgba(150,180,230,.16)">
                <svg width="64" height="48" viewBox="0 0 64 48" aria-hidden="true"><path d="M0 34 C14 28 26 40 40 32 S58 22 64 26 V48 H0z" fill="#16407A"></path><path d="M0 18 C20 14 36 22 64 12" fill="none" stroke="rgba(190,215,255,.35)" stroke-width="2"></path><path d="M32 10c-3.5 0-6 2.6-6 6 0 4.5 6 10 6 10s6-5.5 6-10c0-3.4-2.5-6-6-6z" fill="${A}"></path></svg>
              </div>
              <div style="flex: 1; min-width: 0; display: flex; flex-direction: column"><span style="font-weight: 600">${l.nombre}</span><span style="font-size: 12.5px; color: #93A6C6">${l.uso}</span></div>
              <a href="${l.url}" target="_blank" rel="noopener" style="font-size: 13px; color: ${A}; white-space: nowrap">Ver en Maps</a>
            </div>`)}
        </section>

        <section aria-labelledby="c7" style="min-width: 0; border-radius: 16px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); padding: 20px; display: flex; flex-direction: column; gap: 12px">
          <div style="display: flex; justify-content: space-between; align-items: center">
            <h2 id="c7" style="margin: 0; font-size: 18px; font-weight: 800; font-stretch: 118%">Administradores</h2>
            <button type="button" style="min-height: 36px; padding: 0 14px; border-radius: 999px; background: transparent; border: 1px solid rgba(190,215,255,.4); color: #EEF3FB; font-family: inherit; font-size: 13px; font-weight: 700; cursor: pointer">Invitar</button>
          </div>
          ${each(ADMINS, a => `
            <div style="display: flex; align-items: center; gap: 12px; padding: 10px 0; border-top: 1px solid rgba(150,180,230,.12)">
              <span style="width: 38px; height: 38px; border-radius: 50%; background: #1C3D70; border: 1px solid rgba(190,215,255,.3); display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; flex: none">${a.ini}</span>
              <div style="flex: 1; min-width: 0; display: flex; flex-direction: column"><span style="font-weight: 600">${a.nombre}</span><span style="font-size: 12.5px; color: #93A6C6">${a.mail}</span></div>
              <span style="display: flex; align-items: center; gap: 6px; font-size: 12.5px; font-weight: 700; color: #5FD49A; border: 1px solid rgba(95,212,154,.4); border-radius: 999px; padding: 3px 10px; white-space: nowrap">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z"></path><path d="m9 12 2 2 4-4"></path></svg>2FA activo</span>
            </div>`)}
          <span style="font-size: 12.5px; color: #93A6C6">Para entrar al panel se pide el código de la app de verificación además de la contraseña.</span>
        </section>
      </div>
    </div>`;
    },
    actions: {
      guardar(s) { s.guardado = true; },
      flip(s, el) { const k = el.dataset.id; s.off = { ...s.off, [k]: !s.off[k] }; s.guardado = false; },
      pl(s, el) { s.pl = Number(el.dataset.id); }
    }
  });

  /* ======================= ASISTENCIA (celular) ======================= */
  const PERSONAS = [
    ['SL', 'Sofi Lagos', '18:24'], ['MS', 'Martina Sosa', '18:25'], ['JP', 'Juampi Ferreyra', '18:26'],
    ['LU', 'Lucía Benítez', '18:26'], ['TA', 'Tomi Aguirre', '18:27'], ['NA', 'Nahuel Quiroga', '18:28'],
    ['CR', 'Caro Ríos', '18:28'], ['FM', 'Facu Medina', '18:29'], ['VP', 'Vicky Paz', '18:29'],
    ['GO', 'Gonza Ortiz', '18:30'], ['FL', 'Flor Luna', '18:31'], ['PA', 'Pato Álvarez', '18:31'],
    ['EB', 'Emi Bustos', ''], ['RC', 'Rocío Castro', '']
  ];
  const QR = (function qrPath() {
    const n = 25, dark = [];
    const finder = (r, c, x, y) => {
      const dr = r - y, dc = c - x;
      if (dr < 0 || dc < 0 || dr > 6 || dc > 6) return null;
      if (dr === 0 || dr === 6 || dc === 0 || dc === 6) return true;
      return dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
    };
    let seed = 7;
    const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        let v = finder(r, c, 0, 0);
        if (v === null) v = finder(r, c, 18, 0);
        if (v === null) v = finder(r, c, 0, 18);
        const nearFinder = (r < 8 && c < 8) || (r < 8 && c > 16) || (r > 16 && c < 8);
        if (v === null) {
          if (nearFinder) v = false;
          else if (r === 6) v = c % 2 === 0;
          else if (c === 6) v = r % 2 === 0;
          else if (r >= 16 && r <= 20 && c >= 16 && c <= 20) v = r === 16 || r === 20 || c === 16 || c === 20 || (r === 18 && c === 18);
          else v = rnd() > 0.52;
        }
        if (v) dark.push('M' + c + ' ' + r + 'h1v1h-1z');
      }
    }
    return dark.join('');
  })();

  RX.screen('admin/asistencia', {
    layout: 'phone',
    adminTab: 'asistencia',
    init: () => ({ modo: 'QR', marcas: {}, cerrada: false }),
    render(s) {
      const personas = PERSONAS.map(([ini, nombre, hora], i) => {
        const on = s.marcas[i] === undefined ? !!hora : s.marcas[i];
        return { i, ini, nombre, on, nota: hora && on ? 'Escaneó el QR · ' + hora : (on ? 'Marcado a mano' : 'Todavía no llegó') };
      });
      const marcados = personas.filter(p => p.on).length;
      const total = personas.length;
      const pct = Math.round(marcados / total * 100) + '%';
      const c = s.cerrada;
      return `
  <div style="padding: 16px 20px 24px; display: flex; flex-direction: column; gap: 14px">

    <div style="display: flex; align-items: center; justify-content: space-between; height: 40px">
      <a href="#/admin/movil" aria-label="Volver al panel" style="width: 38px; height: 38px; border-radius: 50%; border: 1px solid rgba(190,215,255,.3); display: flex; align-items: center; justify-content: center">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg></a>
      <span style="${eyebrow}">Asistencia</span>
      <span style="display: flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 700; color: #5FD49A"><span style="width: 8px; height: 8px; border-radius: 50%; background: #5FD49A"></span>EN VIVO</span>
    </div>

    <div style="display: flex; flex-direction: column; gap: 2px">
      <h1 style="margin: 0; font-size: 26px; line-height: 1.05; font-weight: 800; font-stretch: 122%">Running Oeste</h1>
      <span style="color: #C9D8F2; font-size: 14px">Hoy 18:30 · <a href="${MAPS.oeste}" target="_blank" rel="noopener">${MAPS.oesteNombre}</a></span>
    </div>

    <div role="group" aria-label="Forma de tomar asistencia" style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px; padding: 4px; border-radius: 999px; background: rgba(8,22,48,.72); border: 1px solid rgba(190,215,255,.2)">
      ${each(['QR', 'Lista'], label => {
        const on = label === s.modo;
        return `<button type="button" aria-pressed="${on}" data-act="modo" data-id="${label}" style="min-height: 40px; border-radius: 999px; border: 0; cursor: pointer; font-family: inherit; font-size: 14px; font-weight: 700; background: ${on ? '#FFFFFF' : 'transparent'}; color: ${on ? '#04132A' : '#C9D8F2'}">${label}</button>`;
      })}
    </div>

    ${s.modo === 'QR' ? `
      <div style="display: flex; flex-direction: column; align-items: center; gap: 14px">
        <div role="img" aria-label="Código QR de asistencia de Running Oeste" style="width: 264px; height: 264px; box-sizing: border-box; padding: 16px; border-radius: 20px; background: #F4E4D2">
          <svg width="232" height="232" viewBox="0 0 25 25" shape-rendering="crispEdges" aria-hidden="true"><path d="${QR}" fill="#04132A"></path></svg>
        </div>
        <div style="display: flex; flex-direction: column; align-items: center; gap: 2px; text-align: center">
          <span style="font-size: 17px; font-weight: 800; font-stretch: 115%">Que lo escaneen desde la app</span>
          <span style="font-size: 13px; color: #93A6C6">El código cambia cada 30 segundos, así no se puede mandar por chat.</span>
        </div>
      </div>` : `
      <div style="height: 372px; overflow-y: auto; display: flex; flex-direction: column; margin: 0 -4px; padding: 0 4px">
        ${each(personas, p => `
          <button type="button" role="checkbox" aria-checked="${p.on}" data-act="marcar" data-id="${p.i}" style="display: flex; align-items: center; gap: 12px; width: 100%; min-height: 54px; flex: none; padding: 6px 0; background: transparent; border: 0; border-bottom: 1px solid rgba(150,180,230,.12); color: #EEF3FB; font-family: inherit; text-align: left; cursor: pointer">
            <span style="width: 34px; height: 34px; border-radius: 50%; background: #1C3D70; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; flex: none">${p.ini}</span>
            <span style="flex: 1; min-width: 0; display: flex; flex-direction: column">
              <span style="font-size: 15px; font-weight: 600">${p.nombre}</span>
              <span style="font-size: 12.5px; color: ${p.on ? '#93A6C6' : '#F2C46B'}">${p.nota}</span>
            </span>
            <span style="width: 26px; height: 26px; flex: none; border-radius: 8px; border: 2px solid ${p.on ? A : 'rgba(190,215,255,.45)'}; background: ${p.on ? A : 'transparent'}; display: flex; align-items: center; justify-content: center; color: #04132A">
              ${p.on ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"></path></svg>' : ''}
            </span>
          </button>`)}
        <button type="button" style="margin-top: 12px; min-height: 46px; flex: none; border-radius: 12px; background: transparent; border: 1px dashed rgba(190,215,255,.4); color: #C9D8F2; font-family: inherit; font-size: 14px; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${A}" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>Agregar alguien que vino sin anotarse</button>
      </div>`}

    <div style="border-radius: 16px; padding: 12px 14px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); display: flex; flex-direction: column; gap: 8px">
      <div style="display: flex; justify-content: space-between; align-items: baseline">
        <span role="status" style="font-size: 14px; font-weight: 700; font-variant-numeric: tabular-nums">${marcados} de ${total} anotados ya marcaron</span>
        <span style="font-size: 12.5px; color: #93A6C6">${marcados >= total ? 'Están todos' : 'Faltan ' + (total - marcados)}</span>
      </div>
      <div style="height: 6px; border-radius: 999px; background: rgba(150,180,230,.16); overflow: hidden">
        <div style="width: ${pct}; height: 100%; border-radius: 999px; background: ${A}"></div>
      </div>
    </div>

    <button type="button" data-act="cerrar" style="min-height: 48px; border-radius: 999px; background: ${c ? 'transparent' : '#FFFFFF'}; border: ${c ? '1px solid rgba(95,212,154,.5)' : '0'}; color: ${c ? '#5FD49A' : '#04132A'}; font-family: inherit; font-size: 15px; font-weight: 800; font-stretch: 115%; letter-spacing: .04em; cursor: pointer">${c ? 'CERRADA · ' + marcados * 10 + ' PTS REPARTIDOS' : 'CERRAR ASISTENCIA'}</button>
  </div>`;
    },
    actions: {
      modo(s, el) { s.modo = el.dataset.id; },
      marcar(s, el) {
        const i = Number(el.dataset.id);
        const on = s.marcas[i] === undefined ? !!PERSONAS[i][2] : s.marcas[i];
        s.marcas = { ...s.marcas, [i]: !on };
      },
      cerrar(s) { s.cerrada = !s.cerrada; }
    }
  });

  /* ======================= HOY (admin en el celular) ======================= */
  const VENCIDAS = [
    { id: 'ec', ini: 'EB', nombre: 'Emi Bustos', detalle: 'Vencida hace 9 días · $ [CUOTA]' },
    { id: 'rc', ini: 'RC', nombre: 'Rocío Castro', detalle: 'Vencida hace 4 días · $ [CUOTA]' },
    { id: 'gm', ini: 'GM', nombre: 'Guille Moreno', detalle: 'Vencida hace 2 días · $ [CUOTA]' }
  ];
  const msgVencida = (nombre) => 'Hola ' + nombre.split(' ')[0] + ', ¿cómo va? Vemos que la cuota de diciembre quedó pendiente. Si ya pagaste, avisanos y lo corregimos. Si no, este es el link: https://mpago.la/[LINK]. Cualquier cosa, hablamos.';

  RX.screen('admin/movil', {
    layout: 'phone',
    adminTab: 'hoy',
    init: () => ({ enviados: {} }),
    render(s) {
      const faltan = VENCIDAS.filter(v => !s.enviados[v.id]).length;
      return `
  <div style="padding: 16px 20px 24px; display: flex; flex-direction: column; gap: 14px">

    <div style="display: flex; justify-content: space-between; align-items: center; font-size: 12px; color: #93A6C6; margin-bottom: -6px">
      <a href="#/demo">← Demo</a>
      <a href="#/admin/dashboard">Panel completo</a>
    </div>

    <div style="display: flex; align-items: center; justify-content: space-between; height: 40px">
      <div style="display: flex; align-items: center; gap: 10px">
        ${logo(12)}
        <span style="font-size: 10px; font-weight: 700; letter-spacing: .2em; font-stretch: 125%; color: #04132A; background: ${A}; border-radius: 999px; padding: 2px 8px">ADMIN</span>
      </div>
      <a href="#/inicio" aria-label="Ver la app como socio" style="width: 38px; height: 38px; border-radius: 50%; background: #1C3D70; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 14px; border: 1px solid rgba(190,215,255,.3)">MK</a>
    </div>

    <div style="display: flex; flex-direction: column; gap: 4px">
      <h1 style="margin: 0; font-size: 30px; line-height: 1.05; font-weight: 800; font-stretch: 125%; letter-spacing: -0.01em">Hola, Marki</h1>
      <p style="margin: 0; color: #93A6C6; font-size: 14px">Jueves 11 de diciembre · hoy hay salida</p>
    </div>

    <div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px">
      ${each([
        { valor: '18/27', label: 'Pagaron diciembre', color: '#5FD49A' },
        { valor: '5', label: 'Vencen esta semana', color: '#F2C46B' },
        { valor: '3', label: 'Vencidas', color: '#FF8A7A' }
      ], k => `
        <a href="#/admin/cobros" style="border-radius: 14px; padding: 11px 12px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); display: flex; flex-direction: column; gap: 4px">
          <span style="font-size: 22px; font-weight: 800; font-stretch: 118%; line-height: 1; color: ${k.color}; font-variant-numeric: tabular-nums">${k.valor}</span>
          <span style="font-size: 12px; line-height: 1.25; color: #C9D8F2">${k.label}</span>
        </a>`)}
    </div>

    <div style="border-radius: 20px; padding: 16px; background: linear-gradient(160deg, #1C3D70 0%, #0E2550 55%, #0A1C3C 100%); border: 1px solid rgba(190,215,255,.22); display: flex; flex-direction: column; gap: 12px">
      <div style="display: flex; justify-content: space-between; align-items: center">
        <span style="${eyebrow}">Hoy</span>
        <span style="font-size: 12px; font-weight: 700; color: #04132A; background: ${A}; border-radius: 999px; padding: 3px 10px; font-variant-numeric: tabular-nums">18:30</span>
      </div>
      <div style="display: flex; flex-direction: column; gap: 2px">
        <span style="font-size: 24px; font-weight: 800; font-stretch: 118%; line-height: 1.05">Running Oeste</span>
        <span style="color: #C9D8F2; font-size: 14px"><a href="${MAPS.oeste}" target="_blank" rel="noopener">${MAPS.oesteNombre}</a> · 14 anotados · 1 de prueba</span>
      </div>
      <a href="#/admin/asistencia" style="background: #F4E4D2; color: #04132A; font-weight: 800; font-stretch: 115%; font-size: 15px; letter-spacing: .04em; border-radius: 999px; min-height: 46px; box-sizing: border-box; display: flex; align-items: center; justify-content: center; gap: 8px">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect><path d="M14 14h3v3M21 14v.01M14 21h3M21 18v3"></path></svg>TOMAR ASISTENCIA</a>
    </div>

    <div style="display: flex; flex-direction: column">
      <div style="display: flex; justify-content: space-between; align-items: center; padding-bottom: 4px">
        <span style="${eyebrow}">Para hacer</span>
        <span style="font-size: 12.5px; color: #93A6C6">${faltan ? faltan + (faltan === 1 ? ' recordatorio' : ' recordatorios') : 'Listo por hoy'}</span>
      </div>
      ${each(VENCIDAS, v => {
        const ok = !!s.enviados[v.id];
        return `
        <div style="display: flex; align-items: center; gap: 12px; padding: 9px 0; border-bottom: 1px solid rgba(150,180,230,.12)">
          <span style="width: 36px; height: 36px; border-radius: 50%; background: #1C3D70; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; flex: none">${v.ini}</span>
          <div style="flex: 1; min-width: 0; display: flex; flex-direction: column">
            <span style="font-size: 15px; font-weight: 600">${v.nombre}</span>
            <span style="font-size: 12.5px; color: #FF8A7A">${v.detalle}</span>
          </div>
          <a href="${wa(msgVencida(v.nombre))}" target="_blank" rel="noopener" data-act="enviar" data-id="${v.id}" aria-label="${ok ? 'Recordatorio enviado a ' + v.nombre : 'Mandar recordatorio por WhatsApp a ' + v.nombre}" style="min-height: 40px; box-sizing: border-box; padding: 0 12px; border-radius: 999px; border: 1px solid ${ok ? 'rgba(95,212,154,.5)' : 'rgba(190,215,255,.4)'}; background: transparent; color: ${ok ? '#5FD49A' : '#EEF3FB'}; font-family: inherit; font-size: 13px; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 6px; flex: none">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 20.5 5 16a8.5 8.5 0 1 1 3.2 3.1z"></path><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5"></path></svg>${ok ? 'Enviado' : 'WhatsApp'}</a>
        </div>`;
      })}
    </div>

    <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px">
      <a href="#/admin/socio" style="min-height: 46px; border-radius: 999px; border: 1px solid rgba(190,215,255,.4); display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 14px; font-weight: 700">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${A}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"></rect><path d="M2 10h20"></path></svg>Registrar pago</a>
      <a href="#/admin/actividades" style="min-height: 46px; border-radius: 999px; border: 1px solid rgba(190,215,255,.4); display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 14px; font-weight: 700">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${A}" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>Crear actividad</a>
    </div>
  </div>`;
    },
    actions: {
      // El motor hace preventDefault en data-act: abrimos WhatsApp a mano (sigue siendo un link real) y marcamos como enviado.
      enviar(s, el) { abrir(el); s.enviados = { ...s.enviados, [el.dataset.id]: true }; }
    }
  });
})();
