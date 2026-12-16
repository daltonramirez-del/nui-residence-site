import{l as e,n as t,s as n,u as r}from"./index-DPSlXv0C.js";var i=[{href:`#/home`,title:`Your Home`,sub:`Discover the residence`,img:`hero`},{href:`#/film`,title:`Cinematic Home Tour`,sub:`Enjoy the film`,img:`dusk`},{href:`#/explore`,title:`Explore in 3D`,sub:`Walk and interact`,img:`axon`},{href:`#/studio`,title:`Design Studio`,sub:`Customize and personalize`,img:`kitchen`},{href:`#/review`,title:`Architect Review`,sub:`Inspect and evaluate`,img:`front`}];function a(){document.body.classList.toggle(`over-film`,window.scrollY<12&&!!document.querySelector(`.landing-hero`))}var o={unmount(){window.removeEventListener(`scroll`,a),document.body.classList.remove(`over-film`)},title:``,async mount(o){let[s,c]=await Promise.all([r(),e().catch(()=>({items:[]}))]),l=t(),u=l.home,d=e=>c.items.find(t=>t.id===e),f={hero:d(u.hero),front:d(`EXT-02-FRONT`),axon:d(u.axon),kitchen:d(u.kitchen),dusk:u.dusk.map(d).find(Boolean)},p=f.hero,m=matchMedia(`(prefers-reduced-motion: reduce)`).matches;o.innerHTML=`
      <section class="landing-hero" aria-label="Introduction">
        <video id="bg" muted playsinline loop preload="metadata" ${m?``:`autoplay`} poster="${p?.file??``}" aria-hidden="true" tabindex="-1">
          <source src="./media/home/excerpt.webm" type="video/webm"><source src="./media/home/excerpt.mp4" type="video/mp4">
        </video>
        <div class="veil"></div>
        <div class="copy">
          <div class="eyebrow">${n(l.name)} · ${n(s.location.replace(/ *[(]site survey pending[)]/i,``))}</div>
          <h1>${n(l.headline??l.name)}</h1>
          <div class="opening-links">
            <a class="btn primary" href="#/film">Watch the Film</a>
            <a class="btn" href="#/explore">Explore in 3D</a>
          </div>
        </div>
        <button class="bg-pause" id="bg-pause" type="button" aria-pressed="${m}">${m?`Play background`:`Pause background`}</button>
      </section>
      <section class="wrap sections" aria-label="Explore the residence">
        <ul class="ways">${i.map(e=>{let t=f[e.img];return`<li><a class="way" href="${e.href}">${t?`<span class="way-photo"><img src="${t.file}" alt="" loading="lazy" width="${t.w}" height="${t.h}">
            ${e.img===`front`&&f.axon?`<img class="way-model" src="${f.axon.file}" alt="" loading="lazy">`:``}</span>`:``}
            <span class="way-title">${e.title}</span><span class="way-sub">${e.sub}</span></a></li>`}).join(``)}</ul>
      </section>
      <section class="wrap"><p class="note">${n(s.illustrative_note)} Preliminary design for the architect's review; structure, roof, foundations,
      drainage and services are subject to design and approval by registered professionals.</p></section>`,a(),window.addEventListener(`scroll`,a,{passive:!0});let h=o.querySelector(`#bg`),g=o.querySelector(`#bg-pause`),_=()=>{g.hidden=!0};h.addEventListener(`error`,_,!0),h.querySelector(`source:last-child`)?.addEventListener(`error`,_);let v=!m;g.onclick=()=>{v=!v,v?(h.play().catch(_),g.textContent=`Pause background`,g.setAttribute(`aria-pressed`,`false`)):(h.autoplay=!1,h.pause(),g.textContent=`Play background`,g.setAttribute(`aria-pressed`,`true`))},h.addEventListener(`play`,()=>{v||h.pause()})}};export{o as page};