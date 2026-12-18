const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./materials-LKDoAPKt.js","./index-CHr_wOs8.js","./index-Dm7UeiDl.css"])))=>i.map(i=>d[i]);
import{c as e,g as t,h as n,m as r,p as i,s as a,t as o,y as s}from"./index-CHr_wOs8.js";var c={title:`Your Home`,async mount(c,l){let[u,d,f]=await Promise.all([t(),n().catch(()=>({items:[]})),s()]),p=f.rooms.find(e=>e.id===`RM-LDK`),m=e=>d.items.find(t=>t.id===e),h=e(),g=h.home,_=m(g.hero),v=m(g.living),y=m(g.axon),b=m(g.kitchen),x=g.dusk.map(m).find(Boolean),S=u.facts,C=(e,t=``,n=!1)=>e?`<picture>${e.avif?`<source srcset="${e.avif}" type="image/avif">`:``}<img src="${e.file}" alt="${i(e.caption)}" width="${e.w}" height="${e.h}" ${n?`fetchpriority="high"`:`loading="lazy"`} class="${t}"></picture>`:``;c.innerHTML=`
      <section class="hero residence-intro" aria-label="Introduction">
        ${C(_,``,!0)}
        <div class="veil"></div>
        <div class="copy">
          <div class="eyebrow">${i(h.name)} · Your Home</div>
          <h1>${i(h.headline??h.name)}</h1>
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
          <div><dt>Gross floor area</dt><dd>${r(S.gross_floor_area_m2,1)} <span>m²</span></dd></div>
          <div><dt>Bedrooms</dt><dd>${S.bedrooms}</dd></div>
          <div><dt>Bathrooms</dt><dd>${S.bathrooms}</dd></div>
          <div><dt>Roof pitch</dt><dd>${i(S.roof_pitch[0])}</dd></div>
        </dl>
      </section>
      <hr class="rule">
      <section class="wrap two" aria-labelledby="h-live">
        <div><div class="eyebrow">Living</div><h2 id="h-live">One room for the day</h2>
          <p>Living, dining and kitchen share ${r(p?.area_m2??0,1)} m² under a ceiling that rises from
          ${r(S.living_ceiling_m[0],2)} m to ${r(S.living_ceiling_m[1],2)} m at the outer side wall. Sliding doors open to the veranda at the front
          and the terrace at the back, so air can cross the room.</p>
          <a class="btn" href="#/explore/RM-LDK">See it in 3D</a></div>
        ${C(v)}
      </section>
      <section class="wrap" aria-labelledby="h-more">
        <div class="eyebrow">Ways to look</div>
        <h2 id="h-more">Explore the project</h2>
        <div class="cards">
          <a class="card" href="#/explore">${C(y)}<div class="body"><h3>Dollhouse and walk-through</h3><p>Lift the roof, cut sections, open doors, measure, walk the rooms at eye height.</p></div></a>
          <a class="card" href="#/studio">${C(b)}<div class="body"><h3>Design Studio</h3><p>Three collections in four atmospheres, on the live model.</p></div></a>
          <a class="card" href="#/review">${C(x)}<div class="body"><h3>Architect Review</h3><p>Furnished plan, areas, sections, measure and layers.</p></div></a>
        </div>
      </section>
      <section class="wrap"><p class="note">${i(a(`Furniture, planting and surroundings are illustrative. The drawings govern.`))}</p></section>`;let w=document.createElement(`div`);w.id=`materials`,c.appendChild(w),await(await o(async()=>{let{page:e}=await import(`./materials-LKDoAPKt.js`);return{page:e}},__vite__mapDeps([0,1,2]),import.meta.url)).page.mount(w),l===`materials`&&w.scrollIntoView()}};export{c as page};