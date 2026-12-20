import{$ as e,A as t,D as n,E as r,F as i,I as a,L as o,M as s,N as c,O as l,P as u,T as d,_ as f,a as p,d as m,g as h,i as g,j as _,k as v,l as y,m as b,o as x,r as S,s as C,u as w,w as T,y as E}from"./main-XxLYRUcz.js";var D={S:`The whole town is dancing!`,A:`What a parade!`,B:`The street is waking up!`,C:`A few windows opened.`,D:`The town slept through it. Try again!`};function O(e,t){if(e.autoplay)return null;let n=e.timing;if(n&&n.afterMs!==n.beforeMs){let e=n.afterMs-n.beforeMs;return{kind:`tuned`,text:`Timing auto-tuned ${m(e)}`,deltaMs:e,undoTo:n.beforeMs}}let r=e.medianOffsetMs;return!t&&typeof r==`number`&&Number.isFinite(r)&&Math.abs(r)>25?{kind:`tip`,text:`Your hits were ${Math.round(Math.abs(r))} ms ${r>0?`late`:`early`} on average. Auto timing in Settings can fix that.`}:null}function k(e,t=[`A`,`D`]){if(e.autoplay||e.demo||e.grade===`S`)return null;let n=e.counts.perfect+e.counts.great+e.counts.good+e.counts.miss;if(n===0)return`Hit the notes in your wagon's lane to make the music play.`;if(e.bandPct>=88&&e.tuttis===0)return`Get all four musicians on the float at once for a Tutti: that earns an S.`;let r=`Hop to more musicians (${t[0]} / ${t[1]}) to make more of the song play.`;return e.fullCombo?`Every note hit! ${r}`:e.counts.miss/n<=.08?`Nearly every note hit. ${r}`:`Play whole phrases cleanly: each one brings a musician on board, and more of the song plays.`}function A(A){let j=s(`section`,`scr scr-results`);j.setAttribute(`aria-label`,`Results`);let M=0,N=null,P=e=>{switch(e){case`retry`:A.sound(`ui-select`),A.actions.unlock(),A.actions.retry();break;case`next`:A.sound(`ui-select`),A.actions.unlock(),A.actions.next();break;case`select`:A.sound(`ui-back`),A.actions.openSongSelect();break;case`yourself`:A.sound(`ui-select`),A.actions.unlock(),A.actions.playYourself();break;case`undo-timing`:F()}};function F(){let e=N?O(N,A.settings().autoTiming):null;if(!e||e.kind!==`tuned`)return;A.sound(`ui-back`),A.patch({audioOffsetMs:e.undoTo});let t=j.querySelector(`.rs-timing`);t&&(t.classList.add(`undone`),t.innerHTML=`<span class="rt-ic">${f.restart}</span><span class="rt-txt">Timing change undone</span>`,u(j.querySelector(`.rs-actions .btn-primary`)))}j.addEventListener(`click`,e=>{let t=e.target.closest(`[data-act]`);t&&P(t.dataset.act)});function I(t){let i=A.songs().filter(e=>!e.tutorial).sort((e,t)=>e.order-t.order).length>0,a=O(t,A.settings().autoTiming),o=n[A.settings().keyLayout].hop,s=k(t,[o[0],o[1]]),u=a?.kind===`tip`||!!s,_=t.counts.perfect+t.counts.great+t.counts.good+t.counts.miss,v=t.demo?`<span class="rs-flag auto">${f.eye}<span>Demo · not scored</span></span>`:t.autoplay?`<span class="rs-flag auto">${f.wave}<span>Autoplay · not saved</span></span>`:t.newBest?`<span class="rs-flag best">${f.crown}<span>New best!</span></span>${t.prevBest?`<span class="rs-prev">Previous best ${w(t.prevBest.score)} · ${t.prevBest.grade}</span>`:`<span class="rs-prev">Your first parade on this street</span>`}`:t.prevBest?`<span class="rs-prev">Best ${w(t.prevBest.score)} · ${t.prevBest.grade}</span>`:``;j.innerHTML=`
      ${t.grade===`S`||t.grade===`A`?`<div class="rs-confetti" aria-hidden="true">${h(70,11,`confetti rs-conf`)}</div>`:``}
      <header class="rs-head">
        <span class="rs-kicker">Parade complete</span>
        ${p(t.title,`rs-ribbon`)}
        <span class="rs-diff d-${t.difficulty}">${T[t.difficulty].name}</span>
      </header>
      <div class="rs-body">
        <div class="rs-grade sign g-${t.grade}${u?` has-tip`:``}">
          ${t.fullCombo?`<span class="fc-sash"><span>Full combo!</span></span>`:``}
          <div class="rs-medal">${S(t.grade,`medal-big`)}<span class="rs-tails" aria-hidden="true"><i></i><i></i></span></div>
          <div class="rs-gname">${c(d[t.grade])}</div>
          <div class="rs-cheer">${c(D[t.grade])}</div>
        </div>
        <div class="rs-stats sign">
          <div class="rs-score-row">
            <div class="rs-score"><span class="pl-k">Score</span><b class="rs-sv num" aria-label="${w(t.score)}">0</b></div>
            <div class="rs-bestbox">${v}</div>
          </div>
          <div class="rs-band">
            <div class="rs-band-top"><span class="pl-k">Band</span><b class="num">${y(t.bandPct)}</b><span class="rs-band-note">of the music you made play</span></div>
            <span class="hb-meter big"><i class="hb-fill" style="transform:scaleX(${Math.min(1,t.bandPct/100).toFixed(3)})"></i>${r.slice().reverse().map(e=>`<span class="hb-tick" style="left:${e.min}%"><span>${e.grade}</span></span>`).join(``)}</span>
          </div>
          <div class="rs-grid">
            <div class="st"><span>Accuracy</span><b class="num">${y(t.accuracy,1)}</b></div>
            <div class="st"><span>Max streak</span><b class="num">${C(t.maxStreak)}</b></div>
            <div class="st"><span>Captures</span><b class="num">${C(t.captures)}</b></div>
            <div class="st"><span>Tuttis</span><b class="num">${C(t.tuttis)}</b></div>
          </div>
          <div class="rs-counts" aria-label="Judgements">
            ${[`perfect`,`great`,`good`,`miss`].map(e=>`<span class="jc j-${e}"><span>${e[0].toUpperCase()+e.slice(1)}</span><b class="num">${C(t.counts[e])}</b><i style="transform:scaleX(${_?(t.counts[e]/_).toFixed(3):0})"></i></span>`).join(``)}
          </div>
          ${u||a?`<div class="rs-notes">
            ${a?.kind===`tuned`?`<div class="rs-timing" role="status"><span class="rt-ic">${f.metronome}</span><span class="rt-txt">${c(a.text)}</span><button class="rt-undo" type="button" data-act="undo-timing" aria-label="Undo: audio offset back to ${c(m(a.undoTo))}">Undo</button></div>`:``}
            ${a?.kind===`tip`?`<p class="rs-tip"><span class="rt-ic">${f.metronome}</span><span>${c(a.text)}</span></p>`:``}
            ${s?`<p class="rs-advice"><span class="rt-ic">${f.arrowUp}</span><span>${c(s)}</span></p>`:``}
          </div>`:``}
        </div>
      </div>
      <div class="rs-band-row">
        ${e.map((e,n)=>{let r=l[n],i=t.perStem[e];return`<div class="rs-mus" style="--c:${r.color};--ci:${r.ink}">${E(e)}<div class="rm-t"><b>${r.name}</b><span>${i?`${i.captures} capture${i.captures===1?``:`s`} · ${y(i.bandPct)}`:`–`}</span><span class="rm-hm">${i?`${b(i.hits,`hit`)} · ${b(i.misses,`miss`,`misses`)}`:``}</span></div></div>`}).join(``)}
      </div>
      <div class="rs-actions">${L(t,i)}</div>
      ${g([[[`←`,`→`],`Choose`],[[`Enter`],`Select`],[[`Esc`],`Song select`]],`rs-hints`)}`}function L(e,t){let n=`<button class="btn btn-menu" type="button" data-act="select"><span class="mi-ic c-blue">${f.list}</span><span class="mi-t">Song select</span></button>`;return e.demo?`<button class="btn btn-primary" type="button" data-act="yourself">${f.play}<span>Play it yourself</span></button>
        <button class="btn btn-menu" type="button" data-act="retry"><span class="mi-ic c-gold">${f.eye}</span><span class="mi-t">Watch again</span></button>${n}`:e.tutorial?`<button class="btn btn-primary" type="button" data-act="next">${f.play}<span>Play your first song</span></button>${n}
        <button class="btn btn-menu" type="button" data-act="retry"><span class="mi-ic c-green">${f.restart}</span><span class="mi-t">Replay tutorial</span></button>`:`<button class="btn btn-primary" type="button" data-act="retry">${f.restart}<span>Retry</span></button>
        ${t?`<button class="btn btn-menu" type="button" data-act="next"><span class="mi-ic c-green">${f.next}</span><span class="mi-t">Next song</span></button>`:``}${n}`}function R(){if(!N)return;let e=v(j,`.rs-sv`),n=N.score;if(cancelAnimationFrame(M),o()){e.textContent=w(n);return}let r=performance.now(),i=1.3,a=t=>{let o=(t-r)/1e3;e.textContent=w(x(n,o-.35,i)),o-.35<i&&(M=requestAnimationFrame(a))};M=requestAnimationFrame(a),_(v(j,`.rs-medal`),[{transform:`scale(0) rotate(-30deg)`,opacity:0},{transform:`scale(1.15) rotate(6deg)`,opacity:1,offset:.6},{transform:`scale(1) rotate(0)`}],{duration:700,delay:150,easing:`cubic-bezier(.2,1.3,.4,1)`,fill:`backwards`}),t(j,`.rs-mus`).forEach((e,t)=>_(e,[{transform:`translateY(1rem)`,opacity:0},{transform:`translateY(0)`,opacity:1}],{duration:380,delay:500+t*90,easing:`ease-out`,fill:`backwards`}));let s=j.querySelector(`.rs-flag.best`);s&&_(s,[{transform:`scale(0) rotate(-20deg)`},{transform:`scale(1.2) rotate(4deg)`,offset:.7},{transform:`scale(1) rotate(0)`}],{duration:600,delay:1500,easing:`ease-out`,fill:`backwards`})}return{el:j,set(e){N=e,I(e),j.hidden||R()},enter(){N&&R(),u(j.querySelector(`.rs-actions .btn-primary`))},leave(){cancelAnimationFrame(M)},key(e){let n=t(j,`.rs-actions .btn, .rs-timing .rt-undo`);return e.key===`ArrowRight`||e.key===`ArrowDown`?(a(n,1),A.sound(`ui-move`),!0):e.key===`ArrowLeft`||e.key===`ArrowUp`?(a(n,-1),A.sound(`ui-move`),!0):i(e)?(P(`select`),!0):e.key===`r`||e.key===`R`?(P(`retry`),!0):!1}}}export{A as createResults};