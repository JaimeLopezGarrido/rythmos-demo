/* Ingreso (login), instalar en el celu y clase de prueba (pública) */
(function () {
  const { IMG, MAPS, C, icon, esc, each, logo } = RX;

  const ROOT = "box-sizing: border-box; position: relative; overflow: hidden; min-height: 100%; display: flex; flex-direction: column; background: #04132A; color: #EEF3FB; font-family: 'Archivo', system-ui, sans-serif; font-size: 15px; line-height: 1.4";
  const LABEL = 'font-size: 11px; letter-spacing: .28em; text-transform: uppercase; font-stretch: 125%; color: #E8D3BC; font-weight: 600';
  const INPUT = 'height: 48px; box-sizing: border-box; border-radius: 12px; border: 1px solid rgba(190,215,255,.3); background: #04132A; color: #EEF3FB; font-family: inherit; font-size: 16px; padding: 0 14px';
  const CTA = 'background: #F4E4D2; color: #04132A; font-family: inherit; font-weight: 800; font-stretch: 115%; font-size: 15px; letter-spacing: .04em; border: 0; border-radius: 999px; min-height: 48px; cursor: pointer';
  const CTA_LINK = 'background: #F4E4D2; color: #04132A; font-weight: 800; font-stretch: 115%; font-size: 15px; letter-spacing: .04em; border-radius: 999px; min-height: 48px; box-sizing: border-box; display: flex; align-items: center; justify-content: center';
  const BELL = '<path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z"></path><path d="M10 20a2 2 0 0 0 4 0"></path>';

  /* ---------- LOGIN ---------- */
  RX.screen('login', {
    layout: 'phone',
    init: () => ({ step: 'email', forgot: false, resent: false, email: 'sofi.lagos@gmail.com', pwEmail: 'sofi.lagos@gmail.com' }),
    render: (s) => {
      const accent = C.accent;
      const step = s.step;
      const forgot = s.forgot;
      const copy = {
        email: ['Volviste. Las zapatillas también.', 'Poné tu email y te mandamos un código para entrar.'],
        code: ['Mirá el mail. Te esperamos acá.', forgot ? 'Con este código cambiás la contraseña. Pasa en las mejores familias.' : 'Copiá los 6 números. Son tuyos, no los compartas.'],
        create: [forgot ? 'Contraseña nueva, vida nueva.' : 'Última vuelta: tu contraseña.', forgot ? 'Elegí una que no olvides antes del próximo fondo.' : 'Solo la primera vez. Después la sesión queda abierta.'],
        pass: ['De vuelta al ritmo.', 'Entrá con tu email y contraseña de siempre.']
      }[step];
      const tabs = [['email', '1', 'Email'], ['code', '2', 'Código'], ['create', '3', 'Contraseña']].map(([key, n, label]) => {
        const on = key === step;
        return { key, n, label, selected: on ? 'true' : 'false', bg: on ? '#EEF3FB' : 'rgba(11,29,61,.8)', color: on ? '#04132A' : '#C9D8F2', border: on ? '#EEF3FB' : 'rgba(150,180,230,.22)' };
      });
      const digits = ['4', '8', '2', '9', '1', ''].map((v, i) => ({ id: 'd' + (i + 1), aria: 'Dígito ' + (i + 1), val: v, border: i === 5 ? accent : 'rgba(190,215,255,.3)' }));
      const createLabel = forgot ? 'Contraseña nueva' : 'Creá tu contraseña';
      const resendLabel = s.resent ? 'Reenviado' : 'Reenviar código';

      return `
<div style="${ROOT}">
  <div aria-hidden="true" style="position: absolute; left: -80px; right: -80px; top: -260px; height: 520px; border-radius: 50%; background: radial-gradient(closest-side, rgba(28,61,112,.7), rgba(4,19,42,0))"></div>

  <div style="position: relative; padding: 16px 20px 0; display: flex; flex-direction: column; gap: 16px">

    <div style="display: flex; align-items: center; justify-content: space-between; height: 40px">
      ${logo(13)}
      <span style="${LABEL}">Ingreso</span>
    </div>

    <div role="tablist" aria-label="Pasos del ingreso" style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px">
      ${each(tabs, (tab) => `
        <button type="button" role="tab" aria-selected="${tab.selected}" data-act="go" data-step="${tab.key}" style="min-height: 36px; border-radius: 999px; border: 1px solid ${tab.border}; background: ${tab.bg}; color: ${tab.color}; font-family: inherit; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center; gap: 6px; cursor: pointer">
          <span style="font-variant-numeric: tabular-nums">${tab.n}</span>${tab.label}
        </button>`)}
    </div>

    <div style="display: flex; flex-direction: column; gap: 6px">
      <h1 style="margin: 0; font-size: 30px; line-height: 1.05; font-weight: 800; font-stretch: 125%; letter-spacing: -0.01em">${copy[0]}</h1>
      <p style="margin: 0; color: #C9D8F2; font-size: 14.5px">${copy[1]}</p>
    </div>

    <div style="border-radius: 20px; padding: 18px; background: linear-gradient(160deg, #1C3D70 0%, #0E2550 55%, #0A1C3C 100%); border: 1px solid rgba(190,215,255,.22); display: flex; flex-direction: column; gap: 14px">

      ${step === 'email' ? `
        <div style="display: flex; flex-direction: column; gap: 14px">
          <div style="display: flex; flex-direction: column; gap: 6px">
            <label for="login-email" style="${LABEL}">Tu email</label>
            <input id="login-email" type="email" autocomplete="email" placeholder="vos@mail.com" value="${esc(s.email)}" data-model="email" style="${INPUT}">
          </div>
          <button type="button" data-act="toCode" style="${CTA}">MANDARME EL CÓDIGO</button>
          <span style="font-size: 12.5px; color: #93A6C6">Te llega un código de 6 números. Sin links raros.</span>
        </div>` : ''}

      ${step === 'code' ? `
        <div style="display: flex; flex-direction: column; gap: 14px">
          <div style="display: flex; flex-direction: column; gap: 8px">
            <label for="d1" style="${LABEL}">Código de 6 dígitos</label>
            <div style="display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 8px">
              ${each(digits, (d) => `
                <input id="${d.id}" aria-label="${d.aria}" inputmode="numeric" maxlength="1" value="${d.val}" style="height: 52px; width: 100%; box-sizing: border-box; border-radius: 12px; border: 1px solid ${d.border}; background: #04132A; color: #FFFFFF; font-family: inherit; font-size: 22px; font-weight: 800; text-align: center; font-variant-numeric: tabular-nums">`)}
            </div>
          </div>
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px">
            <span style="font-size: 13px; color: #C9D8F2">Te lo mandamos a sofi@…</span>
            <button type="button" data-act="resend" style="background: none; border: 0; padding: 8px 0; min-height: 44px; font-family: inherit; font-size: 13px; font-weight: 700; color: ${accent}; cursor: pointer">${resendLabel}</button>
          </div>
          <button type="button" data-act="toCreate" style="${CTA}">VERIFICAR</button>
          <span style="font-size: 12.5px; color: #93A6C6">¿No llega? Mirá en spam o promociones. Vence en 10 min.</span>
        </div>` : ''}

      ${step === 'create' ? `
        <div style="display: flex; flex-direction: column; gap: 12px">
          <div style="display: flex; flex-direction: column; gap: 6px">
            <label for="pw-new" style="${LABEL}">${createLabel}</label>
            <input id="pw-new" type="password" autocomplete="new-password" value="ritmo2026" style="${INPUT}">
          </div>
          <div style="display: flex; flex-direction: column; gap: 6px">
            <label for="pw-rep" style="${LABEL}">Repetila</label>
            <input id="pw-rep" type="password" autocomplete="new-password" value="ritmo2026" style="${INPUT}">
          </div>
          <div style="display: flex; align-items: center; gap: 8px; font-size: 12.5px; color: #5FD49A">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5 10 17 19 7"></path></svg>
            8 o más caracteres · coinciden
          </div>
          <a href="#/instalar" style="${CTA_LINK}">GUARDAR Y ENTRAR</a>
        </div>` : ''}

      ${step === 'pass' ? `
        <div style="display: flex; flex-direction: column; gap: 12px">
          <div style="display: flex; flex-direction: column; gap: 6px">
            <label for="pw-email" style="${LABEL}">Email</label>
            <input id="pw-email" type="email" autocomplete="email" value="${esc(s.pwEmail)}" data-model="pwEmail" style="${INPUT}">
          </div>
          <div style="display: flex; flex-direction: column; gap: 6px">
            <label for="pw-cur" style="${LABEL}">Contraseña</label>
            <input id="pw-cur" type="password" autocomplete="current-password" value="ritmo2026" style="${INPUT}">
          </div>
          <a href="#/inicio" style="${CTA_LINK}">ENTRAR</a>
        </div>` : ''}
    </div>

    <div style="display: flex; flex-direction: column; gap: 2px; align-items: flex-start">
      <button type="button" data-act="toPass" style="background: none; border: 0; padding: 0; min-height: 40px; font-family: inherit; font-size: 14px; color: #C9D8F2; text-align: left; cursor: pointer">¿Ya tenés contraseña? <span style="color: ${accent}; font-weight: 700">Entrá con email y contraseña</span></button>
      <button type="button" data-act="forgot" style="background: none; border: 0; padding: 0; min-height: 40px; font-family: inherit; font-size: 14px; font-weight: 700; color: ${accent}; cursor: pointer">Me olvidé la contraseña</button>
    </div>
  </div>

  <div style="position: relative; margin-top: auto; padding: 24px 20px 24px; display: flex; gap: 10px; align-items: flex-start; font-size: 12px; color: #93A6C6; line-height: 1.45">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none; margin-top: 1px"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path></svg>
    <span>App privada del club. Tu email se usa solo para entrar y avisarte de salidas. Nada de spam, palabra de corredor.</span>
  </div>
</div>`;
    },
    actions: {
      go(s, el) { s.step = el.dataset.step; s.resent = false; },
      toCode(s) { s.step = 'code'; },
      toCreate(s) { s.step = 'create'; },
      toPass(s) { s.step = 'pass'; s.forgot = false; },
      forgot(s) { s.step = 'code'; s.forgot = true; s.resent = false; },
      resend(s) { s.resent = true; }
    }
  });

  /* ---------- INSTALAR ---------- */
  const paso = (n, ilus, titulo, texto) => `
      <li style="border-radius: 16px; padding: 12px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); display: flex; align-items: center; gap: 14px">
        <div style="width: 64px; height: 64px; flex: none; border-radius: 12px; background: #04132A; display: flex; align-items: center; justify-content: center">
          <svg width="56" height="56" viewBox="0 0 56 56" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ilus}</svg>
        </div>
        <div style="display: flex; flex-direction: column; gap: 2px">
          <span style="font-size: 11px; letter-spacing: .28em; text-transform: uppercase; font-stretch: 125%; color: ${C.accent}; font-weight: 600">Paso ${n}</span>
          <span style="font-weight: 700">${titulo}</span>
          <span style="font-size: 13px; color: #93A6C6">${texto}</span>
        </div>
      </li>`;

  RX.screen('instalar', {
    layout: 'phone',
    init: () => ({ avisos: false }),
    render: (s) => {
      const accent = C.accent;
      const a = accent;
      return `
<div style="${ROOT}">
  <div style="padding: 16px 20px 0; display: flex; flex-direction: column; gap: 16px">
    <div style="display: flex; align-items: center; justify-content: space-between; height: 40px">
      ${logo(13)}
      <span style="${LABEL}">Último paso</span>
    </div>
    <div style="display: flex; flex-direction: column; gap: 6px">
      <h1 style="margin: 0; font-size: 30px; line-height: 1.05; font-weight: 800; font-stretch: 125%; letter-spacing: -0.01em">Instalala en el celu</h1>
      <p style="margin: 0; color: #C9D8F2; font-size: 14.5px">Treinta segundos en iPhone. Menos que atarte las zapatillas.</p>
    </div>
    <ol style="margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 10px">
      ${paso(1, `
            <rect x="14" y="3" width="28" height="50" rx="5" stroke="#93A6C6" stroke-width="1.6"></rect>
            <path d="M18 10h20" stroke="rgba(150,180,230,.35)" stroke-width="3"></path>
            <path d="M18 17h14M18 22h18M18 27h10" stroke="rgba(150,180,230,.22)" stroke-width="2"></path>
            <path d="M14 40h28" stroke="#93A6C6" stroke-width="1.2"></path>
            <circle cx="28" cy="46" r="5.5" stroke="${a}" stroke-width="1.6"></circle>
            <path d="M28 48.5v-5M25.8 45 28 42.8 30.2 45" stroke="${a}" stroke-width="1.6"></path>`,
        'Abrí este link en Safari', 'Tocá el botón Compartir, el cuadrado con la flecha para arriba.')}
      ${paso(2, `
            <rect x="14" y="3" width="28" height="50" rx="5" stroke="#93A6C6" stroke-width="1.6"></rect>
            <path d="M15 22h26" stroke="#93A6C6" stroke-width="1.2"></path>
            <path d="M19 29h12M19 45h10" stroke="rgba(150,180,230,.3)" stroke-width="2"></path>
            <rect x="16.5" y="33" width="23" height="8" rx="2.5" stroke="${a}" stroke-width="1.4"></rect>
            <rect x="32" y="34.8" width="4.4" height="4.4" rx="1" stroke="${a}" stroke-width="1.1"></rect>
            <path d="M34.2 35.8v2.4M33 37h2.4M19.5 37h9" stroke="${a}" stroke-width="1.1"></path>`,
        '“Agregar a inicio”', 'Bajá un poco en el menú, está ahí. Después tocá Agregar.')}
      ${paso(3, `
            <rect x="14" y="3" width="28" height="50" rx="5" stroke="#93A6C6" stroke-width="1.6"></rect>
            <rect x="18" y="9" width="8" height="8" rx="2" stroke="rgba(150,180,230,.3)" stroke-width="1.3"></rect>
            <rect x="30" y="9" width="8" height="8" rx="2" stroke="rgba(150,180,230,.3)" stroke-width="1.3"></rect>
            <rect x="18" y="21" width="8" height="8" rx="2" stroke="rgba(150,180,230,.3)" stroke-width="1.3"></rect>
            <rect x="29" y="20" width="10" height="10" rx="2.6" fill="#1C3D70" stroke="${a}" stroke-width="1.5"></rect>
            <path d="M32 27.5v-5h2.4a1.6 1.6 0 0 1 0 3.2H32M34.3 25.7l1.8 1.8" stroke="#FFFFFF" stroke-width="1.1"></path>
            <path d="M24 45h8" stroke="#93A6C6" stroke-width="1.6"></path>`,
        'Abrí Rythmos desde el ícono', 'Desde ahí, no desde Safari. Así te llegan los avisos.')}
    </ol>
    <div style="display: flex; align-items: center; gap: 10px; font-size: 13px; color: #C9D8F2">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none"><rect x="6" y="2" width="12" height="20" rx="2.5"></rect><path d="M11 18h2"></path></svg>
      <span>En Android te aparece el aviso solo. Tocá “Instalar” y listo.</span>
    </div>
    <div style="border-radius: 20px; padding: 16px; background: linear-gradient(160deg, #1C3D70 0%, #0E2550 55%, #0A1C3C 100%); border: 1px solid rgba(190,215,255,.22); display: flex; gap: 12px; align-items: flex-start">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none; margin-top: 1px">${BELL}</svg>
      <div style="display: flex; flex-direction: column; gap: 4px">
        <span style="font-weight: 700">¿Para qué los avisos?</span>
        <span style="font-size: 13px; color: #C9D8F2">Te avisamos cuando abre un fondo o una cena, o si cambia el punto de encuentro. Pocos y útiles.</span>
      </div>
    </div>
  </div>
  <div style="position: sticky; bottom: 0; margin-top: auto; padding: 16px 20px 20px; background: linear-gradient(180deg, rgba(4,19,42,0), #04132A 30%); display: flex; flex-direction: column; gap: 6px">
    ${!s.avisos ? `
      <button type="button" data-act="activate" style="background: #F4E4D2; color: #04132A; font-family: inherit; font-weight: 800; font-stretch: 115%; font-size: 15px; letter-spacing: .04em; border: 0; border-radius: 999px; min-height: 52px; display: flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${BELL}</svg>
        ACTIVAR AVISOS
      </button>
      <a href="#/inicio" style="min-height: 44px; display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: 600; color: #C9D8F2">Ahora no</a>` : `
      <div role="status" style="min-height: 52px; border-radius: 999px; border: 1px solid rgba(95,212,154,.5); background: rgba(95,212,154,.1); color: #5FD49A; display: flex; align-items: center; justify-content: center; gap: 8px; font-weight: 700; font-size: 14.5px">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5 10 17 19 7"></path></svg>
        Avisos activados. Ya estás en ritmo.
      </div>
      <a href="#/inicio" style="min-height: 44px; display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: 700; color: ${accent}">Ir al inicio</a>`}
  </div>
</div>`;
    },
    actions: {
      activate(s) { s.avisos = true; }
    }
  });

  /* ---------- CLASE DE PRUEBA (pública) ---------- */
  const ZONAS = [['oeste', 'Oeste'], ['este', 'Este'], ['igual', 'Me da igual']];
  const CP_INPUT = 'height: 46px; box-sizing: border-box; border-radius: 12px; border: 1px solid rgba(190,215,255,.3); background: #0B1D3D; color: #EEF3FB; font-family: inherit; font-size: 16px; padding: 0 14px';
  const CP_LABEL = 'font-size: 11px; letter-spacing: .28em; text-transform: uppercase; font-stretch: 125%; color: #E8D3BC; font-weight: 600';

  RX.screen('prueba', {
    layout: 'phone',
    init: () => ({ zona: 'igual', sent: false, nombre: '', tel: '' }),
    render: (s) => {
      const accent = C.accent;
      const zonas = ZONAS.map(([key, label]) => {
        const on = key === s.zona;
        return { key, label, pressed: on ? 'true' : 'false', bg: on ? '#EEF3FB' : 'transparent', color: on ? '#04132A' : '#C9D8F2', border: on ? '#EEF3FB' : 'rgba(190,215,255,.4)' };
      });
      const found = ZONAS.find(([key]) => key === s.zona);
      const zonaLabel = found ? found[1] : 'Me da igual';
      const bullet = `<span aria-hidden="true" style="width: 6px; height: 6px; border-radius: 50%; background: ${accent}; flex: none; transform: translateY(-2px)"></span>`;
      return `
<div style="${ROOT}">
  <div style="padding: 16px 20px 24px; display: flex; flex-direction: column; gap: 14px">
    <a href="#/demo" style="align-self: flex-start; font-size: 12.5px; color: #93A6C6; margin-bottom: -6px">← Volver a la demo</a>
    <div style="display: flex; align-items: center; justify-content: space-between; height: 36px">
      ${logo(13)}
      <span style="${CP_LABEL}">Bariloche</span>
    </div>
    <div role="img" aria-label="Espacio para foto del grupo" style="height: 128px; border-radius: 20px; background: linear-gradient(160deg, #1C3D70 0%, #0E2550 55%, #0A1C3C 100%); border: 1.5px dashed rgba(190,215,255,.4); position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center">
      <svg width="350" height="128" viewBox="0 0 350 128" fill="none" preserveAspectRatio="none" aria-hidden="true" style="position: absolute; inset: 0; width: 100%; height: 100%">
        <path d="M0 104 L 60 70 L 100 92 L 160 46 L 215 86 L 265 60 L 350 100 L 350 128 L 0 128 Z" fill="rgba(4,19,42,.45)"></path>
        <path d="M0 118 C 80 108, 160 124, 240 112 S 330 106, 350 110" stroke="rgba(190,215,255,.18)" stroke-width="1.5"></path>
      </svg>
      <div style="position: relative; display: flex; flex-direction: column; align-items: center; gap: 6px; color: #C9D8F2">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="14" rx="2.5"></rect><path d="M8 6l1.5-2h5L16 6"></path><circle cx="12" cy="13" r="3.5"></circle></svg>
        <span style="font-size: 12.5px; font-weight: 600">Foto del grupo (pedir a Marki)</span>
      </div>
    </div>
    <div style="display: flex; flex-direction: column; gap: 8px">
      <h1 style="margin: 0; font-size: 26px; line-height: 1.05; font-weight: 800; font-stretch: 115%; letter-spacing: -0.01em">Vení a probar. La primera es gratis.</h1>
      <ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 4px; font-size: 14px; color: #C9D8F2">
        <li style="display: flex; gap: 8px; align-items: baseline">${bullet}Una comunidad que corre junta, de todos los ritmos.</li>
        <li style="display: flex; gap: 8px; align-items: baseline">${bullet}Oeste y Este, 1 h 30 por salida. Fondos y cenas.</li>
        <li style="display: flex; gap: 8px; align-items: baseline">${bullet}Venís por correr, te quedás por la gente.</li>
      </ul>
    </div>
    <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px">
      <div style="border-radius: 16px; padding: 12px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); display: flex; flex-direction: column; gap: 2px">
        <span style="font-size: 11px; letter-spacing: .28em; text-transform: uppercase; font-stretch: 125%; color: ${accent}; font-weight: 600">Oeste</span>
        <span style="font-weight: 700">Mar y Jue · 18:30</span>
        <a href="${MAPS.oeste}" target="_blank" rel="noopener" style="font-size: 12.5px; color: #F4E4D2; text-decoration: underline; text-underline-offset: 3px">${MAPS.oesteNombre} · ver mapa</a>
      </div>
      <div style="border-radius: 16px; padding: 12px; background: #0B1D3D; border: 1px solid rgba(150,180,230,.16); display: flex; flex-direction: column; gap: 2px">
        <span style="font-size: 11px; letter-spacing: .28em; text-transform: uppercase; font-stretch: 125%; color: ${accent}; font-weight: 600">Este</span>
        <span style="font-weight: 700">Lun y Mié · 18:30</span>
        <a href="${MAPS.este}" target="_blank" rel="noopener" style="font-size: 12.5px; color: #F4E4D2; text-decoration: underline; text-underline-offset: 3px">${MAPS.esteNombre} · ver mapa</a>
      </div>
    </div>
    ${!s.sent ? `
      <form aria-label="Pedir clase de prueba" style="margin: 0; display: flex; flex-direction: column; gap: 10px">
        <div style="display: flex; flex-direction: column; gap: 5px">
          <label for="cp-nombre" style="${CP_LABEL}">Tu nombre</label>
          <input id="cp-nombre" type="text" autocomplete="given-name" placeholder="Como te dicen" value="${esc(s.nombre)}" data-model="nombre" style="${CP_INPUT}">
        </div>
        <div style="display: flex; flex-direction: column; gap: 5px">
          <label for="cp-tel" style="${CP_LABEL}">WhatsApp</label>
          <input id="cp-tel" type="tel" autocomplete="tel" inputmode="tel" placeholder="294 4XX XXXX" value="${esc(s.tel)}" data-model="tel" style="${CP_INPUT}">
        </div>
        <div role="group" aria-labelledby="cp-zona" style="display: flex; flex-direction: column; gap: 5px">
          <span id="cp-zona" style="${CP_LABEL}">¿Dónde te queda mejor?</span>
          <div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px">
            ${each(zonas, (z) => `
              <button type="button" aria-pressed="${z.pressed}" data-act="pick" data-id="${z.key}" style="min-height: 44px; border-radius: 999px; border: 1px solid ${z.border}; background: ${z.bg}; color: ${z.color}; font-family: inherit; font-size: 13.5px; font-weight: 700; cursor: pointer">${z.label}</button>`)}
          </div>
        </div>
        <button type="button" data-act="send" style="margin-top: 4px; background: #F4E4D2; color: #04132A; font-family: inherit; font-weight: 800; font-stretch: 115%; font-size: 15px; letter-spacing: .04em; border: 0; border-radius: 999px; min-height: 50px; cursor: pointer">QUIERO PROBAR</button>
      </form>` : `
      <div role="status" style="border-radius: 20px; padding: 18px; background: #0B1D3D; border: 1px solid rgba(95,212,154,.45); display: flex; flex-direction: column; gap: 8px">
        <div style="display: flex; align-items: center; gap: 8px; color: #5FD49A; font-weight: 700">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5 10 17 19 7"></path></svg>
          Listo, ya te anotamos
        </div>
        <span style="font-size: 22px; font-weight: 800; font-stretch: 118%; line-height: 1.1">Preparate las zapatillas.</span>
        <span style="font-size: 14px; color: #C9D8F2">Zona elegida: ${zonaLabel}. Traé agua, ropa cómoda y ganas. El resto lo ponemos nosotros.</span>
        <button type="button" data-act="reset" style="align-self: flex-start; background: none; border: 0; padding: 0; min-height: 40px; font-family: inherit; font-size: 13.5px; font-weight: 700; color: ${accent}; cursor: pointer">Cambiar mis datos</button>
      </div>`}
    <div style="display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 13px; color: #C9D8F2">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z"></path></svg>
      Mati o Marki te escriben por WhatsApp.
    </div>
  </div>
</div>`;
    },
    actions: {
      pick(s, el) { s.zona = el.dataset.id; },
      send(s) { s.sent = true; },
      reset(s) { s.sent = false; }
    }
  });
})();
