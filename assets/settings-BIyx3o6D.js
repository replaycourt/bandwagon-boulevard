import{A as e,D as t,F as n,I as r,M as i,P as a,V as o,_ as s,a as c,d as l,f as u,i as d,k as f,n as p,p as m,q as h,y as g}from"./main-Drk_m-0v.js";var _=(e,t,n,r,i,a,o=``)=>`
  <div class="srow" data-key="${e}">
    <label class="sr-l" for="bb-s-${e}"><span class="sr-ic">${n}</span><span class="sr-t">${t}${o?`<small>${o}</small>`:``}</span></label>
    <div class="sr-c"><input id="bb-s-${e}" class="range" type="range" min="${r}" max="${i}" step="${a}" data-nav data-key="${e}"><output class="sr-v num"></output></div>
  </div>`,v=(e,t,n,r)=>`
  <div class="srow" data-key="${e}">
    <span class="sr-l"><span class="sr-ic">${n}</span><span class="sr-t">${t}<small>${r}</small></span></span>
    <div class="sr-c stepper">
      <button class="sbtn" type="button" data-step="-1" tabindex="-1" aria-label="${t}: 5 ms less">${s.minus}</button>
      <span class="sval num" role="slider" tabindex="0" data-nav data-key="${e}" aria-label="${t}" aria-valuemin="-300" aria-valuemax="300"></span>
      <button class="sbtn" type="button" data-step="1" tabindex="-1" aria-label="${t}: 5 ms more">${s.plus}</button>
    </div>
  </div>`,y=(e,t,n,r)=>`
  <div class="srow" data-key="${e}">
    <span class="sr-l" id="bb-sl-${e}"><span class="sr-ic">${n}</span><span class="sr-t">${t}<small>${r}</small></span></span>
    <div class="sr-c"><button class="tgl" type="button" role="switch" data-nav data-key="${e}" aria-labelledby="bb-sl-${e}"><i></i><span class="tg-on">On</span><span class="tg-off">Off</span></button></div>
  </div>`,b=[{id:`sound`,label:`Sound`,icon:s.speaker},{id:`timing`,label:`Timing`,icon:s.metronome},{id:`play`,label:`Play`,icon:s.keyboard},{id:`comfort`,label:`Display`,icon:s.eye},{id:`progress`,label:`Progress`,icon:s.flag}],x=e=>`id="bb-sgrp-${e}" data-tab="${e}" role="tabpanel" aria-labelledby="bb-stab-${e}"`,S=[{v:`auto`,label:`Auto`,note:`Steps down if frames run slow`},{v:`high`,label:`High`,note:`Depth of field, bloom, shadows`},{v:`medium`,label:`Medium`,note:`Lighter effects and shadows`},{v:`low`,label:`Low`,note:`For older laptops`}],C=e=>e.closest(`.seg`)?.dataset.seg??`keyLayout`;function w(w){let E=i(`section`,`scr scr-settings`);E.setAttribute(`aria-label`,`Settings`),E.innerHTML=`
    <header class="scr-head">${p()}${c(`Settings`)}<span class="sh-spacer"></span></header>
    <div class="set-panel sign">
      <div class="set-tabs" role="tablist" aria-label="Settings sections">${b.map(e=>`<button class="stab" role="tab" type="button" id="bb-stab-${e.id}" data-tab="${e.id}" aria-controls="bb-sgrp-${e.id}" aria-selected="false" tabindex="-1">${e.icon}<span>${e.label}</span></button>`).join(``)}</div>
      <div class="set-col">
        <section class="sgroup" ${x(`sound`)}><h3>${s.speaker}<span>Sound</span></h3>
          ${_(`musicVolume`,`Music`,s.note,0,1,.05)}
          ${_(`sfxVolume`,`Effects`,s.sparkle,0,1,.05)}
          ${_(`voiceVolume`,`Voice`,s.voice,0,1,.05,`Call-outs`)}
        </section>
        <section class="sgroup sg-timing" ${x(`timing`)}><h3>${s.metronome}<span>Timing</span></h3>
          ${y(`autoTiming`,`Auto timing`,s.wave,`Learns your timing as you play`)}
          <div class="srow srow-cal">
            <span class="sr-l"><span class="sr-ic cal-ic"></span><span class="sr-t cal-state" id="bb-sl-cal"></span></span>
            <div class="sr-c"><button class="btn btn-small btn-cal" type="button" data-nav data-act="calibrate" aria-describedby="bb-sl-cal">${g(`drums`)}<span>Tap with Thump</span></button></div>
          </div>
          ${v(`audioOffsetMs`,`Audio offset`,s.speaker,`When you hear the beat`)}
          ${v(`visualOffsetMs`,`Visual offset`,s.eye,`When you see the notes`)}
        </section>
      </div>
      <div class="set-col">
        <section class="sgroup" ${x(`play`)}><h3>${s.keyboard}<span>Play</span></h3>
          ${_(`noteSpeed`,`Note speed`,s.speed,.6,1.6,.1)}
          <div class="srow" data-key="keyLayout">
            <span class="sr-l" id="bb-sl-keys"><span class="sr-ic">${s.keyboard}</span><span class="sr-t">Keys<small class="keys-note"></small></span></span>
            <div class="sr-c seg" role="radiogroup" data-seg="keyLayout" aria-labelledby="bb-sl-keys">
              <button class="seg-b" type="button" role="radio" data-v="jkl" data-nav-seg>${t.jkl.hit.join(` `)}</button>
              <button class="seg-b" type="button" role="radio" data-v="asd" data-nav-seg>${t.asd.hit.join(` `)}</button>
            </div>
          </div>
          ${y(`callouts`,`Call-outs`,s.voice,`Spoken tips like “Grab the bass!”`)}
        </section>
        <section class="sgroup" ${x(`comfort`)}><h3>${s.eye}<span>Display</span></h3>
          ${y(`reducedMotion`,`Reduced motion`,s.motion,`Calmer camera and confetti`)}
          ${y(`highContrast`,`High contrast`,s.contrast,`Bolder notes and lane borders`)}
          <div class="srow" data-key="graphics">
            <span class="sr-l" id="bb-sl-gfx"><span class="sr-ic">${s.sparkle}</span><span class="sr-t">Graphics<small class="gfx-note"></small></span></span>
            <div class="sr-c seg seg-gfx" role="radiogroup" data-seg="graphics" aria-labelledby="bb-sl-gfx">
              ${S.map(e=>`<button class="seg-b" type="button" role="radio" data-v="${e.v}" data-nav-seg>${e.label}</button>`).join(``)}
            </div>
          </div>
        </section>
        <section class="sgroup sg-progress" ${x(`progress`)}><h3>${s.flag}<span>Progress</span></h3>
          <div class="srow srow-reset">
            <span class="sr-l"><span class="sr-ic">${s.trash}</span><span class="sr-t">Best scores<small>Stored on this device</small></span></span>
            <div class="sr-c"><button class="btn btn-small btn-danger" type="button" data-nav data-act="reset">Reset progress</button></div>
          </div>
          <div class="confirm" role="alertdialog" aria-labelledby="bb-cf-t" hidden>
            <span class="cf-t" id="bb-cf-t">Erase every best score? This cannot be undone.</span>
            <span class="cf-b"><button class="btn btn-small" type="button" data-act="keep">Keep them</button><button class="btn btn-small btn-danger" type="button" data-act="erase">Erase</button></span>
          </div>
        </section>
      </div>
    </div>
    ${d([[[`↑`,`↓`],`Choose`],[[`←`,`→`],`Change`],[[`Enter`],`Press`],[[`Esc`],`Back`]],`set-hints`)}`;let D=e(E,`input.range`),O=e(E,`.sval`),k=e(E,`.tgl`),A=e(E,`.seg-b`),j=f(E,`.keys-note`),M=f(E,`.gfx-note`),N=f(E,`.cal-state`),P=f(E,`.cal-ic`),F=f(E,`.confirm`),I=f(E,`[data-act="reset"]`),L=f(E,`[data-act="calibrate"]`),R=e(E,`.stab`),z=e(E,`.sgroup`),B=`sound`;function V(e,t=!1){B=e;for(let t of R){let n=t.dataset.tab===e;t.classList.toggle(`on`,n),t.setAttribute(`aria-selected`,String(n)),t.tabIndex=n?0:-1}for(let t of z)t.hidden=t.dataset.tab!==e;t&&a(R.find(t=>t.dataset.tab===e))}let H=e=>e.closest(`.sgroup`)?.dataset.tab??`sound`;function U(e){if(!e)return;let t=H(e);t!==B&&V(t),a(e)}V(`sound`);let W=()=>{let t=[];for(let n of e(E,`[data-nav], .seg`))n.classList.contains(`seg`)?t.push(e(n,`.seg-b`).find(e=>e.classList.contains(`on`))??f(n,`.seg-b`)):t.push(n);return F.hidden?t:e(F,`button`)};function G(e){for(let t of D){let n=t.dataset.key,r=e[n];(document.activeElement!==t||t.value!==String(r))&&(t.value=String(r));let i=t.parentElement.querySelector(`output`);i.textContent=n===`noteSpeed`?u(r):m(r);let a=(r-Number(t.min))/(Number(t.max)-Number(t.min));t.style.setProperty(`--f`,String(Math.max(0,Math.min(1,a)))),t.setAttribute(`aria-valuetext`,i.textContent)}for(let t of O){let n=t.dataset.key;t.textContent=l(e[n]),t.setAttribute(`aria-valuenow`,String(e[n])),t.setAttribute(`aria-valuetext`,l(e[n]))}for(let t of k){let n=t.dataset.key;t.setAttribute(`aria-checked`,String(!!e[n])),t.classList.toggle(`on`,!!e[n])}for(let t of A){let n=t.dataset.v===String(e[C(t)]);t.classList.toggle(`on`,n),t.setAttribute(`aria-checked`,String(n)),t.tabIndex=n?0:-1}let n=t[e.keyLayout];j.textContent=`Hit ${n.hit.join(` `)} · hop ${n.hop.join(` / `)} or arrows`,M.textContent=S.find(t=>t.v===e.graphics)?.note??``;let r=matchMedia(`(prefers-reduced-motion: reduce)`).matches,i=f(E,`.srow[data-key="reducedMotion"] small`);i.textContent=r?`Your system asks for it: always on`:`Calmer camera and confetti`;let a=T(e);P.innerHTML=a.ok?s.check:s.metronome,P.classList.toggle(`ok`,a.ok),N.innerHTML=`<b>${a.title}</b><small>${a.note}</small>`}function K(e,t){let n=w.settings();w.patch({[e]:o(h(n[e],t)),timingTuned:!0}),G(w.settings()),w.sound(`ui-move`)}function q(e){F.hidden=!e,I.hidden=e,a(e?f(F,`[data-act="keep"]`):I)}return E.addEventListener(`input`,e=>{let t=e.target;if(!t.classList.contains(`range`))return;let n=t.dataset.key,r=Math.round(Number(t.value)*100)/100;w.patch({[n]:r}),G(w.settings())}),E.addEventListener(`click`,e=>{let t=e.target,n=t.closest(`.stab`);if(n){n.dataset.tab!==B&&w.sound(`ui-move`),V(n.dataset.tab,!0);return}let r=t.closest(`.sbtn`);if(r){K(r.closest(`.srow`).dataset.key,Number(r.dataset.step));return}let i=t.closest(`.tgl`);if(i){let e=i.dataset.key;w.patch({[e]:!w.settings()[e]}),G(w.settings()),w.sound(`ui-select`);return}let o=t.closest(`.seg-b`);if(o){w.patch({[C(o)]:o.dataset.v}),G(w.settings()),a(o),w.sound(`ui-move`);return}let s=t.closest(`[data-act]`)?.dataset.act;s===`back`?(w.sound(`ui-back`),w.actions.back()):s===`calibrate`?(w.actions.unlock(),w.sound(`ui-select`),w.actions.openCalibration()):s===`reset`?(w.sound(`ui-select`),q(!0)):s===`keep`?(w.sound(`ui-back`),q(!1)):s===`erase`&&(w.actions.resetProgress(),q(!1),w.toast(`Best scores erased`))}),{el:E,set(e){G(e)},enter(e){F.hidden=!0,I.hidden=!1,G(w.settings()),e===`calibration`?(V(`timing`),a(L)):(V(`sound`),a(D[0]))},leave(){F.hidden=!0,I.hidden=!1},key(t){let i=document.activeElement;if(n(t))return t.key===`Backspace`&&i?.tagName===`INPUT`&&i.type!==`range`?!1:F.hidden?(w.sound(`ui-back`),w.actions.back(),!0):(q(!1),w.sound(`ui-back`),!0);if(t.key===`ArrowDown`||t.key===`ArrowUp`){let e=t.key===`ArrowDown`?1:-1;if(!F.hidden)return r(W(),e,!1),w.sound(`ui-move`),!0;let n=W(),a=n.filter(e=>H(e)===B),o=!!i&&i.classList.contains(`stab`),s=i?n.indexOf(i):-1;return o?e>0&&U(a[0]):s<0?U(a[0]):e<0&&s===0?V(B,!0):U(n[Math.max(0,Math.min(n.length-1,s+e))]),w.sound(`ui-move`),!0}if(t.key===`ArrowLeft`||t.key===`ArrowRight`){let n=t.key===`ArrowRight`?1:-1;if(!i||!E.contains(i))return!1;if(i.classList.contains(`stab`)){let e=b.findIndex(e=>e.id===B),t=b[Math.max(0,Math.min(b.length-1,e+n))];return t.id!==B&&(V(t.id,!0),w.sound(`ui-move`)),!0}if(i.classList.contains(`sval`))return K(i.dataset.key,n),!0;if(i.classList.contains(`tgl`)){let e=i.dataset.key;return w.settings()[e]!==n>0&&(w.patch({[e]:n>0}),G(w.settings()),w.sound(`ui-move`)),!0}if(i.classList.contains(`seg-b`)){let t=e(i.closest(`.seg`)??E,`.seg-b`),r=t[Math.max(0,Math.min(t.length-1,t.indexOf(i)+n))];return r&&r!==i&&(w.patch({[C(r)]:r.dataset.v}),G(w.settings()),a(r),w.sound(`ui-move`)),!0}return!F.hidden&&(r(e(F,`button`),n,!1),!0)}return!1}}}function T(e){return e.timingTuned?{ok:!0,title:`Tuned to your setup`,note:`New speakers? Tap along again`}:e.autoTiming?{ok:!1,title:`Not tuned yet`,note:`Tunes itself in your first song`}:{ok:!1,title:`Not tuned yet`,note:`Tap along with Thump to set it`}}export{w as createSettings};