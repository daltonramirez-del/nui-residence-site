const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./materials-Becb8mgU.js","./index-B5wlNnve.js","./index-sO9M41O_.css"])))=>i.map(i=>d[i]);
import{c as e,f as t,l as n,n as r,o as i,s as a,t as o}from"./index-B5wlNnve.js";var s={title:`Your Home`,async mount(s,c){let[l,u,d]=await Promise.all([n(),e().catch(()=>({items:[]})),t()]),f=d.rooms.find(e=>e.id===`RM-LDK`),p=e=>u.items.find(t=>t.id===e),m=r(),h=m.home,g=p(h.hero),_=p(h.living),v=p(h.axon),y=p(h.kitchen),b=h.dusk.map(p).find(Boolean),x=l.facts,S=(e,t=``,n=!1)=>e?`<picture>${e.avif?`<source srcset="${e.avif}" type="image/avif">`:``}<img src="${e.file}" alt="${i(e.caption)}" width="${e.w}" height="${e.h}" ${n?`fetchpriority="high"`:`loading="lazy"`} class="${t}"></picture>`:``;s.innerHTML=`
      <section class="hero" aria-label="Introduction">
        ${S(g,``,!0)}
        <div class="veil"></div>
        <div class="copy">
          <div class="eyebrow">${i(l.option)} · ${i(l.location)}</div>
          <div class="eyebrow" style="margin:0 0 .4rem">${i(m.name)} · Your Home</div>
          <h1>${i(m.headline??m.name)}</h1>
          <p>${i(m.tagline)}</p>
          <div class="actions">
            <a class="btn primary" href="#/explore">Explore the house in 3D</a>
            <a class="btn" href="#/film">Watch the film</a>
          </div>
        </div>
      </section>
      <section class="wrap" aria-labelledby="h-facts">
        <div class="eyebrow">At a glance</div>
        <h2 id="h-facts">A single-storey home under a split roof</h2>
        <p>Three bedrooms on one side of a top-lit hall, an open living, dining and kitchen space under a rising ceiling on the other,
        and a covered veranda and rear terrace raised ${a(x.ffl_above_assumed_grade_m*1e3)} mm above the assumed ground.
        Every dimension shown here comes from the issued drawings, issue ${i(l.issue)} (revision ${i(l.revision)}).</p>
        <div class="facts" role="list">
          <div class="fact" role="listitem"><b>${a(x.gross_floor_area_m2,1)} m²</b><span>gross floor area</span></div>
          <div class="fact" role="listitem"><b>${a(x.covered_area_m2,1)} m²</b><span>under roof, with decks</span></div>
          <div class="fact" role="listitem"><b>${x.bedrooms} + ${x.bathrooms}</b><span>bedrooms + bathrooms</span></div>
          <div class="fact" role="listitem"><b>${a(x.living_ceiling_m[0],2)}–${a(x.living_ceiling_m[1],2)} m</b><span>living ceiling, raked</span></div>
          <div class="fact" role="listitem"><b>${x.roof_pitch[0]}</b><span>roof pitch (${a(x.roof_degrees[0],1)}°)</span></div>
          <div class="fact" role="listitem"><b>${a(x.envelope_m[0],1)} × ${a(x.envelope_m[1],2)} m</b><span>overall footprint</span></div>
        </div>
      </section>
      <hr class="rule">
      <section class="wrap two" aria-labelledby="h-live">
        <div><div class="eyebrow">Living</div><h2 id="h-live">One room for the day</h2>
          <p>Living, dining and kitchen share ${a(f?.area_m2??0,1)} m² under a ceiling that rises from
          ${a(x.living_ceiling_m[0],2)} m to ${a(x.living_ceiling_m[1],2)} m at the outer side wall. Sliding doors open to the veranda at the front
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
      registered professionals. Preliminary estimate BZD ${a(l.estimate_bzd.project_total)}, which is BZD ${a(l.estimate_bzd.above_target)} above the owner's budget figure of BZD ${a(l.estimate_bzd.budget_target)} (${i(l.estimate_bzd.basis)}; <a href="#/review/project">details</a>).</p></section>`;let C=document.createElement(`div`);C.id=`materials`,s.appendChild(C),await(await o(async()=>{let{page:e}=await import(`./materials-Becb8mgU.js`);return{page:e}},__vite__mapDeps([0,1,2]),import.meta.url)).page.mount(C),c===`materials`&&C.scrollIntoView()}};export{s as page};