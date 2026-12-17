const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./tour-BP5yHp3X.js","./fallback-BbtU09So.js","./index-DH7dh1Q9.js","./index-Dm7UeiDl.css","./Viewer-CUn8IOmp.js"])))=>i.map(i=>d[i]);
import{p as e,t}from"./index-DH7dh1Q9.js";var n=[[`Approach`,`EXT-06-AERIAL`],[`Front exterior`,`EXT-01-HERO`],[`Clerestory`,`INT-04-CLERESTORY`],[`Veranda`,`EXT-03-VERANDA`],[`Kitchen`,`INT-02-KITCHEN`],[`Dining room`,`INT-03-DINING`],[`Bedroom`,`INT-07-BED2`],[`Master suite`,`INT-12-MASTER-BED`],[`Dusk`,`EXT-07-DUSK`],[`Living room`,`INT-09-LIVING-EVENING`]],r=null,i={title:`Cinematic Home Tour`,async mount(i,a){if(a===`live`){let e=(await t(async()=>{let{page:e}=await import(`./tour-BP5yHp3X.js`);return{page:e}},__vite__mapDeps([0,1,2,3,4]),import.meta.url)).page;r=e,await e.mount(i);return}let o=await fetch(`./media/film/film.json`).then(e=>e.ok&&(e.headers.get(`content-type`)??``).includes(`json`)?e.json():null).catch(()=>null),s=e=>`${Math.floor(e/60)}:${String(Math.round(e%60)).padStart(2,`0`)}`;i.innerHTML=`
      <section class="wrap page-head film">
        <div class="eyebrow">Enjoy the film</div><h1>Cinematic Home Tour</h1>
        ${o?`<video id="film" controls preload="metadata" playsinline poster="${o.poster}">
            ${o.webm?`<source src="${o.webm}" type="video/webm">`:``}<source src="${o.video}" type="video/mp4">
            <track kind="captions" src="${o.captions}" srclang="en" label="English" default>
          </video>
          <div class="seg film-tools"><button id="toggle-film">Play</button>
            <button id="film-full">Fullscreen</button></div>
          <nav class="chapters" aria-label="Film chapters">${n.map(([e,t],n)=>{let r=o.transcript[n];return r?`<div><button data-t="${r.t}"><small>${s(r.t)}</small> ${e}</button>
              <a href="#/explore/camera/${t}" aria-label="Enter this room in 3D · ${e}">Enter this room in 3D</a></div>`:``}).join(``)}</nav>
          <p style="font-size:.8rem;color:var(--muted);margin-top:.5rem">${e(o.credit)}${o.voice_note?` ${e(o.voice_note)}`:``}</p>`:`<p>The film is not part of this build. The live guided tour follows the same route through the house.</p>`}
        <p><a class="btn" href="#/film/live">Take the live guided tour in 3D</a></p>
      </section>
      ${o?`<details class="wrap film-script"><summary>Transcript</summary>
        <ol class="transcript">${o.transcript.map(t=>`<li><button class="linklike" data-t="${t.t}" aria-label="Play from ${s(t.t)}">${s(t.t)}</button> ${e(t.text)}</li>`).join(``)}</ol></details>`:``}`;let c=i.querySelector(`#film`);if(c){let e=i.querySelector(`#toggle-film`);e.onclick=()=>{c.paused?c.play().catch(()=>c.focus()):c.pause()},c.onplay=()=>{e.textContent=`Pause`},c.onpause=()=>{e.textContent=`Play`};let t=i.querySelector(`#film-full`);t.hidden=!document.fullscreenEnabled,t.onclick=()=>void c.requestFullscreen().catch(()=>c.focus())}i.querySelectorAll(`[data-t]`).forEach(e=>{e.onclick=()=>{c&&(c.currentTime=+e.dataset.t,c.play().catch(()=>{c.focus()}))}})},unmount(){r?.unmount?.(),r=null}};export{i as page};