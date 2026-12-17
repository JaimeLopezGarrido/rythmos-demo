/* Datos de ejemplo compartidos entre la vista del socio, el panel admin y el formulario público.
   Se guardan en este navegador (localStorage) para que lo que hace uno aparezca en el otro. */
(function () {
  const KEY = 'rythmos-demo-v3';
  const YO = 'sl'; // Sofi Lagos: la socia con la que se prueba la demo
  const CUOTA = 30000;
  const HOY = '2026-12-17';

  const BASE = [
    ['sl', 'Sofi Lagos', 'Melipal'], ['am', 'Agus Molina', 'Las Victorias'], ['fp', 'Flor Paz', 'Barrio Jardín'],
    ['fq', 'Fede Quiroga', 'Km 8'], ['mh', 'Mica Herrera', 'Centro'], ['jl', 'Juanchi Ledesma', 'Melipal'],
    ['jf', 'Juli Ferrán', 'Centro'], ['pr', 'Pato Ríos', 'Km 4'], ['ta', 'Tomi Acuña', 'Belgrano'],
    ['cd', 'Caro Díaz', 'Las Victorias'], ['np', 'Nico Peralta', 'Km 5'], ['eb', 'Emi Bustos', 'Centro'],
    ['rc', 'Rocío Castro', 'Melipal'], ['gm', 'Guille Moreno', 'Km 10'], ['lb', 'Lu Benítez', 'Barrio Jardín'],
    ['vs', 'Vale Sosa', 'Centro'], ['mr', 'Maite Ruiz', 'Km 7'], ['sv', 'Santi Vidal', 'Belgrano']
  ].map(([id, nombre, barrio]) => mk(id, nombre, barrio));
  function mk(id, nombre, barrio) { return { id, nombre, barrio, ini: nombre.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase() }; }

  // Fechas
  const DIAS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const DIAS_L = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const dt = (iso) => new Date(iso + 'T12:00:00');
  const iso = (d) => d.toISOString().slice(0, 10);
  const corto = (f) => { const d = dt(f); return `${DIAS[d.getDay()]} ${d.getDate()}`; };
  const largo = (f) => { const d = dt(f); const t = `${DIAS_L[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]}`; return f === HOY ? 'Hoy, ' + t : t.charAt(0).toUpperCase() + t.slice(1); };
  const cuando = (f) => (f < HOY ? 'pasada' : f === HOY ? 'hoy' : 'futura');

  const PUNTOS = {
    oeste: { nombre: 'Punto Oeste', link: 'https://maps.app.goo.gl/6qLAdXxPgapAZYhC6' },
    este: { nombre: 'Punto Este', link: 'https://maps.app.goo.gl/QDthVYmgKYo2cRmQ8' }
  };

  // Elige n socios "al azar" pero siempre los mismos (para que la demo sea estable)
  function pick(n, seed, sin) {
    const ids = BASE.map((x) => x.id).filter((id) => id !== YO && !(sin || []).includes(id));
    const out = []; let k = seed * 7 + 3;
    while (out.length < Math.min(n, ids.length)) { k = (k * 31 + 11) % 997; const id = ids[k % ids.length]; if (!out.includes(id)) out.push(id); }
    return out;
  }

  function seed() {
    const rutinas = {
      oeste: { dias: [2, 4], hora: '18:30', cupo: 25, lugarNombre: PUNTOS.oeste.nombre, lugarLink: PUNTOS.oeste.link },
      este: { dias: [1, 3], hora: '18:30', cupo: 25, lugarNombre: PUNTOS.este.nombre, lugarLink: PUNTOS.este.link }
    };
    const clases = [];
    const d = dt('2026-12-14');
    for (let i = 0; i < 21; i++) {
      const f = iso(d); const w = d.getDay();
      ['oeste', 'este'].forEach((z) => {
        const r = rutinas[z];
        if (r.dias.includes(w)) clases.push({ id: `${z}-${f}`, tipo: 'running', zona: z, nombre: `Running ${z === 'oeste' ? 'Oeste' : 'Este'}`, f, hora: r.hora, cupo: r.cupo, lugarNombre: r.lugarNombre, lugarLink: r.lugarLink, dur: '1 h 30', anotados: [], presentes: [] });
      });
      d.setDate(d.getDate() + 1);
    }
    const set = (id, anot, pres) => { const c = clases.find((x) => x.id === id); if (c) { c.anotados = anot; c.presentes = pres || []; } };
    set('este-2026-12-14', ['am', 'fp', 'mh', 'jl', 'rc', 'gm', 'lb', 'sv', 'vs'], ['am', 'fp', 'mh', 'jl', 'rc', 'gm', 'sv']);
    set('oeste-2026-12-15', ['sl', 'am', 'fq', 'jf', 'pr', 'ta', 'cd', 'np', 'eb', 'mr', 'sv'], ['sl', 'am', 'fq', 'jf', 'pr', 'cd', 'np', 'mr', 'sv']);
    set('este-2026-12-16', ['sl', 'fp', 'mh', 'jl', 'rc', 'gm', 'lb', 'vs'], ['fp', 'mh', 'jl', 'rc', 'gm', 'lb']);
    set('oeste-2026-12-17', ['am', 'fq', 'jf', 'pr', 'ta', 'cd', 'np', 'eb', 'rc', 'mr', 'sv', 'gm', 'jl']);
    set('este-2026-12-21', ['sl'].concat(pick(7, 1)));
    set('oeste-2026-12-22', pick(10, 2));
    set('este-2026-12-23', pick(5, 3));
    set('oeste-2026-12-24', pick(3, 4));
    set('este-2026-12-28', pick(2, 5));
    clases.push({ id: 'fondo-1', tipo: 'fondo', zona: null, nombre: 'Fondo Cerro Otto', f: '2026-12-19', hora: '08:30', cupo: 20,
      km: 16, desnivel: 650, tiempo: '2 h 30', llevar: 'Agua (1 litro), algo dulce y rompevientos. Zapatillas de trail si tenés.',
      lugarNombre: 'Base del Teleférico Cerro Otto', lugarLink: 'https://www.google.com/maps/search/?api=1&query=Telef%C3%A9rico+Cerro+Otto+Bariloche',
      anotados: pick(17, 6), presentes: [] });
    return {
      rutinas, clases,
      extra: [], // socios nuevos (aceptados desde clase de prueba)
      pagos: {
        sl: { estado: 'pendiente' },
        am: { estado: 'revisar', fecha: '15/12', medio: 'Mercado Pago' },
        fp: { estado: 'revisar', fecha: '16/12', medio: 'Transferencia' },
        jl: { estado: 'revisar', fecha: '16/12', medio: 'Mercado Pago' },
        jf: { estado: 'pagado', fecha: '02/12', medio: 'Mercado Pago' }, pr: { estado: 'pagado', fecha: '03/12', medio: 'Efectivo' },
        mh: { estado: 'pagado', fecha: '04/12', medio: 'Mercado Pago' }, fq: { estado: 'pagado', fecha: '05/12', medio: 'Transferencia' },
        rc: { estado: 'pagado', fecha: '06/12', medio: 'Mercado Pago' }, gm: { estado: 'pagado', fecha: '09/12', medio: 'Mercado Pago' },
        mr: { estado: 'pagado', fecha: '10/12', medio: 'Efectivo' }, sv: { estado: 'pagado', fecha: '11/12', medio: 'Mercado Pago' }
      },
      historial: [
        { mes: 'Noviembre 2026', fecha: '06/11', medio: 'Mercado Pago' },
        { mes: 'Octubre 2026', fecha: '08/10', medio: 'Mercado Pago' },
        { mes: 'Septiembre 2026', fecha: '05/09', medio: 'Transferencia' }
      ],
      // clases de prueba: nueva (llegó por el formulario) → confirmada → vino / no vino → socio
      pruebas: [
        { id: 'p1', nombre: 'Lucía Gómez', tel: '294 455 1290', mail: 'lucia.gomez@gmail.com', clase: 'este-2026-12-21', estado: 'nueva', origen: 'formulario', recibida: 'hoy 10:42',
          nacimiento: '1994-03-11', barrio: 'Melipal', emergencia: 'Pablo Gómez · 294 412 7731', nivel: 'Corro a veces', salud: 'Nada', conocio: 'Instagram' },
        { id: 'p2', nombre: 'Martín Sosa', tel: '294 433 8812', mail: 'martinsosa@hotmail.com', clase: 'oeste-2026-12-17', estado: 'confirmada', origen: 'admin', recibida: 'ayer' },
        { id: 'p3', nombre: 'Carla Méndez', tel: '294 421 5567', mail: 'carlam@gmail.com', clase: 'oeste-2026-12-15', estado: 'vino', origen: 'formulario', recibida: '12/12',
          nacimiento: '1989-08-02', barrio: 'Km 5', emergencia: 'Sergio Méndez · 294 455 0098', nivel: 'Corro seguido', salud: 'Esguince de tobillo en 2025, ya recuperado', conocio: 'Una amiga del club' }
      ],
      nextId: 10
    };
  }

  let db;
  try { db = JSON.parse(localStorage.getItem(KEY)) || seed(); } catch (e) { db = seed(); }
  let imgs = {}; // comprobantes subidos (solo en memoria)
  function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {} }

  // Comprobante de ejemplo (imagen generada, sin marcas de terceros)
  function comprobante(nombre, fecha, medio) {
    const s = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="480" viewBox="0 0 360 480">
<rect width="360" height="480" rx="18" fill="#ffffff"/>
<circle cx="180" cy="74" r="30" fill="#E6F6EE"/><path d="M166 74l10 10 20-20" stroke="#1F9D61" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<text x="180" y="140" font-family="Arial" font-size="17" fill="#555" text-anchor="middle">Comprobante de ${medio === 'Transferencia' ? 'transferencia' : 'pago'}</text>
<text x="180" y="190" font-family="Arial" font-size="38" font-weight="700" fill="#111" text-anchor="middle">$ ${CUOTA.toLocaleString('es-AR')}</text>
<line x1="30" y1="225" x2="330" y2="225" stroke="#eee" stroke-width="2"/>
<text x="30" y="262" font-family="Arial" font-size="14" fill="#888">De</text><text x="330" y="262" font-family="Arial" font-size="15" fill="#111" text-anchor="end">${nombre}</text>
<text x="30" y="298" font-family="Arial" font-size="14" fill="#888">Para</text><text x="330" y="298" font-family="Arial" font-size="15" fill="#111" text-anchor="end">Rythmos Club</text>
<text x="30" y="334" font-family="Arial" font-size="14" fill="#888">Concepto</text><text x="330" y="334" font-family="Arial" font-size="15" fill="#111" text-anchor="end">Cuota diciembre</text>
<text x="30" y="370" font-family="Arial" font-size="14" fill="#888">Fecha</text><text x="330" y="370" font-family="Arial" font-size="15" fill="#111" text-anchor="end">${fecha}/2026</text>
<text x="180" y="452" font-family="Arial" font-size="11" fill="#aaa" text-anchor="middle">Imagen de ejemplo para la demo</text>
</svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
  }

  const all = () => BASE.concat(db.extra || []);
  const socio = (id) => all().find((x) => x.id === id) || mk(id, 'Socio', '');
  const clase = (id) => db.clases.find((c) => c.id === id);
  const libres = (c) => Math.max(0, c.cupo - c.anotados.length - pruebasDe(c.id).length);
  const fmt = (n) => '$ ' + n.toLocaleString('es-AR');
  const ordenadas = () => db.clases.slice().sort((a, b) => (a.f + a.hora).localeCompare(b.f + b.hora));
  const pruebasDe = (cid) => db.pruebas.filter((p) => p.clase === cid && ['nueva', 'confirmada', 'vino', 'novino'].includes(p.estado));
  const tomada = (c) => cuando(c.f) === 'pasada' || c.cerrada;

  window.RXDB = {
    YO, CUOTA, HOY, PUNTOS,
    get SOCIOS() { return all(); },
    get db() { return db; },
    socio, clase, libres, fmt, corto, largo, cuando, tomada, pruebasDe, save,
    reset() { db = seed(); imgs = {}; save(); RX.resetAll(); },
    proximas: () => ordenadas().filter((c) => cuando(c.f) !== 'pasada'),
    pasadas: () => ordenadas().filter((c) => cuando(c.f) === 'pasada'),
    tomadas: () => ordenadas().filter(tomada),
    running: (z) => ordenadas().filter((c) => c.zona === z && cuando(c.f) !== 'pasada'),
    fondos: () => ordenadas().filter((c) => c.tipo === 'fondo' && cuando(c.f) !== 'pasada'),
    // Fechas para clase de prueba: solo running Oeste y Este, próximos 10 días
    fechasPrueba: () => ordenadas().filter((c) => c.tipo === 'running' && cuando(c.f) !== 'pasada').slice(0, 6),
    reservar(cid, sid) { const c = clase(cid); if (c && !c.anotados.includes(sid) && libres(c) > 0) { c.anotados.push(sid); save(); return true; } return false; },
    cancelar(cid, sid) { const c = clase(cid); if (c) { c.anotados = c.anotados.filter((x) => x !== sid); c.presentes = c.presentes.filter((x) => x !== sid); save(); } },
    togglePresente(cid, sid) { const c = clase(cid); if (!c) return; c.presentes = c.presentes.includes(sid) ? c.presentes.filter((x) => x !== sid) : c.presentes.concat(sid); save(); },
    cerrarAsistencia(cid) { const c = clase(cid); if (c) { c.cerrada = true; save(); } },
    // Cambiar horario o lugar del running: solo una fecha o todas las que siguen
    cambiar(cid, campos, todas) {
      const c = clase(cid); if (!c) return;
      const targets = todas ? db.clases.filter((x) => x.zona === c.zona && x.f >= c.f) : [c];
      targets.forEach((x) => Object.assign(x, campos));
      if (todas && c.zona) Object.assign(db.rutinas[c.zona], campos);
      save();
    },
    nuevoFondo(d) { const id = 'fondo-' + (db.nextId++); db.clases.push(Object.assign({ id, tipo: 'fondo', zona: null, anotados: [], presentes: [], cupo: 30 }, d)); save(); return id; },
    pago: (sid) => db.pagos[sid] || { estado: 'pendiente' },
    subirComprobante(sid, dataUrl, medio) { db.pagos[sid] = { estado: 'revisar', fecha: '17/12', medio: medio || 'Mercado Pago' }; if (dataUrl) imgs[sid] = dataUrl; save(); },
    aprobar(sid) { const p = db.pagos[sid] || {}; db.pagos[sid] = { estado: 'pagado', fecha: p.fecha || '17/12', medio: p.medio || 'Efectivo' }; save(); },
    rechazar(sid) { db.pagos[sid] = { estado: 'pendiente', rechazado: true }; delete imgs[sid]; save(); },
    imagen(sid) { const p = db.pagos[sid] || {}; return imgs[sid] || comprobante(socio(sid).nombre, p.fecha || '17/12', p.medio); },
    asistencia(sid) {
      const tom = ordenadas().filter(tomada);
      return { fue: tom.filter((c) => c.presentes.includes(sid)).length, reservo: tom.filter((c) => c.anotados.includes(sid)).length };
    },
    // Clases de prueba
    prueba: (id) => db.pruebas.find((p) => p.id === id),
    nuevaPrueba(d) { const id = 'p' + (db.nextId++); db.pruebas.unshift(Object.assign({ id, estado: 'nueva', recibida: 'recién' }, d)); save(); return id; },
    estadoPrueba(id, estado) { const p = db.pruebas.find((x) => x.id === id); if (p) { p.estado = estado; save(); } },
    aceptarSocio(id) {
      const p = db.pruebas.find((x) => x.id === id); if (!p) return;
      const sid = 'n' + (db.nextId++);
      db.extra.push(mk(sid, p.nombre, p.barrio || ''));
      p.estado = 'socio'; p.socio = sid; save(); return sid;
    }
  };

  RX.badges = () => {
    const revisar = all().filter((x) => (db.pagos[x.id] || {}).estado === 'revisar').length;
    const nuevas = db.pruebas.filter((p) => p.estado === 'nueva').length;
    const yo = db.pagos[YO] || { estado: 'pendiente' };
    return { pagos: revisar || '', pruebas: nuevas || '', socio: { pagos: yo.estado === 'pendiente' ? '!' : '' } };
  };
})();
