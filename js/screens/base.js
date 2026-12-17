/* Intro animada y selector de la demo */
(function () {
  const { IMG, C, logo } = RX;

  RX.screen('intro', {
    layout: 'phone',
    bare: true,
    render: () => `
<style>
@keyframes rx-run{0%{transform:translateX(-300px)}45%{transform:translateX(460px)}100%{transform:translateX(460px)}}
@keyframes rx-reveal{0%,10%{width:0}45%{width:300px}100%{width:300px}}
@keyframes rx-streak{0%{transform:scaleX(0);opacity:0}12%{opacity:1}45%{transform:scaleX(1);opacity:.9}62%{opacity:0}100%{transform:scaleX(1);opacity:0}}
@keyframes rx-lock{0%,48%{opacity:0;transform:translateY(10px)}68%,100%{opacity:1;transform:translateY(0)}}
.rx-i-run{animation:rx-run 4.2s cubic-bezier(.55,.1,.35,1) both}
.rx-i-reveal{animation:rx-reveal 4.2s cubic-bezier(.55,.1,.35,1) both}
.rx-i-streak{animation:rx-streak 4.2s cubic-bezier(.55,.1,.35,1) both;transform-origin:left center}
.rx-i-lock{animation:rx-lock 4.2s ease-out both}
</style>
<a href="#/demo" aria-label="Entrar a la demo" style="display:block;position:relative;overflow:hidden;min-height:100dvh;height:100%;background:linear-gradient(180deg,#04132A 0%,#0A1C3C 45%,#173462 85%,#1C3D70 100%)">
  <div style="position:absolute;left:50%;top:50%;width:390px;height:844px;transform:translate(-50%,-50%)">
    <div class="rx-i-streak" style="position:absolute;left:0;top:352px;width:390px;height:2px;background:linear-gradient(90deg,rgba(217,119,78,0),#D9774E 70%,rgba(217,119,78,0));opacity:0"></div>
    <div class="rx-i-streak" style="position:absolute;left:0;top:404px;width:390px;height:1px;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.8) 75%,rgba(255,255,255,0));opacity:0;animation-delay:.08s"></div>
    <div class="rx-i-streak" style="position:absolute;left:0;top:468px;width:390px;height:1px;background:linear-gradient(90deg,rgba(217,119,78,0),rgba(217,119,78,.7) 80%,rgba(217,119,78,0));opacity:0;animation-delay:.14s"></div>
    <div class="rx-i-run" style="position:absolute;left:0;top:318px;width:130px;transform:translateX(460px);animation-delay:.16s"><img src="${IMG.fauno}" alt="" style="width:130px;opacity:.18;filter:blur(7px)"></div>
    <div class="rx-i-run" style="position:absolute;left:0;top:318px;width:130px;transform:translateX(460px);animation-delay:.08s"><img src="${IMG.fauno}" alt="" style="width:130px;opacity:.35;filter:blur(3px)"></div>
    <div class="rx-i-run" style="position:absolute;left:0;top:318px;width:130px;transform:translateX(460px)"><img src="${IMG.fauno}" alt="" style="width:130px"></div>
    <div style="position:absolute;left:45px;top:520px;width:300px;height:23px"><div class="rx-i-reveal" style="width:300px;height:23px;overflow:hidden"><img src="${IMG.wordmark}" alt="RYTHMOS" style="display:block;width:300px;height:23px;max-width:none"></div></div>
    <div class="rx-i-lock" style="position:absolute;left:0;right:0;top:344px;display:flex;justify-content:center"><img src="${IMG.fauno}" alt="" style="width:104px"></div>
    <span style="position:absolute;left:0;right:0;bottom:40px;text-align:center;font-size:12px;color:#93A6C6">Tocá para entrar</span>
  </div>
</a>`,
    mount: () => { RX.later(() => { if (location.hash === '' || location.hash === '#/intro') RX.go('demo'); }, 3600); }
  });

  const card = (href, title, sub, primary) => `
    <a href="${href}" style="display:flex;align-items:center;justify-content:space-between;gap:14px;padding:18px;border-radius:18px;min-height:76px;${primary ? `background:${C.crema};color:${C.ink}` : 'background:#0B1D3D;border:1px solid rgba(150,180,230,.16)'}">
      <span style="display:flex;flex-direction:column;gap:2px">
        <span style="font-size:19px;font-weight:800;font-stretch:118%">${title}</span>
        <span style="font-size:13.5px;${primary ? 'color:#3A4A66' : 'color:#93A6C6'}">${sub}</span>
      </span>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg>
    </a>`;

  RX.screen('demo', {
    layout: 'phone',
    bare: true,
    actions: { reiniciar() { RXDB.reset(); RX.toast('Demo reiniciada'); } },
    render: () => `
<div style="min-height:100dvh;height:100%;display:flex;flex-direction:column;padding:28px 20px 32px;gap:24px;position:relative;overflow:hidden">
  <img src="${IMG.faunoTerra}" alt="" aria-hidden="true" style="position:absolute;right:-60px;top:70px;height:330px;width:auto;opacity:.12;pointer-events:none">
  <div style="display:flex;justify-content:space-between;align-items:center">${logo(13)}<span style="font-size:11px;font-weight:700;letter-spacing:.2em;font-stretch:125%;border:1px solid rgba(217,119,78,.6);color:#D9774E;border-radius:999px;padding:3px 9px">DEMO</span></div>
  <div style="display:flex;flex-direction:column;gap:10px;margin-top:20px;position:relative">
    <span style="font-size:11px;letter-spacing:.28em;text-transform:uppercase;font-stretch:125%;color:#E8D3BC;font-weight:600">Para Mati y Marki</span>
    <h1 style="margin:0;font-size:34px;line-height:1.04;font-weight:800;font-stretch:125%;letter-spacing:-.01em">Reservas, clases, asistencias y pagos</h1>
    <p style="margin:0;color:#C9D8F2;max-width:34ch">Es una demo: todo se puede tocar y los datos son de ejemplo. Lo que hagas como socio aparece en el panel de admin.</p>
  </div>
  <div style="display:flex;flex-direction:column;gap:12px;position:relative">
    ${card('#/clases', 'Soy socio', 'Reservar clases y pagar la cuota', true)}
    ${card('#/admin', 'Soy Mati o Marki', 'Panel: clases, asistencia, pagos y clases de prueba')}
    ${card('#/prueba', 'Quiero probar una clase', 'El formulario que completa alguien nuevo')}
  </div>
  <div style="margin-top:auto;display:flex;flex-direction:column;gap:8px;position:relative">
    <span style="font-size:13px;color:#C9D8F2;font-weight:600">Probalo así</span>
    <ol style="margin:0;padding-left:18px;font-size:13.5px;color:#93A6C6;line-height:1.55;display:flex;flex-direction:column;gap:2px">
      <li>Como socio, reservá la clase de hoy.</li>
      <li>En Pagos, pagá y subí el comprobante.</li>
      <li>Pasá a admin: vas a ver tu reserva, tomá asistencia y aprobá tu comprobante.</li>
      <li>Volvé a socio: tu cuota aparece al día.</li>
      <li>Completá el formulario de clase de prueba y miralo en el panel.</li>
    </ol>
    <button data-act="reiniciar" style="align-self:flex-start;background:none;border:0;padding:6px 0;color:#D9774E;font-size:13px;text-decoration:underline;text-underline-offset:3px">Reiniciar la demo</button>
  </div>
</div>`
  });
})();
