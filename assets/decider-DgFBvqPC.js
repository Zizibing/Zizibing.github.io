import{t as S,a as T,b as q,r as z,q as D,i as w,h as H,c as I,u as A,d as G,e as B,g as O,D as C,f as N}from"./index-CtURgB8w.js";const P=[{key:"home",label:"自己做",tier:1},{key:"canteen",label:"食堂",tier:1},{key:"takeout",label:"点外卖",tier:2},{key:"dineout",label:"下馆子",tier:3}];let l=null;function _(t){const a=C.filter(o=>o.meal==="main").filter(o=>!N(o.name,t.avoid)),s=a.filter(o=>o.tier===t.tier);return s.length>=3?s:a}function j(t,n){let a=0;return t.kcal<=n.remaining?a+=34:a+=Math.max(0,34-(t.kcal-n.remaining)/7),a+=Math.max(0,22-Math.abs(t.kcal-n.remaining)/26),a+=Math.min(26,t.protein/Math.max(1,n.proteinGap||20)*18),n.tags.length&&t.tags.some(s=>n.tags.includes(s))&&(a+=7),t.tier===n.tier&&(a+=10),a}function K(t){const n=_(t),a=n.map(s=>({d:s,s:j(s,t)+Math.random()*8})).sort((s,o)=>o.s-s.s).slice(0,4).map(s=>s.d);return a.length?a:n}function R(t,n){if(t.kcal<=n.remaining){const a=n.remaining-t.kcal;return n.proteinGap>12?t.protein>=n.proteinGap?`热量 ${t.kcal} kcal，吃完还剩 ${a}，蛋白 ${t.protein}g 正好补上缺口`:`热量 ${t.kcal} kcal，吃完还剩 ${a}，蛋白 ${t.protein}g 能补掉大半`:`热量 ${t.kcal} kcal，还在你今天剩的 ${n.remaining} kcal 里`}return`稍微超一点（+${t.kcal-n.remaining} kcal），但蛋白 ${t.protein}g 值得这一顿`}function y(){const t=new Date().getHours();return t<10?"breakfast":t<15?"lunch":t<21?"dinner":"snack"}function U(){const t=y();return t==="breakfast"?"早餐吃什么":t==="lunch"?"午餐吃什么":t==="dinner"?"晚餐吃什么":"加餐吃什么"}function J(){const n=O().profile;if(!n){S("先完成建档，推荐才准");return}const a=T(n),s=q(z()),o=Math.max(0,a.budget-s.kcal),v=Math.max(0,Math.round(a.protein-s.protein)),E=n.constitutionTags?.length?n.constitutionTags:[n.constitution||"平和"],u={remaining:o,proteinGap:v,tier:2,avoid:n.allergens||[],tags:E};D("#deciderPage")?.remove();const r=document.createElement("div");r.id="deciderPage",r.style.cssText="position:absolute;inset:0;z-index:47;background:rgba(22,26,18,.5);backdrop-filter:blur(5px);display:flex;align-items:flex-end;animation:fade-in .18s ease both",r.innerHTML=`
    <div style="width:100%;background:var(--c-bg);border-radius:24px 24px 0 0;padding:10px 18px calc(16px + env(safe-area-inset-bottom));animation:push-up .3s cubic-bezier(.22,.9,.3,1) both;box-shadow:0 -12px 40px rgba(20,30,10,.18)">
      <div style="width:38px;height:4px;border-radius:2px;background:rgba(45,42,38,.14);margin:0 auto 12px"></div>
      <div style="display:flex;align-items:flex-start;gap:8px">
        <div style="flex:1">
          <div class="hdr__title" style="font-size:18px">${U()}</div>
          <div class="tiny" style="margin-top:3px">还剩 <b class="mono">${o}</b> kcal${v?` · 蛋白差 ${v}g`:""}，我来定</div>
        </div>
        <button class="btn btn--icon btn--ghost" data-close>${w("close",18)}</button>
      </div>

      <div class="dchips" id="dchips">
        ${P.map(e=>`<button class="dchip${e.tier===2?" dchip--on":""}" data-scene="${e.key}" data-tier="${e.tier}">${e.label}</button>`).join("")}
      </div>

      <div class="dres" id="dres">
        <div class="dres__spin">准备中…</div>
      </div>

      <div style="display:flex;gap:10px;margin-top:14px">
        <button class="btn btn--ghost" id="againSpin" style="flex:1">${w("refresh",16)} 换一个</button>
        <button class="btn btn--primary" id="eatIt" style="flex:1.25" disabled>就吃这个</button>
      </div>
      <div class="tiny center" style="margin-top:10px">手机上摇一摇也能换一个 · 建议基于今天已记的数据，不是医疗建议</div>
    </div>
  `,H().append(r);const d=r.querySelector("#dres"),h=r.querySelector("#eatIt");let m=null;const $=(e,i)=>{const c={breakfast:"早餐",lunch:"午餐",dinner:"晚餐",snack:"加餐"}[y()];d.innerHTML=`
      <div class="dres__meal">${c} · 推荐</div>
      <div class="dres__name">${e.name}</div>
      <div class="dres__portion">${e.portion}</div>
      <div class="dres__kv">
        <div><b class="mono">${e.kcal}</b><span>kcal</span></div>
        <div><b class="mono">${e.protein}</b><span>蛋白 g</span></div>
        <div><b class="mono">${e.fat}</b><span>脂肪 g</span></div>
        <div><b class="mono">${e.carb}</b><span>碳水 g</span></div>
      </div>
      ${i?`<div class="dres__why">${R(e,u)}</div>`:""}
    `,i?d.classList.add("dres--on"):d.classList.remove("dres--on")},b=()=>{l&&clearTimeout(l),m=null,h.disabled=!0;const e=K(u),i=_(u);if(!i.length||!e.length){d.innerHTML='<div class="dres__spin">按当前忌口暂时没有可推荐的菜，先去「计划」或「我的」调整忌口设置</div>',d.classList.remove("dres--on"),l=null;return}let c=0,p=52,g=0;const M=()=>{if($(i[Math.floor(Math.random()*i.length)],!1),g+=p,c++,g>900){const L=e[Math.floor(Math.random()*e.length)];m=L,$(L,!0),h.disabled=!1,l=null;return}p+=c>6?16:0,l=window.setTimeout(M,p)};M()};r.querySelectorAll(".dchip").forEach(e=>{e.addEventListener("click",()=>{r.querySelectorAll(".dchip").forEach(i=>i.classList.remove("dchip--on")),e.classList.add("dchip--on"),u.tier=Number(e.dataset.tier),b()})}),r.querySelector("#againSpin")?.addEventListener("click",b);let f={x:0,y:0,z:0};const x=e=>{const i=e.accelerationIncludingGravity;if(!i)return;const c=Math.abs((i.x||0)-f.x),p=Math.abs((i.y||0)-f.y),g=Math.abs((i.z||0)-f.z);f={x:i.x||0,y:i.y||0,z:i.z||0},c+p+g>30&&b()};window.addEventListener("devicemotion",x);const k=()=>{l&&clearTimeout(l),window.removeEventListener("devicemotion",x),r.remove()};r.querySelector("[data-close]")?.addEventListener("click",k),r.addEventListener("click",e=>{e.target===r&&k()}),h.addEventListener("click",()=>{if(!m)return;const e=m,i={id:A("rec"),date:I(),meal:y(),source:"quick",name:e.name,items:[{name:e.name,kcal:e.kcal,kcalLow:Math.round(e.kcal*.85),kcalHigh:Math.round(e.kcal*1.15),protein:e.protein,fat:e.fat,carb:e.carb,portion:e.portion,confidence:.8}],totalKcal:e.kcal,protein:e.protein,fat:e.fat,carb:e.carb,createdAt:new Date().toISOString(),editableUntil:new Date(Date.now()+24*3600*1e3).toISOString(),userConfirmed:!0};G(i),k(),B.render(),S(`已记下「${e.name}」 ${e.kcal} kcal`)}),b()}function Q(t,n){return t<=0?"今天的预算已经用完，想吃可以少份量":n>15?`还差 ${n}g 蛋白，帮你挑个能补上的`:`只剩 ${t} kcal，别再纠结了`}export{Q as deciderLine,J as openDecider};
