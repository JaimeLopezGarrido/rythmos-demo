/* Vista del socio: Clases (reservar), Mis reservas y Pagos */
(function () {
  const { MAPS, icon, esc, each, logo } = RX;
  const D = window.RXDB;

  const top = () => `<div class="rx-top">${logo(13)}<a href="#/admin" class="rx-chip mute" style="min-height:34px;padding:0 12px">${icon('swap', 14)}Ver como admin</a></div>`;
  const lugar = (c) => `<a href="${c.lugarLink}" target="_blank" rel="noopener">${esc(c.lugarNombre)}</a>`;
  const stack = (list, n) => `<span class="rx-stack">${each(list.slice(0, n || 4), (id) => `<span class="rx-av2">${D.socio(id).ini}</span>`)}</span>`;

  // Tarjeta de clase con estado claro: reservada / disponible / llena
  function claseCard(c) {
    const mia = c.anotados.includes(D.YO);
    const libres = D.libres(c);
    const llena = !mia && libres === 0;
    const hoy = D.cuando(c.f) === 'hoy';
    const fondo = c.tipo === 'fondo';
    const head = mia
      ? `<div class="rx-row"><span class="rx-mine-tag"><i>${icon('tick', 15, 3)}</i>Reservaste tu lugar</span>${hoy ? '<span class="rx-chip terra">HOY</span>' : ''}</div>`
      : `<div class="rx-row"><span style="display:flex;gap:8px;align-items:center">${hoy ? '<span class="rx-chip terra">HOY</span>' : ''}${llena ? '<span class="rx-chip bad">Clase llena</span>' : `<span class="rx-chip ${libres <= 3 ? 'warn' : 'mute'}">${libres === 1 ? 'Queda 1 lugar' : `Quedan ${libres} lugares`}</span>`}</span></div>`;
    const btn = mia
      ? `<button class="rx-btn ghost sm" data-act="pedirCancelar" data-id="${c.id}">Cancelar reserva</button>`
      : llena
        ? `<button class="rx-btn sm" disabled>Sin lugares</button>`
        : `<button class="rx-btn" data-act="pedirReserva" data-id="${c.id}">Reservar lugar</button>`;
    return `<article class="rx-card ${mia ? 'mine' : ''} ${llena ? 'full' : ''}">
      ${head}
      <div style="display:flex;flex-direction:column;gap:6px">
        <span class="rx-title">${fondo ? '<span class="rx-chip terra" style="vertical-align:3px;margin-right:6px">FONDO</span>' : ''}${esc(c.nombre)}</span>
        <div class="rx-meta"><span>${icon('clock', 15)}${D.corto(c.f)} · ${c.hora}</span><span>${icon('pin', 15)}${lugar(c)}</span></div>
        ${fondo ? `<div class="rx-meta" style="color:#E8D3BC"><span>${icon('mountain', 15)}${c.km} km · +${c.desnivel} m</span><span>${icon('clock', 15)}${esc(c.tiempo)} aprox.</span></div>
        <span style="font-size:13px;color:#93A6C6"><b style="color:#C9D8F2">Llevá:</b> ${esc(c.llevar)}</span>` : ''}
      </div>
      <div class="rx-row">
        <span style="display:flex;align-items:center;gap:8px">${stack(c.anotados, 3)}<span style="font-size:13px;color:#C9D8F2;white-space:nowrap">${c.anotados.length} de ${c.cupo}</span></span>
        ${btn}
      </div>
    </article>`;
  }

  // Hojas inferiores compartidas (reservar / cancelar)
  const detalle = (c) => `<div class="rx-list">
      <div class="rx-li">${icon('calendar', 20)}<div class="who"><b>${D.largo(c.f)}</b><small>${c.hora} h · ${c.tipo === 'fondo' ? `${c.km} km · +${c.desnivel} m · ${esc(c.tiempo)}` : `duración ${c.dur}`}</small></div></div>
      <div class="rx-li">${icon('pin', 20)}<div class="who"><b>${esc(c.lugarNombre)}</b><small><a href="${c.lugarLink}" target="_blank" rel="noopener" style="text-decoration:underline">Ver en Google Maps</a></small></div></div>
    </div>`;

  function sheet(s) {
    if (!s.sheet) return '';
    const c = D.clase(s.cid);
    if (s.sheet === 'reservar') return `<div class="rx-sheet" role="dialog" aria-label="Confirmar reserva"><span class="rx-grab"></span>
      <span class="rx-kicker">Confirmá tu reserva</span>
      <span class="rx-title" style="font-size:24px">${esc(c.nombre)}</span>
      ${detalle(c)}
      <button class="rx-btn block" data-act="confirmarReserva">Confirmar reserva</button>
      <button class="rx-link" data-act="cerrar" style="align-self:center">Volver</button></div>`;
    if (s.sheet === 'listo') return `<div class="rx-sheet" role="dialog" aria-label="Reserva confirmada" style="text-align:center;align-items:center"><span class="rx-grab"></span>
      <span style="width:72px;height:72px;border-radius:50%;background:#5FD49A;color:#04132A;display:flex;align-items:center;justify-content:center;margin-top:6px">${icon('tick', 40, 3)}</span>
      <span class="rx-title" style="font-size:26px">¡Listo, tenés tu lugar!</span>
      <span style="color:#C9D8F2">${esc(c.nombre)} · ${D.corto(c.f)} · ${c.hora} h</span>
      <span style="font-size:13.5px;color:#93A6C6;max-width:32ch">Si al final no podés ir, cancelá desde <b style="color:#EEF3FB">Mis reservas</b> así otro aprovecha el lugar.</span>
      <a href="#/reservas" class="rx-btn block">Ver mis reservas</a>
      <button class="rx-link" data-act="cerrar">Seguir viendo clases</button></div>`;
    if (s.sheet === 'cancelar') return `<div class="rx-sheet" role="dialog" aria-label="Cancelar reserva"><span class="rx-grab"></span>
      <span class="rx-kicker">Cancelar reserva</span>
      <span class="rx-title" style="font-size:24px">¿Liberás tu lugar en ${esc(c.nombre)}?</span>
      <span style="color:#C9D8F2;font-size:14px">${D.largo(c.f)} · ${c.hora} h. Tu lugar queda libre para otro socio.</span>
      <button class="rx-btn danger block" data-act="confirmarCancelar">Sí, cancelar mi reserva</button>
      <button class="rx-btn block" data-act="cerrar">No, mantener mi lugar</button></div>`;
    return '';
  }

  const claseActions = {
    pedirReserva(s, el) { s.sheet = 'reservar'; s.cid = el.dataset.id; },
    confirmarReserva(s) { if (D.reservar(s.cid, D.YO)) s.sheet = 'listo'; else { s.sheet = null; RX.toast('Esa clase ya se llenó'); } },
    pedirCancelar(s, el) { s.sheet = 'cancelar'; s.cid = el.dataset.id; },
    confirmarCancelar(s) { D.cancelar(s.cid, D.YO); s.sheet = null; RX.toast('Listo, liberaste tu lugar'); },
    cerrar(s) { s.sheet = null; }
  };

  /* ---------- CLASES ---------- */
  RX.screen('clases', {
    layout: 'phone',
    tab: 'clases',
    init: () => ({ mas: false }),
    overlay: sheet,
    actions: Object.assign({ mas(s) { s.mas = !s.mas; } }, claseActions),
    render: (s) => {
      const todas = D.proximas();
      const prox = s.mas ? todas : todas.filter((c) => c.f <= '2026-12-23');
      const mias = prox.filter((c) => c.anotados.includes(D.YO));
      return `<div class="rx-pad">
        ${top()}
        <div style="display:flex;flex-direction:column;gap:4px">
          <h1 class="rx-h1">Hola, Sofi</h1>
          <p class="rx-sub">Jueves 17 de diciembre · elegí tu clase y reservá tu lugar</p>
        </div>
        <div class="rx-card" style="flex-direction:row;align-items:center;gap:12px;padding:12px 14px;background:#071833">
          <span class="rx-mine-tag" style="flex:none"><i>${icon('tick', 15, 3)}</i></span>
          <span style="font-size:13.5px;color:#C9D8F2">${mias.length
            ? `Tenés <b style="color:#5FD49A">${mias.length} ${mias.length === 1 ? 'clase reservada' : 'clases reservadas'}</b>. Las ves en verde.`
            : 'Todavía no reservaste ninguna clase esta semana.'}</span>
        </div>
        ${each(prox, (c) => claseCard(c))}
        <button class="rx-btn ghost block" data-act="mas">${s.mas ? 'Ver solo esta semana' : 'Ver las próximas semanas'}</button>
      </div>`;
    }
  });

  /* ---------- MIS RESERVAS ---------- */
  RX.screen('reservas', {
    layout: 'phone',
    tab: 'reservas',
    init: () => ({ ver: 'proximas' }),
    overlay: sheet,
    actions: Object.assign({ ver(s, el) { s.ver = el.dataset.v; } }, claseActions),
    render: (s) => {
      const mias = D.proximas().filter((c) => c.anotados.includes(D.YO));
      const pasadas = D.tomadas().filter((c) => c.anotados.includes(D.YO)).reverse();
      const fui = pasadas.filter((c) => c.presentes.includes(D.YO)).length;
      const body = s.ver === 'proximas'
        ? (mias.length ? each(mias, claseCard) : `<div class="rx-card" style="align-items:center;text-align:center;padding:28px 18px">
            <span style="color:#93A6C6">${icon('ticket', 34)}</span>
            <span class="rx-title">No tenés clases reservadas</span>
            <span class="rx-sub">Elegí una clase y reservá tu lugar en dos toques.</span>
            <a href="#/clases" class="rx-btn">Ver clases</a></div>`)
        : `<div class="rx-kpis">
            <div class="rx-kpi"><span>Fuiste a</span><b>${fui} de ${pasadas.length}</b><small>clases reservadas</small></div>
            <div class="rx-kpi"><span>Asistencia</span><b>${pasadas.length ? Math.round((fui / pasadas.length) * 100) : 0}%</b><small>este mes</small></div>
          </div>
          <div class="rx-list">${each(pasadas, (c) => {
            const fue = c.presentes.includes(D.YO);
            return `<div class="rx-li"><div class="who"><b>${esc(c.nombre)}</b><small>${D.corto(c.f)} · ${c.hora} h · ${esc(c.lugarNombre)}</small></div>${fue ? `<span class="rx-chip ok">${icon('tick', 13, 3)}Fuiste</span>` : '<span class="rx-chip bad">Faltaste</span>'}</div>`;
          })}</div>
          <p class="rx-sub" style="font-size:12.5px">La asistencia la marcan Mati o Marki al empezar cada clase.</p>`;
      return `<div class="rx-pad">
        ${top()}
        <h1 class="rx-h1">Mis reservas</h1>
        <div class="rx-seg" role="tablist">
          <button role="tab" class="${s.ver === 'proximas' ? 'on' : ''}" data-act="ver" data-v="proximas">Próximas (${mias.length})</button>
          <button role="tab" class="${s.ver === 'historial' ? 'on' : ''}" data-act="ver" data-v="historial">Historial</button>
        </div>
        ${body}
      </div>`;
    }
  });

  /* ---------- PAGOS ---------- */
  RX.screen('pagos', {
    layout: 'phone',
    tab: 'pagos',
    init: () => ({}),
    overlay: (s) => s.sheet === 'mp' ? `<div class="rx-sheet" role="dialog" aria-label="Pagar con Mercado Pago"><span class="rx-grab"></span>
      <span class="rx-kicker">Pagar con Mercado Pago</span>
      <span class="rx-title" style="font-size:22px">Acá se abre el link de pago del club</span>
      <span style="color:#C9D8F2;font-size:14px">En la app real este botón te lleva directo a Mercado Pago con el monto cargado (${D.fmt(D.CUOTA)}). Pagás con tarjeta, débito o dinero en cuenta y volvés a la app.</span>
      <span style="color:#93A6C6;font-size:13px">Después del pago, Mercado Pago te da un comprobante: subilo en el paso 2.</span>
      <button class="rx-btn block" data-act="pagado">Listo, ya pagué</button>
      <button class="rx-link" data-act="cerrar" style="align-self:center">Volver</button></div>` : '',
    actions: {
      mp(s) { s.sheet = 'mp'; },
      cerrar(s) { s.sheet = null; },
      pagado(s) { s.sheet = null; s.pague = true; },
      ejemplo() { D.subirComprobante(D.YO, null, 'Mercado Pago'); RX.toast('Comprobante enviado'); }
    },
    mount: (app) => {
      const f = app.querySelector('#rx-file');
      if (!f) return;
      f.addEventListener('change', () => {
        const file = f.files && f.files[0];
        if (!file) return;
        const done = (url) => { D.subirComprobante(D.YO, url, 'Mercado Pago'); RX.toast('Comprobante enviado'); RX.render(); };
        if (/^image\//.test(file.type)) { const r = new FileReader(); r.onload = () => done(r.result); r.readAsDataURL(file); } else done(null);
      });
    },
    render: (s) => {
      const p = D.pago(D.YO);
      const est = p.estado;
      const chip = est === 'pagado' ? `<span class="rx-chip ok">${icon('tick', 13, 3)}Pagada</span>` : est === 'revisar' ? '<span class="rx-chip warn">En revisión</span>' : '<span class="rx-chip bad">Pendiente</span>';
      const step = (n, cls, title, body) => `<div class="rx-step"><span class="n ${cls}">${cls === 'done' ? icon('tick', 15, 3) : n}</span><div style="flex:1;display:flex;flex-direction:column;gap:8px"><b style="font-size:15px">${title}</b>${body || ''}</div></div>`;
      let pasos;
      if (est === 'pendiente') {
        pasos = step(1, s.pague ? 'done' : 'now', 'Pagá la cuota',
            `<button class="rx-btn terra block" data-act="mp">Pagar con Mercado Pago ${icon('ext', 17)}</button>
             <span class="rx-sub" style="font-size:12.5px">¿Transferencia o efectivo? También vale: subí el comprobante abajo.</span>`)
          + step(2, s.pague ? 'now' : '', 'Subí el comprobante',
            `<label class="rx-btn ${s.pague ? '' : 'ghost'} block" style="cursor:pointer">${icon('upload', 18)}Subir foto o captura<input id="rx-file" type="file" accept="image/*,application/pdf" style="position:absolute;width:1px;height:1px;opacity:0"></label>
             <button class="rx-link" data-act="ejemplo" style="align-self:flex-start">Usar un comprobante de ejemplo</button>`)
          + step(3, '', 'Mati o Marki lo confirman', '<span class="rx-sub" style="font-size:13px">Y tu cuota queda al día.</span>');
      } else if (est === 'revisar') {
        pasos = step(1, 'done', 'Pagaste la cuota')
          + step(2, 'done', 'Subiste el comprobante', `<div style="display:flex;gap:12px;align-items:center"><img class="rx-thumb" src="${D.imagen(D.YO)}" alt="Tu comprobante"><span class="rx-sub" style="font-size:13px">Enviado hoy · ${D.fmt(D.CUOTA)}</span></div>`)
          + step(3, 'now', 'Mati o Marki lo están revisando', '<span class="rx-sub" style="font-size:13px">Te avisamos cuando lo confirmen. No tenés que hacer nada más.</span>');
      } else {
        pasos = `<div style="display:flex;gap:12px;align-items:center"><span style="width:48px;height:48px;border-radius:50%;background:#5FD49A;color:#04132A;display:flex;align-items:center;justify-content:center;flex:none">${icon('tick', 26, 3)}</span><div><b style="font-size:16px">Estás al día</b><p class="rx-sub" style="font-size:13px">El club confirmó tu pago de diciembre. La próxima cuota vence el 20 de enero.</p></div></div>`;
      }
      const hist = (est === 'pagado' ? [{ mes: 'Diciembre 2026', fecha: p.fecha, medio: p.medio }] : []).concat(D.db.historial);
      return `<div class="rx-pad">
        ${top()}
        <h1 class="rx-h1">Pagos</h1>
        ${p.rechazado && est === 'pendiente' ? `<div class="rx-card" style="border-color:rgba(255,138,122,.5);padding:12px 14px"><span style="font-size:13.5px;color:#FF8A7A">Mati o Marki no pudieron validar tu comprobante. Fijate que se vea el monto y la fecha, y subilo de nuevo.</span></div>` : ''}
        <section class="rx-card">
          <div class="rx-row"><span class="rx-kicker">Cuota de diciembre</span>${chip}</div>
          <div style="display:flex;align-items:baseline;gap:10px"><span style="font-size:34px;font-weight:800;font-stretch:118%">${D.fmt(D.CUOTA)}</span><span class="rx-sub">vence el sábado 20</span></div>
          <div style="height:1px;background:rgba(150,180,230,.16)"></div>
          <div class="rx-steps">${pasos}</div>
        </section>
        <span class="rx-kicker" style="margin-top:6px">Historial</span>
        <div class="rx-list">${each(hist, (h) => `<div class="rx-li"><span class="rx-chip ok" style="padding:6px">${icon('tick', 14, 3)}</span><div class="who"><b>${h.mes}</b><small>Pagada el ${h.fecha} · ${h.medio}</small></div><span style="font-size:13.5px;color:#C9D8F2">${D.fmt(D.CUOTA)}</span></div>`)}</div>
        <p class="rx-sub" style="font-size:12px;text-align:center">Montos de ejemplo para la demo.</p>
      </div>`;
    }
  });
})();
