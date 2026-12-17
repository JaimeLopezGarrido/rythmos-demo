/* Panel de Mati y Marki: Resumen, Clases (running fijo + fondos), detalle con asistencia,
   Asistencias, Pagos y Clases de prueba. layout 'adaptive': barra lateral en la compu, pestañas abajo en el celu. */
(function () {
  const { icon, esc, each, logo } = RX;
  const D = window.RXDB;
  const A = (window.RXA = window.RXA || { clase: 'oeste-2026-12-17', filtro: 'todos', pfiltro: 'todas' });

  const head = (kicker, title, sub, right) => `
    <div class="rx-only-phone rx-top"><span style="display:flex;align-items:center;gap:10px">${logo(12)}<span class="rx-admin-chip">ADMIN</span></span><a href="#/clases" class="rx-chip mute" style="min-height:34px;padding:0 12px">${icon('swap', 14)}Socio</a></div>
    <div class="rx-row" style="align-items:flex-end;flex-wrap:wrap">
      <div style="display:flex;flex-direction:column;gap:4px"><span class="rx-kicker">${kicker}</span><h1 class="rx-h1">${title}</h1>${sub ? `<p class="rx-sub">${sub}</p>` : ''}</div>
      ${right || ''}
    </div>`;
  const avTxt = (ini) => `<span class="rx-av2">${ini}</span>`;
  const av = (id) => avTxt(D.socio(id).ini);
  const iniDe = (n) => n.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  const bar = (n, max) => `<div class="rx-bar"><b style="width:${Math.min(100, Math.round((n / max) * 100))}%"></b></div>`;
  const pagoChip = (sid) => {
    const p = D.pago(sid);
    return p.estado === 'pagado' ? '<span class="rx-chip ok">Pagó</span>' : p.estado === 'revisar' ? '<span class="rx-chip warn">Revisar</span>' : '<span class="rx-chip bad">Sin pagar</span>';
  };
  const cuenta = () => {
    const v = D.SOCIOS.map((x) => D.pago(x.id).estado);
    return { pagado: v.filter((x) => x === 'pagado').length, revisar: v.filter((x) => x === 'revisar').length, pendiente: v.filter((x) => x === 'pendiente').length, total: v.length };
  };
  const pad = (html) => `<div class="rx-apad">${html}</div>`;
  const lugarA = (c) => `<a href="${c.lugarLink}" target="_blank" rel="noopener" style="text-decoration:underline;text-underline-offset:3px">${esc(c.lugarNombre)}</a>`;
  const diasTxt = (z) => z === 'oeste' ? 'martes y jueves' : 'lunes y miércoles';
  const abrirClase = (id) => { A.clase = id; RX.go('admin/clase'); return false; };
  const wa = (txt) => 'https://wa.me/?text=' + encodeURIComponent(txt);
  const sheetWrap = (label, inner) => `<div class="rx-sheet" role="dialog" aria-label="${label}"><span class="rx-grab"></span>${inner}</div>`;

  /* ---------- RESUMEN ---------- */
  RX.screen('admin', {
    layout: 'adaptive',
    adminTab: 'resumen',
    actions: {
      revisar() { A.filtro = 'revisar'; RX.go('admin/pagos'); return false; },
      abrir(s, el) { return abrirClase(el.dataset.id); }
    },
    render: () => {
      const hoy = D.proximas().find((c) => D.cuando(c.f) === 'hoy');
      const k = cuenta();
      const tom = D.tomadas();
      const res = tom.reduce((a, c) => a + c.anotados.length, 0);
      const pres = tom.reduce((a, c) => a + c.presentes.length, 0);
      const revisar = D.SOCIOS.filter((x) => D.pago(x.id).estado === 'revisar');
      const nuevas = D.db.pruebas.filter((p) => p.estado === 'nueva').length;
      return pad(`
        ${head('Resumen', 'Hola, Marki', 'Jueves 17 de diciembre')}
        <div class="rx-kpis rx-kpis4">
          <div class="rx-kpi"><span>Running de hoy</span><b>${hoy ? hoy.anotados.length : 0}<small style="font-size:15px"> / ${hoy ? hoy.cupo : 0}</small></b><small>reservaron</small></div>
          <a href="#/admin/pagos" data-act="revisar" class="rx-kpi" style="${k.revisar ? 'border-color:rgba(217,119,78,.6)' : ''}"><span>Comprobantes</span><b style="color:${k.revisar ? '#D9774E' : 'inherit'}">${k.revisar}</b><small>para revisar</small></a>
          <a href="#/admin/pagos" class="rx-kpi"><span>Cuota diciembre</span><b>${k.pagado}<small style="font-size:15px"> / ${k.total}</small></b><small>pagaron</small></a>
          <a href="#/admin/pruebas" class="rx-kpi" style="${nuevas ? 'border-color:rgba(217,119,78,.6)' : ''}"><span>Clases de prueba</span><b style="color:${nuevas ? '#D9774E' : 'inherit'}">${nuevas}</b><small>pedidos nuevos</small></a>
        </div>
        <div class="rx-grid2">
          ${hoy ? `<section class="rx-card">
            <div class="rx-row"><span class="rx-kicker">Hoy · ${hoy.hora} h</span><span class="rx-chip terra">HOY</span></div>
            <span class="rx-title">${esc(hoy.nombre)}</span>
            <div class="rx-meta"><span>${icon('pin', 15)}${lugarA(hoy)}</span><span>${icon('users', 15)}${hoy.anotados.length} anotados${D.pruebasDe(hoy.id).length ? ` + ${D.pruebasDe(hoy.id).length} de prueba` : ''}</span></div>
            ${bar(hoy.anotados.length, hoy.cupo)}
            <button class="rx-btn block" data-act="abrir" data-id="${hoy.id}">${icon('check', 18)}${hoy.cerrada ? 'Ver asistencia' : 'Tomar asistencia'}</button>
          </section>` : ''}
          <section class="rx-card">
            <div class="rx-row"><span class="rx-kicker">Comprobantes nuevos</span><a href="#/admin/pagos" data-act="revisar" style="font-size:13px;color:#D9774E">Ver todos</a></div>
            ${revisar.length ? `<div style="display:flex;flex-direction:column;gap:10px">${each(revisar.slice(0, 4), (x) => `<div class="rx-row"><span style="display:flex;align-items:center;gap:10px">${av(x.id)}<span style="display:flex;flex-direction:column"><b style="font-size:14px">${x.nombre}</b><small style="color:#93A6C6">Subió el ${D.pago(x.id).fecha} · ${D.pago(x.id).medio}</small></span></span><span class="rx-chip warn">Revisar</span></div>`)}</div>` : '<span class="rx-sub">No hay comprobantes pendientes. ¡Todo al día!</span>'}
          </section>
        </div>
        <span class="rx-kicker" style="margin-top:6px">Próximas clases</span>
        <div class="rx-list">${each(D.proximas().filter((c) => D.cuando(c.f) !== 'hoy').slice(0, 6), (c) => `<button class="rx-li rx-libtn" data-act="abrir" data-id="${c.id}"><div class="who"><b>${esc(c.nombre)}</b><small>${D.corto(c.f)} · ${c.hora} h · ${esc(c.lugarNombre)}</small></div><span style="width:110px;display:flex;flex-direction:column;gap:4px;align-items:stretch;text-align:right"><span style="font-size:13px;font-weight:700">${c.anotados.length} / ${c.cupo}</span>${bar(c.anotados.length, c.cupo)}</span>${icon('chev', 18)}</button>`)}</div>
      `);
    }
  });

  /* ---------- CLASES: running fijo (Oeste / Este) + fondos ---------- */
  const scopeSeg = (s, c) => `<div class="rx-label">¿Para qué fechas?<div class="rx-seg">
      <button class="${s.todas ? '' : 'on'}" data-act="scope" data-v="0">Solo el ${D.corto(c.f)}</button>
      <button class="${s.todas ? 'on' : ''}" data-act="scope" data-v="1">Desde el ${D.corto(c.f)} en adelante</button></div></div>`;

  RX.screen('admin/clases', {
    layout: 'adaptive',
    adminTab: 'clases',
    init: () => ({ sheet: null, todas: false, lugarSel: 'oeste', otroNombre: '', otroLink: '', hora: '18:30',
      fNombre: '', fFecha: '2026-12-26', fHora: '08:30', fKm: '', fDesnivel: '', fTiempo: '', fLlevar: 'Agua, algo para comer y rompevientos.', fLugar: '', fLink: '', fCupo: '30', err: '' }),
    actions: {
      abrir(s, el) { return abrirClase(el.dataset.id); },
      lugar(s, el) { const c = D.clase(el.dataset.id); Object.assign(s, { sheet: 'lugar', cid: c.id, todas: false, lugarSel: c.lugarNombre === D.PUNTOS.oeste.nombre ? 'oeste' : c.lugarNombre === D.PUNTOS.este.nombre ? 'este' : 'otro', otroNombre: '', otroLink: '' }); },
      horario(s, el) { const c = D.clase(el.dataset.id); Object.assign(s, { sheet: 'horario', cid: c.id, todas: false, hora: c.hora }); },
      scope(s, el) { s.todas = el.dataset.v === '1'; },
      sel(s, el) { s.lugarSel = el.dataset.v; },
      cerrar(s) { s.sheet = null; s.err = ''; },
      guardarLugar(s) {
        let campos;
        if (s.lugarSel === 'otro') {
          if (!s.otroNombre.trim()) { s.err = 'Escribí el nombre del lugar.'; return; }
          campos = { lugarNombre: s.otroNombre.trim(), lugarLink: s.otroLink.trim() || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.otroNombre + ' Bariloche') };
        } else campos = { lugarNombre: D.PUNTOS[s.lugarSel].nombre, lugarLink: D.PUNTOS[s.lugarSel].link };
        D.cambiar(s.cid, campos, s.todas); s.sheet = null; s.err = '';
        RX.toast('Lugar cambiado: los socios ya lo ven');
      },
      guardarHora(s) { D.cambiar(s.cid, { hora: s.hora || '18:30' }, s.todas); s.sheet = null; RX.toast('Horario cambiado: los socios ya lo ven'); },
      nuevoFondo(s) { s.sheet = 'fondo'; s.err = ''; },
      crearFondo(s) {
        if (!s.fNombre.trim() || !s.fKm || !s.fLugar.trim()) { s.err = 'Completá al menos nombre, kilómetros y lugar de encuentro.'; return; }
        D.nuevoFondo({ nombre: s.fNombre.trim(), f: s.fFecha, hora: s.fHora, km: +s.fKm, desnivel: +s.fDesnivel || 0, tiempo: s.fTiempo || '—', llevar: s.fLlevar || '—',
          lugarNombre: s.fLugar.trim(), lugarLink: s.fLink.trim() || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.fLugar + ' Bariloche'), cupo: +s.fCupo || 30 });
        Object.assign(s, { sheet: null, err: '', fNombre: '', fKm: '', fDesnivel: '', fTiempo: '', fLugar: '', fLink: '' });
        RX.toast('Fondo publicado: los socios ya se pueden anotar');
      }
    },
    overlay: (s) => {
      if (!s.sheet) return '';
      const err = s.err ? `<span style="color:#FF8A7A;font-size:13px">${s.err}</span>` : '';
      if (s.sheet === 'lugar') {
        const c = D.clase(s.cid);
        const opt = (v, t, sub) => `<button class="rx-opt ${s.lugarSel === v ? 'on' : ''}" data-act="sel" data-v="${v}"><span class="rx-radio"></span><span style="display:flex;flex-direction:column;text-align:left"><b>${t}</b>${sub ? `<small>${sub}</small>` : ''}</span></button>`;
        return sheetWrap('Cambiar lugar de encuentro', `<span class="rx-kicker">Cambiar lugar · ${esc(c.nombre)}</span>
          <span class="rx-title">¿Dónde se juntan?</span>
          ${opt('oeste', D.PUNTOS.oeste.nombre, 'Lugar habitual del Oeste')}${opt('este', D.PUNTOS.este.nombre, 'Lugar habitual del Este')}${opt('otro', 'Otro lugar', 'Por ejemplo, si llueve o hay un evento')}
          ${s.lugarSel === 'otro' ? `<label class="rx-label">Nombre del lugar<input class="rx-input" data-model="otroNombre" value="${esc(s.otroNombre)}" placeholder="Ej: Playa Bonita, estacionamiento"></label>
          <label class="rx-label">Link de Google Maps (opcional)<input class="rx-input" data-model="otroLink" value="${esc(s.otroLink)}" placeholder="https://maps.app.goo.gl/…"></label>` : ''}
          ${scopeSeg(s, c)}${err}
          <button class="rx-btn block" data-act="guardarLugar">Guardar cambio</button>
          <span class="rx-sub" style="font-size:12.5px;text-align:center">A los anotados les aparece el lugar nuevo en la app.</span>
          <button class="rx-link" data-act="cerrar" style="align-self:center">Cancelar</button>`);
      }
      if (s.sheet === 'horario') {
        const c = D.clase(s.cid);
        return sheetWrap('Cambiar horario', `<span class="rx-kicker">Cambiar horario · ${esc(c.nombre)}</span>
          <span class="rx-title">¿A qué hora arrancan?</span>
          <label class="rx-label">Horario<input class="rx-input" type="time" data-model="hora" value="${esc(s.hora)}" style="font-size:20px"></label>
          ${scopeSeg(s, c)}
          <button class="rx-btn block" data-act="guardarHora">Guardar cambio</button>
          <button class="rx-link" data-act="cerrar" style="align-self:center">Cancelar</button>`);
      }
      return sheetWrap('Cargar fondo', `<span class="rx-kicker">Nuevo fondo</span>
        <label class="rx-label">Nombre<input class="rx-input" data-model="fNombre" value="${esc(s.fNombre)}" placeholder="Ej: Fondo Cerro Campanario"></label>
        <div class="rx-2col">
          <label class="rx-label">Día<input class="rx-input" type="date" data-model="fFecha" value="${esc(s.fFecha)}" min="${D.HOY}"></label>
          <label class="rx-label">Horario<input class="rx-input" type="time" data-model="fHora" value="${esc(s.fHora)}"></label>
          <label class="rx-label">Kilómetros<input class="rx-input" type="number" inputmode="decimal" min="0" data-model="fKm" value="${esc(s.fKm)}" placeholder="18"></label>
          <label class="rx-label">Desnivel positivo (m)<input class="rx-input" type="number" inputmode="numeric" min="0" data-model="fDesnivel" value="${esc(s.fDesnivel)}" placeholder="700"></label>
          <label class="rx-label">Tiempo estimado<input class="rx-input" data-model="fTiempo" value="${esc(s.fTiempo)}" placeholder="2 h 30"></label>
          <label class="rx-label">Cupo<input class="rx-input" type="number" min="1" data-model="fCupo" value="${esc(s.fCupo)}"></label>
        </div>
        <label class="rx-label">Qué llevar<textarea class="rx-input" data-model="fLlevar" rows="2" style="padding:12px 14px;min-height:72px">${esc(s.fLlevar)}</textarea></label>
        <label class="rx-label">Lugar de encuentro<input class="rx-input" data-model="fLugar" value="${esc(s.fLugar)}" placeholder="Ej: Base del Cerro Campanario"></label>
        <label class="rx-label">Link de Google Maps (opcional)<input class="rx-input" data-model="fLink" value="${esc(s.fLink)}" placeholder="https://maps.app.goo.gl/…"></label>
        ${err}
        <button class="rx-btn block" data-act="crearFondo">Publicar fondo</button>
        <button class="rx-link" data-act="cerrar" style="align-self:center">Cancelar</button>`);
    },
    render: () => {
      const runCard = (z) => {
        const fechas = D.running(z);
        const c = fechas[0];
        if (!c) return '';
        const np = D.pruebasDe(c.id).length;
        const hoy = D.cuando(c.f) === 'hoy';
        return `<section class="rx-card">
          <div class="rx-row"><span class="rx-kicker">Running ${z === 'oeste' ? 'Oeste' : 'Este'}</span><span class="rx-chip mute">Todos los ${diasTxt(z)}</span></div>
          <div style="display:flex;flex-direction:column;gap:4px">
            <span class="rx-title" style="font-size:24px">${hoy ? 'Hoy' : D.largo(c.f).split(' ').slice(0, 2).join(' ')} · ${c.hora} h</span>
            <div class="rx-meta"><span>${icon('pin', 15)}${lugarA(c)}</span></div>
          </div>
          <div class="rx-row">
            <span style="display:flex;align-items:baseline;gap:6px"><b style="font-size:30px;font-weight:800;font-stretch:118%;line-height:1">${c.anotados.length}</b><span style="color:#C9D8F2;font-size:14px">anotados de ${c.cupo}${np ? ` · <span style="color:#E8D3BC">${np} de prueba</span>` : ''}</span></span>
            <span class="rx-stack">${each(c.anotados.slice(0, 4), av)}</span>
          </div>
          ${bar(c.anotados.length + np, c.cupo)}
          <button class="rx-btn block" data-act="abrir" data-id="${c.id}">${hoy ? `${icon('check', 18)}Ver anotados y tomar asistencia` : 'Ver anotados'}</button>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
            <button class="rx-btn ghost sm" data-act="lugar" data-id="${c.id}">${icon('pin', 15)}Cambiar lugar</button>
            <button class="rx-btn ghost sm" data-act="horario" data-id="${c.id}">${icon('clock', 15)}Cambiar horario</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;border-top:1px solid rgba(150,180,230,.16);padding-top:12px">
            <span style="font-size:12.5px;color:#93A6C6">Próximas fechas · ya cargadas, no hay que crearlas</span>
            <div class="rx-filters">${each(fechas.slice(1, 6), (x) => `<button data-act="abrir" data-id="${x.id}">${D.corto(x.f)}${x.hora !== D.db.rutinas[z].hora ? ` · ${x.hora}` : ''} <b>${x.anotados.length}</b></button>`)}</div>
          </div>
        </section>`;
      };
      const fondos = D.fondos();
      return pad(`
        ${head('Clases', 'Clases', 'El running de Oeste y Este se repite solo todas las semanas. Los fondos los cargan ustedes.')}
        <span class="rx-kicker" style="margin-top:4px">Próximo running</span>
        <div class="rx-grid2">${runCard('oeste')}${runCard('este')}</div>
        <div class="rx-row" style="margin-top:10px"><span class="rx-kicker">Fondos</span><button class="rx-btn sm" data-act="nuevoFondo">${icon('plus', 16)}Cargar fondo</button></div>
        <div class="rx-grid2">${fondos.length ? each(fondos, (c) => `<section class="rx-card">
            <div class="rx-row"><span class="rx-kicker">${D.corto(c.f)} · ${c.hora} h</span><span class="rx-chip terra">FONDO</span></div>
            <span class="rx-title" style="font-size:22px">${esc(c.nombre)}</span>
            <div class="rx-fgrid">
              <span><small>Distancia</small><b>${c.km} km</b></span><span><small>Desnivel +</small><b>${c.desnivel} m</b></span><span><small>Tiempo est.</small><b>${esc(c.tiempo)}</b></span>
            </div>
            <div class="rx-meta"><span>${icon('pin', 15)}${lugarA(c)}</span></div>
            <span style="font-size:13px;color:#93A6C6"><b style="color:#C9D8F2">Llevar:</b> ${esc(c.llevar)}</span>
            <div class="rx-row"><span style="font-size:14px"><b>${c.anotados.length}</b> <span style="color:#C9D8F2">anotados de ${c.cupo}</span></span><span class="rx-stack">${each(c.anotados.slice(0, 4), av)}</span></div>
            ${bar(c.anotados.length, c.cupo)}
            <button class="rx-btn ghost block" data-act="abrir" data-id="${c.id}">Ver anotados</button>
          </section>`) : '<div class="rx-card"><span class="rx-sub">No hay fondos cargados. Tocá "Cargar fondo".</span></div>'}</div>
      `);
    }
  });

  /* ---------- DETALLE DE CLASE: anotados, pruebas y asistencia ---------- */
  RX.screen('admin/clase', {
    layout: 'adaptive',
    adminTab: 'clases',
    init: () => ({ agregar: '' }),
    actions: {
      toggle(s, el) { D.togglePresente(A.clase, el.dataset.id); },
      togglePrueba(s, el) { const p = D.prueba(el.dataset.id); D.estadoPrueba(p.id, p.estado === 'vino' ? 'confirmada' : 'vino'); },
      todos() { const c = D.clase(A.clase); c.anotados.forEach((id) => { if (!c.presentes.includes(id)) D.togglePresente(c.id, id); }); },
      guardar() { D.cerrarAsistencia(A.clase); const c = D.clase(A.clase); RX.toast(`Asistencia guardada: vinieron ${c.presentes.length}`); },
      agregar(s) { if (!s.agregar) return; const c = D.clase(A.clase); c.anotados.push(s.agregar); if (D.cuando(c.f) !== 'futura') c.presentes.push(s.agregar); D.save(); RX.toast(`${D.socio(s.agregar).nombre} agregado`); s.agregar = ''; },
      quitar(s, el) { D.cancelar(A.clase, el.dataset.id); RX.toast('Reserva cancelada'); }
    },
    render: (s) => {
      const c = D.clase(A.clase) || D.proximas()[0];
      const asist = D.cuando(c.f) !== 'futura';
      const cerrada = D.tomada(c);
      const pruebas = D.pruebasDe(c.id);
      const otros = D.SOCIOS.filter((x) => !c.anotados.includes(x.id));
      const vinieron = c.presentes.length + pruebas.filter((p) => p.estado === 'vino').length;
      return pad(`
        <a href="#/admin/clases" style="display:inline-flex;align-items:center;gap:6px;color:#93A6C6;font-size:13.5px">${icon('back', 16)}Clases</a>
        ${head(`${D.corto(c.f)} · ${c.hora} h`, esc(c.nombre), `${lugarA(c)}${c.tipo === 'fondo' ? ` · ${c.km} km · +${c.desnivel} m · ${esc(c.tiempo)}` : ''}`)}
        <div class="rx-kpis">
          <div class="rx-kpi"><span>Reservaron</span><b>${c.anotados.length}<small style="font-size:15px"> / ${c.cupo}</small></b><small>${pruebas.length ? `+ ${pruebas.length} de prueba · ` : ''}${D.libres(c)} libres</small></div>
          <div class="rx-kpi"><span>${asist ? 'Vinieron' : 'Asistencia'}</span><b>${asist ? vinieron : '—'}</b><small>${asist ? (cerrada ? 'asistencia guardada' : 'tocá a quienes llegaron') : 'se toma el día de la clase'}</small></div>
        </div>
        ${asist && !cerrada ? `<div class="rx-card" style="padding:12px 14px;flex-direction:row;align-items:center;gap:10px;background:#071833">${icon('check', 20)}<span style="font-size:13.5px;color:#C9D8F2;flex:1">Tocá el cuadrado de cada persona que vino. Al final, <b style="color:#EEF3FB">Guardar asistencia</b>.</span><button class="rx-btn ghost sm" data-act="todos">Marcar todos</button></div>` : ''}
        ${pruebas.length ? `<span class="rx-kicker">Vienen a probar (${pruebas.length})</span>
        <div class="rx-list">${each(pruebas, (p) => {
          const vino = p.estado === 'vino';
          return `<div class="rx-li">${avTxt(iniDe(p.nombre))}<div class="who"><b>${esc(p.nombre)}</b><small>${esc(p.tel)}</small></div><span class="rx-chip terra">Prueba</span>${asist ? `<button class="rx-check ${vino ? 'on' : ''}" data-act="togglePrueba" data-id="${p.id}" aria-pressed="${vino}" aria-label="${esc(p.nombre)} ${vino ? 'vino' : 'no vino'}">${vino ? icon('tick', 22, 3) : ''}</button>` : ''}</div>`;
        })}</div>` : ''}
        <span class="rx-kicker">Socios anotados (${c.anotados.length})</span>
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
          <div style="display:flex;gap:8px"><select class="rx-input" data-model="agregar" style="flex:1;min-width:0"><option value="">Elegí un socio…</option>${each(otros, (x) => `<option value="${x.id}" ${s.agregar === x.id ? 'selected' : ''}>${x.nombre}</option>`)}</select><button class="rx-btn ghost" data-act="agregar">${icon('plus', 16)}Agregar</button></div>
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
      const tom = D.tomadas();
      const rows = D.SOCIOS.map((x) => ({ x, ...D.asistencia(x.id) })).sort((a, b) => b.fue - a.fue || a.x.nombre.localeCompare(b.x.nombre));
      const faltazos = rows.reduce((a, r) => a + (r.reservo - r.fue), 0);
      const cell = (c, id) => c.presentes.includes(id) ? `<span title="Vino" style="color:#5FD49A">${icon('tick', 18, 3)}</span>` : c.anotados.includes(id) ? `<span title="Reservó y faltó" style="color:#FF8A7A">${icon('x', 16, 2.6)}</span>` : '<span style="color:#3A4D6E">·</span>';
      const res = tom.reduce((a, c) => a + c.anotados.length, 0);
      const pres = tom.reduce((a, c) => a + c.presentes.length, 0);
      return pad(`
        ${head('Asistencias', 'Quién viene', 'Clases con asistencia tomada')}
        <div class="rx-kpis rx-kpis4">
          <div class="rx-kpi"><span>Clases tomadas</span><b>${tom.length}</b><small>esta semana</small></div>
          <div class="rx-kpi"><span>Presentes</span><b>${pres}</b><small>de ${res} reservas</small></div>
          <div class="rx-kpi"><span>Asistencia</span><b>${res ? Math.round((pres / res) * 100) : 0}%</b><small>de los que reservan</small></div>
          <div class="rx-kpi"><span>Reservaron y faltaron</span><b style="color:#FF8A7A">${faltazos}</b><small>lugares que se perdieron</small></div>
        </div>
        <div class="rx-card" style="padding:0;overflow-x:auto">
          <table class="rx-table">
            <thead><tr><th>Socio</th>${each(tom, (c) => `<th class="c" title="${esc(c.nombre)}">${D.corto(c.f)}<br><span style="letter-spacing:0;text-transform:none;font-weight:500">${c.zona === 'oeste' ? 'Oeste' : c.zona === 'este' ? 'Este' : 'Fondo'}</span></th>`)}<th class="c">Fue</th></tr></thead>
            <tbody>${each(rows, (r) => `<tr><td><span style="display:flex;align-items:center;gap:10px;white-space:nowrap">${av(r.x.id)}${r.x.nombre}</span></td>${each(tom, (c) => `<td class="c">${cell(c, r.x.id)}</td>`)}<td class="c"><b>${r.fue}</b></td></tr>`)}</tbody>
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
      const link = wa(`¡Hola ${x.nombre.split(' ')[0]}! Te recuerdo que la cuota de diciembre de Rythmos (${D.fmt(D.CUOTA)}) vence el sábado 20. La podés pagar y subir el comprobante desde la app. ¡Gracias!`);
      let body;
      if (p.estado === 'revisar') body = `<img src="${D.imagen(s.sid)}" alt="Comprobante de ${esc(x.nombre)}" style="width:100%;max-height:340px;object-fit:contain;border-radius:12px;background:#fff">
        <span class="rx-sub">Subido el ${p.fecha} · ${p.medio} · cuota ${D.fmt(D.CUOTA)}</span>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><button class="rx-btn danger" data-act="rechazar">Rechazar</button><button class="rx-btn ok" data-act="aprobar">${icon('tick', 18, 3)}Aprobar</button></div>`;
      else if (p.estado === 'pendiente') body = `<span style="color:#C9D8F2">Todavía no subió comprobante de diciembre.</span>
        <a class="rx-btn terra block" href="${link}" target="_blank" rel="noopener">${icon('wa', 18)}Mandarle recordatorio por WhatsApp</a>
        <button class="rx-btn ghost block" data-act="efectivo">Me pagó en efectivo</button>`;
      else body = `<span style="color:#C9D8F2">Pagó el ${p.fecha} · ${p.medio}</span>${p.medio !== 'Efectivo' ? `<img src="${D.imagen(s.sid)}" alt="Comprobante" style="width:100%;max-height:300px;object-fit:contain;border-radius:12px;background:#fff">` : ''}`;
      return sheetWrap(`Pago de ${esc(x.nombre)}`, `
        <div class="rx-row"><span style="display:flex;align-items:center;gap:10px">${av(s.sid)}<span style="display:flex;flex-direction:column"><b style="font-size:17px">${x.nombre}</b><small style="color:#93A6C6">Cuota de diciembre</small></span></span>${pagoChip(s.sid)}</div>
        ${body}
        <button class="rx-link" data-act="cerrar" style="align-self:center">Cerrar</button>`);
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
          <div class="rx-meta" style="font-size:12.5px"><span><i class="rx-ldot" style="background:#5FD49A"></i>Pagaron ${k.pagado}</span><span><i class="rx-ldot" style="background:#F2C46B"></i>Para revisar ${k.revisar}</span><span><i class="rx-ldot" style="background:#FF8A7A"></i>Sin pagar ${k.pendiente}</span></div>
        </section>
        <div class="rx-filters">
          ${each([['todos', 'Todos', k.total], ['revisar', 'Para revisar', k.revisar], ['pendiente', 'Sin pagar', k.pendiente], ['pagado', 'Pagaron', k.pagado]], ([id, t, n]) => `<button class="${f === id ? 'on' : ''}" data-act="filtro" data-f="${id}">${t} <b>${n}</b></button>`)}
        </div>
        <div class="rx-list">${list.length ? each(list, (x) => `<button class="rx-li rx-libtn" data-act="abrir" data-id="${x.id}">
          ${av(x.id)}<div class="who"><b>${x.nombre}</b><small>${sub(x)}</small></div>${pagoChip(x.id)}${icon('chev', 18)}</button>`) : '<div class="rx-li"><span class="rx-sub">No hay nadie en esta lista.</span></div>'}</div>
        <p class="rx-sub" style="font-size:12px">Tocá a un socio para ver su comprobante, aprobarlo o mandarle un recordatorio.</p>
      `);
    }
  });

  /* ---------- CLASES DE PRUEBA ---------- */
  const EST = {
    nueva: ['terra', 'Nueva'], confirmada: ['mute', 'Confirmada'], vino: ['ok', 'Vino'], novino: ['bad', 'No vino'], socio: ['ok', 'Ya es socio'], baja: ['mute', 'No sigue']
  };
  const estChip = (p) => `<span class="rx-chip ${EST[p.estado][0]}">${EST[p.estado][1]}</span>`;
  const claseTxt = (cid) => { const c = D.clase(cid); return c ? `${D.corto(c.f)} · ${c.nombre} · ${c.hora} h` : '—'; };
  const linkForm = () => RX.base() + '#/prueba';
  const linkCuenta = (p) => RX.base() + '#/registro?p=' + p.id;
  const copiar = (txt) => { try { navigator.clipboard.writeText(txt); } catch (e) {} };

  RX.screen('admin/pruebas', {
    layout: 'adaptive',
    adminTab: 'pruebas',
    init: () => ({ sheet: null, pid: null, nNombre: '', nTel: '', nMail: '', nClase: '', cambio: '', err: '' }),
    actions: {
      filtro(s, el) { A.pfiltro = el.dataset.f; },
      compartir(s) { s.sheet = 'link'; },
      copiarForm() { copiar(linkForm()); RX.toast('Link copiado'); },
      nueva(s) { Object.assign(s, { sheet: 'nueva', err: '', nClase: (D.fechasPrueba()[0] || {}).id || '' }); },
      crear(s) {
        if (!s.nNombre.trim() || !s.nTel.trim() || !s.nClase) { s.err = 'Completá nombre, teléfono y día.'; return; }
        D.nuevaPrueba({ nombre: s.nNombre.trim(), tel: s.nTel.trim(), mail: s.nMail.trim(), clase: s.nClase, origen: 'admin', estado: 'confirmada' });
        Object.assign(s, { sheet: null, nNombre: '', nTel: '', nMail: '', err: '' });
        RX.toast('Clase de prueba anotada');
      },
      ver(s, el) { s.sheet = 'ver'; s.pid = el.dataset.id; s.cambio = ''; },
      cerrar(s) { s.sheet = null; s.err = ''; },
      confirmar(s) { const p = D.prueba(s.pid); window.open(wa(`¡Hola ${p.nombre.split(' ')[0]}! Soy Marki de Rythmos. Te confirmo tu clase de prueba: ${claseTxt(p.clase)} en ${D.clase(p.clase).lugarNombre} (${D.clase(p.clase).lugarLink}). ¡Te esperamos!`), '_blank'); D.estadoPrueba(p.id, 'confirmada'); },
      estado(s, el) { D.estadoPrueba(s.pid, el.dataset.v); if (el.dataset.v === 'baja') { s.sheet = null; RX.toast('Marcado como que no sigue'); } },
      cambiarDia(s) { if (!s.cambio) return; const p = D.prueba(s.pid); p.clase = s.cambio; p.estado = 'confirmada'; D.save(); s.cambio = ''; RX.toast('Día cambiado'); },
      aceptar(s) { D.aceptarSocio(s.pid); RX.toast('¡Nuevo socio! Ya aparece en Pagos y Asistencias'); },
      copiarCuenta(s) { copiar(linkCuenta(D.prueba(s.pid))); RX.toast('Link copiado'); }
    },
    overlay: (s) => {
      if (!s.sheet) return '';
      const err = s.err ? `<span style="color:#FF8A7A;font-size:13px">${s.err}</span>` : '';
      if (s.sheet === 'link') {
        const msg = `¡Hola! Para venir a una clase de prueba gratis de Rythmos, completá este formulario y elegí el día: ${linkForm()}`;
        return sheetWrap('Compartir formulario', `<span class="rx-kicker">Formulario de clase de prueba</span>
          <span class="rx-title">Compartí este link</span>
          <span style="color:#C9D8F2;font-size:14px">Quien quiera probar completa sus datos y elige el día (solo running Oeste o Este). Les aparece acá como <b>Nueva</b>.</span>
          <div class="rx-linkbox">${esc(linkForm())}</div>
          <a class="rx-btn terra block" href="${wa(msg)}" target="_blank" rel="noopener">${icon('wa', 18)}Compartir por WhatsApp</a>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button class="rx-btn ghost sm" data-act="copiarForm">${icon('copy', 15)}Copiar link</button><a class="rx-btn ghost sm" href="#/prueba">${icon('eye', 15)}Ver formulario</a></div>
          <span class="rx-sub" style="font-size:12.5px">Tip: ponelo en la bio de Instagram.</span>
          <button class="rx-link" data-act="cerrar" style="align-self:center">Cerrar</button>`);
      }
      if (s.sheet === 'nueva') {
        return sheetWrap('Anotar clase de prueba', `<span class="rx-kicker">Anotar clase de prueba</span>
          <label class="rx-label">Nombre y apellido<input class="rx-input" data-model="nNombre" value="${esc(s.nNombre)}" autocomplete="off"></label>
          <label class="rx-label">Teléfono (WhatsApp)<input class="rx-input" type="tel" data-model="nTel" value="${esc(s.nTel)}" placeholder="294 …"></label>
          <label class="rx-label">Email<input class="rx-input" type="email" data-model="nMail" value="${esc(s.nMail)}"></label>
          <label class="rx-label">Día que va a probar<select class="rx-input" data-model="nClase">${each(D.fechasPrueba(), (c) => `<option value="${c.id}" ${s.nClase === c.id ? 'selected' : ''}>${D.corto(c.f)} · ${c.nombre} · ${c.hora} h</option>`)}</select></label>
          ${err}
          <button class="rx-btn block" data-act="crear">Anotar</button>
          <button class="rx-link" data-act="cerrar" style="align-self:center">Cancelar</button>`);
      }
      const p = D.prueba(s.pid);
      const dato = (k, v) => v ? `<div class="rx-li" style="min-height:0;padding:10px 14px"><div class="who"><small>${k}</small><b style="font-weight:600">${esc(v)}</b></div></div>` : '';
      const nac = p.nacimiento ? p.nacimiento.split('-').reverse().join('/') : '';
      let acciones = '';
      if (p.estado === 'nueva') acciones = `<button class="rx-btn terra block" data-act="confirmar">${icon('wa', 18)}Confirmarle por WhatsApp</button>`;
      if (p.estado === 'confirmada') acciones = `<span class="rx-sub" style="font-size:13px">¿Vino a la clase?</span><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button class="rx-btn danger" data-act="estado" data-v="novino">No vino</button><button class="rx-btn ok" data-act="estado" data-v="vino">${icon('tick', 16, 3)}Vino</button></div>`;
      if (p.estado === 'vino') acciones = `<button class="rx-btn block" data-act="aceptar">${icon('userplus', 18)}Aceptar como socio</button><button class="rx-link" data-act="estado" data-v="baja" style="align-self:center">No sigue</button>`;
      if (p.estado === 'socio') {
        const msg = `¡Bienvenid@ a Rythmos, ${p.nombre.split(' ')[0]}! Ya sos socio/a. Creá tu cuenta en la app con este link: ${linkCuenta(p)}`;
        acciones = `<div class="rx-card" style="background:#071833;gap:10px"><b style="font-size:15px">Mandale el link para crear su cuenta</b><span class="rx-sub" style="font-size:13px">Con ese link elige su contraseña y ya puede reservar clases y pagar desde la app.</span>
          <div class="rx-linkbox">${esc(linkCuenta(p))}</div>
          <a class="rx-btn terra block" href="${wa(msg)}" target="_blank" rel="noopener">${icon('wa', 18)}Enviar por WhatsApp</a>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button class="rx-btn ghost sm" data-act="copiarCuenta">${icon('copy', 15)}Copiar link</button><a class="rx-btn ghost sm" href="#/registro?p=${p.id}">${icon('eye', 15)}Ver cómo lo ve</a></div></div>`;
      }
      const reprog = ['nueva', 'confirmada', 'novino'].includes(p.estado) ? `<div style="display:flex;gap:8px"><select class="rx-input" data-model="cambio" style="flex:1;min-width:0"><option value="">Cambiar día…</option>${each(D.fechasPrueba(), (c) => `<option value="${c.id}" ${s.cambio === c.id ? 'selected' : ''}>${D.corto(c.f)} · ${c.nombre}</option>`)}</select><button class="rx-btn ghost" data-act="cambiarDia">Cambiar</button></div>` : '';
      return sheetWrap(`Clase de prueba de ${esc(p.nombre)}`, `
        <div class="rx-row"><span style="display:flex;align-items:center;gap:10px">${avTxt(iniDe(p.nombre))}<span style="display:flex;flex-direction:column"><b style="font-size:17px">${esc(p.nombre)}</b><small style="color:#93A6C6">${p.origen === 'formulario' ? 'Llegó por el formulario' : 'Anotado por ustedes'} · ${esc(p.recibida)}</small></span></span>${estChip(p)}</div>
        <div class="rx-list">${dato('Día de prueba', claseTxt(p.clase))}${dato('Teléfono', p.tel)}${dato('Email', p.mail)}${dato('Fecha de nacimiento', nac)}${dato('Barrio', p.barrio)}${dato('Contacto de emergencia', p.emergencia)}${dato('Cómo viene corriendo', p.nivel)}${dato('Salud / lesiones', p.salud)}${dato('Cómo nos conoció', p.conocio)}</div>
        ${acciones}${reprog}
        <button class="rx-link" data-act="cerrar" style="align-self:center">Cerrar</button>`);
    },
    render: () => {
      const all = D.db.pruebas;
      const f = A.pfiltro || 'todas';
      const grupos = { todas: () => true, nuevas: (p) => p.estado === 'nueva', porvenir: (p) => p.estado === 'confirmada', vinieron: (p) => ['vino', 'novino'].includes(p.estado), socios: (p) => p.estado === 'socio' };
      const list = all.filter(grupos[f]);
      const n = (k) => all.filter(grupos[k]).length;
      return pad(`
        ${head('Clases de prueba', 'Clases de prueba', 'La primera es gratis · solo en running Oeste o Este', `<button class="rx-btn sm" data-act="nueva">${icon('plus', 16)}Anotar a alguien</button>`)}
        <section class="rx-card" style="background:linear-gradient(160deg,#1C3D70 0%,#0E2550 60%,#0A1C3C 100%);border-color:rgba(190,215,255,.22)">
          <div class="rx-row"><span class="rx-kicker">Formulario para compartir</span>${icon('share', 20)}</div>
          <span style="color:#C9D8F2;font-size:14px">Mandá el link a quien quiera probar: completa sus datos, elige el día y les aparece acá.</span>
          <button class="rx-btn block" data-act="compartir">${icon('share', 18)}Compartir link del formulario</button>
        </section>
        <div class="rx-filters">${each([['todas', 'Todas'], ['nuevas', 'Nuevas'], ['porvenir', 'Por venir'], ['vinieron', 'Ya vinieron'], ['socios', 'Socios']], ([id, t]) => `<button class="${f === id ? 'on' : ''}" data-act="filtro" data-f="${id}">${t} <b>${n(id)}</b></button>`)}</div>
        <div class="rx-list">${list.length ? each(list, (p) => `<button class="rx-li rx-libtn" data-act="ver" data-id="${p.id}">${avTxt(iniDe(p.nombre))}<div class="who"><b>${esc(p.nombre)}</b><small>${claseTxt(p.clase)}</small></div>${estChip(p)}${icon('chev', 18)}</button>`) : '<div class="rx-li"><span class="rx-sub">No hay nadie en esta lista.</span></div>'}</div>
        <p class="rx-sub" style="font-size:12px">Nueva → la confirmás por WhatsApp → vino → la aceptás como socio y le mandás el link para crear su cuenta.</p>
      `);
    }
  });
})();
