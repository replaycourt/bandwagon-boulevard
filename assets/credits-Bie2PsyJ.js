import{F as e,M as t,N as n,O as r,P as i,_ as a,a as o,b as s,k as c,n as l}from"./main-Dvi0srSK.js";function u(u){let d=t(`section`,`scr scr-credits`);d.setAttribute(`aria-label`,`Credits`);let f=null;function p(){let e=f,t=e?.songs??[],i=t.filter(e=>e.source===`elevenmusic`),c=Array.from(new Set(t.map(e=>e.credit).filter(Boolean))),u=[];e?.basicPitch&&u.push([`Basic Pitch`,`Spotify, note transcription`,`Apache-2.0`]),u.push([`three.js`,`the 3D toy town`,`MIT`]),u.push([`Fredoka`,`display type`,`SIL OFL 1.1`]),u.push([`Manrope`,`text type`,`SIL OFL 1.1`]),e?.kokoro&&u.push([`Kokoro`,`voice call-outs`,`Apache-2.0`]),u.push([`Vite and TypeScript`,`build tools`,`MIT · Apache-2.0`]),d.innerHTML=`
      <header class="scr-head">${l()}${o(`Credits`)}<span class="sh-spacer"></span></header>
      <div class="cr-panel sign">
        <div class="cr-band">${r.map(e=>`<span class="cr-m" style="--c:${e.color}">${s(e.stem)}<b>${e.name}</b><small>${e.instrument}</small></span>`).join(``)}</div>
        <div class="cr-cols">
          <div class="cr-col">
            <section><h3>${a.flag}<span>Direction</span></h3><p>A person, who set the vision, the rules and the look, and made every call.</p></section>
            <section><h3>${a.keyboard}<span>Built by</span></h3><p>Claude Code agents: game code, the toy town, the interface, the audio engine, the chart pipeline and the tests.</p></section>
          </div>
          <div class="cr-col">
            <section class="cr-music"><h3>${a.note}<span>Music</span></h3>${i.length?`<ul>${c.map(e=>{let r=t.filter(t=>t.credit===e).length;return`<li><b>${n(e)}</b><span>${r} song${r===1?``:`s`}</span></li>`}).join(``)}</ul>`:`<p>Placeholder synth (in-house), until the ElevenMusic songs are in.</p>`}</section>
            <section><h3>${a.eye}<span>Colours</span></h3><p>Lane colours from the Okabe–Ito palette: safe for colour-blind players, and always paired with a shape and a name.</p></section>
          </div>
          <section class="cr-oss"><h3>${a.heart}<span>Open source</span></h3><ul>${u.map(([e,t,r])=>`<li><b>${n(e)}</b><span>${n(t)}</span><em>${n(r)}</em></li>`).join(``)}</ul></section>
        </div>
        <p class="cr-thanks">Thanks for marching with us!</p>
      </div>`}return p(),d.addEventListener(`click`,e=>{e.target.closest(`[data-act="back"]`)&&(u.sound(`ui-back`),u.actions.back())}),{el:d,set(e){f=e,p()},enter(){p(),i(c(d,`.btn-back`))},key(t){return e(t)?(u.sound(`ui-back`),u.actions.back(),!0):!1}}}export{u as createCredits};