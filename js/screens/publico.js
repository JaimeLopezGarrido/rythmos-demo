/* Páginas públicas: formulario de clase de prueba (#/prueba) y crear cuenta del socio nuevo (#/registro?p=id) */
(function () {
  const { IMG, icon, esc, each, logo } = RX;
  const D = window.RXDB;

  const NIVELES = ['Arranco de cero', 'Corro a veces', 'Corro seguido'];
  const OBLIG = ['nombre', 'tel', 'mail', 'nacimiento', 'emNombre', 'emTel'];
  const req = (s, k) => s.intento && OBLIG.includes(k) && !String(s[k] || '').trim() ? ' rx-bad' : '';

  RX.screen('prueba', {
    layout: 'phone',
    init: () => ({ nombre: '', tel: '', mail: '', nacimiento: '', barrio: '', emNombre: '', emTel: '', nivel: '', salud: '', clase: '', conocio: '', acepto: false, intento: false, enviado: null }),
    actions: {
      nivel(s, el) { s.nivel = el.dataset.v; },
      dia(s, el) { s.clase = el.dataset.id; },
      acepto(s) { s.acepto = !s.acepto; },
      enviar(s) {
        s.intento = true;
        const faltan = ['nombre', 'tel', 'mail', 'nacimiento', 'emNombre', 'emTel', 'nivel', 'clase'].filter((k) => !String(s[k] || '').trim());
        if (faltan.length || !s.acepto) { RX.later(() => { const b = document.querySelector('.rx-bad'); if (b) b.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 30); return; }
        D.nuevaPrueba({ nombre: s.nombre.trim(), tel: s.tel.trim(), mail: s.mail.trim(), nacimiento: s.nacimiento, barrio: s.barrio.trim(),
          emergencia: `${s.emNombre.trim()} · ${s.emTel.trim()}`, nivel: s.nivel, salud: s.salud.trim() || 'Nada', clase: s.clase, conocio: s.conocio.trim(), origen: 'formulario', estado: 'nueva' });
        s.enviado = s.clase;
        RX.later(() => { const sc = document.querySelector('.rx-scroll'); if (sc) sc.scrollTop = 0; window.scrollTo(0, 0); }, 10);
      },
      otra() { RX.reset('prueba'); }
    },
    render: (s) => {
      if (s.enviado) {
        const c = D.clase(s.enviado);
        return `<div class="rx-pad" style="min-height:100%;justify-content:center;text-align:center;align-items:center;gap:18px;padding-top:40px">
          ${logo(14)}
          <span style="width:84px;height:84px;border-radius:50%;background:#5FD49A;color:#04132A;display:flex;align-items:center;justify-content:center;margin-top:20px">${icon('tick', 46, 3)}</span>
          <h1 class="rx-h1">¡Listo, ${esc(s.nombre.split(' ')[0])}!</h1>
          <p style="margin:0;color:#C9D8F2;font-size:16px;max-width:30ch">Te esperamos el <b style="color:#fff">${D.largo(c.f).toLowerCase()}</b> a las <b style="color:#fff">${c.hora}</b> en <b style="color:#fff">${esc(c.lugarNombre)}</b>.</p>
          <a class="rx-btn ghost" href="${c.lugarLink}" target="_blank" rel="noopener">${icon('pin', 16)}Ver en Google Maps</a>
          <p class="rx-sub" style="max-width:32ch">Mati o Marki te escriben por WhatsApp para confirmarte. Traé agua y ropa cómoda.</p>
          <div class="rx-card" style="margin-top:20px;background:#071833;gap:8px;text-align:left;width:100%">
            <span class="rx-kicker" style="color:#D9774E">Solo en la demo</span>
            <span style="font-size:13.5px;color:#C9D8F2">Mirá cómo les llega este pedido a Mati y Marki:</span>
            <a class="rx-btn block" href="#/admin/pruebas">Ver en el panel de admin</a>
            <button class="rx-link" data-act="otra" style="align-self:center">Completar otro</button>
          </div>
        </div>`;
      }
      const field = (k, label, attrs) => `<label class="rx-label">${label}<input class="rx-input${req(s, k)}" data-model="${k}" value="${esc(s[k])}" ${attrs || ''}></label>`;
      const fechas = D.fechasPrueba();
      return `<div style="position:relative;overflow:hidden">
        <img src="${IMG.faunoTerra}" alt="" aria-hidden="true" style="position:absolute;right:-50px;top:40px;height:260px;width:auto;opacity:.14;pointer-events:none">
        <div class="rx-pad" style="position:relative">
          <div class="rx-top">${logo(13)}<span class="rx-chip mute">Bariloche</span></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-top:10px">
            <span class="rx-kicker">Clase de prueba gratis</span>
            <h1 class="rx-h1" style="font-size:32px">Vení a probar. La primera es gratis.</h1>
            <p style="margin:0;color:#C9D8F2">Una comunidad que corre junta, de todos los ritmos. Completá tus datos y elegí el día.</p>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            ${each(['oeste', 'este'], (z) => { const r = D.db.rutinas[z]; return `<div class="rx-card" style="padding:12px;gap:4px"><span class="rx-kicker" style="font-size:10px">${z === 'oeste' ? 'Oeste' : 'Este'}</span><b style="font-size:14px">${z === 'oeste' ? 'Mar y Jue' : 'Lun y Mié'} · ${r.hora}</b><a href="${r.lugarLink}" target="_blank" rel="noopener" style="font-size:12.5px;color:#F4E4D2;text-decoration:underline">${esc(r.lugarNombre)}</a></div>`; })}
          </div>

          <span class="rx-kicker" style="margin-top:8px">Tus datos</span>
          ${field('nombre', 'Nombre y apellido *', 'autocomplete="name"')}
          ${field('tel', 'WhatsApp *', 'type="tel" inputmode="tel" placeholder="294 …" autocomplete="tel"')}
          ${field('mail', 'Email *', 'type="email" autocomplete="email" placeholder="para crear tu cuenta si te sumás"')}
          ${field('nacimiento', 'Fecha de nacimiento *', 'type="date" max="2026-12-17"')}
          ${field('barrio', 'Barrio', 'placeholder="Ej: Melipal, Km 5"')}
          <span class="rx-sub" style="font-size:12.5px;margin-top:-6px">Si sos menor de 18, que lo complete un adulto responsable.</span>

          <span class="rx-kicker" style="margin-top:8px">Contacto de emergencia</span>
          ${field('emNombre', 'Nombre *', 'placeholder="Ej: Pablo (hermano)"')}
          ${field('emTel', 'Teléfono *', 'type="tel" inputmode="tel"')}

          <span class="rx-kicker" style="margin-top:8px">Cómo venís corriendo *</span>
          <div class="rx-seg${s.intento && !s.nivel ? ' rx-bad' : ''}" style="border-radius:16px">${each(NIVELES, (n) => `<button class="${s.nivel === n ? 'on' : ''}" data-act="nivel" data-v="${n}" style="border-radius:12px;font-size:12.5px;padding:0 6px">${n}</button>`)}</div>
          <label class="rx-label">¿Alguna lesión o tema de salud que debamos saber?<textarea class="rx-input" data-model="salud" rows="2" style="padding:12px 14px;min-height:64px">${esc(s.salud)}</textarea></label>

          <span class="rx-kicker" style="margin-top:8px">¿Qué día querés venir? *</span>
          <div style="display:flex;flex-direction:column;gap:8px" class="${s.intento && !s.clase ? 'rx-bad' : ''}">${each(fechas, (c) => `<button class="rx-opt ${s.clase === c.id ? 'on' : ''}" data-act="dia" data-id="${c.id}"><span class="rx-radio"></span><span style="display:flex;flex-direction:column;text-align:left;flex:1"><b>${D.largo(c.f)} · ${c.hora} h</b><small>${c.nombre} · ${esc(c.lugarNombre)}</small></span></button>`)}</div>

          ${field('conocio', '¿Cómo nos conociste?', 'placeholder="Instagram, un amigo…"')}
          <button class="rx-opt ${s.acepto ? 'on' : ''}${s.intento && !s.acepto ? ' rx-bad' : ''}" data-act="acepto" style="align-items:flex-start"><span class="rx-box">${s.acepto ? icon('tick', 14, 3) : ''}</span><span style="text-align:left;font-size:13px;color:#C9D8F2;font-weight:400">Acepto que Rythmos guarde estos datos para contactarme y, si me sumo, para crear mi ficha de socio. *</span></button>
          ${s.intento ? '<span style="color:#FF8A7A;font-size:13px">Faltan completar los campos marcados.</span>' : ''}
          <button class="rx-btn block" data-act="enviar" style="min-height:54px;font-size:16px">Quiero probar</button>
          <p class="rx-sub" style="font-size:12px;text-align:center">Mati o Marki te escriben por WhatsApp para confirmarte.</p>
        </div>
      </div>`;
    }
  });

  RX.screen('registro', {
    layout: 'phone',
    init: () => ({ pass: '', pass2: '', err: '', listo: false }),
    actions: {
      crear(s) {
        if (s.pass.length < 6) { s.err = 'La contraseña tiene que tener al menos 6 caracteres.'; return; }
        if (s.pass !== s.pass2) { s.err = 'Las contraseñas no coinciden.'; return; }
        s.err = ''; s.listo = true;
      }
    },
    render: (s) => {
      const p = D.prueba(RX.param('p') || '') || { nombre: 'Carla Méndez', mail: 'carlam@gmail.com' };
      const nombre = esc(p.nombre.split(' ')[0]);
      if (s.listo) return `<div class="rx-pad" style="text-align:center;align-items:center;gap:18px;padding-top:40px">
        ${logo(14)}
        <span style="width:84px;height:84px;border-radius:50%;background:#5FD49A;color:#04132A;display:flex;align-items:center;justify-content:center;margin-top:20px">${icon('tick', 46, 3)}</span>
        <h1 class="rx-h1">¡Cuenta creada!</h1>
        <p style="margin:0;color:#C9D8F2;max-width:30ch">Ya podés reservar clases y pagar la cuota desde la app.</p>
        <div class="rx-card" style="text-align:left;gap:8px;width:100%"><b>Instalala en tu celu</b><span class="rx-sub" style="font-size:13px">iPhone: abrí en Safari → Compartir → "Agregar a inicio".<br>Android: tocá "Instalar" cuando aparezca el aviso.</span></div>
        <a class="rx-btn block" href="#/clases">Entrar a la app</a>
        <span class="rx-sub" style="font-size:12px">En la demo vas a entrar como Sofi.</span>
      </div>`;
      return `<div class="rx-pad" style="gap:18px">
        <div class="rx-top">${logo(13)}</div>
        <div style="display:flex;flex-direction:column;gap:8px;margin-top:20px">
          <span class="rx-kicker">Te damos la bienvenida</span>
          <h1 class="rx-h1">¡Hola, ${nombre}! Ya sos parte de Rythmos.</h1>
          <p style="margin:0;color:#C9D8F2">Creá tu contraseña para entrar a la app. Es la única vez que te la pedimos: después queda la sesión abierta.</p>
        </div>
        <label class="rx-label">Tu email<input class="rx-input" value="${esc(p.mail)}" readonly style="opacity:.75"></label>
        <label class="rx-label">Contraseña<input class="rx-input" type="password" data-model="pass" value="${esc(s.pass)}" autocomplete="new-password" placeholder="Mínimo 6 caracteres"></label>
        <label class="rx-label">Repetí la contraseña<input class="rx-input" type="password" data-model="pass2" value="${esc(s.pass2)}" autocomplete="new-password"></label>
        ${s.err ? `<span style="color:#FF8A7A;font-size:13px">${s.err}</span>` : ''}
        <button class="rx-btn block" data-act="crear">Crear mi cuenta</button>
        <p class="rx-sub" style="font-size:12px;text-align:center">Este link es personal: te lo mandaron Mati o Marki.</p>
      </div>`;
    }
  });
})();
