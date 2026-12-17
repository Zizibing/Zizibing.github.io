import{t as S,a as T,b as q,r as z,q as D,i as w,h as I,c as H,u as A,d as G,e as B,g as O,D as C}from"./index-WruwZyU1.js";const N=[{key:"home",label:"自己做",tier:1},{key:"canteen",label:"食堂",tier:1},{key:"takeout",label:"点外卖",tier:2},{key:"dineout",label:"下馆子",tier:3}];let d=null;function E(t){const n=C.filter(o=>o.meal==="main").filter(o=>!t.avoid.some(c=>c&&o.name.includes(c))),s=n.filter(o=>o.tier===t.tier);return s.length>=3?s:n}function P(t,a){let n=0;return t.kcal<=a.remaining?n+=34:n+=Math.max(0,34-(t.kcal-a.remaining)/7),n+=Math.max(0,22-Math.abs(t.kcal-a.remaining)/26),n+=Math.min(26,t.protein/Math.max(1,a.proteinGap||20)*18),a.tags.length&&t.tags.some(s=>a.tags.includes(s))&&(n+=7),t.tier===a.tier&&(n+=10),n}function j(t){const a=E(t),n=a.map(s=>({d:s,s:P(s,t)+Math.random()*8})).sort((s,o)=>o.s-s.s).slice(0,4).map(s=>s.d);return n.length?n:a}function K(t,a){if(t.kcal<=a.remaining){const n=a.remaining-t.kcal;return a.proteinGap>12?t.protein>=a.proteinGap?`热量 ${t.kcal} kcal，吃完还剩 ${n}，蛋白 ${t.protein}g 正好补上缺口`:`热量 ${t.kcal} kcal，吃完还剩 ${n}，蛋白 ${t.protein}g 能补掉大半`:`热量 ${t.kcal} kcal，还在你今天剩的 ${a.remaining} kcal 里`}return`稍微超一点（+${t.kcal-a.remaining} kcal），但蛋白 ${t.protein}g 值得这一顿`}function L(){const t=new Date().getHours();return t<10?"breakfast":t<15?"lunch":t<21?"dinner":"snack"}function U(){const a=O().profile;if(!a){S("先完成建档，推荐才准");return}const n=T(a),s=q(z()),o=Math.max(0,n.budget-s.kcal),c=Math.max(0,Math.round(n.protein-s.protein)),_=a.constitutionTags?.length?a.constitutionTags:[a.constitution||"平和"],u={remaining:o,proteinGap:c,tier:2,avoid:a.allergens||[],tags:_};D("#deciderPage")?.remove();const r=document.createElement("div");r.id="deciderPage",r.style.cssText="position:absolute;inset:0;z-index:47;background:rgba(22,26,18,.5);backdrop-filter:blur(5px);display:flex;align-items:flex-end;animation:fade-in .18s ease both",r.innerHTML=`
    <div style="width:100%;background:var(--c-bg);border-radius:24px 24px 0 0;padding:10px 18px calc(16px + env(safe-area-inset-bottom));animation:push-up .3s cubic-bezier(.22,.9,.3,1) both;box-shadow:0 -12px 40px rgba(20,30,10,.18)">
      <div style="width:38px;height:4px;border-radius:2px;background:rgba(45,42,38,.14);margin:0 auto 12px"></div>
      <div style="display:flex;align-items:flex-start;gap:8px">
        <div style="flex:1">
          <div class="hdr__title" style="font-size:18px">今晚吃什么</div>
          <div class="tiny" style="margin-top:3px">还剩 <b class="mono">${o}</b> kcal${c?` · 蛋白差 ${c}g`:""}，我来定</div>
        </div>
        <button class="btn btn--icon btn--ghost" data-close>${w("close",18)}</button>
      </div>

      <div class="dchips" id="dchips">
        ${N.map(e=>`<button class="dchip${e.tier===2?" dchip--on":""}" data-scene="${e.key}" data-tier="${e.tier}">${e.label}</button>`).join("")}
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
  `,I().append(r);const v=r.querySelector("#dres"),h=r.querySelector("#eatIt");let m=null;const y=(e,i)=>{const l={breakfast:"早餐",lunch:"午餐",dinner:"晚餐",snack:"加餐"}[L()];v.innerHTML=`
      <div class="dres__meal">${l} · 推荐</div>
      <div class="dres__name">${e.name}</div>
      <div class="dres__portion">${e.portion}</div>
      <div class="dres__kv">
        <div><b class="mono">${e.kcal}</b><span>kcal</span></div>
        <div><b class="mono">${e.protein}</b><span>蛋白 g</span></div>
        <div><b class="mono">${e.fat}</b><span>脂肪 g</span></div>
        <div><b class="mono">${e.carb}</b><span>碳水 g</span></div>
      </div>
      ${i?`<div class="dres__why">${K(e,u)}</div>`:""}
    `,i?v.classList.add("dres--on"):v.classList.remove("dres--on")},b=()=>{d&&clearTimeout(d),m=null,h.disabled=!0;const e=j(u),i=E(u);let l=0,p=52,g=0;const x=()=>{if(y(i[Math.floor(Math.random()*i.length)],!1),g+=p,l++,g>900){const M=e[Math.floor(Math.random()*e.length)];m=M,y(M,!0),h.disabled=!1,d=null;return}p+=l>6?16:0,d=window.setTimeout(x,p)};x()};r.querySelectorAll(".dchip").forEach(e=>{e.addEventListener("click",()=>{r.querySelectorAll(".dchip").forEach(i=>i.classList.remove("dchip--on")),e.classList.add("dchip--on"),u.tier=Number(e.dataset.tier),b()})}),r.querySelector("#againSpin")?.addEventListener("click",b);let f={x:0,y:0,z:0};const $=e=>{const i=e.accelerationIncludingGravity;if(!i)return;const l=Math.abs((i.x||0)-f.x),p=Math.abs((i.y||0)-f.y),g=Math.abs((i.z||0)-f.z);f={x:i.x||0,y:i.y||0,z:i.z||0},l+p+g>30&&b()};window.addEventListener("devicemotion",$);const k=()=>{d&&clearTimeout(d),window.removeEventListener("devicemotion",$),r.remove()};r.querySelector("[data-close]")?.addEventListener("click",k),r.addEventListener("click",e=>{e.target===r&&k()}),h.addEventListener("click",()=>{if(!m)return;const e=m,i={id:A("rec"),date:H(),meal:L(),source:"quick",name:e.name,items:[{name:e.name,kcal:e.kcal,kcalLow:Math.round(e.kcal*.85),kcalHigh:Math.round(e.kcal*1.15),protein:e.protein,fat:e.fat,carb:e.carb,portion:e.portion,confidence:.8}],totalKcal:e.kcal,protein:e.protein,fat:e.fat,carb:e.carb,createdAt:new Date().toISOString(),editableUntil:new Date(Date.now()+24*3600*1e3).toISOString(),userConfirmed:!0};G(i),k(),B.render(),S(`已记下「${e.name}」 ${e.kcal} kcal`)}),b()}function F(t,a){return t<=0?"今天的预算已经用完，想吃可以少份量":a>15?`还差 ${a}g 蛋白，帮你挑个能补上的`:`只剩 ${t} kcal，别再纠结了`}export{F as deciderLine,U as openDecider};
