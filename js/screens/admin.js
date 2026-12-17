/* Panel de Mati y Marki: Resumen, Clases (anotados + asistencia), Asistencias y Pagos.
   layout 'adaptive': barra lateral en la compu, pestañas abajo en el celu. */
(function () {
  const { MAPS, icon, esc, each, logo } = RX;
  const D = window.RXDB;
  const A = (window.RXA = window.RXA || { clase: 'c4', filtro: 'todos' });

  const head = (kicker, title, sub, right) => `
    <div class="rx-only-phone rx-top">${`<span style="display:flex;align-items:center;gap:10px">${logo(12)}<span class="rx-admin-chip">ADMIN</span></span>`}<a href="#/clases" class="rx-chip mute" style="min-height:34px;padding:0 12px">${icon('swap', 14)}Socio</a></div>
    <div class="rx-row" style="align-items:flex-end;flex-wrap:wrap">
      <div style="display:flex;flex-direction:column;gap:4px"><span class="rx-kicker">${kicker}</span><h1 class="rx-h1">${title}</h1>${sub ? `<p class="rx-sub">${sub}</p>` : ''}</div>
      ${right || ''}
    </div>`;
  const av = (id) => `<span class="rx-av2">${D.socio(id).ini}</span>`;
  const bar = (n, max) => `<div class="rx-bar"><b style="width:${Math.min(100, Math.round((n / max) * 100))}%"></b></div>`;
  const pagoChip = (sid) => {
    const p = D.pago(sid);
    return p.estado === 'pagado' ? '<span class="rx-chip ok">Pagó</span>' : p.estado === 'revisar' ? '<span class="rx-chip warn">Revisar</span>' : '<span class="rx-chip bad">Sin pagar</span>';
  };
  const cuenta = () => {
    const v = Object.keys(D.db.pagos).map((k) => D.db.pagos[k].estado);
    return { pagado: v.filter((x) => x === 'pagado').length, revisar: v.filter((x) => x === 'revisar').length, pendiente: v.filter((x) => x === 'pendiente').length, total: D.SOCIOS.length };
  };
  const pad = (html) => `<div class="rx-apad">${html}</div>`;

  /* ---------- RESUMEN ---------- */
  RX.screen('admin', {
    layout: 'adaptive',
    adminTab: 'resumen',
    actions: { revisar() { A.filtro = 'revisar'; RX.go('admin/pagos'); return false; }, tomar() { A.clase = 'c4'; RX.go('admin/clase'); return false; } },
    render: () => {
      const hoy = D.clase('c4');
      const k = cuenta();
      const tomadas = D.pasadas();
      const res = tomadas.reduce((a, c) => a + c.anotados.length, 0);
      const pres = tomadas.reduce((a, c) => a + c.presentes.length, 0);
      const revisar = D.SOCIOS.filter((x) => D.pago(x.id).estado === 'revisar');
      return pad(`
        ${head('Resumen', 'Hola, Marki', 'Jueves 17 de diciembre')}
        <div class="rx-kpis rx-kpis4">
          <div class="rx-kpi"><span>Clase de hoy</span><b>${hoy.anotados.length}<small style="font-size:15px"> / ${hoy.cupo}</small></b><small>reservaron</small></div>
          <a href="#/admin/pagos" data-act="revisar" class="rx-kpi" style="${k.revisar ? 'border-color:rgba(217,119,78,.6)' : ''}"><span>Comprobantes</span><b style="color:${k.revisar ? '#D9774E' : 'inherit'}">${k.revisar}</b><small>para revisar</small></a>
          <a href="#/admin/pagos" class="rx-kpi"><span>Cuota diciembre</span><b>${k.pagado}<small style="font-size:15px"> / ${k.total}</small></b><small>pagaron</small></a>
          <a href="#/admin/asistencias" class="rx-kpi"><span>Asistencia</span><b>${res ? Math.round((pres / res) * 100) : 0}%</b><small>de los que reservan, van</small></a>
        </div>
        <div class="rx-grid2">
          <section class="rx-card">
            <div class="rx-row"><span class="rx-kicker">Hoy · ${hoy.hora} h</span><span class="rx-chip terra">HOY</span></div>
            <span class="rx-title">${esc(hoy.tipo)}</span>
            <div class="rx-meta"><span>${icon('pin', 15)}<a href="${MAPS[hoy.lugar]}" target="_blank" rel="noopener">${MAPS[hoy.lugar + 'Nombre']}</a></span><span>${icon('users', 15)}${hoy.anotados.length} anotados</span></div>
            ${bar(hoy.anotados.length, hoy.cupo)}
            <button class="rx-btn block" data-act="tomar">${icon('check', 18)}${hoy.cerrada ? 'Ver asistencia' : 'Tomar asistencia'}</button>
          </section>
          <section class="rx-card">
            <div class="rx-row"><span class="rx-kicker">Comprobantes nuevos</span><a href="#/admin/pagos" data-act="revisar" style="font-size:13px;color:#D9774E">Ver todos</a></div>
            ${revisar.length ? `<div style="display:flex;flex-direction:column;gap:10px">${each(revisar.slice(0, 4), (x) => `<div class="rx-row"><span style="display:flex;align-items:center;gap:10px">${av(x.id)}<span style="display:flex;flex-direction:column"><b style="font-size:14px">${x.nombre}</b><small style="color:#93A6C6">Subió el ${D.pago(x.id).fecha} · ${D.pago(x.id).medio}</small></span></span><span class="rx-chip warn">Revisar</span></div>`)}</div>` : '<span class="rx-sub">No hay comprobantes pendientes. ¡Todo al día!</span>'}
          </section>
        </div>
        <span class="rx-kicker" style="margin-top:6px">Próximas clases</span>
        <div class="rx-list">${each(D.proximas().filter((c) => c.cuando !== 'hoy'), (c) => `<a href="#/admin/clase" data-clase="${c.id}" class="rx-li" onclick="RXA.clase='${c.id}'"><div class="who"><b>${esc(c.tipo)}</b><small>${c.dia} · ${c.hora} h · ${MAPS[c.lugar + 'Nombre']}</small></div><span style="width:110px;display:flex;flex-direction:column;gap:4px;align-items:flex-end"><span style="font-size:13px;font-weight:700">${c.anotados.length} / ${c.cupo}</span>${bar(c.anotados.length, c.cupo).replace('rx-bar', 'rx-bar" style="width:100%')}</span>${icon('chev', 18)}</a>`)}</div>
      `);
    }
  });

  /* ---------- CLASES ---------- */
  const DIAS = [['Jue 24', 'Jueves 24 de diciembre'], ['Sáb 26', 'Sábado 26 de diciembre'], ['Lun 28', 'Lunes 28 de diciembre'], ['Mar 29', 'Martes 29 de diciembre'], ['Mié 30', 'Miércoles 30 de diciembre']];
  RX.screen('admin/clases', {
    layout: 'adaptive',
    adminTab: 'clases',
    init: () => ({ ver: 'proximas', tipo: 'Running Oeste', dia: '0', hora: '18:30', lugar: 'oeste', cupo: '25' }),
    actions: {
      ver(s, el) { s.ver = el.dataset.v; },
      abrir(s, el) { A.clase = el.dataset.id; RX.go('admin/clase'); return false; },
      nueva(s) { s.sheet = true; },
      cerrar(s) { s.sheet = false; },
      crear(s) {
        const d = DIAS[+s.dia] || DIAS[0];
        D.nuevaClase({ tipo: s.tipo || 'Clase', dia: d[0], fecha: d[1], hora: s.hora || '18:30', lugar: s.lugar, cupo: Math.max(1, +s.cupo || 25) });
        s.sheet = false; s.ver = 'proximas';
        RX.toast('Clase publicada: ya la ven los socios');
      }
    },
    overlay: (s) => s.sheet ? `<div class="rx-sheet" role="dialog" aria-label="Nueva clase"><span class="rx-grab"></span>
      <span class="rx-kicker">Nueva clase</span>
      <label class="rx-label">Nombre de la clase<input class="rx-input" data-model="tipo" value="${esc(s.tipo)}"></label>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
        <label class="rx-label">Día<select class="rx-input" data-model="dia">${each(DIAS, (d, i) => `<option value="${i}" ${+s.dia === i ? 'selected' : ''}>${d[0]}</option>`)}</select></label>
        <label class="rx-label">Hora<input class="rx-input" type="time" data-model="hora" value="${esc(s.hora)}"></label>
        <label class="rx-label">Lugar<select class="rx-input" data-model="lugar"><option value="oeste" ${s.lugar === 'oeste' ? 'selected' : ''}>${MAPS.oesteNombre}</option><option value="este" ${s.lugar === 'este' ? 'selected' : ''}>${MAPS.esteNombre}</option></select></label>
        <label class="rx-label">Cupo<input class="rx-input" type="number" min="1" data-model="cupo" value="${esc(s.cupo)}"></label>
      </div>
      <button class="rx-btn block" data-act="crear">Publicar clase</button>
      <button class="rx-link" data-act="cerrar" style="align-self:center">Cancelar</button></div>` : '',
    render: (s) => {
      const list = s.ver === 'proximas' ? D.proximas() : D.pasadas().slice().reverse();
      return pad(`
        ${head('Clases', 'Clases y reservas', 'Tocá una clase para ver quiénes se anotaron', `<button class="rx-btn sm" data-act="nueva">${icon('plus', 16)}Nueva clase</button>`)}
        <div class="rx-seg" style="max-width:360px">
          <button class="${s.ver === 'proximas' ? 'on' : ''}" data-act="ver" data-v="proximas">Próximas</button>
          <button class="${s.ver === 'pasadas' ? 'on' : ''}" data-act="ver" data-v="pasadas">Pasadas</button>
        </div>
        <div class="rx-grid2">${each(list, (c) => {
          const llena = D.libres(c) === 0;
          const tomada = c.cuando === 'pasada' || c.cerrada;
          return `<button class="rx-card" data-act="abrir" data-id="${c.id}" style="text-align:left;color:inherit;font:inherit;cursor:pointer">
            <div class="rx-row"><span class="rx-kicker">${c.dia} · ${c.hora} h</span>${c.cuando === 'hoy' ? '<span class="rx-chip terra">HOY</span>' : llena ? '<span class="rx-chip warn">Llena</span>' : tomada ? `<span class="rx-chip ok">Vinieron ${c.presentes.length}</span>` : ''}</div>
            <span class="rx-title">${esc(c.tipo)}</span>
            <div class="rx-meta"><span>${icon('pin', 15)}${MAPS[c.lugar + 'Nombre']}</span></div>
            <div class="rx-row"><span style="display:flex;align-items:center;gap:8px"><span class="rx-stack">${each(c.anotados.slice(0, 5), av)}</span><span style="font-size:13px;color:#C9D8F2">${c.anotados.length} de ${c.cupo} reservaron</span></span>${icon('chev', 18)}</div>
            ${bar(c.anotados.length, c.cupo)}
          </button>`;
        })}</div>
      `);
    }
  });

  /* ---------- DETALLE DE CLASE: anotados + asistencia ---------- */
  RX.screen('admin/clase', {
    layout: 'adaptive',
    adminTab: 'clases',
    init: () => ({ agregar: '' }),
    actions: {
      toggle(s, el) { D.togglePresente(A.clase, el.dataset.id); },
      todos() { const c = D.clase(A.clase); c.anotados.forEach((id) => { if (!c.presentes.includes(id)) D.togglePresente(c.id, id); }); },
      guardar() { D.cerrarAsistencia(A.clase); const c = D.clase(A.clase); RX.toast(`Asistencia guardada: vinieron ${c.presentes.length}`); },
      agregar(s) { if (!s.agregar) return; const c = D.clase(A.clase); c.anotados.push(s.agregar); if (c.cuando !== 'futura') c.presentes.push(s.agregar); D.save(); RX.toast(`${D.socio(s.agregar).nombre} agregado`); s.agregar = ''; },
      quitar(s, el) { D.cancelar(A.clase, el.dataset.id); RX.toast('Reserva cancelada'); }
    },
    render: (s) => {
      const c = D.clase(A.clase) || D.clase('c4');
      const asist = c.cuando !== 'futura';
      const cerrada = c.cuando === 'pasada' || c.cerrada;
      const otros = D.SOCIOS.filter((x) => !c.anotados.includes(x.id));
      return pad(`
        <a href="#/admin/clases" style="display:inline-flex;align-items:center;gap:6px;color:#93A6C6;font-size:13.5px">${icon('back', 16)}Clases</a>
        ${head(`${c.dia} · ${c.hora} h`, esc(c.tipo), `<a href="${MAPS[c.lugar]}" target="_blank" rel="noopener" style="text-decoration:underline">${MAPS[c.lugar + 'Nombre']}</a> · ${c.dur}`)}
        <div class="rx-kpis">
          <div class="rx-kpi"><span>Reservaron</span><b>${c.anotados.length}<small style="font-size:15px"> / ${c.cupo}</small></b><small>${D.libres(c)} lugares libres</small></div>
          <div class="rx-kpi"><span>${asist ? 'Vinieron' : 'Asistencia'}</span><b>${asist ? c.presentes.length : '—'}</b><small>${asist ? (cerrada ? 'asistencia guardada' : 'tocá a quienes llegaron') : 'se toma el día de la clase'}</small></div>
        </div>
        ${asist && !cerrada ? `<div class="rx-card" style="padding:12px 14px;flex-direction:row;align-items:center;gap:10px;background:#071833">${icon('check', 20)}<span style="font-size:13.5px;color:#C9D8F2;flex:1">Tocá el cuadrado de cada persona que vino. Al final, <b style="color:#EEF3FB">Guardar asistencia</b>.</span><button class="rx-btn ghost sm" data-act="todos">Marcar todos</button></div>` : ''}
        <div class="rx-list">${c.anotados.length ? each(c.anotados, (id) => {
          const x = D.socio(id);
          const vino = c.presentes.includes(id);
          const right = asist
            ? `<button class="rx-check ${vino ? 'on' : ''}" data-act="toggle" data-id="${id}" aria-pressed="${vino}" aria-label="${x.nombre} ${vino ? 'vino' : 'no vino'}">${vino ? icon('tick', 22, 3) : ''}</button>`
            : `<button class="rx-link" data-act="quitar" data-id="${id}" style="font-size:12.5px">Quitar</button>`;
          return `<div class="rx-li">${av(id)}<div class="who"><b>${x.nombre}</b><small>${x.barrio}${asist && cerrada ? (vino ? ' · <span style="color:#5FD49A">vino</span>' : ' · <span style="color:#FF8A7A">faltó</span>') : ''}</small></div>${pagoChip(id)}${right}</div>`;
        }) : '<div class="rx-li"><span class="rx-sub">Todavía no se anotó nadie.</span></div>'}</div>
        <div class="rx-card" style="padding:12px 14px;gap:8px">
          <span style="font-size:13px;color:#93A6C6">${asist ? '¿Vino alguien sin reservar?' : 'Anotar a alguien a mano'}</span>
          <div style="display:flex;gap:8px"><select class="rx-input" data-model="agregar" style="flex:1"><option value="">Elegí un socio…</option>${each(otros, (x) => `<option value="${x.id}" ${s.agregar === x.id ? 'selected' : ''}>${x.nombre}</option>`)}</select><button class="rx-btn ghost" data-act="agregar">${icon('plus', 16)}Agregar</button></div>
        </div>
        ${asist && !cerrada ? '<button class="rx-btn block" data-act="guardar">Guardar asistencia</button>' : ''}
      `);
    }
  });

  /* ---------- ASISTENCIAS ---------- */
  RX.screen('admin/asistencias', {
    layout: 'adaptive',
    adminTab: 'asistencias',
    render: () => {
      const tomadas = D.db.clases.filter((c) => c.cuando === 'pasada' || c.cerrada);
      const rows = D.SOCIOS.map((x) => ({ x, ...D.asistencia(x.id) })).sort((a, b) => b.fue - a.fue || a.x.nombre.localeCompare(b.x.nombre));
      const faltazos = rows.reduce((a, r) => a + (r.reservo - r.fue), 0);
      const cell = (c, id) => c.presentes.includes(id) ? `<span title="Vino" style="color:#5FD49A">${icon('tick', 18, 3)}</span>` : c.anotados.includes(id) ? `<span title="Reservó y faltó" style="color:#FF8A7A">${icon('x', 16, 2.6)}</span>` : '<span style="color:#3A4D6E">·</span>';
      const res = tomadas.reduce((a, c) => a + c.anotados.length, 0);
      const pres = tomadas.reduce((a, c) => a + c.presentes.length, 0);
      return pad(`
        ${head('Asistencias', 'Quién viene', 'Últimas clases con asistencia tomada')}
        <div class="rx-kpis rx-kpis4">
          <div class="rx-kpi"><span>Clases tomadas</span><b>${tomadas.length}</b><small>esta semana</small></div>
          <div class="rx-kpi"><span>Presentes</span><b>${pres}</b><small>de ${res} reservas</small></div>
          <div class="rx-kpi"><span>Asistencia</span><b>${res ? Math.round((pres / res) * 100) : 0}%</b><small>de los que reservan</small></div>
          <div class="rx-kpi"><span>Reservaron y faltaron</span><b style="color:#FF8A7A">${faltazos}</b><small>lugares que se perdieron</small></div>
        </div>
        <div class="rx-card" style="padding:0;overflow-x:auto">
          <table class="rx-table">
            <thead><tr><th>Socio</th>${each(tomadas, (c) => `<th class="c" title="${esc(c.tipo)}">${c.dia}<br><span style="letter-spacing:0;text-transform:none;font-weight:500">${c.lugar === 'oeste' ? 'Oeste' : 'Este'}</span></th>`)}<th class="c">Fue</th></tr></thead>
            <tbody>${each(rows, (r) => `<tr><td><span style="display:flex;align-items:center;gap:10px;white-space:nowrap">${av(r.x.id)}${r.x.nombre}</span></td>${each(tomadas, (c) => `<td class="c">${cell(c, r.x.id)}</td>`)}<td class="c"><b>${r.fue}</b></td></tr>`)}</tbody>
          </table>
        </div>
        <p class="rx-sub" style="font-size:12.5px;display:flex;gap:14px;flex-wrap:wrap"><span style="color:#5FD49A">✓ vino</span><span style="color:#FF8A7A">✕ reservó y faltó</span><span>· no reservó</span></p>
      `);
    }
  });

  /* ---------- PAGOS ---------- */
  RX.screen('admin/pagos', {
    layout: 'adaptive',
    adminTab: 'pagos',
    init: () => ({}),
    actions: {
      filtro(s, el) { A.filtro = el.dataset.f; },
      abrir(s, el) { s.sid = el.dataset.id; },
      cerrar(s) { s.sid = null; },
      aprobar(s) { D.aprobar(s.sid); RX.toast(`Pago de ${D.socio(s.sid).nombre.split(' ')[0]} confirmado`); s.sid = null; },
      rechazar(s) { D.rechazar(s.sid); RX.toast('Comprobante rechazado: le avisamos'); s.sid = null; },
      efectivo(s) { D.db.pagos[s.sid] = { estado: 'pagado', fecha: '17/12', medio: 'Efectivo' }; D.save(); RX.toast('Pago en efectivo registrado'); s.sid = null; }
    },
    overlay: (s) => {
      if (!s.sid) return '';
      const x = D.socio(s.sid);
      const p = D.pago(s.sid);
      const wa = 'https://wa.me/?text=' + encodeURIComponent(`¡Hola ${x.nombre.split(' ')[0]}! Te recuerdo que la cuota de diciembre de Rythmos (${D.fmt(D.CUOTA)}) vence el sábado 20. La podés pagar y subir el comprobante desde la app. ¡Gracias!`);
      let body;
      if (p.estado === 'revisar') body = `<img src="${D.imagen(s.sid)}" alt="Comprobante de ${esc(x.nombre)}" style="width:100%;max-height:340px;object-fit:contain;border-radius:12px;background:#fff">
        <span class="rx-sub">Subido el ${p.fecha} · ${p.medio} · cuota ${D.fmt(D.CUOTA)}</span>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><button class="rx-btn danger" data-act="rechazar">Rechazar</button><button class="rx-btn ok" data-act="aprobar">${icon('tick', 18, 3)}Aprobar</button></div>`;
      else if (p.estado === 'pendiente') body = `<span style="color:#C9D8F2">Todavía no subió comprobante de diciembre.</span>
        <a class="rx-btn terra block" href="${wa}" target="_blank" rel="noopener">${icon('wa', 18)}Mandarle recordatorio por WhatsApp</a>
        <button class="rx-btn ghost block" data-act="efectivo">Me pagó en efectivo</button>`;
      else body = `<span style="color:#C9D8F2">Pagó el ${p.fecha} · ${p.medio}</span>${p.medio !== 'Efectivo' ? `<img src="${D.imagen(s.sid)}" alt="Comprobante" style="width:100%;max-height:300px;object-fit:contain;border-radius:12px;background:#fff">` : ''}`;
      return `<div class="rx-sheet" role="dialog" aria-label="Pago de ${esc(x.nombre)}"><span class="rx-grab"></span>
        <div class="rx-row"><span style="display:flex;align-items:center;gap:10px">${av(s.sid)}<span style="display:flex;flex-direction:column"><b style="font-size:17px">${x.nombre}</b><small style="color:#93A6C6">Cuota de diciembre</small></span></span>${pagoChip(s.sid)}</div>
        ${body}
        <button class="rx-link" data-act="cerrar" style="align-self:center">Cerrar</button></div>`;
    },
    render: () => {
      const k = cuenta();
      const f = A.filtro || 'todos';
      const orden = { revisar: 0, pendiente: 1, pagado: 2 };
      const list = D.SOCIOS.filter((x) => f === 'todos' || D.pago(x.id).estado === f).sort((a, b) => orden[D.pago(a.id).estado] - orden[D.pago(b.id).estado]);
      const sub = (x) => { const p = D.pago(x.id); return p.estado === 'pagado' ? `Pagó el ${p.fecha} · ${p.medio}` : p.estado === 'revisar' ? `Subió comprobante el ${p.fecha}` : 'Sin comprobante'; };
      const pct = (n) => (n / k.total) * 100;
      return pad(`
        ${head('Pagos', 'Cuota de diciembre', `${D.fmt(D.CUOTA)} · vence el sábado 20`)}
        <section class="rx-card">
          <div class="rx-row"><span style="font-size:26px;font-weight:800;font-stretch:118%">${k.pagado} de ${k.total} <span style="font-size:15px;font-weight:500;color:#93A6C6">pagaron</span></span><span class="rx-sub">${D.fmt(k.pagado * D.CUOTA)} cobrados</span></div>
          <div style="display:flex;height:10px;border-radius:999px;overflow:hidden;gap:2px"><span style="width:${pct(k.pagado)}%;background:#5FD49A"></span><span style="width:${pct(k.revisar)}%;background:#F2C46B"></span><span style="width:${pct(k.pendiente)}%;background:#FF8A7A"></span></div>
          <div class="rx-meta" style="font-size:12.5px"><span><i style="width:8px;height:8px;border-radius:50%;background:#5FD49A;display:inline-block"></i>Pagaron ${k.pagado}</span><span><i style="width:8px;height:8px;border-radius:50%;background:#F2C46B;display:inline-block"></i>Para revisar ${k.revisar}</span><span><i style="width:8px;height:8px;border-radius:50%;background:#FF8A7A;display:inline-block"></i>Sin pagar ${k.pendiente}</span></div>
        </section>
        <div class="rx-filters">
          ${each([['todos', 'Todos', k.total], ['revisar', 'Para revisar', k.revisar], ['pendiente', 'Sin pagar', k.pendiente], ['pagado', 'Pagaron', k.pagado]], ([id, t, n]) => `<button class="${f === id ? 'on' : ''}" data-act="filtro" data-f="${id}">${t} <b>${n}</b></button>`)}
        </div>
        <div class="rx-list">${list.length ? each(list, (x) => `<button class="rx-li" data-act="abrir" data-id="${x.id}" style="width:100%;background:none;border-left:0;border-right:0;border-bottom:0;color:inherit;font:inherit;text-align:left;cursor:pointer">
          ${av(x.id)}<div class="who"><b>${x.nombre}</b><small>${sub(x)}</small></div>${pagoChip(x.id)}${icon('chev', 18)}</button>`) : '<div class="rx-li"><span class="rx-sub">No hay nadie en esta lista.</span></div>'}</div>
        <p class="rx-sub" style="font-size:12px">Tocá a un socio para ver su comprobante, aprobarlo o mandarle un recordatorio.</p>
      `);
    }
  });
})();
