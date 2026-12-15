const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./tour-C2Lm7Dcn.js","./Viewer-Dmvf2_H7.js","./index-B5wlNnve.js","./index-sO9M41O_.css"])))=>i.map(i=>d[i]);
import{o as e,t}from"./index-B5wlNnve.js";var n=null,r={title:`Cinematic Home Tour`,async mount(r,i){if(i===`live`){let e=(await t(async()=>{let{page:e}=await import(`./tour-C2Lm7Dcn.js`);return{page:e}},__vite__mapDeps([0,1,2,3]),import.meta.url)).page;n=e,await e.mount(r);return}let a=await fetch(`./media/film/film.json`).then(e=>e.ok&&(e.headers.get(`content-type`)??``).includes(`json`)?e.json():null).catch(()=>null),o=e=>`${Math.floor(e/60)}:${String(Math.round(e%60)).padStart(2,`0`)}`;r.innerHTML=`
      <section class="wrap page-head film">
        <div class="eyebrow">Enjoy the film</div><h1>Cinematic Home Tour</h1>
        ${a?`<video id="film" controls preload="metadata" playsinline poster="${a.poster}">
            ${a.webm?`<source src="${a.webm}" type="video/webm">`:``}<source src="${a.video}" type="video/mp4">
            <track kind="captions" src="${a.captions}" srclang="en" label="English" default>
          </video>
          <p style="font-size:.8rem;color:var(--muted);margin-top:.5rem">${e(a.credit)}${a.voice_note?` ${e(a.voice_note)}`:``}</p>`:`<p>The film is not part of this build. The live guided tour follows the same route through the house.</p>`}
        <p><a class="btn" href="#/film/live">Take the live guided tour in 3D</a></p>
      </section>
      ${a?`<section class="wrap" aria-labelledby="h-tr"><h2 id="h-tr">Transcript</h2>
        <ol class="transcript">${a.transcript.map(t=>`<li><button class="linklike" data-t="${t.t}" aria-label="Play from ${o(t.t)}">${o(t.t)}</button> ${e(t.text)}</li>`).join(``)}</ol></section>`:``}`;let s=r.querySelector(`#film`);r.querySelectorAll(`[data-t]`).forEach(e=>{e.onclick=()=>{s&&(s.currentTime=+e.dataset.t,s.play())}})},unmount(){n?.unmount?.(),n=null}};export{r as page};