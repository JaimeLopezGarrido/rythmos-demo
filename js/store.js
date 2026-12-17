/* Datos de ejemplo compartidos entre la vista del socio y la del admin.
   Se guardan en este navegador (localStorage) para que lo que hace el socio aparezca en el panel. */
(function () {
  const KEY = 'rythmos-demo-v2';
  const YO = 'sl'; // Sofi Lagos: la socia con la que se prueba la demo
  const CUOTA = 30000;

  const SOCIOS = [
    ['sl', 'Sofi Lagos', 'Melipal', '5492944551823'],
    ['am', 'Agus Molina', 'Las Victorias', '5492944112233'],
    ['fp', 'Flor Paz', 'Barrio Jardín', '5492944223344'],
    ['fq', 'Fede Quiroga', 'Km 8', '5492944334455'],
    ['mh', 'Mica Herrera', 'Centro', '5492944445566'],
    ['jl', 'Juanchi Ledesma', 'Melipal', '5492944556677'],
    ['jf', 'Juli Ferrán', 'Centro', '5492944667788'],
    ['pr', 'Pato Ríos', 'Km 4', '5492944778899'],
    ['ta', 'Tomi Acuña', 'Belgrano', '5492944889900'],
    ['cd', 'Caro Díaz', 'Las Victorias', '5492944990011'],
    ['np', 'Nico Peralta', 'Km 5', '5492944101112'],
    ['eb', 'Emi Bustos', 'Centro', '5492944121314'],
    ['rc', 'Rocío Castro', 'Melipal', '5492944131415'],
    ['gm', 'Guille Moreno', 'Km 10', '5492944141516'],
    ['lb', 'Lu Benítez', 'Barrio Jardín', '5492944151617'],
    ['vs', 'Vale Sosa', 'Centro', '5492944161718'],
    ['mr', 'Maite Ruiz', 'Km 7', '5492944171819'],
    ['sv', 'Santi Vidal', 'Belgrano', '5492944181920']
  ].map(([id, nombre, barrio, tel]) => ({ id, nombre, barrio, tel, ini: nombre.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase() }));

  const ids = (str) => str.split(' ');

  function seed() {
    return {
      clases: [
        { id: 'c1', tipo: 'Running Este', dia: 'Lun 14', fecha: 'Lunes 14 de diciembre', hora: '18:30', lugar: 'este', dur: '1 h 30', cupo: 25, cuando: 'pasada',
          anotados: ids('am fp mh jl rc gm lb sv vs'), presentes: ids('am fp mh jl rc gm sv') },
        { id: 'c2', tipo: 'Running Oeste', dia: 'Mar 15', fecha: 'Martes 15 de diciembre', hora: '18:30', lugar: 'oeste', dur: '1 h 30', cupo: 25, cuando: 'pasada',
          anotados: ids('sl am fq jf pr ta cd np eb mr sv'), presentes: ids('sl am fq jf pr cd np mr sv') },
        { id: 'c3', tipo: 'Running Este', dia: 'Mié 16', fecha: 'Miércoles 16 de diciembre', hora: '18:30', lugar: 'este', dur: '1 h 30', cupo: 25, cuando: 'pasada',
          anotados: ids('sl fp mh jl rc gm lb vs'), presentes: ids('fp mh jl rc gm lb') },
        { id: 'c4', tipo: 'Running Oeste', dia: 'Jue 17', fecha: 'Hoy, jueves 17 de diciembre', hora: '18:30', lugar: 'oeste', dur: '1 h 30', cupo: 25, cuando: 'hoy',
          anotados: ids('am fq jf pr ta cd np eb rc mr sv gm jl'), presentes: [] },
        { id: 'c5', tipo: 'Fondo Cerro Otto', dia: 'Sáb 19', fecha: 'Sábado 19 de diciembre', hora: '08:30', lugar: 'oeste', dur: '2 h 30', cupo: 20, cuando: 'futura',
          anotados: ids('am fp fq mh jl jf pr ta cd np eb rc gm lb vs mr sv'), presentes: [] },
        { id: 'c6', tipo: 'Running Este', dia: 'Lun 21', fecha: 'Lunes 21 de diciembre', hora: '18:30', lugar: 'este', dur: '1 h 30', cupo: 25, cuando: 'futura',
          anotados: ids('sl fp mh jl rc lb vs gm'), presentes: [] },
        { id: 'c7', tipo: 'Pasadas y técnica', dia: 'Mar 22', fecha: 'Martes 22 de diciembre', hora: '18:30', lugar: 'oeste', dur: '1 h 15', cupo: 12, cuando: 'futura',
          anotados: ids('am fq jf pr ta cd np eb mr sv gm jl'), presentes: [] },
        { id: 'c8', tipo: 'Running Este', dia: 'Mié 23', fecha: 'Miércoles 23 de diciembre', hora: '18:30', lugar: 'este', dur: '1 h 30', cupo: 25, cuando: 'futura',
          anotados: ids('fp mh rc lb vs'), presentes: [] }
      ],
      // estado de la cuota de diciembre por socio: pagado | revisar | pendiente
      pagos: {
        sl: { estado: 'pendiente' },
        am: { estado: 'revisar', fecha: '15/12', comp: null, medio: 'Mercado Pago' },
        fp: { estado: 'revisar', fecha: '16/12', comp: null, medio: 'Transferencia' },
        jl: { estado: 'revisar', fecha: '16/12', comp: null, medio: 'Mercado Pago' },
        jf: { estado: 'pagado', fecha: '02/12', medio: 'Mercado Pago' },
        pr: { estado: 'pagado', fecha: '03/12', medio: 'Efectivo' },
        mh: { estado: 'pagado', fecha: '04/12', medio: 'Mercado Pago' },
        fq: { estado: 'pagado', fecha: '05/12', medio: 'Transferencia' },
        rc: { estado: 'pagado', fecha: '06/12', medio: 'Mercado Pago' },
        gm: { estado: 'pagado', fecha: '09/12', medio: 'Mercado Pago' },
        mr: { estado: 'pagado', fecha: '10/12', medio: 'Efectivo' },
        sv: { estado: 'pagado', fecha: '11/12', medio: 'Mercado Pago' },
        ta: { estado: 'pendiente' }, cd: { estado: 'pendiente' }, np: { estado: 'pendiente' },
        eb: { estado: 'pendiente' }, lb: { estado: 'pendiente' }, vs: { estado: 'pendiente' }
      },
      historial: [
        { mes: 'Noviembre 2026', fecha: '06/11', medio: 'Mercado Pago' },
        { mes: 'Octubre 2026', fecha: '08/10', medio: 'Mercado Pago' },
        { mes: 'Septiembre 2026', fecha: '05/09', medio: 'Transferencia' }
      ],
      nextId: 9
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
<text x="30" y="406" font-family="Arial" font-size="14" fill="#888">Operación</text><text x="330" y="406" font-family="Arial" font-size="15" fill="#111" text-anchor="end">${Math.floor(1e9 + (nombre.length * 7919 + fecha.charCodeAt(0) * 104729) % 9e9)}</text>
<text x="180" y="452" font-family="Arial" font-size="11" fill="#aaa" text-anchor="middle">Imagen de ejemplo para la demo</text>
</svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
  }

  const socio = (id) => SOCIOS.find((x) => x.id === id);
  const clase = (id) => db.clases.find((c) => c.id === id);
  const libres = (c) => Math.max(0, c.cupo - c.anotados.length);
  const fmt = (n) => '$ ' + n.toLocaleString('es-AR');

  window.RXDB = {
    YO, CUOTA, SOCIOS, socio, clase, libres, fmt,
    get db() { return db; },
    save,
    reset() { db = seed(); imgs = {}; save(); RX.resetAll(); },
    proximas: () => db.clases.filter((c) => c.cuando !== 'pasada'),
    pasadas: () => db.clases.filter((c) => c.cuando === 'pasada'),
    reservar(cid, sid) { const c = clase(cid); if (c && !c.anotados.includes(sid) && libres(c) > 0) { c.anotados.push(sid); save(); return true; } return false; },
    cancelar(cid, sid) { const c = clase(cid); if (c) { c.anotados = c.anotados.filter((x) => x !== sid); c.presentes = c.presentes.filter((x) => x !== sid); save(); } },
    togglePresente(cid, sid) { const c = clase(cid); if (!c) return; c.presentes = c.presentes.includes(sid) ? c.presentes.filter((x) => x !== sid) : c.presentes.concat(sid); save(); },
    cerrarAsistencia(cid) { const c = clase(cid); if (c) { c.cerrada = true; save(); } },
    nuevaClase(d) { const id = 'c' + (db.nextId++); db.clases.push(Object.assign({ id, anotados: [], presentes: [], cuando: 'futura', dur: '1 h 30' }, d)); save(); return id; },
    pago: (sid) => db.pagos[sid] || { estado: 'pendiente' },
    subirComprobante(sid, dataUrl, medio) { db.pagos[sid] = { estado: 'revisar', fecha: '17/12', medio: medio || 'Mercado Pago' }; if (dataUrl) imgs[sid] = dataUrl; save(); },
    aprobar(sid) { const p = db.pagos[sid] || {}; db.pagos[sid] = { estado: 'pagado', fecha: p.fecha || '17/12', medio: p.medio || 'Efectivo' }; save(); },
    rechazar(sid) { db.pagos[sid] = { estado: 'pendiente', rechazado: true }; delete imgs[sid]; save(); },
    imagen(sid) { const p = db.pagos[sid] || {}; return imgs[sid] || comprobante(socio(sid).nombre, p.fecha || '17/12', p.medio); },
    // Asistencia de un socio en clases ya tomadas
    asistencia(sid) {
      const tomadas = db.clases.filter((c) => c.cuando === 'pasada' || c.cerrada);
      const fue = tomadas.filter((c) => c.presentes.includes(sid)).length;
      const reservo = tomadas.filter((c) => c.anotados.includes(sid)).length;
      return { fue, reservo, tomadas };
    }
  };

  RX.badges = () => {
    const revisar = Object.values(db.pagos).filter((p) => p.estado === 'revisar').length;
    const yo = db.pagos[YO] || {};
    return { pagos: revisar || '', socio: { pagos: yo.estado === 'pendiente' ? '!' : '' } };
  };
})();
