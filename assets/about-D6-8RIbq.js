import{c as e,s as t,u as n}from"./index-CVEIGVMp.js";var r={title:`Project`,async mount(r){let i=await n(),a=i.estimate_bzd,o=i.open_decisions_open;r.innerHTML=`<section class="wrap" style="padding-top:2.2rem">
      <div class="eyebrow">${t(i.option)}</div><h1 style="font-size:clamp(2rem,4vw,3.2rem)">About the project</h1>
      <p>${t(i.title)} — ${t(i.option)}, a single-storey home in ${t(i.location)}. This site presents drawing issue ${t(i.issue)}, revision ${t(i.revision)}.</p>
      <p><strong>${i.status_lines.map(t).join(` · `)}</strong></p>
      <div class="two" style="align-items:start;margin-top:2rem">
        <div>
          <h2>Status and professional input</h2>
          <p>This is preliminary design work issued for the architect's review. It is not stamped or approved, and it is not for construction.
          Structure, roof framing and hurricane design, foundations, drainage, wastewater and services must be designed and certified by registered professionals,
          and the design is subject to review under the applicable Belize building requirements.</p>
          <h3>Items held for professional input</h3>
          <ol>${i.holds.map(e=>`<li>${t(e)}</li>`).join(``)}</ol>
          <p class="note">${o} further design questions are open in the project's decision register; they are tracked in the drawing package, not on this site.</p>
        </div>
        <div>
          <h2>Preliminary estimate</h2>
          <table class="data"><tbody>
            <tr><td>Construction, including contingency</td><td>BZD ${e(a.construction_total)}</td></tr>
            <tr><td>Project total (adds fees, survey, permits)</td><td>BZD ${e(a.project_total)}</td></tr>
            <tr><td>Project total with air conditioning</td><td>BZD ${e(a.project_with_ac)}</td></tr>
            <tr><td>Owner's budget figure</td><td>BZD ${e(a.budget_target)}</td></tr>
            <tr><th>Above the budget figure</th><th>BZD ${e(a.above_target)} (${e(a.above_target_pct,1)} %)</th></tr>
          </tbody></table>
          <p class="note" style="margin-top:.8rem"><strong>The preliminary estimate is above the owner's budget figure.</strong> The budget figure is a comparison, not a limit, and it included parking, which is excluded here. Scope and cost options are in the estimate workbook.</p>
          <p class="note" style="margin-top:.8rem">${t(a.basis)}. Rates are not quotations; a quantity surveyor's review is pending.</p>
          <h2 style="margin-top:2rem">About the images and model</h2>
          <p>${t(i.illustrative_note)} Measurements taken in the 3D model are picked on the displayed mesh and are for orientation only; the drawing set governs.</p>
        </div>
      </div>
      <h2 style="margin-top:2.4rem">Credits and licences</h2>
      <p>Landscape, furniture-styling and texture assets are CC0 (public domain dedication) from Poly Haven; they are illustrative and not part of the design.</p>
      <table class="data"><thead><tr><th>Asset</th><th>Creator</th><th>Licence</th></tr></thead><tbody>
        ${i.credits.map(e=>`<tr><td>${t(e.asset)}</td><td>${t(e.creator)}</td><td>${t(e.license)}</td></tr>`).join(``)}
      </tbody></table>
      <h3 style="margin-top:1.6rem">Software</h3>
      <table class="data"><tbody>${i.software.map(e=>`<tr><td>${t(e.name)}</td><td>${t(e.license)}</td></tr>`).join(``)}</tbody></table>
      <p class="note" style="margin-top:1.4rem">This site runs locally from the files supplied. It sends nothing over the internet, uses no tracking and stores nothing about the visitor.</p>
    </section>`}};export{r as page};