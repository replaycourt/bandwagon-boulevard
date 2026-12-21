import{A as e,D as t,E as n,F as r,I as i,L as a,M as o,N as s,O as c,P as l,T as u,_ as d,a as f,d as p,et as m,g as h,i as g,j as _,k as v,l as y,m as b,o as x,r as S,s as C,u as w,w as T,y as E}from"./main-BKUSawK8.js";var D={S:`The whole town is dancing!`,A:`What a parade!`,B:`The street is waking up!`,C:`A few windows opened.`,D:`The town slept through it. Try again!`};function O(e,t){if(e.autoplay)return null;let n=e.timing;if(n&&n.afterMs!==n.beforeMs){let e=n.afterMs-n.beforeMs;return{kind:`tuned`,text:`Timing auto-tuned ${p(e)}`,deltaMs:e,undoTo:n.beforeMs}}let r=e.medianOffsetMs;return!t&&typeof r==`number`&&Number.isFinite(r)&&Math.abs(r)>25?{kind:`tip`,text:`Your hits were ${Math.round(Math.abs(r))} ms ${r>0?`late`:`early`} on average. Auto timing in Settings can fix that.`}:null}function k(e){let t=e.strays??0;return t>0?`Extra presses: ${C(t)}`:null}var A=8,j=.1;function M(e,t=[`A`,`D`]){if(e.autoplay||e.demo||e.grade===`S`)return null;let n=e.counts.perfect+e.counts.great+e.counts.good+e.counts.miss,r=e.strays??0;if(r>=A&&r>=j*n)return`Press only the key of each note: extra presses break phrases and muffle the music.`;if(n===0)return`Hit the notes in your wagon's lane to make the music play.`;if(e.bandPct>=88&&e.tuttis===0)return`Get all four musicians on the float at once for a Tutti: that earns an S.`;let i=`Hop to more musicians (${t[0]} / ${t[1]}) to make more of the song play.`;return e.fullCombo?`Every note hit! ${i}`:e.counts.miss/n<=.08?`Nearly every note hit. ${i}`:`Play whole phrases cleanly: each one brings a musician on board, and more of the song plays.`}function N(A){let j=o(`section`,`scr scr-results`);j.setAttribute(`aria-label`,`Results`);let N=0,P=null,F=e=>{switch(e){case`retry`:A.sound(`ui-select`),A.actions.unlock(),A.actions.retry();break;case`next`:A.sound(`ui-select`),A.actions.unlock(),A.actions.next();break;case`select`:A.sound(`ui-back`),A.actions.openSongSelect();break;case`yourself`:A.sound(`ui-select`),A.actions.unlock(),A.actions.playYourself();break;case`undo-timing`:I()}};function I(){let e=P?O(P,A.settings().autoTiming):null;if(!e||e.kind!==`tuned`)return;A.sound(`ui-back`),A.patch({audioOffsetMs:e.undoTo});let t=j.querySelector(`.rs-timing`);t&&(t.classList.add(`undone`),t.innerHTML=`<span class="rt-ic">${d.restart}</span><span class="rt-txt">Timing change undone</span>`,l(j.querySelector(`.rs-actions .btn-primary`)))}j.addEventListener(`click`,e=>{let t=e.target.closest(`[data-act]`);t&&F(t.dataset.act)});function L(e){let r=A.songs().filter(e=>!e.tutorial).sort((e,t)=>e.order-t.order).length>0,i=O(e,A.settings().autoTiming),a=t[A.settings().keyLayout].hop,o=M(e,[a[0],a[1]]),l=i?.kind===`tip`||!!o,_=e.counts.perfect+e.counts.great+e.counts.good+e.counts.miss,v=k(e),x=e.demo?`<span class="rs-flag auto">${d.eye}<span>Demo · not scored</span></span>`:e.autoplay?`<span class="rs-flag auto">${d.wave}<span>Autoplay · not saved</span></span>`:e.newBest?`<span class="rs-flag best">${d.crown}<span>New best!</span></span>${e.prevBest?`<span class="rs-prev">Previous best ${w(e.prevBest.score)} · ${e.prevBest.grade}</span>`:`<span class="rs-prev">Your first parade on this street</span>`}`:e.prevBest?`<span class="rs-prev">Best ${w(e.prevBest.score)} · ${e.prevBest.grade}</span>`:``;j.innerHTML=`
      ${e.grade===`S`||e.grade===`A`?`<div class="rs-confetti" aria-hidden="true">${h(70,11,`confetti rs-conf`)}</div>`:``}
      <header class="rs-head">
        <span class="rs-kicker">Parade complete</span>
        ${f(e.title,`rs-ribbon`)}
        <span class="rs-diff d-${e.difficulty}">${T[e.difficulty].name}</span>
      </header>
      <div class="rs-body">
        <div class="rs-grade sign g-${e.grade}${l?` has-tip`:``}">
          ${e.fullCombo?`<span class="fc-sash"><span>Full combo!</span></span>`:``}
          <div class="rs-medal">${S(e.grade,`medal-big`)}<span class="rs-tails" aria-hidden="true"><i></i><i></i></span></div>
          <div class="rs-gname">${s(u[e.grade])}</div>
          <div class="rs-cheer">${s(D[e.grade])}</div>
        </div>
        <div class="rs-stats sign">
          <div class="rs-score-row">
            <div class="rs-score"><span class="pl-k">Score</span><b class="rs-sv num" aria-label="${w(e.score)}">0</b></div>
            <div class="rs-bestbox">${x}</div>
          </div>
          <div class="rs-band">
            <div class="rs-band-top"><span class="pl-k">Band</span><b class="num">${y(e.bandPct)}</b><span class="rs-band-note">of the music you made play</span></div>
            <span class="hb-meter big"><i class="hb-fill" style="transform:scaleX(${Math.min(1,e.bandPct/100).toFixed(3)})"></i>${n.slice().reverse().map(e=>`<span class="hb-tick" style="left:${e.min}%"><span>${e.grade}</span></span>`).join(``)}</span>
          </div>
          <div class="rs-grid">
            <div class="st"><span>Accuracy</span><b class="num">${y(e.accuracy,1)}</b></div>
            <div class="st"><span>Max streak</span><b class="num">${C(e.maxStreak)}</b></div>
            <div class="st"><span>Captures</span><b class="num">${C(e.captures)}</b></div>
            <div class="st"><span>Tuttis</span><b class="num">${C(e.tuttis)}</b></div>
          </div>
          <div class="rs-counts" aria-label="Judgements">
            ${[`perfect`,`great`,`good`,`miss`].map(t=>`<span class="jc j-${t}"><span>${t[0].toUpperCase()+t.slice(1)}</span><b class="num">${C(e.counts[t])}</b><i style="transform:scaleX(${_?(e.counts[t]/_).toFixed(3):0})"></i></span>`).join(``)}
          </div>
          ${v?`<p class="rs-extra" title="Keys pressed with no note of their own: each one breaks the streak and the phrase"><span class="rx-x" aria-hidden="true">×</span><span>${s(v)}</span></p>`:``}
          ${l||i?`<div class="rs-notes">
            ${i?.kind===`tuned`?`<div class="rs-timing" role="status"><span class="rt-ic">${d.metronome}</span><span class="rt-txt">${s(i.text)}</span><button class="rt-undo" type="button" data-act="undo-timing" aria-label="Undo: audio offset back to ${s(p(i.undoTo))}">Undo</button></div>`:``}
            ${i?.kind===`tip`?`<p class="rs-tip"><span class="rt-ic">${d.metronome}</span><span>${s(i.text)}</span></p>`:``}
            ${o?`<p class="rs-advice"><span class="rt-ic">${d.arrowUp}</span><span>${s(o)}</span></p>`:``}
          </div>`:``}
        </div>
      </div>
      <div class="rs-band-row">
        ${m.map((t,n)=>{let r=c[n],i=e.perStem[t];return`<div class="rs-mus" style="--c:${r.color};--ci:${r.ink}">${E(t)}<div class="rm-t"><b>${r.name}</b><span>${i?`${i.captures} capture${i.captures===1?``:`s`} · ${y(i.bandPct)}`:`–`}</span><span class="rm-hm">${i?`${b(i.hits,`hit`)} · ${b(i.misses,`miss`,`misses`)}`:``}</span></div></div>`}).join(``)}
      </div>
      <div class="rs-actions">${R(e,r)}</div>
      ${g([[[`←`,`→`],`Choose`],[[`Enter`],`Select`],[[`Esc`],`Song select`]],`rs-hints`)}`}function R(e,t){let n=`<button class="btn btn-menu" type="button" data-act="select"><span class="mi-ic c-blue">${d.list}</span><span class="mi-t">Song select</span></button>`;return e.demo?`<button class="btn btn-primary" type="button" data-act="yourself">${d.play}<span>Play it yourself</span></button>
        <button class="btn btn-menu" type="button" data-act="retry"><span class="mi-ic c-gold">${d.eye}</span><span class="mi-t">Watch again</span></button>${n}`:e.tutorial?`<button class="btn btn-primary" type="button" data-act="next">${d.play}<span>Play your first song</span></button>${n}
        <button class="btn btn-menu" type="button" data-act="retry"><span class="mi-ic c-green">${d.restart}</span><span class="mi-t">Replay tutorial</span></button>`:`<button class="btn btn-primary" type="button" data-act="retry">${d.restart}<span>Retry</span></button>
        ${t?`<button class="btn btn-menu" type="button" data-act="next"><span class="mi-ic c-green">${d.next}</span><span class="mi-t">Next song</span></button>`:``}${n}`}function z(){if(!P)return;let t=v(j,`.rs-sv`),n=P.score;if(cancelAnimationFrame(N),a()){t.textContent=w(n);return}let r=performance.now(),i=1.3,o=e=>{let a=(e-r)/1e3;t.textContent=w(x(n,a-.35,i)),a-.35<i&&(N=requestAnimationFrame(o))};N=requestAnimationFrame(o),_(v(j,`.rs-medal`),[{transform:`scale(0) rotate(-30deg)`,opacity:0},{transform:`scale(1.15) rotate(6deg)`,opacity:1,offset:.6},{transform:`scale(1) rotate(0)`}],{duration:700,delay:150,easing:`cubic-bezier(.2,1.3,.4,1)`,fill:`backwards`}),e(j,`.rs-mus`).forEach((e,t)=>_(e,[{transform:`translateY(1rem)`,opacity:0},{transform:`translateY(0)`,opacity:1}],{duration:380,delay:500+t*90,easing:`ease-out`,fill:`backwards`}));let s=j.querySelector(`.rs-flag.best`);s&&_(s,[{transform:`scale(0) rotate(-20deg)`},{transform:`scale(1.2) rotate(4deg)`,offset:.7},{transform:`scale(1) rotate(0)`}],{duration:600,delay:1500,easing:`ease-out`,fill:`backwards`})}return{el:j,set(e){P=e,L(e),j.hidden||z()},enter(){P&&z(),l(j.querySelector(`.rs-actions .btn-primary`))},leave(){cancelAnimationFrame(N)},key(t){let n=e(j,`.rs-actions .btn, .rs-timing .rt-undo`);return t.key===`ArrowRight`||t.key===`ArrowDown`?(i(n,1),A.sound(`ui-move`),!0):t.key===`ArrowLeft`||t.key===`ArrowUp`?(i(n,-1),A.sound(`ui-move`),!0):r(t)?(F(`select`),!0):t.key===`r`||t.key===`R`?(F(`retry`),!0):!1}}}export{N as createResults};