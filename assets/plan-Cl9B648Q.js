import{f as e,i as t,l as n,o as r,r as i,s as a}from"./index-B5wlNnve.js";var o=e=>e.map(([e,t])=>`${e.toFixed(3)},${(-t).toFixed(3)}`).join(` `),s=e=>e[0]+e.slice(1).toLowerCase();function c(e){let t=e.ceiling;return t.type===`flat`&&t.flat_mm?`${a(t.flat_mm)} mm, flat`:t.min_mm&&t.max_mm?`${a(t.min_mm)}–${a(t.max_mm)} mm, ${t.type===`raked`?`raked`:`open to roof`}`:`see drawings`}var l={title:`Floor plan`,async mount(l,u){let[d,f]=await Promise.all([e(),n()]),p=d.envelope,m=p.map(e=>e[0]),h=p.map(e=>e[1]),g=d.decks.flatMap(e=>e.polygon.map(e=>e[1])),_=d.stairs.flatMap(e=>e.outline.map(e=>e[1])),v=Math.min(...m)-1.6,y=Math.max(...m)+1,b=Math.min(...h,...g,..._)-1.4,x=Math.max(...h,...g,..._)+.8,S=Math.max(...m)-Math.min(...m),C=Math.max(...h)-Math.min(...h),w=`${v} ${-x} ${y-v} ${x-b}`,T=Math.min(...m),E=Math.min(...h),D=d.openings.filter(e=>e.hinge&&e.type===`single`).map(e=>{let[n,r]=Math.hypot(e.jambs[0][0]-e.hinge[0],e.jambs[0][1]-e.hinge[1])<=Math.hypot(e.jambs[1][0]-e.hinge[0],e.jambs[1][1]-e.hinge[1])?[e.jambs[0],e.jambs[1]]:[e.jambs[1],e.jambs[0]],i=[e.hinge[0]-n[0],e.hinge[1]-n[1]],a=e.hinge,o=[r[0]+i[0],r[1]+i[1]],s=Math.hypot(o[0]-a[0],o[1]-a[1]),c=(o[0]-a[0])/s,l=(o[1]-a[1])/s,u=d.rooms.find(t=>t.id===e.swing_into),f=[-l,c];if(u){let e=t(u.polygon);(e[0]-a[0])*f[0]+(e[1]-a[1])*f[1]<0&&(f=[l,-c])}let p=[a[0]+f[0]*s,a[1]+f[1]*s],m=(o[0]-a[0])*(p[1]-a[1])-(o[1]-a[1])*(p[0]-a[0]);return`<path class="swing" d="M${p[0]},${-p[1]} L${a[0]},${-a[1]} M${o[0]},${-o[1]} A${s},${s} 0 0 ${m>0?0:1} ${p[0]},${-p[1]}"/>`}).join(``);l.innerHTML=`
      <section class="wrap" style="padding-top:2.2rem">
        <div class="eyebrow">Ground floor · issue ${r(f.issue)} · revision ${r(f.revision)}</div>
        <h1 style="font-size:clamp(2rem,4vw,3.2rem)">Floor plan</h1>
        <div class="plan-wrap">
          <figure style="margin:0">
            <svg class="plan-svg" viewBox="${w}" role="group" aria-label="Floor plan. Select a room for its details." xmlns="http://www.w3.org/2000/svg">
              ${d.decks.map(e=>`<polygon class="deck" points="${o(e.polygon)}"><title>${r(s(e.name))}</title></polygon>`).join(``)}
              ${d.stairs.map(e=>`<polygon class="deck" points="${o(e.outline)}"/>`).join(``)}
              ${d.rooms.map(e=>`<polygon class="room" tabindex="0" role="button" data-room="${e.id}" aria-label="${r(s(e.name))}, ${a(e.area_m2,1)} square metres" points="${o(e.polygon)}"/>`).join(``)}
              ${d.furniture.map(e=>`<polygon class="furn" points="${o(e.footprint)}"/>`).join(``)}
              ${d.walls.map(e=>e.polygons.map(t=>`<polygon class="wall${e.kind.includes(`ext`)?``:` int`}" points="${o(t)}"/>`).join(``)).join(``)}
              ${d.columns.map(e=>`<polygon class="col" points="${o(e.polygon)}"/>`).join(``)}
              ${d.openings.map(e=>`<line class="open" x1="${e.jambs[0][0]}" y1="${-e.jambs[0][1]}" x2="${e.jambs[1][0]}" y2="${-e.jambs[1][1]}"/>${e.category===`window`||e.type===`sliding`?`<line class="glaze" x1="${e.jambs[0][0]}" y1="${-e.jambs[0][1]}" x2="${e.jambs[1][0]}" y2="${-e.jambs[1][1]}"/>`:``}`).join(``)}
              ${D}
              ${d.rooms.map(e=>{let[n,i]=t(e.polygon),o=e.area_m2<6;return`<text class="label" x="${n}" y="${-i}" text-anchor="middle" style="${o?`font-size:.22px`:``}">${r(e.name.replace(`LIVING / DINING / KITCHEN`,`LIVING · DINING · KITCHEN`))}</text><text class="area" x="${n}" y="${-i+(o?.3:.38)}" text-anchor="middle">${a(e.area_m2,1)} m²</text>`}).join(``)}
              ${d.decks.map(e=>{let[n,i]=t(e.polygon);return`<text class="area" x="${n}" y="${-i}" text-anchor="middle">${r(s(e.name))} ${a(e.area_m2,1)} m²</text>`}).join(``)}
              <g aria-hidden="true">
                <line class="dim" x1="${T}" y1="${-(b+.55)}" x2="${T+S}" y2="${-(b+.55)}"/>
                <line class="dim" x1="${T}" y1="${-(b+.4)}" x2="${T}" y2="${-(b+.7)}"/><line class="dim" x1="${T+S}" y1="${-(b+.4)}" x2="${T+S}" y2="${-(b+.7)}"/>
                <text class="dimtext" x="${T+S/2}" y="${-(b+.65)}" text-anchor="middle">${a(S*1e3)}</text>
                <line class="dim" x1="${v+.6}" y1="${-E}" x2="${v+.6}" y2="${-(E+C)}"/>
                <line class="dim" x1="${v+.45}" y1="${-E}" x2="${v+.75}" y2="${-E}"/><line class="dim" x1="${v+.45}" y1="${-(E+C)}" x2="${v+.75}" y2="${-(E+C)}"/>
                <text class="dimtext" x="${v+.5}" y="${-(E+C/2)}" text-anchor="middle" transform="rotate(-90 ${v+.5} ${-(E+C/2)})">${a(C*1e3)}</text>
              </g>
            </svg>
            <figcaption class="note" style="margin-top:.8rem">Overall dimensions in millimetres to the outside face of the walls. Drawn from the issued plan geometry; the PDF drawing set governs. Furniture is indicative. Plan north is not surveyed.</figcaption>
          </figure>
          <aside class="room-info" aria-live="polite" id="info">
            <h2>Rooms</h2><p style="color:var(--muted);font-size:.9rem">Select a room on the plan or in the list.</p>
            <table class="data"><thead><tr><th>Room</th><th>Area</th></tr></thead><tbody>
              ${d.rooms.map(e=>`<tr><td><a href="#/review/plan/${e.id}">${r(s(e.name))}</a></td><td>${a(e.area_m2,2)} m²</td></tr>`).join(``)}
              <tr><th>Net internal</th><th>${a(f.facts.net_internal_area_m2,2)} m²</th></tr>
              <tr><th>Gross floor area</th><th>${a(f.facts.gross_floor_area_m2,2)} m²</th></tr>
            </tbody></table>
          </aside>
        </div>
      </section>`;let O=l.querySelector(`#info`);l.querySelectorAll(`.room`).forEach(e=>{e.addEventListener(`click`,()=>{location.hash=`#/review/plan/${e.dataset.room}`}),e.addEventListener(`keydown`,t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),location.hash=`#/review/plan/${e.dataset.room}`)})}),u&&(e=>{let t=d.rooms.find(t=>t.id===e);if(!t)return;l.querySelectorAll(`.room`).forEach(t=>t.classList.toggle(`on`,t.dataset.room===e));let n=d.openings.filter(e=>e.category===`window`).filter(e=>{let n=[(e.jambs[0][0]+e.jambs[1][0])/2,(e.jambs[0][1]+e.jambs[1][1])/2];return t.polygon.some((e,r)=>{let i=t.polygon[r],a=t.polygon[(r+1)%t.polygon.length],o=a[0]-i[0],s=a[1]-i[1],c=Math.hypot(o,s),l=((n[0]-i[0])*o+(n[1]-i[1])*s)/(c*c);return l>0&&l<1&&Math.abs((n[0]-i[0])*s-(n[1]-i[1])*o)/c<.4})});O.innerHTML=`<div class="eyebrow">${r(t.id)}</div><h2>${r(s(t.name))}</h2>
        <dl><dt>Area</dt><dd>${a(t.area_m2,2)} m²</dd><dt>Ceiling</dt><dd>${c(t)}</dd>
        <dt>Windows</dt><dd>${n.length?n.map(e=>`${r(e.mark)} ${a(e.width_mm)} wide`).join(`, `):`none`}</dd></dl>
        <p style="margin-top:1rem"><a class="btn" href="#/explore/${t.id}">See ${r(s(t.name))} in 3D</a> <a class="btn" href="#/review/plan">All rooms</a></p>`,i(`${s(t.name)}: ${a(t.area_m2,1)} square metres, ceiling ${c(t)}`)})(u)}};export{l as page};