import{a as e,c as t,p as n,r,s as i,u as a}from"./index-DPSlXv0C.js";var o=e=>e.map(([e,t])=>`${e.toFixed(3)},${(-t).toFixed(3)}`).join(` `),s=e=>e[0]+e.slice(1).toLowerCase();function c(e){let n=e.ceiling;return n.type===`flat`&&n.flat_mm?`${t(n.flat_mm)} mm, flat`:n.min_mm&&n.max_mm?`${t(n.min_mm)}–${t(n.max_mm)} mm, ${n.type===`raked`?`raked`:`open to roof`}`:`see drawings`}var l={title:`Floor plan`,async mount(l,u){let[d,f]=await Promise.all([n(),a()]),p=d.envelope,m=p.map(e=>e[0]),h=p.map(e=>e[1]),g=d.decks.flatMap(e=>e.polygon.map(e=>e[1])),_=d.stairs.flatMap(e=>e.outline.map(e=>e[1])),v=Math.min(...m)-1.6,y=Math.max(...m)+1,b=Math.min(...h,...g,..._)-1.4,x=Math.max(...h,...g,..._)+.8,S=Math.max(...m)-Math.min(...m),C=Math.max(...h)-Math.min(...h),w=`${v} ${-x} ${y-v} ${x-b}`,T=Math.min(...m),E=Math.min(...h),D=d.openings.filter(e=>e.hinge&&e.type===`single`).map(t=>{let[n,r]=Math.hypot(t.jambs[0][0]-t.hinge[0],t.jambs[0][1]-t.hinge[1])<=Math.hypot(t.jambs[1][0]-t.hinge[0],t.jambs[1][1]-t.hinge[1])?[t.jambs[0],t.jambs[1]]:[t.jambs[1],t.jambs[0]],i=[t.hinge[0]-n[0],t.hinge[1]-n[1]],a=t.hinge,o=[r[0]+i[0],r[1]+i[1]],s=Math.hypot(o[0]-a[0],o[1]-a[1]),c=(o[0]-a[0])/s,l=(o[1]-a[1])/s,u=d.rooms.find(e=>e.id===t.swing_into),f=[-l,c];if(u){let t=e(u.polygon);(t[0]-a[0])*f[0]+(t[1]-a[1])*f[1]<0&&(f=[l,-c])}let p=[a[0]+f[0]*s,a[1]+f[1]*s],m=(o[0]-a[0])*(p[1]-a[1])-(o[1]-a[1])*(p[0]-a[0]);return`<path class="swing" d="M${p[0]},${-p[1]} L${a[0]},${-a[1]} M${o[0]},${-o[1]} A${s},${s} 0 0 ${m>0?0:1} ${p[0]},${-p[1]}"/>`}).join(``);l.innerHTML=`
      <section class="wrap" style="padding-top:2.2rem">
        <div class="eyebrow">Ground floor · issue ${i(f.issue)} · revision ${i(f.revision)}</div>
        <h1 style="font-size:clamp(2rem,4vw,3.2rem)">Floor plan</h1>
        <div class="plan-wrap">
          <figure style="margin:0">
            <svg class="plan-svg" viewBox="${w}" role="group" aria-label="Floor plan. Select a room for its details." xmlns="http://www.w3.org/2000/svg">
              ${d.decks.map(e=>`<polygon class="deck" points="${o(e.polygon)}"><title>${i(s(e.name))}</title></polygon>`).join(``)}
              ${d.stairs.map(e=>`<polygon class="deck" points="${o(e.outline)}"/>`).join(``)}
              ${d.rooms.map(e=>`<polygon class="room" tabindex="0" role="button" data-room="${e.id}" aria-label="${i(s(e.name))}, ${t(e.area_m2,1)} square metres" points="${o(e.polygon)}"/>`).join(``)}
              ${d.furniture.map(e=>`<polygon class="furn" points="${o(e.footprint)}"/>`).join(``)}
              ${d.walls.map(e=>e.polygons.map(t=>`<polygon class="wall${e.kind.includes(`ext`)?``:` int`}" points="${o(t)}"/>`).join(``)).join(``)}
              ${d.columns.map(e=>`<polygon class="col" points="${o(e.polygon)}"/>`).join(``)}
              ${d.openings.map(e=>`<line class="open" x1="${e.jambs[0][0]}" y1="${-e.jambs[0][1]}" x2="${e.jambs[1][0]}" y2="${-e.jambs[1][1]}"/>${e.category===`window`||e.type===`sliding`?`<line class="glaze" x1="${e.jambs[0][0]}" y1="${-e.jambs[0][1]}" x2="${e.jambs[1][0]}" y2="${-e.jambs[1][1]}"/>`:``}`).join(``)}
              ${D}
              ${d.rooms.map(n=>{let[r,a]=e(n.polygon),o=n.area_m2<6;return`<text class="label" x="${r}" y="${-a}" text-anchor="middle" style="${o?`font-size:.22px`:``}">${i(n.name.replace(`LIVING / DINING / KITCHEN`,`LIVING · DINING · KITCHEN`))}</text><text class="area" x="${r}" y="${-a+(o?.3:.38)}" text-anchor="middle">${t(n.area_m2,1)} m²</text>`}).join(``)}
              ${d.decks.map(n=>{let[r,a]=e(n.polygon);return`<text class="area" x="${r}" y="${-a}" text-anchor="middle">${i(s(n.name))} ${t(n.area_m2,1)} m²</text>`}).join(``)}
              <g aria-hidden="true">
                <line class="dim" x1="${T}" y1="${-(b+.55)}" x2="${T+S}" y2="${-(b+.55)}"/>
                <line class="dim" x1="${T}" y1="${-(b+.4)}" x2="${T}" y2="${-(b+.7)}"/><line class="dim" x1="${T+S}" y1="${-(b+.4)}" x2="${T+S}" y2="${-(b+.7)}"/>
                <text class="dimtext" x="${T+S/2}" y="${-(b+.65)}" text-anchor="middle">${t(S*1e3)}</text>
                <line class="dim" x1="${v+.6}" y1="${-E}" x2="${v+.6}" y2="${-(E+C)}"/>
                <line class="dim" x1="${v+.45}" y1="${-E}" x2="${v+.75}" y2="${-E}"/><line class="dim" x1="${v+.45}" y1="${-(E+C)}" x2="${v+.75}" y2="${-(E+C)}"/>
                <text class="dimtext" x="${v+.5}" y="${-(E+C/2)}" text-anchor="middle" transform="rotate(-90 ${v+.5} ${-(E+C/2)})">${t(C*1e3)}</text>
              </g>
            </svg>
            <figcaption class="note" style="margin-top:.8rem">Overall dimensions in millimetres to the outside face of the walls. Drawn from the issued plan geometry; the PDF drawing set governs. Furniture is indicative. Plan north is not surveyed.</figcaption>
          </figure>
          <aside class="room-info" aria-live="polite" id="info">
            <h2>Rooms</h2><p style="color:var(--muted);font-size:.9rem">Select a room on the plan or in the list.</p>
            <table class="data"><thead><tr><th>Room</th><th>Area</th></tr></thead><tbody>
              ${d.rooms.map(e=>`<tr><td><a href="#/review/plan/${e.id}">${i(s(e.name))}</a></td><td>${t(e.area_m2,2)} m²</td></tr>`).join(``)}
              <tr><th>Net internal</th><th>${t(f.facts.net_internal_area_m2,2)} m²</th></tr>
              <tr><th>Gross floor area</th><th>${t(f.facts.gross_floor_area_m2,2)} m²</th></tr>
            </tbody></table>
          </aside>
        </div>
      </section>`;let O=l.querySelector(`#info`);l.querySelectorAll(`.room`).forEach(e=>{e.addEventListener(`click`,()=>{location.hash=`#/review/plan/${e.dataset.room}`}),e.addEventListener(`keydown`,t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),location.hash=`#/review/plan/${e.dataset.room}`)})}),u&&(e=>{let n=d.rooms.find(t=>t.id===e);if(!n)return;l.querySelectorAll(`.room`).forEach(t=>t.classList.toggle(`on`,t.dataset.room===e));let a=d.openings.filter(e=>e.category===`window`).filter(e=>{let t=[(e.jambs[0][0]+e.jambs[1][0])/2,(e.jambs[0][1]+e.jambs[1][1])/2];return n.polygon.some((e,r)=>{let i=n.polygon[r],a=n.polygon[(r+1)%n.polygon.length],o=a[0]-i[0],s=a[1]-i[1],c=Math.hypot(o,s),l=((t[0]-i[0])*o+(t[1]-i[1])*s)/(c*c);return l>0&&l<1&&Math.abs((t[0]-i[0])*s-(t[1]-i[1])*o)/c<.4})});O.innerHTML=`<div class="eyebrow">${i(n.id)}</div><h2>${i(s(n.name))}</h2>
        <dl><dt>Area</dt><dd>${t(n.area_m2,2)} m²</dd><dt>Ceiling</dt><dd>${c(n)}</dd>
        <dt>Windows</dt><dd>${a.length?a.map(e=>`${i(e.mark)} ${t(e.width_mm)} wide`).join(`, `):`none`}</dd></dl>
        <p style="margin-top:1rem"><a class="btn" href="#/explore/${n.id}">See ${i(s(n.name))} in 3D</a> <a class="btn" href="#/review/plan">All rooms</a></p>`,r(`${s(n.name)}: ${t(n.area_m2,1)} square metres, ceiling ${c(n)}`)})(u)}};export{l as page};