import{s as e,t}from"./progress-CkIN0BYf.js";import{n,r,s as i}from"./index-BNSHnQxF.js";var a=class{ctl;el=document.createElement(`section`);last=``;constructor(e,t){this.ctl=t,this.el.className=`panel puzzle-panel`,this.el.setAttribute(`aria-live`,`polite`),e.appendChild(this.el),this.el.addEventListener(`click`,e=>{let t=e.target.closest(`button[data-pz]`);t&&this.ctl.action(t.dataset.pz)}),this.el.addEventListener(`change`,e=>{let t=e.target;t.id===`pzTheme`&&this.ctl.setTheme(t.value),t.id===`pzDiff`&&this.ctl.setDifficulty(t.value)})}render(){let a=this.ctl.panel(),o=this.ctl.settings,s=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),c=a.phase===`solved`||a.phase===`showing`,l=a.phase===`player`||a.phase===`replying`||a.phase===`opponent`,u=`
      <header class="pz-head"><b>${s(a.title)}</b><span>${s(a.rating)}</span></header>
      <p class="pz-status ${a.alert?`alert`:``}">${s(a.status)}</p>
      <div class="pz-nums"><span class="pz-time">${s(a.time)}</span><span class="pz-err">${s(a.errors)}</span></div>
      <p class="pz-details">${s(a.details).replace(/\n/g,`<br>`)}</p>
      <p class="pz-src">${a.link?`<a href="https://${s(a.link)}" target="_blank" rel="noopener">${s(a.link)} ↗</a>`:s(a.source)}</p>
      <div class="btn-row wrap">
        ${l?`<button data-pz="hint" ${a.phase===`player`?``:`disabled`}>💡 ${a.hintsUsed>=1?n(`hint2`):n(`hint`)}</button>
        <button data-pz="solution" ${a.phase===`player`?``:`disabled`}>${n(`solution`)}</button>`:``}
        ${c?`<button data-pz="next" class="primary">${n(`next`)}</button><button data-pz="retry">${n(`retry`)}</button><button data-pz="replay">${n(`replay`)}</button>`:`<button data-pz="next">${n(`next`)}</button>`}
      </div>
      <div class="pz-sel">
        <label>${n(`theme`)} <select id="pzTheme">${e.map(e=>`<option value="${e}" ${e===o.theme?`selected`:``}>${s(i(e))}</option>`).join(``)}</select></label>
        <label>${n(`difficulty`)} <select id="pzDiff">${t.map(e=>`<option value="${e}" ${e===o.difficulty?`selected`:``}>${s(r(e))}</option>`).join(``)}</select></label>
      </div>
      <div class="btn-row"><button data-pz="menu" class="pz-menu">← ${n(`menu`)}</button>
      <button data-pz="autoplay" class="${this.ctl.autoplay?`primary`:``}" aria-pressed="${this.ctl.autoplay}">${n(`autoplay`)}: ${n(this.ctl.autoplay?`on`:`off`)}</button></div>`;if(u===this.last)return;let d=document.activeElement?.id;d===`pzTheme`||d===`pzDiff`?this.el.querySelector(`.pz-time`).textContent=a.time:(this.last=u,this.el.innerHTML=u)}set visible(e){this.el.hidden=!e}};export{a as PuzzleOverlay};