import{c as e,l as t,n,o as r}from"./index-B5wlNnve.js";var i=[{href:`#/home`,title:`Your Home`,sub:`Discover the residence`,img:`living`},{href:`#/film`,title:`Cinematic Home Tour`,sub:`Enjoy the film`,img:`hero`},{href:`#/explore`,title:`Explore in 3D`,sub:`Walk and interact`,img:`axon`},{href:`#/studio`,title:`Design Studio`,sub:`Customize and personalize`,img:`kitchen`},{href:`#/review`,title:`Architect Review`,sub:`Inspect and evaluate`,img:`dusk`}],a={title:``,async mount(a){let[o,s]=await Promise.all([t(),e().catch(()=>({items:[]}))]),c=n(),l=c.home,u=e=>s.items.find(t=>t.id===e),d={hero:u(l.hero),living:u(l.living),axon:u(l.axon),kitchen:u(l.kitchen),dusk:l.dusk.map(u).find(Boolean)},f=d.hero,p=matchMedia(`(prefers-reduced-motion: reduce)`).matches;a.innerHTML=`
      <section class="landing-hero" aria-label="Introduction">
        <video id="bg" muted playsinline loop preload="metadata" ${p?``:`autoplay`} poster="${f?.file??``}" aria-hidden="true" tabindex="-1">
          <source src="./media/home/excerpt.webm" type="video/webm"><source src="./media/home/excerpt.mp4" type="video/mp4">
        </video>
        <div class="veil"></div>
        <div class="copy">
          <div class="eyebrow">${r(c.name)} · ${r(o.location)}</div>
          <h1>${r(c.headline??c.name)}</h1>
          <p>${r(c.tagline)}</p>
        </div>
        <button class="bg-pause" id="bg-pause" type="button" aria-pressed="${p}">${p?`Play background`:`Pause background`}</button>
      </section>
      <section class="wrap sections" aria-labelledby="h-ways">
        <h2 id="h-ways">Experience a different way of living.</h2>
        <ul class="ways">${i.map(e=>{let t=d[e.img];return`<li><a class="way" href="${e.href}">${t?`<img src="${t.file}" alt="" loading="lazy" width="${t.w}" height="${t.h}">`:``}
            <span class="way-title">${e.title}</span><span class="way-sub">${e.sub}</span></a></li>`}).join(``)}</ul>
      </section>
      <section class="wrap"><p class="note">${r(o.illustrative_note)} Preliminary design for the architect's review; structure, roof, foundations,
      drainage and services are subject to design and approval by registered professionals.</p></section>`;let m=a.querySelector(`#bg`),h=a.querySelector(`#bg-pause`),g=()=>{h.hidden=!0};m.addEventListener(`error`,g,!0),m.querySelector(`source:last-child`)?.addEventListener(`error`,g);let _=!p;h.onclick=()=>{_=!_,_?(m.play().catch(g),h.textContent=`Pause background`,h.setAttribute(`aria-pressed`,`false`)):(m.autoplay=!1,m.pause(),h.textContent=`Play background`,h.setAttribute(`aria-pressed`,`true`))},m.addEventListener(`play`,()=>{_||m.pause()})}};export{a as page};