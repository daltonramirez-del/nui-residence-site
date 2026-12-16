const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./materials-DnYigCRg.js","./index-BFfwxJZY.js","./index-Brh17HEh.css"])))=>i.map(i=>d[i]);
import{c as e,l as t,n,p as r,s as i,t as a,u as o}from"./index-BFfwxJZY.js";var s={title:`Your Home`,async mount(s,c){let[l,u,d]=await Promise.all([o(),t().catch(()=>({items:[]})),r()]),f=d.rooms.find(e=>e.id===`RM-LDK`),p=e=>u.items.find(t=>t.id===e),m=n(),h=m.home,g=p(h.hero),_=p(h.living),v=p(h.axon),y=p(h.kitchen),b=h.dusk.map(p).find(Boolean),x=l.facts,S=(e,t=``,n=!1)=>e?`<picture>${e.avif?`<source srcset="${e.avif}" type="image/avif">`:``}<img src="${e.file}" alt="${i(e.caption)}" width="${e.w}" height="${e.h}" ${n?`fetchpriority="high"`:`loading="lazy"`} class="${t}"></picture>`:``;s.innerHTML=`
      <section class="hero residence-intro" aria-label="Introduction">
        ${S(g,``,!0)}
        <div class="veil"></div>
        <div class="copy">
          <div class="eyebrow">${i(m.name)} · Your Home</div>
          <h1>${i(m.headline??m.name)}</h1>
          <div class="actions">
            <a class="btn primary" href="#/film"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8Z"/></svg>Watch the Film</a>
            <a class="btn" href="#/explore"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10"/></svg>Explore in 3D</a>
          </div>
        </div>
      </section>
      <section class="wrap design-story" aria-labelledby="h-facts">
        <div>
          <div class="eyebrow">The design</div>
          <h2 id="h-facts">Light from above</h2>
          <p>This single-storey concrete-block home brings cooking, dining and relaxing together in one open room. Where the two sides of the split roof meet, a band of high clerestory windows brings in daylight from above.</p>
        </div>
        <dl class="home-figures">
          <div><dt>Gross floor area</dt><dd>${e(x.gross_floor_area_m2,1)} <span>m²</span></dd></div>
          <div><dt>Bedrooms</dt><dd>${x.bedrooms}</dd></div>
          <div><dt>Bathrooms</dt><dd>${x.bathrooms}</dd></div>
          <div><dt>Roof pitch</dt><dd>${i(x.roof_pitch[0])}</dd></div>
        </dl>
      </section>
      <hr class="rule">
      <section class="wrap two" aria-labelledby="h-live">
        <div><div class="eyebrow">Living</div><h2 id="h-live">One room for the day</h2>
          <p>Living, dining and kitchen share ${e(f?.area_m2??0,1)} m² under a ceiling that rises from
          ${e(x.living_ceiling_m[0],2)} m to ${e(x.living_ceiling_m[1],2)} m at the outer side wall. Sliding doors open to the veranda at the front
          and the terrace at the back, so air can cross the room.</p>
          <a class="btn" href="#/explore/RM-LDK">See it in 3D</a></div>
        ${S(_)}
      </section>
      <section class="wrap" aria-labelledby="h-more">
        <div class="eyebrow">Ways to look</div>
        <h2 id="h-more">Explore the project</h2>
        <div class="cards">
          <a class="card" href="#/explore">${S(v)}<div class="body"><h3>Dollhouse and walk-through</h3><p>Lift the roof, cut sections, open doors, measure, walk the rooms at eye height.</p></div></a>
          <a class="card" href="#/studio">${S(y)}<div class="body"><h3>Design Studio</h3><p>Three collections in four atmospheres, on the live model.</p></div></a>
          <a class="card" href="#/review">${S(b)}<div class="body"><h3>Architect Review</h3><p>Furnished plan, areas, sections, measure and layers.</p></div></a>
        </div>
      </section>
      <section class="wrap"><p class="note">${i(l.illustrative_note)} Structure, roof, foundations, drainage and services are subject to design and approval by
      registered professionals. Preliminary estimate BZD ${e(l.estimate_bzd.project_total)}, which is BZD ${e(l.estimate_bzd.above_target)} above the owner's budget figure of BZD ${e(l.estimate_bzd.budget_target)} (${i(l.estimate_bzd.basis)}; <a href="#/review/project">details</a>).</p></section>`;let C=document.createElement(`div`);C.id=`materials`,s.appendChild(C),await(await a(async()=>{let{page:e}=await import(`./materials-DnYigCRg.js`);return{page:e}},__vite__mapDeps([0,1,2]),import.meta.url)).page.mount(C),c===`materials`&&C.scrollIntoView()}};export{s as page};