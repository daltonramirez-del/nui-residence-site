import{a as e,c as t,d as n,g as r,h as i,i as a,n as o,o as s,p as c,r as l,s as u,y as d}from"./index-DY9XB4Uc.js";var f=[{href:`#/home`,title:`Your Home`,sub:`Discover the residence`,img:`hero`},{href:`#/film`,title:`Cinematic Home Tour`,sub:`Enjoy the film`,img:`dusk`},{href:`#/explore`,title:`Explore in 3D`,sub:`Walk and interact`,img:`axon`},{href:`#/studio`,title:`Design Studio`,sub:`Customize and personalize`,img:`kitchen`},{href:`#/review`,title:`Architect Review`,sub:`Inspect and evaluate`,img:`front`}],p=80,m=[{at:0,title:`The site`,text:`A garden plot, with the path and parking already laid out.`},{at:.14,title:`Floors and rooms`,text:`The floor sits {ffl} cm above the garden, on a stone-faced plinth.`},{at:.3,title:`Walls and windows`,text:`Concrete-block walls frame {beds} bedrooms and {baths} bathrooms.`},{at:.46,title:`The split roof`,text:`Two roof planes at {pitch}, with a band of high windows where they meet.`},{at:.74,title:`Your home`,text:`{area} m² of living space, ready to explore.`}];function h(){document.body.classList.toggle(`over-film`,window.scrollY<12&&!!document.querySelector(`.landing-hero`))}var g=[],_={unmount(){window.removeEventListener(`scroll`,h),document.body.classList.remove(`over-film`),g.forEach(e=>e()),g=[]},title:``,async mount(n){let[_,x,S]=await Promise.all([r(),i().catch(()=>({items:[]})),d()]),C=t(),w=C.home,T=_.facts,E=e=>x.items.find(t=>t.id===e),D={hero:E(w.hero),front:E(`EXT-02-FRONT`),axon:E(w.axon),kitchen:E(w.kitchen),dusk:w.dusk.map(E).find(Boolean)},O=D.hero,k=e=>e.toLocaleString(document.documentElement.lang,{maximumFractionDigits:1}),A={ffl:Math.round(T.ffl_above_assumed_grade_m*100),beds:T.bedrooms,baths:T.bathrooms,pitch:T.roof_pitch[0],area:k(T.gross_floor_area_m2)},j=C.headline??C.name;n.innerHTML=`
      <section class="landing-hero" aria-label="${c(u(`Introduction`))}">
        <video id="bg" muted playsinline loop preload="metadata" poster="${O?.file??``}" aria-hidden="true" tabindex="-1">
          <source src="./media/home/excerpt.webm" type="video/webm"><source src="./media/home/excerpt.mp4" type="video/mp4">
        </video>
        <div class="veil"></div>
        <div class="copy">
          <div class="eyebrow">${c(C.name)} · ${c(_.location.replace(/ *[(]site survey pending[)]/i,``))}</div>
          <h1 data-reveal="lines" aria-label="${c(u(j))}"><span aria-hidden="true">${s(u(j))}</span></h1>
          <div class="opening-links" data-reveal>
            <a class="btn primary" href="#/film">${c(u(`Watch the Film`))}</a>
            <a class="btn" href="#/explore">${c(u(`Explore in 3D`))}</a>
          </div>
        </div>
        <a class="scroll-cue" href="#build" data-reveal><span>${c(u(`Scroll to see it built`))}</span><i aria-hidden="true"></i></a>
        <button class="bg-pause" id="bg-pause" type="button" aria-pressed="true">${c(u(`Play background`))}</button>
      </section>

      <section class="build" id="build" aria-labelledby="h-build" style="--frames:${p}">
        <div class="build-pin">
          <canvas class="build-canvas" aria-hidden="true"></canvas>
          <img class="build-still" alt="" hidden>
          <div class="build-veil"></div>
          <div class="build-copy">
            <div class="eyebrow">${c(u(`From the ground up`))}</div>
            <h2 id="h-build" class="visually-hidden">${c(u(`How the house comes together`))}</h2>
            <ol class="build-steps">${m.map((e,t)=>`<li data-step="${t}"><span class="n">0${t+1}</span><h3>${c(u(e.title))}</h3><p>${c(u(e.text,A))}</p></li>`).join(``)}</ol>
            <a class="btn primary build-cta" href="#/explore">${c(u(`Walk inside`))}</a>
          </div>
          <div class="build-progress" aria-hidden="true"><i></i></div>
        </div>
      </section>

      <section class="wrap plan-story" aria-labelledby="h-plan">
        <div class="plan-copy">
          <div class="eyebrow" data-reveal>${c(u(`The plan`))}</div>
          <h2 id="h-plan" data-reveal="lines" aria-label="${c(u(`Every room, drawn to the millimetre`))}"><span aria-hidden="true">${s(u(`Every room, drawn to the millimetre`))}</span></h2>
          <p data-reveal>${c(u(`One open room for living, dining and cooking, with three bedrooms around a quiet hall.`))}</p>
          <dl class="figures">
            <div data-reveal><dt>${c(u(`Floor area`))}</dt><dd><b data-count="${T.gross_floor_area_m2}" data-dec="1">${k(T.gross_floor_area_m2)}</b> m²</dd></div>
            <div data-reveal><dt>${c(u(`Bedrooms`))}</dt><dd><b data-count="${T.bedrooms}">${T.bedrooms}</b></dd></div>
            <div data-reveal><dt>${c(u(`Bathrooms`))}</dt><dd><b data-count="${T.bathrooms}">${T.bathrooms}</b></dd></div>
            <div data-reveal><dt>${c(u(`Highest ceiling`))}</dt><dd><b data-count="${T.living_ceiling_m[1]}" data-dec="2">${T.living_ceiling_m[1]}</b> m</dd></div>
          </dl>
          <a class="btn" href="#/review/plan" data-reveal>${c(u(`Open the full plan`))}</a>
        </div>
        <figure class="plan-draw" aria-label="${c(u(`Floor plan`))}">${b(S)}</figure>
      </section>

      ${D.dusk&&O?`<section class="wipe" aria-labelledby="h-wipe">
        <div class="wipe-pin">
          <img class="wipe-a" src="${O.file}" alt="${c(u(`The house in daylight`))}" loading="lazy">
          <img class="wipe-b" src="${D.dusk.file}" alt="${c(u(`The house in the evening`))}" loading="lazy">
          <div class="wipe-line" aria-hidden="true"></div>
          <div class="wipe-copy"><div class="eyebrow">${c(u(`Day into evening`))}</div><h2 id="h-wipe">${c(u(`Light from morning to night`))}</h2></div>
          <span class="wipe-tag a" aria-hidden="true">${c(u(`Day`))}</span><span class="wipe-tag b" aria-hidden="true">${c(u(`Evening`))}</span>
        </div>
      </section>`:``}

      <section class="wrap sections" aria-label="${c(u(`Explore the residence`))}">
        <div class="eyebrow" data-reveal>${c(u(`Five ways in`))}</div>
        <ul class="ways">${f.map((e,t)=>{let n=D[e.img];return`<li data-reveal style="--d:${t}"><a class="way" href="${e.href}">${n?`<span class="way-photo"><img src="${n.file}" alt="" loading="lazy" width="${n.w}" height="${n.h}">
            ${e.img===`front`&&D.axon?`<img class="way-model" src="${D.axon.file}" alt="" loading="lazy">`:``}</span>`:``}
            <span class="way-title">${c(u(e.title))}</span><span class="way-sub">${c(u(e.sub))}</span></a></li>`}).join(``)}</ul>
      </section>
      <section class="wrap"><p class="note">${c(u(_.illustrative_note))} ${c(u(`Preliminary design for the architect's review; structure, roof, foundations, drainage and services are subject to design and approval by registered professionals.`))}</p></section>`,h(),window.addEventListener(`scroll`,h,{passive:!0}),g.push(l(n)),n.querySelectorAll(`[data-count]`).forEach(e=>g.push(o(e,+e.dataset.count,+(e.dataset.dec??0))));let M=n.querySelector(`#bg`),N=n.querySelector(`#bg-pause`),P=()=>{N.hidden=!0};M.addEventListener(`error`,P,!0),M.querySelector(`source:last-child`)?.addEventListener(`error`,P);let F=!1;N.onclick=()=>{F=!F,F?(M.play().catch(P),N.textContent=u(`Pause background`),N.setAttribute(`aria-pressed`,`false`)):(M.autoplay=!1,M.pause(),N.textContent=u(`Play background`),N.setAttribute(`aria-pressed`,`true`))},M.addEventListener(`play`,()=>{F||M.pause()}),v(n.querySelector(`.build`)),y(n.querySelector(`.plan-draw`));let I=n.querySelector(`.wipe`);I&&g.push(a(I,t=>{let n=Math.min(1,Math.max(0,(t-.15)/.7));I.style.setProperty(`--wipe`,String(e()?1:n))}))}};function v(t){let n=t.querySelector(`.build-canvas`),r=n.getContext(`2d`),i=[...t.querySelectorAll(`.build-steps li`)],o=`./media/build/${innerWidth<900||navigator.connection?.saveData?`s`:`l`}/`,s=e=>`${o}f${String(e).padStart(3,`0`)}.webp`,c=Array(p).fill(null),l=0,u=-1,d=e=>{let n=0;m.forEach((t,r)=>{e>=t.at&&(n=r)}),i.forEach((e,t)=>e.classList.toggle(`on`,t===n)),t.style.setProperty(`--p`,e.toFixed(4)),t.classList.toggle(`done`,e>.74)};if(e()){let e=t.querySelector(`.build-still`);e.src=s(79),e.hidden=!1,n.hidden=!0,t.classList.add(`still`),i.forEach(e=>e.classList.add(`on`));return}let f=()=>{let e=n.getBoundingClientRect(),t=Math.min(2,devicePixelRatio||1);n.width=Math.round(e.width*t),n.height=Math.round(e.height*t),u=-1,_()},h=e=>{for(let t=0;t<p;t++)for(let n of[e-t,e+t])if(n>=0&&n<p&&c[n]?.complete&&c[n].naturalWidth)return n;return-1},_=()=>{let e=h(l);if(e<0||e===u)return;u=e;let t=c[e],i=n.height>n.width,a=i?n.width/(t.naturalWidth*.68):Math.max(n.width/t.naturalWidth,n.height/t.naturalHeight),o=t.naturalWidth*a,s=t.naturalHeight*a;i&&(r.fillStyle=`#16201b`,r.fillRect(0,0,n.width,n.height));let d=i?n.height*.4-s/2:(n.height-s)/2;if(r.drawImage(t,(n.width-o)/2,d,o,s),i)for(let[e,t]of[[d,d+s*.12],[d+s,d+s*.82]]){let i=r.createLinearGradient(0,e,0,t);i.addColorStop(0,`#16201b`),i.addColorStop(1,`rgba(22,32,27,0)`),r.fillStyle=i,r.fillRect(0,Math.min(e,t),n.width,Math.abs(t-e))}},v=!1,y=()=>{if(v)return;v=!0;let e=[...Array(p).keys()].sort((e,t)=>(e%8==0?0:1)-(t%8==0?0:1)||e-t),t=0,n=()=>{if(t>=e.length)return;let r=e[t++],i=new Image;i.decoding=`async`,i.onload=()=>{c[r]=i,(Math.abs(r-l)<Math.abs(u-l)||u<0)&&(u=-1,_()),n()},i.onerror=n,i.src=s(r)};for(let e=0;e<4;e++)n()},b=new IntersectionObserver(([e])=>{e.isIntersecting&&(y(),b.disconnect())},{rootMargin:`150% 0px`});b.observe(t),g.push(()=>b.disconnect()),addEventListener(`resize`,f),g.push(()=>removeEventListener(`resize`,f)),requestAnimationFrame(f),g.push(a(t,e=>{l=Math.round(Math.min(1,e/.92)*79),_(),d(e)})),d(0)}function y(t){if(e()){t.classList.add(`drawn`);return}let n=new IntersectionObserver(([e])=>{e.isIntersecting&&(t.classList.add(`drawn`),n.disconnect())},{threshold:.3});n.observe(t),g.push(()=>n.disconnect())}function b(e){let t=e=>e.map(([e,t])=>`${e.toFixed(3)},${(-t).toFixed(3)}`).join(` `),r=[...e.envelope,...e.decks.flatMap(e=>e.polygon),...e.stairs.flatMap(e=>e.outline)],i=r.map(e=>e[0]),a=r.map(e=>e[1]),o=Math.min(...i)-.4,s=Math.max(...i)+.4,l=Math.min(...a)-.4,d=Math.max(...a)+.4,f=e=>u(e[0]+e.slice(1).toLowerCase().replace(`living / dining / kitchen`,`living · dining · kitchen`)),p=0;return`<svg viewBox="${o} ${-d} ${s-o} ${d-l}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${c(u(`Ground floor plan of the house`))}">
    ${e.decks.map(e=>`<polygon class="d-deck" points="${t(e.polygon)}"/>`).join(``)}
    ${e.rooms.map(e=>`<polygon class="d-room" points="${t(e.polygon)}"/>`).join(``)}
    ${e.walls.map(e=>e.polygons.map(e=>`<polygon class="d-wall" pathLength="1" style="--i:${p++}" points="${t(e)}"/>`).join(``)).join(``)}
    ${e.columns.map(e=>`<polygon class="d-wall" pathLength="1" style="--i:${p++}" points="${t(e.polygon)}"/>`).join(``)}
    ${e.openings.filter(e=>e.category===`window`||e.type===`sliding`).map(e=>`<line class="d-glaze" x1="${e.jambs[0][0]}" y1="${-e.jambs[0][1]}" x2="${e.jambs[1][0]}" y2="${-e.jambs[1][1]}"/>`).join(``)}
    ${e.rooms.filter(e=>e.area_m2>=6).map((e,t)=>{let[r,i]=n(e.polygon);return`<text class="d-label" style="--k:${t}" x="${r}" y="${-i}" text-anchor="middle">${c(f(e.name))}</text>`}).join(``)}
  </svg>`}export{_ as page};