/* Cuenta del socio: Cuota, Rythmos Play, Premios y Perfil */
(function () {
  const { IMG, MAPS, C, icon, esc, each, logo } = RX;
  const accent = C.accent;
  const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  const avatarLink = `<a href="#/perfil" aria-label="Mi perfil" style="width: 38px; height: 38px; border-radius: 50%; background: #1C3D70; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 14px; border: 1px solid rgba(190,215,255,.3)">SL</a>`;
  const eyebrow = 'font-size: 11px; letter-spacing: .28em; text-transform: uppercase; font-stretch: 125%; color: #E8D3BC; font-weight: 600';

  /* ---------------- CUOTA ---------------- */
  const ESTADOS = {
    al_dia: { label: 'Al día', chipText: 'AL DÍA', chipColor: '#5FD49A', bigText: 'Al día', bigColor: '#5FD49A', subText: 'Diciembre pagado. Vence el 10 de enero.', periodo: 'Próxima cuota · enero 2027' },
    por_vencer: { label: 'Por vencer', chipText: 'POR VENCER', chipColor: '#F2C46B', bigText: 'Vence en 3 días', bigColor: '#F2C46B', subText: 'Vence el 10 de enero. Pagala cuando quieras antes de esa fecha.', periodo: 'Cuota · enero 2027' },
    vencida: { label: 'Vencida', chipText: 'VENCIDA', chipColor: '#FF8A7A', bigText: 'Se te pasó', bigColor: '#FF8A7A', subText: 'Se te venció el 10. Tenés hasta el 17 para ponerte al día. Nada grave, seguís entrenando.', periodo: 'Cuota · enero 2027' }
  };
  const PAGOS = [
    { periodo: 'Diciembre 2026', fecha: 'Pagado el 9 dic', medio: 'Mercado Pago', admin: 'Marki' },
    { periodo: 'Noviembre 2026', fecha: 'Pagado el 6 nov', medio: 'Mercado Pago', admin: 'Mati' },
    { periodo: 'Octubre 2026', fecha: 'Pagado el 10 oct', medio: 'Transferencia', admin: 'Marki' }
  ];

  RX.screen('cuota', {
    layout: 'phone',
    tab: 'cuota',
    init: () => ({ estado: 'al_dia', opened: false }),
    render: (s) => {
      const e = ESTADOS[s.estado] || ESTADOS.al_dia;
      const pagos = PAGOS.map((p, i, arr) => ({ ...p, border: i === arr.length - 1 ? '0' : '1px solid rgba(150,180,230,.14)' }));
      return `
<div style="padding: 16px 20px 20px; display: flex; flex-direction: column; gap: 12px">

  <div style="display: flex; align-items: center; justify-content: space-between; height: 40px">
    ${logo(13)}
    ${avatarLink}
  </div>

  <div style="display: flex; flex-direction: column; gap: 4px">
    <h1 style="margin: 0; font-size: 30px; line-height: 1.05; font-weight: 800; font-stretch: 125%; letter-spacing: -0.01em">Mi cuota</h1>
    <p style="margin: 0; color: #93A6C6; font-size: 14px">Todo incluido. Vence el 10 de cada mes.</p>
  </div>

  <div style="border-radius: 20px; padding: 16px 18px; background: linear-gradient(160deg, #1C3D70 0%, #0E2550 55%, #0A1C3C 100%); border: 1px solid rgba(190,215,255,.22); display: flex; flex-direction: column; gap: 12px">
    <div style="display: flex; justify-content: space-between; align-items: center">
      <span style="${eyebrow}">Estado</span>
      <span style="font-size: 12px; font-weight: 700; color: #04132A; background: ${e.chipColor}; border-radius: 999px; padding: 3px 10px; display: flex; align-items: center; gap: 6px">
        <span style="width: 6px; height: 6px; border-radius: 50%; background: #04132A"></span>${e.chipText}</span>
    </div>
    <div style="display: flex; flex-direction: column; gap: 4px">
      <span style="font-size: 30px; font-weight: 800; font-stretch: 118%; line-height: 1.05; color: ${e.bigColor}">${e.bigText}</span>
      <span style="color: #C9D8F2; font-size: 14.5px">${e.subText}</span>
    </div>
    <div style="display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; padding-top: 12px; border-top: 1px solid rgba(190,215,255,.18)">
      <div style="display: flex; flex-direction: column; gap: 2px; min-width: 0">
        <span style="font-size: 13px; color: #93A6C6">${e.periodo}</span>
        <span style="font-size: 13.5px; color: #C9D8F2">Cuota mensual · incluye entrenamientos y fondos</span>
      </div>
      <span style="font-size: 20px; font-weight: 800; font-stretch: 115%; white-space: nowrap; font-variant-numeric: tabular-nums">$ [CUOTA]</span>
    </div>
    <button type="button" data-act="openPay" style="appearance: none; border: 0; cursor: pointer; font-family: inherit; background: #F4E4D2; color: #04132A; font-weight: 800; font-stretch: 115%; font-size: 15px; letter-spacing: .04em; border-radius: 999px; padding: 12px 20px; min-height: 48px; display: flex; align-items: center; justify-content: center; gap: 8px">
      PAGAR CON MERCADO PAGO
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"></path></svg>
    </button>
    ${!s.opened ? `
    <p style="margin: 0; font-size: 12.5px; color: #C9D8F2; line-height: 1.45">Abrir el link no es pagar: queda confirmado cuando Mati o Marki lo registran.</p>` : ''}
    ${s.opened ? `
    <div role="status" style="display: flex; gap: 10px; align-items: flex-start; border-radius: 12px; padding: 8px 12px; background: rgba(4,19,42,.45); border: 1px solid rgba(190,215,255,.22)">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none; margin-top: 1px"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>
      <span style="font-size: 13px; color: #EEF3FB">Listo. Cuando lo registremos te aparece acá.</span>
    </div>` : ''}
  </div>

  <div style="border-radius: 16px; padding: 12px 14px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); display: flex; align-items: center; gap: 12px">
    <span style="width: 36px; height: 36px; flex: none; border-radius: 12px; background: rgba(217,119,78,.12); display: flex; align-items: center; justify-content: center">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12v9H4v-9M2 7h20v5H2zM12 21V7M12 7H8a2.5 2.5 0 1 1 0-5c3 0 4 5 4 5zM12 7h4a2.5 2.5 0 1 0 0-5c-3 0-4 5-4 5z"></path></svg>
    </span>
    <div style="display: flex; flex-direction: column; min-width: 0">
      <span style="font-size: 14px; font-weight: 700">Bonificación · 10% menos en enero</span>
      <span style="font-size: 12.5px; color: #93A6C6">Por cocinar la cena de noviembre. Gracias por el risotto.</span>
    </div>
  </div>

  <div style="display: flex; flex-direction: column; gap: 2px">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px">
      <span style="${eyebrow}">Historial de pagos</span>
      <span style="font-size: 12.5px; color: #93A6C6">2026</span>
    </div>
    ${each(pagos, (p) => `
    <div style="display: flex; align-items: center; gap: 12px; padding: 7px 0; border-bottom: ${p.border}">
      <span style="width: 32px; height: 32px; flex: none; border-radius: 50%; border: 1px solid rgba(95,212,154,.45); display: flex; align-items: center; justify-content: center">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5FD49A" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5 10 17l9-10"></path></svg>
      </span>
      <div style="flex: 1; display: flex; flex-direction: column; min-width: 0">
        <span style="font-weight: 600">${p.periodo}</span>
        <span style="font-size: 13px; color: #93A6C6">${p.fecha} · ${p.medio}</span>
      </div>
      <div style="display: flex; flex-direction: column; align-items: flex-end">
        <span style="font-size: 14px; font-weight: 700; font-variant-numeric: tabular-nums">$ [CUOTA]</span>
        <span style="font-size: 11.5px; color: #93A6C6">Registrado por ${p.admin}</span>
      </div>
    </div>`)}
  </div>

  <div style="margin-top: 14px; padding-top: 12px; border-top: 1px dashed rgba(150,180,230,.2); display: flex; flex-direction: column; gap: 6px">
    <span style="font-size: 11.5px; color: #93A6C6">Demo · ver la cuota como:</span>
    <div role="radiogroup" aria-label="Demo: estado de la cuota" style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 3px; padding: 3px; border-radius: 999px; border: 1px solid rgba(150,180,230,.18)">
      ${each(Object.keys(ESTADOS), (k) => {
        const on = (s.estado || 'al_dia') === k;
        return `<button type="button" role="radio" aria-checked="${on}" data-act="setEstado" data-id="${k}" style="appearance: none; border: 0; cursor: pointer; font-family: inherit; min-height: 32px; border-radius: 999px; font-size: 12px; font-weight: ${on ? 700 : 500}; background: ${on ? '#1C3D70' : 'transparent'}; color: ${on ? '#EEF3FB' : '#93A6C6'}">${ESTADOS[k].label}</button>`;
      })}
    </div>
  </div>
</div>`;
    },
    actions: {
      openPay(s) { s.opened = true; },
      setEstado(s, el) { if (ESTADOS[el.dataset.id]) { s.estado = el.dataset.id; s.opened = false; } }
    }
  });

  /* ---------------- PLAY ---------------- */
  const SEMANAS = ['19/10', '26/10', '2/11', '9/11', '16/11', '23/11', '30/11', '7/12'];
  const RANK = {
    asis: [['Caro Benítez', 34], ['Nico Ferreyra', 32], ['Juli Paz', 30], ['Sofi Lagos', 29], ['Tomi Aguirre', 27], ['Meli Quiroga', 25], ['Fede Ruiz', 24], ['Agus Molina', 22], ['Lu Sánchez', 21], ['Pato Godoy', 19]],
    triv: [['Juli Paz', 41], ['Fede Ruiz', 38], ['Caro Benítez', 35], ['Meli Quiroga', 33], ['Pato Godoy', 30], ['Sofi Lagos', 28], ['Nico Ferreyra', 26], ['Lu Sánchez', 24], ['Tomi Aguirre', 21], ['Agus Molina', 19]]
  };
  const TEMPORADAS = [
    ['Primavera 2026', '26 salidas · 31 aciertos', '7.ª'],
    ['Invierno 2026', '18 salidas · con nieve incluida', '12.ª'],
    ['Otoño 2026', 'Tu primera temporada', '15.ª']
  ];
  const INS = [
    { id: 'oeste', nombre: 'Oeste y Este', d: 'M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4', ok: true, desc: 'Corriste con los dos grupos. Conocés a medio Bariloche.' },
    { id: 'lluvia', nombre: 'Vino con lluvia', d: 'M7 15a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17 8a3.5 3.5 0 0 1 .5 7H7zM8 18l-1 3M12 18l-1 3M16 18l-1 3', ok: true, desc: 'Viniste un día de lluvia. El club te lo va a recordar en cada asado.' },
    { id: 'cena', nombre: 'Cocinó una cena', d: 'M4 11h16v3a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6v-3zM2 11h20M9 7c0-1.5 1-1.5 1-3M14 7c0-1.5 1-1.5 1-3', ok: true, desc: 'Cocinaste para el club. El risotto de noviembre ya es leyenda.' },
    { id: 'diez', nombre: '10 salidas', d: 'M5 21V4M5 4h11l-2 4 2 4H5', ok: true, desc: 'Diez salidas con Rythmos. Ya sos parte del paisaje.' },
    { id: 'fondo', nombre: 'Madrugó un fondo', d: 'M3 18h18M6 18a6 6 0 0 1 12 0M12 6V3M4.9 10.9 3.5 9.5M19.1 10.9l1.4-1.4M7 21h10', ok: false, prog: '3/5', desc: 'Andá a 5 fondos que arranquen antes de las 8. Llevás 3: el café corre por tu cuenta.' },
    { id: 'amigo', nombre: 'Trajo un amigo', d: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c.8-3.5 3.3-5.5 6.5-5.5s5.7 2 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14.8c1.8.7 3 2.5 3.5 5.2', ok: false, prog: '0/1', desc: 'Traé a alguien a una clase de prueba y que se haga socio. Tu link está en Premios.' }
  ];
  const DESGLOSE = [{ pts: '820', label: 'Salidas' }, { pts: '240', label: 'Trivia' }, { pts: '180', label: 'Cenas' }, { pts: '0', label: 'Amigos' }];
  const SUMAR = [{ pts: '+10', label: 'por salida' }, { pts: '+5', label: 'trivia acertada' }, { pts: '+60', label: 'cocinar una cena' }, { pts: '+200', label: 'amigo que se suma' }];

  RX.screen('play', {
    layout: 'phone',
    tab: 'play',
    init: () => ({ tab: 'yo', seg: 'asis', hist: false, badge: 'lluvia' }),
    render: (s) => {
      const tab = s.tab || 'yo';
      const seg = s.seg || 'asis';
      const hist = !!s.hist;
      const badgeSel = s.badge || 'lluvia';

      const tabs = [['yo', 'Yo'], ['rank', 'Ranking'], ['ins', 'Insignias']].map(([id, label]) => ({
        id, label, sel: String(tab === id),
        bg: tab === id ? '#FFFFFF' : 'transparent', color: tab === id ? '#04132A' : '#C9D8F2', weight: tab === id ? 800 : 600
      }));
      const semanas = SEMANAS.map((label, i) => {
        const ok = i !== 1;
        return { label, bg: ok ? accent : 'transparent', border: ok ? '0' : '1.5px dashed rgba(150,180,230,.45)', check: ok ? '#04132A' : 'transparent' };
      });
      const datos = RANK[seg];
      const unidad = seg === 'asis' ? ' salidas' : ' aciertos';
      const avatars = ['#3B6DB3', '#5B86C4', '#7FA3D6'];
      const ini = (n) => n.split(' ').map((x) => x[0]).join('');
      const podio = [1, 0, 2].map((i) => ({
        pos: i + 1, nombre: datos[i][0].split(' ')[0], valor: datos[i][1] + unidad, ini: ini(datos[i][0]),
        avatar: avatars[i], avatarText: i === 2 ? '#04132A' : '#EEF3FB', h: ['56px', '42px', '32px'][i]
      }));
      const resto = datos.slice(3).map(([n, v], k) => {
        const yo = n === 'Sofi Lagos';
        return {
          pos: k + 4, nombre: yo ? 'Vos · Sofi Lagos' : n, valor: v + unidad, weight: yo ? 800 : 400,
          bg: yo ? 'rgba(217,119,78,.14)' : 'transparent', border: yo ? '1px solid ' + accent : '1px solid transparent'
        };
      });
      const segs = [['asis', 'Asistencia'], ['triv', 'Trivia']].map(([id, label]) => ({
        id, label, sel: String(seg === id), bg: seg === id ? '#1C3D70' : 'transparent', color: seg === id ? '#FFFFFF' : '#93A6C6'
      }));
      const temporadas = TEMPORADAS.map(([nombre, detalle, pos], i) => ({ nombre, detalle, pos, border: i === 2 ? '0' : '1px solid rgba(150,180,230,.14)' }));
      const insignias = INS.map((b) => {
        const sel = b.id === badgeSel;
        return {
          ...b, sel: String(sel), estado: b.ok ? 'Ganada' : b.prog,
          border: sel ? '1.5px solid ' + accent : '1px solid rgba(150,180,230,.16)',
          iconBg: b.ok ? accent : 'transparent', iconBorder: b.ok ? '0' : '1.5px dashed rgba(150,180,230,.45)',
          iconStroke: b.ok ? '#04132A' : '#93A6C6', nameColor: b.ok ? '#EEF3FB' : '#C9D8F2', estadoColor: b.ok ? accent : '#93A6C6'
        };
      });
      const det = INS.find((b) => b.id === badgeSel) || INS[0];

      return `
<div style="padding: 16px 20px 20px; display: flex; flex-direction: column; gap: 12px">

  <div style="display: flex; align-items: center; justify-content: space-between; height: 40px">
    ${logo(13)}
    ${avatarLink}
  </div>

  <div style="display: flex; flex-direction: column; gap: 4px">
    <h1 style="margin: 0; font-size: 30px; line-height: 1.05; font-weight: 800; font-stretch: 125%; letter-spacing: -0.01em">Rythmos Play</h1>
    <p style="margin: 0; color: #93A6C6; font-size: 14px">Sumás por venir, por saber y por hacer club.</p>
  </div>

  <div role="tablist" aria-label="Secciones de Play" style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px; padding: 4px; border-radius: 999px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16)">
    ${each(tabs, (t) => `
    <button type="button" role="tab" aria-selected="${t.sel}" data-act="pickTab" data-id="${t.id}" style="appearance: none; border: 0; cursor: pointer; font-family: inherit; min-height: 40px; border-radius: 999px; font-size: 14px; font-weight: ${t.weight}; font-stretch: 115%; background: ${t.bg}; color: ${t.color}">${t.label}</button>`)}
  </div>

  ${tab === 'yo' ? `
  <div style="display: flex; flex-direction: column; gap: 12px">
    <div style="border-radius: 20px; padding: 16px 18px; background: linear-gradient(160deg, #1C3D70 0%, #0E2550 55%, #0A1C3C 100%); border: 1px solid rgba(190,215,255,.22); display: flex; flex-direction: column; gap: 10px">
      <div style="display: flex; justify-content: space-between; align-items: center">
        <span style="${eyebrow}">Tus puntos</span>
        <a href="#/premios" style="font-size: 13px; color: ${accent}; font-weight: 600">Ver premios</a>
      </div>
      <div style="display: flex; align-items: baseline; gap: 8px">
        <span style="font-size: 40px; font-weight: 800; font-stretch: 118%; line-height: 1; font-variant-numeric: tabular-nums">1.240</span>
        <span style="font-size: 14px; color: #C9D8F2">puntos · 4.ª en la temporada</span>
      </div>
      <div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; padding-top: 10px; border-top: 1px solid rgba(190,215,255,.18)">
        ${each(DESGLOSE, (d) => `
        <div style="display: flex; flex-direction: column">
          <span style="font-size: 16px; font-weight: 700; font-variant-numeric: tabular-nums">${d.pts}</span>
          <span style="font-size: 11.5px; color: #93A6C6">${d.label}</span>
        </div>`)}
      </div>
    </div>

    <div style="border-radius: 16px; padding: 14px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); display: flex; flex-direction: column; gap: 10px">
      <div style="display: flex; justify-content: space-between; align-items: center">
        <div style="display: flex; align-items: center; gap: 6px">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-3.5 2-5 1 1.5 2 2 3 2-1-2.5-1-4.5 0-7z"></path></svg>
          <span style="font-size: 17px; font-weight: 800; font-stretch: 118%">Racha de 6 semanas</span>
        </div>
        <span style="font-size: 12px; font-weight: 700; color: #EEF3FB; border: 1px solid rgba(190,215,255,.4); border-radius: 999px; padding: 2px 9px">1 COMODÍN</span>
      </div>
      <div style="display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 4px" aria-label="Últimas 8 semanas: 7 con salida, 1 sin salida" role="img">
        ${each(semanas, (w) => `
        <div style="display: flex; flex-direction: column; align-items: center; gap: 4px">
          <span style="width: 26px; height: 26px; border-radius: 50%; box-sizing: border-box; background: ${w.bg}; border: ${w.border}; display: flex; align-items: center; justify-content: center">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="${w.check}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5 10 17l9-10"></path></svg>
          </span>
          <span style="font-size: 10.5px; color: #93A6C6; font-variant-numeric: tabular-nums">${w.label}</span>
        </div>`)}
      </div>
      <span style="font-size: 12.5px; color: #C9D8F2">Tenés 1 comodín por mes: si una semana te agarra la gripe, la racha no se corta.</span>
    </div>

    <div style="border-radius: 16px; padding: 14px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); display: flex; flex-direction: column; gap: 10px">
      <div style="display: flex; justify-content: space-between; align-items: baseline">
        <span style="font-size: 13px; color: #93A6C6">Meta del club · diciembre</span>
        <span style="font-size: 13px; font-weight: 700; font-variant-numeric: tabular-nums">212 / 300</span>
      </div>
      <div style="height: 8px; border-radius: 999px; background: rgba(150,180,230,.16); overflow: hidden">
        <div style="width: 71%; height: 100%; border-radius: 999px; background: ${accent}"></div>
      </div>
      <span style="font-size: 12.5px; color: #C9D8F2">Entre todos, 300 salidas. Vos ya pusiste 9.</span>
    </div>

    <div style="display: flex; flex-wrap: wrap; gap: 8px">
      ${each(SUMAR, (x) => `
      <span style="font-size: 12.5px; color: #C9D8F2; border: 1px solid rgba(150,180,230,.22); border-radius: 999px; padding: 5px 11px"><b style="color: #EEF3FB">${x.pts}</b> ${x.label}</span>`)}
    </div>
  </div>` : ''}

  ${tab === 'rank' ? `
  <div style="display: flex; flex-direction: column; gap: 10px">
    <div style="display: flex; justify-content: space-between; align-items: center; min-height: 44px">
      <div style="display: flex; flex-direction: column">
        <span style="font-size: 16px; font-weight: 800; font-stretch: 118%">Temporada Verano 2027</span>
        <span style="font-size: 12.5px; color: #93A6C6">Termina el 28 feb · después arranca de cero</span>
      </div>
      <button type="button" data-act="toggleHist" style="appearance: none; cursor: pointer; font-family: inherit; background: transparent; color: #EEF3FB; border: 1px solid rgba(190,215,255,.4); border-radius: 999px; padding: 0 14px; min-height: 44px; font-size: 13px; font-weight: 700">${hist ? 'Volver' : 'Historial'}</button>
    </div>

    ${!hist ? `
    <div style="display: flex; flex-direction: column; gap: 10px">
      <div role="radiogroup" aria-label="Tipo de ranking" style="display: grid; grid-template-columns: 1fr 1fr; border: 1px solid rgba(150,180,230,.22); border-radius: 12px; overflow: hidden">
        ${each(segs, (g) => `
        <button type="button" role="radio" aria-checked="${g.sel}" data-act="pickSeg" data-id="${g.id}" style="appearance: none; border: 0; cursor: pointer; font-family: inherit; min-height: 40px; font-size: 13.5px; font-weight: 700; background: ${g.bg}; color: ${g.color}">${g.label}</button>`)}
      </div>

      <div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; align-items: end">
        ${each(podio, (p) => `
        <div style="display: flex; flex-direction: column; align-items: center; gap: 4px">
          <span style="width: 38px; height: 38px; border-radius: 50%; background: ${p.avatar}; border: 2px solid #0E2550; font-size: 13px; font-weight: 700; color: ${p.avatarText}; display: flex; align-items: center; justify-content: center">${esc(p.ini)}</span>
          <span style="font-size: 13px; font-weight: 600">${esc(p.nombre)}</span>
          <span style="font-size: 12px; color: #93A6C6; font-variant-numeric: tabular-nums">${p.valor}</span>
          <div style="width: 100%; height: ${p.h}; border-radius: 10px 10px 0 0; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); border-bottom: 0; display: flex; justify-content: center; padding-top: 6px; box-sizing: border-box; font-size: 18px; font-weight: 800; font-stretch: 118%; color: #C9D8F2">${p.pos}</div>
        </div>`)}
      </div>

      <div style="display: flex; flex-direction: column; margin-top: -10px">
        ${each(resto, (r) => `
        <div style="display: flex; align-items: center; gap: 12px; height: 34px; padding: 0 10px; border-radius: 10px; background: ${r.bg}; border: ${r.border}">
          <span style="width: 22px; font-size: 13px; color: #93A6C6; font-variant-numeric: tabular-nums">${r.pos}</span>
          <span style="flex: 1; font-size: 14px; font-weight: ${r.weight}">${esc(r.nombre)}</span>
          <span style="font-size: 13px; color: #C9D8F2; font-variant-numeric: tabular-nums">${r.valor}</span>
        </div>`)}
      </div>
      <span style="font-size: 12px; color: #93A6C6">Mostramos el top 10 y tu lugar. El resto, en paz.</span>
    </div>` : ''}

    ${hist ? `
    <div style="border-radius: 16px; padding: 4px 14px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16)">
      ${each(temporadas, (h) => `
      <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: ${h.border}">
        <div style="display: flex; flex-direction: column">
          <span style="font-weight: 600">${h.nombre}</span>
          <span style="font-size: 12.5px; color: #93A6C6">${h.detalle}</span>
        </div>
        <span style="font-size: 15px; font-weight: 800; font-stretch: 118%">${h.pos}</span>
      </div>`)}
    </div>` : ''}
  </div>` : ''}

  ${tab === 'ins' ? `
  <div style="display: flex; flex-direction: column; gap: 12px">
    <span style="font-size: 13.5px; color: #C9D8F2">Se ganan haciendo club, no corriendo más rápido.</span>
    <div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px">
      ${each(insignias, (b) => `
      <button type="button" aria-pressed="${b.sel}" data-act="pickBadge" data-id="${b.id}" style="appearance: none; cursor: pointer; font-family: inherit; color: #EEF3FB; text-align: center; border-radius: 16px; padding: 12px 8px; background: #0B1D3D; border: ${b.border}; display: flex; flex-direction: column; align-items: center; gap: 8px; min-height: 128px">
        <span style="width: 44px; height: 44px; border-radius: 50%; background: ${b.iconBg}; border: ${b.iconBorder}; box-sizing: border-box; display: flex; align-items: center; justify-content: center">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${b.iconStroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${b.d}"></path></svg>
        </span>
        <span style="font-size: 12.5px; font-weight: 700; line-height: 1.25; color: ${b.nameColor}">${b.nombre}</span>
        <span style="font-size: 11.5px; color: ${b.estadoColor}">${b.estado}</span>
      </button>`)}
    </div>
    <div style="border-radius: 16px; padding: 14px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); display: flex; flex-direction: column; gap: 6px">
      <span style="font-size: 16px; font-weight: 800; font-stretch: 118%">${det.nombre}</span>
      <span style="font-size: 13.5px; color: #C9D8F2">${det.desc}</span>
    </div>
  </div>` : ''}
</div>`;
    },
    actions: {
      pickTab(s, el) { s.tab = el.dataset.id; },
      pickSeg(s, el) { s.seg = el.dataset.id; },
      toggleHist(s) { s.hist = !s.hist; },
      pickBadge(s, el) { s.badge = el.dataset.id; }
    }
  });

  /* ---------------- PREMIOS ---------------- */
  const SALDO = 1240;
  const PREMIOS = [
    { id: 'medias', nombre: 'Medias técnicas', marca: '[MARCA]', costo: 900, d: 'M8 3h7v8l4 4a3 3 0 0 1-4.2 4.2L9 13.5A3.5 3.5 0 0 1 8 11zM8 7h7' },
    { id: 'cuota', nombre: 'Mes de cuota bonificado', marca: 'Rythmos', costo: 3000, d: 'M2 5h20v14H2zM2 10h20M6 15h4' },
    { id: 'masaje', nombre: 'Masaje deportivo', marca: '[MARCA]', costo: 1500, d: 'M4 14c3-1 5-1 8 0s5 1 8 0M4 18c3-1 5-1 8 0s5 1 8 0M12 3a3 3 0 1 1 0 6 3 3 0 0 1 0-6z' },
    { id: 'birra', nombre: 'Cerveza post fondo', marca: '[MARCA]', costo: 300, d: 'M6 7h10v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2zM16 10h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-2M6 7a3 3 0 0 1 5-2 3 3 0 0 1 5 2M10 11v6M13 11v6' }
  ];

  RX.screen('premios', {
    layout: 'phone',
    tab: 'play',
    init: () => ({ pedidos: {}, copied: false }),
    render: (s) => {
      const pedidos = s.pedidos || {};
      const premios = PREMIOS.map((p, i) => {
        const puede = p.costo <= SALDO;
        const pedido = !!pedidos[p.id];
        return {
          ...p,
          costoTxt: fmt(p.costo),
          puede,
          falta: 'Faltan ' + fmt(p.costo - SALDO),
          ptsColor: puede ? accent : '#C9D8F2',
          iconColor: puede ? accent : '#93A6C6',
          btnText: pedido ? 'PEDIDO' : 'CANJEAR',
          btnBg: pedido ? 'transparent' : '#FFFFFF',
          btnColor: pedido ? '#5FD49A' : '#04132A',
          btnBorder: pedido ? '1px solid rgba(95,212,154,.6)' : '0',
          aria: (pedido ? 'Canje pedido: ' : 'Canjear ') + p.nombre + ', ' + fmt(p.costo) + ' puntos',
          border: i === PREMIOS.length - 1 ? '0' : '1px solid rgba(150,180,230,.14)'
        };
      });
      const algunPedido = Object.values(pedidos).some(Boolean);
      const nota = algunPedido ? 'Pedido enviado. Un admin te confirma el canje.' : 'Un admin te confirma el canje antes de descontar puntos.';
      return `
<div style="padding: 16px 20px 20px; display: flex; flex-direction: column; gap: 14px">

  <div style="display: flex; align-items: center; justify-content: space-between; height: 40px">
    <a href="#/play" style="display: flex; align-items: center; gap: 6px; min-height: 44px; font-size: 14px; color: #C9D8F2; font-weight: 600">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"></path></svg>Play</a>
    ${logo(13)}
    ${avatarLink}
  </div>

  <div style="display: flex; align-items: flex-end; justify-content: space-between; gap: 12px">
    <div style="display: flex; flex-direction: column; gap: 4px">
      <h1 style="margin: 0; font-size: 30px; line-height: 1.05; font-weight: 800; font-stretch: 125%; letter-spacing: -0.01em">Premios</h1>
      <p style="margin: 0; color: #93A6C6; font-size: 13.5px">De marcas amigas que consiguen Mati y Marki</p>
    </div>
    <div style="display: flex; flex-direction: column; align-items: flex-end; flex: none">
      <span style="${eyebrow}">Tu saldo</span>
      <span style="font-size: 22px; font-weight: 800; font-stretch: 118%; line-height: 1.1; color: ${accent}; font-variant-numeric: tabular-nums">1.240 <span style="font-size: 13px; color: #C9D8F2; font-weight: 600">puntos</span></span>
    </div>
  </div>

  <div style="display: flex; flex-direction: column; gap: 8px">
    <div style="border-radius: 16px; padding: 2px 14px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16)">
      ${each(premios, (p) => `
      <div style="display: flex; align-items: center; gap: 12px; padding: 10px 0; border-bottom: ${p.border}">
        <span style="width: 40px; height: 40px; flex: none; border-radius: 12px; background: rgba(217,119,78,.1); border: 1px solid rgba(150,180,230,.16); display: flex; align-items: center; justify-content: center">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${p.iconColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${p.d}"></path></svg>
        </span>
        <div style="flex: 1; display: flex; flex-direction: column; min-width: 0">
          <span style="font-size: 14.5px; font-weight: 600; line-height: 1.25">${p.nombre}</span>
          <span style="font-size: 12.5px; color: #93A6C6"><span style="color: ${p.ptsColor}; font-weight: 700">${p.costoTxt} pts</span> · ${p.marca}</span>
        </div>
        ${p.puede ? `
        <button type="button" data-act="pick" data-id="${p.id}" aria-label="${esc(p.aria)}" style="appearance: none; cursor: pointer; font-family: inherit; border: ${p.btnBorder}; background: ${p.btnBg}; color: ${p.btnColor}; font-weight: 800; font-stretch: 115%; font-size: 12.5px; letter-spacing: .04em; border-radius: 999px; padding: 0 14px; min-height: 44px; min-width: 96px">${p.btnText}</button>` : `
        <button type="button" disabled aria-label="${esc(p.aria)}" style="appearance: none; font-family: inherit; border: 1px solid rgba(150,180,230,.2); background: transparent; color: #93A6C6; font-weight: 700; font-stretch: 115%; font-size: 11.5px; border-radius: 999px; padding: 0 10px; min-height: 44px; min-width: 96px; cursor: not-allowed">${p.falta}</button>`}
      </div>`)}
    </div>
    <div style="display: flex; align-items: center; gap: 6px; font-size: 12.5px; color: #93A6C6">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 11v5M12 8h.01"></path></svg>
      ${nota}
    </div>
  </div>

  <div style="border-radius: 20px; padding: 16px 18px; background: linear-gradient(160deg, #1C3D70 0%, #0E2550 55%, #0A1C3C 100%); border: 1px solid rgba(190,215,255,.22); display: flex; flex-direction: column; gap: 12px">
    <div style="display: flex; justify-content: space-between; align-items: center">
      <span style="${eyebrow}">Traé a un amigo</span>
      <span style="font-size: 12px; font-weight: 700; color: #04132A; background: ${accent}; border-radius: 999px; padding: 3px 10px">+200</span>
    </div>
    <div style="display: flex; flex-direction: column; gap: 2px">
      <span style="font-size: 23px; font-weight: 800; font-stretch: 118%; line-height: 1.1">Clase de prueba gratis</span>
      <span style="color: #C9D8F2; font-size: 14px">Si se hace socio, sumás 200 puntos. Si no, igual corrió.</span>
    </div>
    <div style="display: flex; align-items: center; gap: 8px; border-radius: 999px; padding: 4px 4px 4px 16px; background: rgba(4,19,42,.55); border: 1px solid rgba(190,215,255,.22); position: relative">
      <label for="link-prueba" style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0)">Tu link de clase de prueba</label>
      <input id="link-prueba" type="text" readonly value="rythmos.app/prueba/sofi" style="flex: 1; min-width: 0; background: transparent; border: 0; color: #EEF3FB; font-family: inherit; font-size: 14px; font-weight: 600; outline: none">
      <button type="button" data-act="copiar" style="appearance: none; cursor: pointer; font-family: inherit; flex: none; background: transparent; color: #EEF3FB; border: 1px solid rgba(190,215,255,.4); font-weight: 800; font-stretch: 115%; font-size: 12.5px; letter-spacing: .04em; border-radius: 999px; padding: 0 14px; min-height: 44px">${s.copied ? 'COPIADO' : 'COPIAR LINK'}</button>
    </div>
    <a href="https://wa.me/?text=Vení%20a%20probar%20Rythmos%2C%20la%20primera%20clase%20es%20gratis%3A%20rythmos.app%2Fprueba%2Fsofi" target="_blank" rel="noopener" style="background: #F4E4D2; color: #04132A; font-weight: 800; font-stretch: 115%; font-size: 15px; letter-spacing: .04em; border-radius: 999px; padding: 12px 20px; min-height: 48px; box-sizing: border-box; display: flex; align-items: center; justify-content: center; gap: 8px">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z"></path><path d="M9 9.5c.3 2.3 2.2 4.3 4.5 4.8l1.2-1.2 2 1-.5 1.6c-3.6.2-7.3-3.4-7.2-7l1.6-.6 1 2z"></path></svg>
      COMPARTIR POR WHATSAPP</a>
  </div>
</div>`;
    },
    actions: {
      pick(s, el) { const id = el.dataset.id; s.pedidos = { ...(s.pedidos || {}), [id]: !(s.pedidos || {})[id] }; },
      copiar(s) {
        try { if (typeof navigator !== 'undefined' && navigator.clipboard) navigator.clipboard.writeText('https://rythmos.app/prueba/sofi'); } catch (e) {}
        s.copied = true;
      }
    }
  });

  /* ---------------- PERFIL ---------------- */
  const AVISOS = [
    { id: 'fondos', label: 'Fondos nuevos', desc: 'Cuando Mati o Marki arman uno' },
    { id: 'cenas', label: 'Cenas nuevas', desc: 'Para anotarte antes que se llene' },
    { id: 'eventos', label: 'Eventos importantes', desc: 'Carreras, viajes, cambios de horario' },
    { id: 'cuota', label: 'Recordatorio de cuota', desc: 'Un aviso, 3 días antes del 10' }
  ];
  const SALIDAS = [2, 3, 4, 3, 2, 4, 5, 6, 5, 4];
  const DATOS = [
    { label: 'Email', valor: 'sofi.lagos@mail.com' },
    { label: 'WhatsApp', valor: '+54 9 294 455-1823' },
    { label: 'Contacto de emergencia', valor: 'Marta Lagos (mamá) · +54 9 294 412-7730' }
  ];

  RX.screen('perfil', {
    layout: 'phone',
    tab: 'perfil',
    init: () => ({ avisos: { fondos: true, cenas: true, eventos: true, cuota: false } }),
    render: (s) => {
      const on = s.avisos;
      const avisos = AVISOS.map((a, i) => {
        const v = !!on[a.id];
        return {
          ...a,
          checked: String(v),
          track: v ? accent : 'transparent',
          trackBorder: v ? '0' : '1.5px solid rgba(150,180,230,.45)',
          knob: v ? '#04132A' : '#93A6C6',
          justify: v ? 'flex-end' : 'flex-start',
          border: i === AVISOS.length - 1 ? '0' : '1px solid rgba(150,180,230,.14)'
        };
      });
      const meses = SALIDAS.map((n, i) => ({
        h: Math.round(6 + n * 4.5) + 'px',
        bg: i === SALIDAS.length - 1 ? accent : 'rgba(217,119,78,.35)'
      }));
      const datos = DATOS.map((d, i, arr) => ({ ...d, border: i === arr.length - 1 ? '0' : '1px solid rgba(150,180,230,.14)' }));
      return `
<div style="padding: 16px 20px 20px; display: flex; flex-direction: column; gap: 10px">

  <div style="display: flex; align-items: center; justify-content: space-between; height: 40px">
    ${logo(13)}
    <span style="${eyebrow}">Perfil</span>
  </div>

  <div style="display: flex; align-items: center; gap: 14px">
    <span style="width: 64px; height: 64px; flex: none; border-radius: 50%; background: linear-gradient(160deg, #1C3D70, #0E2550); border: 2px solid ${accent}; display: flex; align-items: center; justify-content: center; font-size: 22px; font-weight: 800; font-stretch: 118%">SL</span>
    <div style="display: flex; flex-direction: column; gap: 4px; min-width: 0">
      <h1 style="margin: 0; font-size: 26px; line-height: 1.05; font-weight: 800; font-stretch: 125%; letter-spacing: -0.01em">Sofi Lagos</h1>
      <span style="font-size: 13.5px; color: #93A6C6">Socia desde marzo 2026</span>
      <div style="display: flex; gap: 6px; align-items: center">
        <span style="font-size: 11px; font-weight: 700; color: #04132A; background: ${accent}; border-radius: 999px; padding: 2px 9px">OESTE</span>
        <span style="font-size: 11px; font-weight: 700; color: #EEF3FB; border: 1px solid rgba(190,215,255,.4); border-radius: 999px; padding: 1px 9px">ESTE A VECES</span>
      </div>
    </div>
  </div>

  <div style="border-radius: 16px; padding: 10px 14px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); display: flex; align-items: center; justify-content: space-between; gap: 12px">
    <div style="display: flex; flex-direction: column">
      <span style="font-size: 20px; font-weight: 800; font-stretch: 118%; line-height: 1.1">38 salidas en 2026</span>
      <span style="font-size: 12.5px; color: #93A6C6">22 Oeste · 9 Este · 7 fondos</span>
    </div>
    <div style="display: flex; align-items: flex-end; gap: 3px; height: 34px" role="img" aria-label="Salidas por mes, de marzo a diciembre">
      ${each(meses, (m) => `<span style="width: 7px; height: ${m.h}; border-radius: 3px; background: ${m.bg}"></span>`)}
    </div>
  </div>

  <div style="display: flex; flex-direction: column; gap: 6px">
    <div style="display: flex; justify-content: space-between; align-items: center">
      <span style="${eyebrow}">Mis datos</span>
      <a href="#/perfil" style="font-size: 13px; color: ${accent}; min-height: 32px; display: flex; align-items: center">Editar</a>
    </div>
    <div style="border-radius: 16px; padding: 0 14px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16)">
      ${each(datos, (d) => `
      <div style="display: flex; flex-direction: column; padding: 6px 0; border-bottom: ${d.border}">
        <span style="font-size: 12px; color: #93A6C6">${d.label}</span>
        <span style="font-size: 14.5px">${esc(d.valor)}</span>
      </div>`)}
    </div>
  </div>

  <div style="display: flex; flex-direction: column; gap: 6px">
    <div style="display: flex; justify-content: space-between; align-items: baseline">
      <span style="${eyebrow}">Avisos</span>
      <span style="font-size: 12.5px; color: #C9D8F2">Pocos avisos, prometido.</span>
    </div>
    <div style="border-radius: 16px; padding: 0 14px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16)">
      ${each(avisos, (a) => `
      <button type="button" role="switch" aria-checked="${a.checked}" data-act="toggle" data-id="${a.id}" style="appearance: none; cursor: pointer; font-family: inherit; color: #EEF3FB; background: transparent; border: 0; border-bottom: ${a.border}; width: 100%; min-height: 48px; padding: 4px 0; display: flex; align-items: center; justify-content: space-between; gap: 12px; text-align: left">
        <span style="display: flex; flex-direction: column">
          <span style="font-size: 14.5px; font-weight: 600">${a.label}</span>
          <span style="font-size: 12px; color: #93A6C6">${a.desc}</span>
        </span>
        <span style="width: 44px; height: 26px; flex: none; border-radius: 999px; box-sizing: border-box; padding: 3px; background: ${a.track}; border: ${a.trackBorder}; display: flex; justify-content: ${a.justify}">
          <span style="width: 18px; height: 18px; border-radius: 50%; background: ${a.knob}"></span>
        </span>
      </button>`)}
    </div>
  </div>

  <div style="display: flex; flex-direction: column; gap: 8px">
    <a href="#/instalar" style="border-radius: 16px; padding: 0 14px; min-height: 48px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); display: flex; align-items: center; gap: 10px; font-weight: 600; font-size: 14.5px">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"></rect><path d="M12 7v7M9 11l3 3 3-3M10 18h4"></path></svg>
      <span style="flex: 1">Instalar la app en tu celu</span>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#93A6C6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"></path></svg>
    </a>
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px">
      <a href="#/perfil" style="border-radius: 999px; min-height: 44px; border: 1px solid rgba(190,215,255,.4); display: flex; align-items: center; justify-content: center; font-size: 13.5px; font-weight: 600">Cambiar contraseña</a>
      <a href="#/inicio" style="border-radius: 999px; min-height: 44px; border: 1px solid rgba(255,138,122,.45); color: #FF8A7A; display: flex; align-items: center; justify-content: center; font-size: 13.5px; font-weight: 600">Cerrar sesión</a>
    </div>
  </div>

  <a href="#/demo" style="align-self: center; margin-top: 10px; font-size: 12.5px; color: #93A6C6">Volver al inicio de la demo</a>
</div>`;
    },
    actions: {
      toggle(s, el) { const id = el.dataset.id; s.avisos = { ...s.avisos, [id]: !s.avisos[id] }; }
    }
  });
})();
