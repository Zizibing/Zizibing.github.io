const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./report-C4EiO7lr.js","./shareCard-CD6pm9q5.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const c of n)if(c.type==="childList")for(const i of c.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&s(i)}).observe(document,{childList:!0,subtree:!0});function a(n){const c={};return n.integrity&&(c.integrity=n.integrity),n.referrerPolicy&&(c.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?c.credentials="include":n.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(n){if(n.ep)return;n.ep=!0;const c=a(n);fetch(n.href,c)}})();const ga="modulepreload",ha=function(t,e){return new URL(t,e).href},Te={},tt=function(e,a,s){let n=Promise.resolve();if(a&&a.length>0){const i=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),o=l?.nonce||l?.getAttribute("nonce");n=Promise.allSettled(a.map(r=>{if(r=ha(r,s),r in Te)return;Te[r]=!0;const d=r.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(!!s)for(let h=i.length-1;h>=0;h--){const w=i[h];if(w.href===r&&(!d||w.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${r}"]${u}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":ga,d||(m.as="script"),m.crossOrigin="",m.href=r,o&&m.setAttribute("nonce",o),document.head.appendChild(m),d)return new Promise((h,w)=>{m.addEventListener("load",h),m.addEventListener("error",()=>w(new Error(`Unable to preload CSS for ${r}`)))})}))}function c(i){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=i,window.dispatchEvent(l),!l.defaultPrevented)throw i}return n.then(i=>{for(const l of i||[])l.status==="rejected"&&c(l.reason);return e().catch(c)})},ye="syj.state.v1";function O(t=new Date){const e=t.getFullYear(),a=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0");return`${e}-${a}-${s}`}function ft(t="id"){return`${t}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}const Jt=()=>({stage:"auth",tab:"home",account:null,consent:{legal:!1,health:!1,at:null,version:"2026.11"},profile:null,records:[],weights:[],quiz:null,chat:{date:O(),conversationId:"",msgs:[]},plan:null,planRegen:{date:O(),count:0},settings:{theme:"light",assistantName:"苗苗管家",configured:!1,apiBase:"",tour:null,coachDone:!1}});let C=fa();function fa(){try{const t=localStorage.getItem(ye);if(!t)return Jt();const e=JSON.parse(t),a=Jt(),s={...a,...e,settings:{...a.settings,...e.settings||{}}};s.chat.date!==O()&&(s.chat={date:O(),conversationId:"",msgs:[]});try{localStorage.getItem("syj.chatRev")!=="0.6.3"&&(s.chat={date:O(),conversationId:"",msgs:[]},localStorage.setItem("syj.chatRev","0.6.3"))}catch{}return s}catch{return Jt()}}function _(){return C}let ne=null;function vt(){ne&&window.clearTimeout(ne),ne=window.setTimeout(()=>{try{localStorage.setItem(ye,JSON.stringify(C))}catch{}},60)}function A(t){C={...C,...t},vt()}function ba(){C=Jt(),localStorage.removeItem(ye),vt()}function ya(){return C.profile}function $a(t){C.profile=t,vt()}function Ht(t=O()){return C.records.filter(e=>e.date===t)}function $e(t){C.records=[...C.records,t],vt()}function Ye(t){C.records=C.records.filter(e=>e.id!==t),vt()}function ka(t){C.records=C.records.map(e=>e.id===t.id?t:e),vt()}function ie(t){C.chat.msgs=[...C.chat.msgs,t],vt()}function ce(t,e){C.chat.msgs=C.chat.msgs.map(a=>a.id===t?{...a,...e}:a),vt()}function xa(){C.chat={date:O(),conversationId:"",msgs:[]},vt()}const E=(t,e="",a="none")=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="${a}" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${t}${e}</svg>`,De={home:()=>E('<path d="M3.6 11.2 12 3.9l8.4 7.3"/><path d="M5.9 10.2V19a1 1 0 0 0 1 1h3.9v-5.3h2.4V20h3.9a1 1 0 0 0 1-1V10.2"/>'),chat:()=>E('<path d="M4.4 6.1a2 2 0 0 1 2-2h11.2a2 2 0 0 1 2 2v7.4a2 2 0 0 1-2 2H9.6L5 19.1v-3.6H6.4a2 2 0 0 1-2-2z"/>'),plan:()=>E('<path d="M6 5.2h12a1.4 1.4 0 0 1 1.4 1.4v13a1.4 1.4 0 0 1-1.4 1.4H6a1.4 1.4 0 0 1-1.4-1.4V6.6A1.4 1.4 0 0 1 6 5.2z"/><path d="M8.6 3.4h6.8a.8.8 0 0 1 .8.8v2.2H7.8V4.2a.8.8 0 0 1 .8-.8z"/><path d="M8.6 11.4h6.8M8.6 15.2h4.4"/>'),trend:()=>E('<path d="M3.4 17.6 9 11.9l4 3.3 7.6-7.9"/><path d="M15.8 7.3h4.8v4.8"/>'),user:()=>E('<circle cx="12" cy="8.2" r="4"/><path d="M4.6 20.2a7.6 7.6 0 0 1 14.8 0"/>'),plus:()=>E('<path d="M12 5.4v13.2M5.4 12h13.2" stroke-width="2"/>'),camera:()=>E('<path d="M4.4 8.6a1.6 1.6 0 0 1 1.6-1.6h1.9l1.3-2.1h5.6l1.3 2.1h1.9a1.6 1.6 0 0 1 1.6 1.6v9a1.6 1.6 0 0 1-1.6 1.6H6a1.6 1.6 0 0 1-1.6-1.6z"/><circle cx="12" cy="13" r="3.6"/>'),mic:()=>E('<rect x="9.1" y="3.2" width="5.8" height="10.6" rx="2.9"/><path d="M5.4 11.4a6.6 6.6 0 0 0 13.2 0"/><path d="M12 18v3"/>'),search:()=>E('<circle cx="10.8" cy="10.8" r="6.2"/><path d="M15.4 15.4 20.6 20.6"/>'),edit:()=>E('<path d="M4.6 19.4h3.9l9.5-9.5a2.3 2.3 0 0 0-3.3-3.3l-9.5 9.5z"/><path d="M14.1 6.9l3.3 3.3"/>'),trash:()=>E('<path d="M4.8 6.9h14.4"/><path d="M7.4 6.9 8 19.2a1.4 1.4 0 0 0 1.4 1.3h5.2a1.4 1.4 0 0 0 1.4-1.3l.6-12.3"/><path d="M9.4 6.9V4.6a1 1 0 0 1 1-1h3.2a1 1 0 0 1 1 1v2.3"/>'),check:()=>E('<path d="M4.8 12.6 9.4 17.2 19.2 7.4" stroke-width="2"/>'),close:()=>E('<path d="M6.2 6.2 17.8 17.8M17.8 6.2 6.2 17.8" stroke-width="2"/>'),back:()=>E('<path d="M14.6 5.6 8.2 12l6.4 6.4"/>'),down:()=>E('<path d="M5.6 9.4 12 15.8l6.4-6.4"/>'),up:()=>E('<path d="M5.6 15.2 12 8.8l6.4 6.4"/>'),fire:()=>E('<path d="M12 3.2c1 3 4.6 4.8 4.6 8.8a4.6 4.6 0 0 1-9.2 0c0-2.3 1.7-4 2.6-5.6.3 1.2.6 2.1 1.9 3.6z"/>'),drumstick:()=>E('<circle cx="8.4" cy="15.6" r="4.2"/><path d="M11.5 12.5 19.6 4.4"/><path d="M16.6 7.4 19.6 4.4"/>'),droplet:()=>E('<path d="M12 3.4c3.2 4.4 5.4 6.6 5.4 9.6a5.4 5.4 0 0 1-10.8 0c0-3 2.2-5.2 5.4-9.6z"/>'),wheat:()=>E('<path d="M12 20.4V8.6"/><path d="M12 11.4 8.6 8v-3l3.4 3.4"/><path d="M12 11.4 15.4 8v-3L12 8.4"/><path d="M12 15.6 8.6 12.2v-3L12 12.6"/><path d="M12 15.6 15.4 12.2v-3L12 12.6"/>'),leaf:()=>E('<path d="M19 4.4c-9.6-.6-14.6 4-14.6 9.6a5 5 0 0 0 9.8 1.6c2-4.4 4.4-6.6 4.8-11.2z"/><path d="M11.2 12.8 4.6 19.4"/>'),sunrise:()=>E('<path d="M3.4 19h17.2"/><path d="M6.4 15.6a5.6 5.6 0 0 1 11.2 0"/><path d="M12 3.4v2.2M5.2 6.6l1.6 1.6M18.8 6.6l-1.6 1.6"/>'),sun:()=>E('<circle cx="12" cy="12" r="4.4"/><path d="M12 3.4v2.4M12 18.2v2.4M3.4 12h2.4M18.2 12h2.4M5.9 5.9l1.7 1.7M16.4 16.4l1.7 1.7M18.1 5.9l-1.7 1.7M7.6 16.4l-1.7 1.7"/>'),sunset:()=>E('<path d="M3.4 19h17.2"/><path d="M6.4 15.6a5.6 5.6 0 0 1 11.2 0"/><path d="M12 8.2V3.4M9.2 6.2 12 3.4l2.8 2.8"/>'),cookie:()=>E('<circle cx="12" cy="12" r="8.2"/><circle cx="9.2" cy="10" r="1"/><circle cx="14.4" cy="10.6" r="1"/><circle cx="11" cy="14.8" r="1"/>'),bell:()=>E('<path d="M17.6 15.6V10a5.6 5.6 0 0 0-11.2 0v5.6L4.6 17.6h14.8z"/><path d="M9.8 17.6a2.2 2.2 0 0 0 4.4 0"/>'),shield:()=>E('<path d="M12 3.6 4.8 6.6v6.2c0 4.2 3.4 6.4 7.2 7.6 3.8-1.2 7.2-3.4 7.2-7.6V6.6z"/><path d="M8.8 12.2 11.4 15l4-5"/>'),download:()=>E('<path d="M12 4.2v10.8"/><path d="M8 11.6 12 15.6l4-4"/><path d="M4.8 18.6h14.4"/>'),refresh:()=>E('<path d="M20 8.4V4.6M20 4.6h-3.8"/><path d="M18.4 14.6a6.6 6.6 0 0 1-11.8 2.4"/><path d="M4 15.6v3.8M4 19.4h3.8"/><path d="M5.6 9.4a6.6 6.6 0 0 1 11.8-2.4"/>'),scale:()=>E('<rect x="3.6" y="4.6" width="16.8" height="14.8" rx="3"/><path d="M8 8.4h8"/><circle cx="12" cy="13.4" r="2.6"/>'),settings:()=>E('<circle cx="12" cy="12" r="3.2"/><path d="M12 3.4v2.2M12 18.4v2.2M3.4 12h2.2M18.4 12h2.2M6.3 6.3l1.6 1.6M16.1 16.1l1.6 1.6M17.7 6.3l-1.6 1.6M7.9 16.1l-1.6 1.6"/>'),help:()=>E('<circle cx="12" cy="12" r="8.4"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.2 2.4c-.8.3-.8 1-.8 1.8"/><circle cx="12" cy="16.8" r=".9"/>'),file:()=>E('<path d="M13.6 3.6H6.6a1.6 1.6 0 0 0-1.6 1.6v13.6a1.6 1.6 0 0 0 1.6 1.6h10.8a1.6 1.6 0 0 0 1.6-1.6V8.4z"/><path d="M13.6 3.6v4.8h4.8"/><path d="M8.4 13h7.2M8.4 16.4h4.8"/>'),moon:()=>E('<path d="M20 14.6a8.6 8.6 0 0 1-10.6-10.6 8.6 8.6 0 0 0 10.6 10.6z"/>'),info:()=>E('<circle cx="12" cy="12" r="8.4"/><path d="M12 11v5.6"/><circle cx="12" cy="7.7" r=".9"/>'),alert:()=>E('<path d="M12 3.6 20.4 19H3.6z"/><path d="M12 9.4v4.6"/><circle cx="12" cy="16.6" r=".9"/>'),send:()=>E('<path d="M20.4 3.8 3.6 10.4l6.6 2.8 2.8 6.6z"/><path d="M20.4 3.8 10.2 13.2"/>'),sparkles:()=>E('<path d="M12 3.4 13.6 8.4 18.6 10 13.6 11.6 12 16.6 10.4 11.6 5.4 10 10.4 8.4z"/><path d="M18.4 15.2l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8"/>'),calendar:()=>E('<rect x="3.8" y="5.4" width="16.4" height="14.8" rx="2.4"/><path d="M3.8 10h16.4M8 3.4v3.4M16 3.4v3.4"/>'),scaleDown:()=>E('<path d="M4.6 7.4h14.8M4.6 16.6h9.6"/><path d="M15.4 18.4 19.4 14l4 4.4" stroke-width="0"/>')};function g(t,e=24,a=""){return(De[t]||De.info)().replace("<svg ",`<svg class="ic ${a}" aria-hidden="true" width="${e}" height="${e}" `)}const p=(t,e)=>(e||document).querySelector(t),D=(t,e)=>Array.from((e||document).querySelectorAll(t));function L(t){return t.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function $t(){return p(".phone")||document.body}function _a(t){const e=t.size??132,a=t.stroke??12,s=(e-a)/2,n=2*Math.PI*s,c=Math.max(0,Math.min(100,t.percent)),i=n*(1-c/100);return`<div class="ring-wrap" style="width:${e}px;height:${e}px">
    <svg class="ring-svg" width="${e}" height="${e}" viewBox="0 0 ${e} ${e}">
      <circle cx="${e/2}" cy="${e/2}" r="${s}" fill="none" stroke="${t.track||"var(--c-surface-2)"}" stroke-width="${a}"/>
      <circle class="ring-fg" cx="${e/2}" cy="${e/2}" r="${s}" fill="none" stroke="${t.color||"var(--c-primary)"}"
        stroke-width="${a}" stroke-linecap="round" stroke-dasharray="${n}" stroke-dashoffset="${i}"
        data-target="${i}" data-circ="${n}"/>
    </svg>
    <div class="ring-center">${t.center||""}${t.label?`<div class="ring-label">${t.label}</div>`:""}</div>
  </div>`}function Je(t=document){D(".ring-fg",t).forEach(e=>{const a=Number(e.dataset.target||0),s=Number(e.dataset.circ||0);e.style.strokeDashoffset=String(s),requestAnimationFrame(()=>{e.style.transition="stroke-dashoffset .7s cubic-bezier(.22,.8,.3,1)",e.style.strokeDashoffset=String(a)})})}function wa(t,e,a,s=650,n=0){const c=performance.now(),i=l=>{const o=Math.min(1,(l-c)/s),r=1-Math.pow(1-o,3);t.textContent=(e+(a-e)*r).toFixed(n),o<1&&requestAnimationFrame(i)};requestAnimationFrame(i)}let at=null,yt=null;function J(){if(!at)return;const t=at,e=yt;t.classList.remove("sheet--in"),e?.classList.remove("mask--in"),setTimeout(()=>{t.remove(),e?.remove()},280),at=null,yt=null}function te(t,e){J(),yt=document.createElement("div"),yt.className="mask",yt.addEventListener("click",J),at=document.createElement("div"),at.className="sheet",at.innerHTML=`<div class="sheet__handle"></div>${t}`,$t().append(yt,at),at.offsetHeight,requestAnimationFrame(()=>{yt?.classList.add("mask--in"),at?.classList.add("sheet--in")});const a=p(".sheet__body",at);a&&e&&e(a)}function kt(t){return new Promise(e=>{const a=document.createElement("div");a.className="mask";const s=document.createElement("div");s.className="dialog",s.innerHTML=`
      <div class="dialog__title">${L(t.title)}</div>
      <div class="dialog__body">${t.body}</div>
      ${t.input?`<div class="field" style="margin-bottom:14px">
               <input class="input dialog__input" placeholder="${L(t.input.placeholder)}" />
               ${t.input.hint?`<div class="tiny">${L(t.input.hint)}</div>`:""}
             </div>`:""}
      <div class="dialog__actions">
        ${t.actions.map(c=>`<button class="btn ${c.primary?"btn--primary":""} ${c.danger?"btn--danger":""}" data-v="${L(c.value)}">${L(c.label)}</button>`).join("")}
      </div>`,$t().append(a,s),s.offsetHeight,requestAnimationFrame(()=>{a.classList.add("mask--in"),s.classList.add("dialog--in")});const n=(c,i)=>{s.classList.remove("dialog--in"),a.classList.remove("mask--in"),setTimeout(()=>{s.remove(),a.remove()},240),e({value:c,inputValue:i})};if(D("button[data-v]",s).forEach(c=>c.addEventListener("click",()=>{const i=p(".dialog__input",s);n(c.dataset.v||"",i?.value??"")})),a.addEventListener("click",()=>{const c=t.actions.find(i=>i.value==="cancel")||t.actions[t.actions.length-1];n(c.value,"")}),t.input?.requireExact){const c=p(".dialog__input",s),i=D("button[data-v]",s),l=i.find(r=>r.classList.contains("btn--danger"))||i[i.length-1],o=()=>{l.disabled=(c?.value.trim()??"")!==t.input.requireExact};o(),c?.addEventListener("input",o)}setTimeout(()=>p(".dialog__input",s)?.focus(),260)})}async function ke(t,e,a){const s=await kt({title:t,body:e,input:{placeholder:`请输入「${a}」以确认`,hint:"此操作不可撤销，请谨慎确认",requireExact:a},actions:[{label:"取消",value:"cancel"},{label:"确认",value:"ok",danger:!0}]});return s.value==="ok"&&s.inputValue.trim()===a}let Dt=null;function S(t,e={}){Dt&&Dt.remove();const a=document.createElement("div");a.className="toast",a.innerHTML=`<span>${L(t)}</span>${e.actionLabel?`<button class="toast__action">${L(e.actionLabel)}</button>`:""}`,$t().append(a),a.offsetHeight,requestAnimationFrame(()=>a.classList.add("toast--in")),Dt=a;const s=()=>{a.classList.remove("toast--in"),setTimeout(()=>a.remove(),260),Dt===a&&(Dt=null)};p(".toast__action",a)?.addEventListener("click",()=>{e.onAction?.(),s()}),setTimeout(s,e.duration??(e.actionLabel?5e3:2200))}function Ma(t,e){let a=0;const s=document.createElement("div");s.className="coach",$t().append(s);const n=()=>{const i=t[a];if(!i)return c();const o=p(i.selector)?.getBoundingClientRect(),r=$t().getBoundingClientRect(),d=o?o.top-r.top:r.height/2,u=o?o.left-r.left:40,f=o?o.width:r.width-80,m=o?o.height:80,h=d+m+14>r.height-200?Math.max(16,d-190):d+m+14;s.innerHTML=`
      <div class="coach__hole" style="top:${d-6}px;left:${u-6}px;width:${f+12}px;height:${m+12}px"></div>
      <div class="coach__card" style="top:${h}px">
        <img src="${i.mascot||"./assets/mascot-hero.webp"}" width="46" height="46" style="object-fit:contain;mix-blend-mode:multiply" alt="">
        <div class="coach__text"><strong>${L(i.title)}</strong><br>${L(i.text)}</div>
        <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end">
          <div class="tiny">${a+1}/${t.length}</div>
          <button class="btn btn--primary btn--sm" data-next>${a===t.length-1?"开始使用":"下一步"}</button>
          <button class="btn btn--sm" data-skip style="min-height:28px;padding:4px 8px">跳过</button>
        </div>
      </div>`,p("[data-next]",s)?.addEventListener("click",()=>{a+=1,a>=t.length?c():n()}),p("[data-skip]",s)?.addEventListener("click",c)},c=()=>{s.remove(),e()};n()}function Gt(){return`<span class="badge badge--aigc">${g("sparkles",11)} AI 生成</span>`}function Qe(){return'<span class="badge badge--estimate">估算</span>'}const b={render:()=>{},goTab:t=>{},openRecord:t=>{},openPlanOptions:()=>{},selfCheck:()=>{}},At="2026.11",xe=`
<h2>食养记隐私政策</h2>
<p class="tiny">版本 ${At}｜生效日期 2026 年 11 月 21 日</p>

<h3>一、我们收集哪些信息</h3>
<p>1. 账号信息：你用于登录的手机号或邮箱。仅用于识别账号与找回。</p>
<p>2. 健康与身体数据：性别、出生年份、身高、体重、活动量、减脂目标、忌口与过敏、体质测评答案与结果。这类信息属于<b>敏感个人信息</b>，我们只在取得你的单独同意后收集。</p>
<p>3. 饮食与体重记录：你主动记录的饮食内容、估算热量、体重与称重时段。</p>
<p>4. 设备与日志：设备型号、系统版本、崩溃日志，用于排查故障与保障服务稳定。</p>
<p>5. AI 对话内容：你与智能体的对话文本与图片，用于生成回复与改进估算准确度。</p>

<h3>二、我们如何使用这些信息</h3>
<p>用于计算你的每日热量预算与营养目标、生成食养计划、回答你的饮食咨询、展示趋势统计；不会用于向你推送广告，也不会用于训练面向公众的模型。</p>

<h3>三、存储与保护</h3>
<p>你的身体档案、饮食记录、体重与计划主要存储在你本机设备（App 本地存储）中；App 不设账号云端数据库。传输过程使用 HTTPS 加密。</p>

<h3>四、共享与委托处理</h3>
<p>为完成 AI 估算与对话，我们会将必要的文本或图片传给为你提供智能体服务的第三方（扣子 / Coze）。我们不会将你的健康数据出售给任何第三方。</p>

<h3>五、你的权利</h3>
<p>1. 随时在「我的 → 数据管理」导出你的全部数据（JSON 文件）。</p>
<p>2. 随时删除单条记录，或在「我的 → 注销账号」中彻底删除全部数据。注销后数据不可恢复。</p>
<p>3. 随时撤回健康数据处理同意：撤回后记录类功能将不可用，但浏览类内容仍可使用。</p>

<h3>六、未成年人</h3>
<p>本产品面向成年人。若你未满 18 周岁，请在监护人陪同下使用，并在调整饮食结构前咨询医生。</p>

<h3>七、联系我们</h3>
<p>如对本政策有疑问，可通过「我的 → 帮助与反馈」提交，我们会在 15 个工作日内答复。</p>
`,_e=`
<h2>食养记用户协议</h2>
<p class="tiny">版本 ${At}｜生效日期 2026 年 11 月 21 日</p>

<h3>一、服务内容</h3>
<p>食养记提供饮食记录、热量估算、体重趋势、体质自评与 7 日食养计划等工具型服务。</p>

<h3>二、重要提示（非医疗服务）</h3>
<p>本产品<b>不是医疗器械，也不提供医疗或诊断服务</b>。体质测评与食养建议属于养生参考。孕期、哺乳期、未满 18 周岁，或患有糖尿病、肾脏疾病、进食障碍等疾病的人群，请在医生指导下使用。</p>

<h3>三、AI 生成内容</h3>
<p>饮食热量估算与对话回复由 AI 生成，会标注「估算」与「AI 生成」，并给出热量区间与份量假设。估算存在约 20% 的误差，仅供你参考，最终请以你确认的份量为准。</p>

<h3>四、账号</h3>
<p>请使用你本人拥有使用权的手机号或邮箱注册。账号仅限本人使用，不得转让、出租或出借。</p>

<h3>五、你的责任</p>
<p>1. 如实填写身体数据，否则预算与建议会偏离实际情况。</p>
<p>2. 出现头晕、心悸、月经紊乱、异常疲劳等情况时，请立即停止并就医。</p>
<p>3. 不得利用本服务从事违法活动或上传违法违规内容。</p>

<h3>六、服务变更与终止</h3>
<p>你可以随时停止使用并注销账号。我们保留在必要时调整或终止服务的权利，调整前会通过应用内公告告知。</p>

<h3>七、免责</h3>
<p>因你未按建议使用、或未如实填写数据导致的后果，由你自行承担；法律另有规定的除外。</p>
`;let ht="phone";function Ea(){return`<div class="page page-enter" style="display:flex;flex-direction:column;min-height:100%;justify-content:center;padding-bottom:60px">
    <div style="display:flex;flex-direction:column;align-items:center;gap:4px;margin-bottom:26px">
      <img src="./assets/mascot-hero.webp" class="mascot mascot--float" width="128" height="128" alt="苗苗" style="object-fit:contain">
      <div class="h1" style="letter-spacing:3px">食养记</div>
      <div class="tiny">会聊天的减脂食养管家</div>
    </div>

    <div class="card" style="padding:18px">
      <div class="seg" style="margin-bottom:16px">
        <div class="seg__item ${ht==="phone"?"seg__item--on":""}" data-mode="phone">手机号</div>
        <div class="seg__item ${ht==="email"?"seg__item--on":""}" data-mode="email">邮箱</div>
      </div>

      <div class="field" style="margin-bottom:12px">
        <div class="field__label">${ht==="phone"?"手机号":"邮箱"}</div>
        <input class="input" id="acct" type="text" inputmode="${ht==="phone"?"numeric":"email"}"
          placeholder="${ht==="phone"?"输入手机号":"输入邮箱地址"}">
      </div>

      <div class="field" style="margin-bottom:18px">
        <div class="field__label">验证码</div>
        <div class="hrow" style="gap:8px">
          <input class="input" id="code" inputmode="numeric" maxlength="6" placeholder="6 位验证码" style="flex:1">
          <button class="btn btn--line" id="sendCode" style="min-width:104px">获取验证码</button>
        </div>
        <div class="tiny" id="codeHint"></div>
      </div>

      <button class="btn btn--primary btn--block" id="doLogin" style="height:48px;font-size:16px">${g("check",18)} 登录 / 注册</button>

      <div class="tiny center" style="margin-top:14px;line-height:1.7">
        登录即表示你已阅读并同意
        <a href="#" data-legal="terms" style="color:var(--c-primary-deep)">《用户协议》</a>与
        <a href="#" data-legal="privacy" style="color:var(--c-primary-deep)">《隐私政策》</a><br>
        健康数据将在下一步单独征得你的同意
      </div>
    </div>

    <div style="display:flex;align-items:center;gap:10px;margin:18px 4px 0">
      <div style="flex:1;height:1px;background:var(--c-border)"></div>
      <span class="tiny">演示</span>
      <div style="flex:1;height:1px;background:var(--c-border)"></div>
    </div>
    <button class="btn btn--ghost btn--block" id="demoLogin" style="margin-top:12px">一键体验（已配好档案与 6 天记录）</button>
    <div class="tiny center" style="margin-top:10px">演示模式不发送真实短信，验证码随便填 6 位</div>
  </div>`}function La(t){D("[data-mode]",t).forEach(s=>s.addEventListener("click",()=>{ht=s.dataset.mode,b.render()}));let e=0,a=0;p("#sendCode",t)?.addEventListener("click",()=>{const s=p("#sendCode",t);if(!s||e>0)return;if(!p("#acct",t)?.value.trim()){S(ht==="phone"?"先填一个手机号":"先填一个邮箱");return}e=60;const c=p("#codeHint",t);c&&(c.textContent='演示环境：验证码已"发送"，随便填 6 位数字即可'),s.disabled=!0;const i=()=>{s.textContent=`${e}s 后重发`,e-=1,e<0&&(window.clearInterval(a),s.disabled=!1,s.textContent="获取验证码")};i(),a=window.setInterval(i,1e3)}),p("#doLogin",t)?.addEventListener("click",()=>{const s=p("#acct",t)?.value.trim()||(ht==="phone"?"13800000000":"demo@shiyangji.app");if((p("#code",t)?.value.trim()||"123456").length!==6){S("验证码填 6 位数字");return}Sa(s)}),p("#demoLogin",t)?.addEventListener("click",()=>{A({stage:"main",tab:"home",account:{email:"demo@shiyangji.app",phone:""}}),tt(()=>Promise.resolve().then(()=>ua),void 0,import.meta.url).then(s=>s.seedAll())}),D("[data-legal]",t).forEach(s=>s.addEventListener("click",n=>{n.preventDefault();const c=s.dataset.legal;tt(()=>Promise.resolve().then(()=>Ia),void 0,import.meta.url).then(i=>i.openLegal(c==="terms"?_e:xe,c==="terms"?"用户协议":"隐私政策"))}))}function Sa(t){const e=/^\d/.test(t),a=_();if(A({stage:"main",account:a.account||{email:e?"":t,phone:e?t:""}}),!a.profile){tt(()=>Promise.resolve().then(()=>aa),void 0,import.meta.url).then(s=>{s.onboardStart(!0),b.render()});return}S("欢迎回来"),b.render()}const we=[{value:1.2,label:"久坐",desc:"办公室为主，几乎不运动"},{value:1.375,label:"轻度",desc:"每周 1-3 次轻运动"},{value:1.55,label:"中等",desc:"每周 3-5 次运动"},{value:1.725,label:"高强度",desc:"每周 6-7 次训练"}],bt=[{key:"breakfast",label:"早餐",icon:"sunrise",ratio:.3},{key:"lunch",label:"午餐",icon:"sun",ratio:.4},{key:"dinner",label:"晚餐",icon:"sunset",ratio:.3},{key:"snack",label:"加餐",icon:"cookie",ratio:.1}];function Nt(t){return new Date().getFullYear()-t.birthYear}function Ge(t){const e=Nt(t),a=10*t.weight+6.25*t.height-5*e;return Math.round(t.sex==="male"?a+5:a-161)}function ja(t){return Math.round(Ge(t)*t.activity)}function Ta(t){return t.sex==="male"?1500:1200}function ct(t){const e=Ge(t),a=ja(t),s=Ta(t),n=t.goal==="lose"?Math.min(500,Math.round(a*.2)):0,c=a-n,i=Math.max(c,s),l=a-i,o=Math.round(t.weight*1.2),r=Math.round(t.weight*1.6),d=Math.round(t.weight*1.4),u=Math.round(i*.25/9),f=Math.round(i*.2/9),m=Math.round(i*.3/9),h=Math.max(0,Math.round((i-d*4-u*9)/4)),w=Math.round(t.weight*35),$=+(t.weight/Math.pow(t.height/100,2)).toFixed(1),x=Math.max(0,t.weight-t.targetWeight),k=l>0&&x>0?Math.max(1,Math.round(x*7700/(l*7))):0;return{bmr:e,tdee:a,budget:Math.round(i),deficit:Math.round(l),protein:d,proteinLow:o,proteinHigh:r,fat:u,fatLow:f,fatHigh:m,carb:h,water:w,bmi:$,weeks:k,clamped:c<s}}function Da(t){return t<18.5?{text:"偏瘦",tone:"warn"}:t<24?{text:"正常区间",tone:"ok"}:t<28?{text:"偏高",tone:"warn"}:{text:"较高",tone:"bad"}}function Ft(t){return t.reduce((e,a)=>({kcal:e.kcal+a.totalKcal,protein:e.protein+a.protein,fat:e.fat+a.fat,carb:e.carb+a.carb}),{kcal:0,protein:0,fat:0,carb:0})}function Xe(t,e=7){const a=[],s=new Date;for(let c=e-1;c>=0;c--){const i=new Date(s);i.setDate(s.getDate()-c);const l=`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`;a.push({date:l,on:t.some(o=>o.date===l)})}const n=a.filter(c=>c.on).length;return{list:a,rate:Math.round(n/e*100)}}function ee(t){const e=new Date;e.setDate(e.getDate()-13);const a=`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`,s=t.filter(c=>c.time==="morning"&&c.date>=a).sort((c,i)=>c.date.localeCompare(i.date));if(s.length<8)return!1;const n=s.map(c=>c.value);return Math.max(...n)-Math.min(...n)<.3}function Ie(t=new Date){const e=t.getHours();return e<5?"夜深了":e<11?"早上好":e<14?"中午好":e<18?"下午好":e<23?"晚上好":"夜深了"}function Xt(t,e){p(".legal-page")?.remove();const s=document.createElement("div");s.className="legal-page",s.style.cssText="position:absolute;inset:0;z-index:44;background:var(--c-bg);overflow-y:auto;animation:push-in .3s cubic-bezier(.22,.8,.3,1) both",s.innerHTML=`
    <div class="hdr" style="position:sticky;top:0;background:var(--c-bg);z-index:2;border-bottom:1px solid var(--c-border)">
      <button class="btn btn--icon btn--ghost" data-close>‹</button>
      <div class="hdr__title" style="font-size:16px">${e}</div>
      <div class="spacer"></div>
      <span class="tiny">版本 2026.11</span>
    </div>
    <div class="legal">${t}</div>`,$t().append(s),p("[data-close]",s)?.addEventListener("click",()=>s.remove())}const Ia=Object.freeze(Object.defineProperty({__proto__:null,openLegal:Xt},Symbol.toStringTag,{value:"Module"}));let K=0,qt=!1,mt=!1,M={},dt="";function Ze(){return qt}const Oa=["香菜","海鲜","花生","牛奶","鸡蛋","麸质","坚果","牛羊","辛辣","酒"];function Rt(t,e={}){qt=!0,mt=!!e.edit;const a=_();M=t?{sex:"female",birthYear:1998,height:162,weight:62,activity:1.375,goal:"lose",targetWeight:56,targetWeeks:16,allergens:[]}:{...a.profile,allergens:[...a.profile?.allergens||[]]},K=t&&!mt?0:e.from??1,dt=""}const za=6;function xt(t,e,a){return`<div style="padding:4px 16px 2px">
    <div class="progress"><div class="progress__fill" style="width:${a/za*100}%"></div></div>
    <div class="h1" style="font-size:24px;margin-top:18px;line-height:1.3">${t}</div>
    <p class="p" style="margin-top:8px">${e}</p>
  </div>`}function _t(t,e=!1,a=""){return`<div style="padding:20px 16px calc(20px + env(safe-area-inset-bottom))">
    ${a}
    <button class="btn btn--primary btn--block" id="next" style="height:50px;font-size:16px" ${e?"disabled":""}>${t}</button>
    ${K>1?'<button class="btn btn--block" id="back" style="margin-top:10px">上一步</button>':""}
    ${mt&&K===1?'<button class="btn btn--ghost btn--block" id="cancelOnboard" style="margin-top:10px">不改了，返回</button>':""}
  </div>`}function ta(){const t=K;if(t===0)return Aa();if(t===6){const a=M,s=ct(a),n=Da(s.bmi);return`<div class="page page-enter">
      ${xt(mt?"这是更新后的每日预算":"这是你的每日预算","按 Mifflin-St Jeor 公式估算，后续体重变化可以重算。",6)}
      <div style="padding:16px" class="stagger">
        <div class="card">
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center">
            <div><div class="mono" style="font-size:22px;font-weight:700" id="vBmr">${s.bmr}</div><div class="tiny">基础代谢</div></div>
            <div><div class="mono" style="font-size:22px;font-weight:700">${s.tdee}</div><div class="tiny">日常消耗</div></div>
            <div><div class="mono" style="font-size:22px;font-weight:700;color:var(--c-primary-deep)">${s.budget}</div><div class="tiny">建议摄入</div></div>
          </div>
          <div style="height:1px;background:var(--c-border);margin:14px 0"></div>
          <div class="stack stack--sm">
            <div class="hrow"><span class="tiny" style="width:64px">蛋白质</span><span class="mono" style="font-weight:700">${s.proteinLow}-${s.proteinHigh}g</span><span class="spacer"></span><span class="tiny">每公斤 1.2-1.6g</span></div>
            <div class="hrow"><span class="tiny" style="width:64px">脂肪</span><span class="mono" style="font-weight:700">${s.fatLow}-${s.fatHigh}g</span><span class="spacer"></span><span class="tiny">占总热量 20-30%</span></div>
            <div class="hrow"><span class="tiny" style="width:64px">碳水</span><span class="mono" style="font-weight:700">${s.carb}g</span><span class="spacer"></span><span class="tiny">剩下的热量</span></div>
            <div class="hrow"><span class="tiny" style="width:64px">饮水</span><span class="mono" style="font-weight:700">${s.water}ml</span><span class="spacer"></span><span class="tiny">每公斤 35ml</span></div>
          </div>
        </div>

        <div class="card card--soft" style="margin-top:12px">
          <div class="hrow"><span class="tiny">BMI</span><span class="mono" style="font-weight:700">${s.bmi}</span><span class="tiny">${n.text}</span></div>
          <div class="tiny" style="margin-top:6px">${s.weeks?`按当前每日预算缺口估算约 ${s.weeks} 周达到目标体重；你设定的周期是 ${a.targetWeeks||16} 周。`:"当前为维持模式，预算按日常消耗给出。"}</div>
        </div>

        ${s.clamped?'<div class="disclaimer" style="margin-top:12px">按公式算出的摄入低于安全下限（女 1200 / 男 1500 kcal），已自动抬到下限。低于这个值不建议长期执行。</div>':""}

        <p class="p" style="margin-top:14px;font-size:12px">所有数字均为估算，会随体重与活动量变化。孕产期、未满 18 周岁或有明确疾病者，请先咨询医生。</p>
      </div>
      ${_t(mt?"保存修改":"开始使用",!1,mt?"":'<button class="btn btn--ghost btn--block" id="toQuiz" style="margin-bottom:10px">顺手做个 10 题体质测评（约 1 分钟）</button>')}
    </div>`}if(t===1){const a=M.birthYear||1998,s=[2004,2e3,1996,1992,1988];return`<div class="page page-enter">
      ${xt("先认识一下你","性别与年龄会影响基础代谢的计算。",1)}
      <div style="padding:16px" class="stack">
        <div class="card">
          <div class="field__label" style="margin-bottom:10px">性别</div>
          <div class="seg">
            <div class="seg__item ${M.sex==="female"?"seg__item--on":""}" data-sex="female">女</div>
            <div class="seg__item ${M.sex==="male"?"seg__item--on":""}" data-sex="male">男</div>
          </div>
        </div>
        <div class="card">
          <div class="field__label" style="margin-bottom:10px">出生年份</div>
          <div class="hrow" style="gap:8px">
            <input class="input mono" id="birth" inputmode="numeric" value="${a}" style="flex:1;font-size:18px">
            <span class="tiny">年</span>
          </div>
          <div class="chips" style="margin-top:10px">
            ${s.map(n=>`<div class="chip ${a===n?"chip--on":""}" data-year="${n}">${n}</div>`).join("")}
          </div>
        </div>
      </div>
      ${_t("下一步")}
    </div>`}if(t===2)return`<div class="page page-enter">
      ${xt("身高与体重","体重是预算的基准，先填现在的，之后可以随时改。",2)}
      <div style="padding:16px" class="stack">
        <div class="card">
          <div class="field__label" style="margin-bottom:8px">身高（cm）</div>
          <input class="input mono" id="height" inputmode="decimal" value="${M.height}" style="font-size:22px;text-align:center">
        </div>
        <div class="card">
          <div class="field__label" style="margin-bottom:8px">体重（kg）</div>
          <input class="input mono" id="weight" inputmode="decimal" value="${M.weight}" style="font-size:22px;text-align:center">
        </div>
        ${dt?`<div class="disclaimer">${L(dt)}</div>`:""}
      </div>
      ${_t("下一步")}
    </div>`;if(t===3)return`<div class="page page-enter">
      ${xt("平时活动量","选最接近的一种就好，宁可保守一点。",3)}
      <div style="padding:16px" class="stack stack--sm">
        ${we.map(a=>`<div class="opt ${M.activity===a.value?"opt--on":""}" data-act="${a.value}">
            <div class="opt__main"><div class="opt__title">${a.label}</div><div class="opt__desc">${a.desc}</div></div>
            ${M.activity===a.value?`<span style="color:var(--c-primary)">${g("check",20)}</span>`:""}
          </div>`).join("")}
      </div>
      ${_t("下一步")}
    </div>`;if(t===4){const a=M.targetWeeks||16,s=Math.max(0,(M.weight||62)-(M.targetWeight||56)),n=a>0?s/a:0,c=n>1;return`<div class="page page-enter">
      ${xt("想减到多少","把目标设成能长期做到的速度，比设一个遥远的数字更有用。",4)}
      <div style="padding:16px" class="stack">
        <div class="card">
          <div class="field__label" style="margin-bottom:8px">目标体重（kg）</div>
          <input class="input mono" id="target" inputmode="decimal" value="${M.targetWeight}" style="font-size:22px;text-align:center">
        </div>
        <div class="card">
          <div class="hrow"><span class="field__label">期望周期</span><span class="spacer"></span><span class="mono" style="font-weight:700">${a} 周</span></div>
          <input type="range" id="weeks" min="4" max="52" step="1" value="${a}" style="width:100%;margin-top:12px;accent-color:var(--c-primary)">
          <div class="tiny" style="margin-top:6px">每周约 ${n.toFixed(2)} kg</div>
          ${c?`<div class="disclaimer" style="margin-top:10px">每周超过 1kg 偏快，容易掉肌肉也难坚持。建议把周期拉长到 ${Math.ceil(s/.8)} 周以上。</div>`:""}
        </div>
      </div>
      ${_t("下一步")}
    </div>`}const e=M.allergens||[];return`<div class="page page-enter">
    ${xt("有什么忌口或过敏","这一步比热量更重要，选过的食材会在计划里避开。",5)}
    <div style="padding:16px">
      <div style="display:flex;flex-wrap:wrap;gap:8px">
        ${Oa.map(a=>`<div class="chip ${e.includes(a)?"chip--on":""}" data-all="${a}" style="height:40px">${a}</div>`).join("")}
      </div>
      <div class="field" style="margin-top:16px">
        <div class="field__label">其他（没有可以留空）</div>
        <input class="input" id="other" placeholder="例如：芒果、蘑菇">
      </div>
    </div>
    ${_t("下一步")}
  </div>`}function Aa(){const t=_();return`<div class="page page-enter" style="padding-top:20px">
    <div style="display:flex;flex-direction:column;align-items:center;gap:6px;margin-bottom:18px">
      <img src="./assets/mascot-hero.webp" class="mascot mascot--float" width="92" height="92" alt="" style="object-fit:contain">
      <div class="h1" style="font-size:20px">开始之前，先说清楚数据怎么用</div>
    </div>

    <div class="card" style="margin:0 16px">
      <div class="h3" style="margin-bottom:10px">我们会处理这些数据</div>
      <div class="stack stack--sm" style="font-size:12.5px;color:var(--c-text-2);line-height:1.6">
        <div>· 身体数据：性别、出生年份、身高、体重、活动量、目标体重</div>
        <div>· 健康相关：忌口与过敏、体质测评结果</div>
        <div>· 记录：饮食内容、估算热量、体重</div>
        <div>· 用途：只用于计算预算、生成食养计划与回答你的问题</div>
        <div>· 存储：保存在你本机设备；仅在你主动提问或估算时，把必要的文本/图片发送给智能体服务（扣子 / Coze）处理</div>
      </div>
      <div class="disclaimer" style="margin-top:12px">健康数据属于敏感个人信息，需要你单独同意。不同意也可以浏览内容，但记录与预算功能不可用。</div>
    </div>

    <div class="card" style="margin:12px 16px 0">
      <label class="hrow" style="align-items:flex-start;gap:10px;cursor:pointer" data-ck="legal">
        <span class="check ${t.consent.legal?"check--on":""}" style="margin-top:2px">${g("check",14)}</span>
        <span style="flex:1;font-size:13px;line-height:1.6">我已阅读并同意
          <a href="#" data-legal="terms" style="color:var(--c-primary-deep)">《用户协议》</a>与
          <a href="#" data-legal="privacy" style="color:var(--c-primary-deep)">《隐私政策》</a>
        </span>
      </label>
      <div style="height:1px;background:var(--c-border);margin:12px 0"></div>
      <label class="hrow" style="align-items:flex-start;gap:10px;cursor:pointer" data-ck="health">
        <span class="check ${t.consent.health?"check--on":""}" style="margin-top:2px">${g("check",14)}</span>
        <span style="flex:1;font-size:13px;line-height:1.6">我同意食养记处理我的<b>健康与身体数据</b>，用于热量预算、体质适配与食养建议</span>
      </label>
    </div>

    <div style="padding:18px 16px calc(20px + env(safe-area-inset-bottom))">
      <button class="btn btn--primary btn--block" id="agree" style="height:50px;font-size:16px" ${t.consent.legal&&t.consent.health?"":"disabled"}>同意并继续</button>
      <button class="btn btn--block" id="browseOnly" style="margin-top:10px">暂不同意，仅浏览</button>
      <div class="tiny center" style="margin-top:12px">之后可以在「我的 → 隐私设置」里随时撤回</div>
    </div>
  </div>`}function ea(t){const e=_();D("[data-ck]",t).forEach(s=>s.addEventListener("click",n=>{n.preventDefault();const c=s.dataset.ck;A({consent:{...e.consent,[c]:!e.consent[c],version:At}}),b.render()})),D("[data-legal]",t).forEach(s=>s.addEventListener("click",n=>{n.preventDefault();const c=s.dataset.legal;Xt(c==="terms"?_e:xe,c==="terms"?"用户协议":"隐私政策")})),p("#agree",t)?.addEventListener("click",()=>{A({consent:{legal:!0,health:!0,at:new Date().toISOString(),version:At}}),K=1,b.render()}),p("#browseOnly",t)?.addEventListener("click",()=>{qt=!1,A({consent:{...e.consent,legal:!0,health:!1,at:new Date().toISOString(),version:At}}),A({stage:"main",tab:"home"}),S("已进入浏览模式，记录功能暂时不可用"),b.render()}),D("[data-sex]",t).forEach(s=>s.addEventListener("click",()=>{M.sex=s.dataset.sex,b.render()})),D("[data-year]",t).forEach(s=>s.addEventListener("click",()=>{M.birthYear=Number(s.dataset.year),b.render()})),D("[data-act]",t).forEach(s=>s.addEventListener("click",()=>{M.activity=Number(s.dataset.act),b.render()})),D("[data-all]",t).forEach(s=>s.addEventListener("click",()=>{const n=s.dataset.all,c=M.allergens||[];M.allergens=c.includes(n)?c.filter(i=>i!==n):[...c,n],b.render()}));const a=p("#weeks",t);if(a?.addEventListener("input",()=>{M.targetWeeks=Number(a.value);const s=a.parentElement?.querySelector(".mono");s&&(s.textContent=`${a.value} 周`)}),a?.addEventListener("change",()=>b.render()),p("#back",t)?.addEventListener("click",()=>{K>1&&(Oe(t),K-=1,b.render())}),p("#cancelOnboard",t)?.addEventListener("click",()=>{qt=!1,mt=!1,A({stage:"main",tab:"me"}),b.render()}),p("#next",t)?.addEventListener("click",()=>{if(K===6){ze(!1);return}if(!Oe(t)){b.render();return}K+=1,b.render()}),p("#toQuiz",t)?.addEventListener("click",()=>ze(!0)),K===6){const s=p("#vBmr",t);s&&wa(s,0,Number(s.textContent||0),700)}}function Oe(t){if(K===1){const e=p("#birth",t);if(e&&(M.birthYear=Number(e.value)),!M.birthYear||M.birthYear<1940||M.birthYear>2012)return dt="出生年份填 1940-2012 之间",!1}if(K===2){const e=p("#height",t),a=p("#weight",t);if(e&&(M.height=Number(e.value)),a&&(M.weight=Number(a.value)),!M.height||M.height<140||M.height>210)return dt="身高填 140-210cm 之间",!1;if(!M.weight||M.weight<35||M.weight>200)return dt="体重填 35-200kg 之间",!1;dt=""}if(K===4){const e=p("#target",t),a=p("#weeks",t);if(e&&(M.targetWeight=Number(e.value)),a&&(M.targetWeeks=Number(a.value)),!M.targetWeight||M.weight&&M.targetWeight>=M.weight)return dt="目标体重需要小于当前体重",!1;dt=""}if(K===5){const a=p("#other",t)?.value.trim();if(a){const s=M.allergens||[];s.includes(a)||(M.allergens=[...s,a])}}return!0}function ze(t){const e=M;e.constitutionTags=e.constitutionTags||[];const a=mt;qt=!1,mt=!1,$a(e);const s=_();A({stage:"main",tab:a?"me":"home",weights:s.weights.length?s.weights:[{id:`w_${Date.now()}`,date:O(),value:e.weight,time:"morning",createdAt:new Date().toISOString()}],settings:{...s.settings,tour:s.settings.coachDone?null:0}}),S(a?"档案已更新，预算按新数据重算":"建档完成，今天的预算已经算好"),t?tt(()=>Promise.resolve().then(()=>bs),void 0,import.meta.url).then(n=>n.startQuiz()):b.render()}const aa=Object.freeze(Object.defineProperty({__proto__:null,onboardActive:Ze,onboardHTML:ta,onboardMount:ea,onboardStart:Rt},Symbol.toStringTag,{value:"Module"})),y=(t,e,a,s,n,c,i,l,o)=>({id:t,name:e,cat:a,portion:s,kcal:n,protein:c,fat:i,carb:l,tags:o}),Pt=[y("rice","米饭","主食","1 小碗 150g",174,3.9,.4,38.8,["平和"]),y("mixedrice","杂粮饭","主食","1 小碗 150g",168,5,1,34.5,["痰湿","平和"]),y("mantou","全麦馒头","主食","1 个 100g",223,7.5,1.6,46,["平和"]),y("congee","白粥","主食","1 碗 250g",115,3,.5,25,["气虚"]),y("oat","燕麦片（干）","主食","40g",156,5.6,2.8,26.8,["痰湿","平和"]),y("bread","全麦面包","主食","2 片 60g",152,5.4,1.8,28.6,["平和"]),y("corn","水煮玉米","主食","1 根 150g",168,3.9,1.2,34.5,["痰湿"]),y("sweetpotato","蒸红薯","主食","1 个 150g",149,2.4,.3,35.7,["气虚"]),y("potato","蒸土豆","主食","1 个 150g",116,3,.3,25.5,[]),y("soba","荞麦面（熟）","主食","1 碗 200g",198,6.4,.9,41,["湿热"]),y("ricenoodle","米粉（熟）","主食","1 碗 200g",218,3.4,.4,49,[]),y("yam","蒸山药","主食","100g",57,1.9,.2,12.4,["气虚","阴虚"]),y("quinoa","藜麦（熟）","主食","1 碗 150g",180,6.6,2.9,31.5,["平和"]),y("egg","水煮蛋","蛋白","1 个 50g",72,6.3,4.8,.6,["平和"]),y("eggwhite","鸡蛋白","蛋白","2 个 70g",36,7.4,.2,.5,[]),y("chicken","香煎鸡胸肉","蛋白","100g",133,24.6,2.6,1,["平和"]),y("chickenleg","去皮鸡腿肉","蛋白","100g",146,18.5,6.4,.6,[]),y("bass","清蒸鲈鱼","蛋白","100g",105,18.6,3.4,0,["气虚"]),y("salmon","三文鱼","蛋白","100g",142,17.4,8.1,0,["血瘀"]),y("shrimp","白灼虾仁","蛋白","100g",87,16.8,1.2,1.5,["阳虚"]),y("beef","瘦牛肉（炒）","蛋白","100g",155,20.2,6.2,1.2,["气虚"]),y("pork","猪里脊","蛋白","100g",155,20.3,6.2,.7,[]),y("tofufirm","北豆腐","蛋白","100g",116,12.2,6.6,1.5,["阴虚"]),y("tofusilk","嫩豆腐","蛋白","100g",57,5.7,2.2,2,["阴虚","湿热"]),y("soymilk","无糖豆浆","乳品饮品","250ml",62,6,2.5,3,["阴虚"]),y("greekyogurt","无糖希腊酸奶","乳品饮品","100g",59,10,.4,3.6,["平和"]),y("milklow","低脂牛奶","乳品饮品","250ml",108,8.5,3,12,[]),y("tuna","水浸金枪鱼","蛋白","100g",116,25.5,.8,0,[]),y("broccoli","白灼西兰花","蔬菜","150g",54,4.2,.6,9,["平和","痰湿"]),y("greens","清炒时蔬","蔬菜","150g",90,2.5,5.5,6,["平和"]),y("cucumber","凉拌黄瓜","蔬菜","150g",35,1,.3,5,["湿热"]),y("tomatoegg","番茄炒蛋","蔬菜","150g",118,6.5,7.2,5,[]),y("spinach","蒜蓉菠菜","蔬菜","150g",78,3.3,4.5,5,["血瘀"]),y("wintermelon","冬瓜汤","蔬菜","200g",40,1.2,.5,6,["痰湿","湿热"]),y("babycabbage","上汤娃娃菜","蔬菜","200g",62,2.6,2.8,6,[]),y("choy","白灼菜心","蔬菜","150g",45,2.2,.5,6.5,["湿热"]),y("fungus","木耳炒山药","蔬菜","150g",92,2.4,4.2,12,["血瘀","气虚"]),y("mushroom","香菇青菜","蔬菜","150g",68,2.8,3.6,6,["气虚"]),y("kelp","海带汤","蔬菜","200g",36,1.6,.3,5.6,["痰湿"]),y("tomato","小番茄（生）","蔬菜","150g",27,1.4,.3,5.4,[]),y("salad","绿叶沙拉（无酱）","蔬菜","120g",30,1.8,.4,4.2,["湿热"]),y("apple","苹果","水果","1 个 180g",94,.3,.3,24,["平和"]),y("banana","香蕉","水果","1 根 120g",112,1.6,.3,26,[]),y("blueberry","蓝莓","水果","100g",57,.7,.3,14.5,["血瘀"]),y("orange","橙子","水果","1 个 150g",71,1.4,.2,17,[]),y("cherrytomato","圣女果","水果","100g",25,.9,.2,5.8,[]),y("kiwi","猕猴桃","水果","1 个 100g",61,1.1,.5,14.5,[]),y("watermelon","西瓜","水果","200g",60,1.2,.2,15,["湿热"]),y("misosoup","味噌汤","乳品饮品","200ml",45,3,1.5,5,[]),y("coffee","无糖黑咖啡","乳品饮品","250ml",5,.3,0,.6,[]),y("tea","无糖茶","乳品饮品","250ml",2,0,0,.4,[]),y("gingertea","姜枣茶","乳品饮品","250ml",60,.5,.2,14,["阳虚"]),y("barley","薏米冬瓜汤","乳品饮品","250g",48,1.8,.4,9,["痰湿","湿热"]),y("mungbean","绿豆薏米汤","乳品饮品","250g",110,3.5,1,22,["湿热"]),y("nuts","原味混合坚果","加餐","15g",90,2.6,7.8,2.2,[]),y("yogurtberry","希腊酸奶配蓝莓","加餐","150g",110,10.5,1.5,9,[]),y("eggtomato","水煮蛋配小番茄","加餐","100g",100,7,5,3,[]),y("proteinbar","蛋白棒","加餐","1 根 40g",150,15,5,12,[]),y("darkchoco","85% 黑巧克力","加餐","10g",60,1,5,3,["血瘀"])];function Ra(t,e=30){const a=t.trim();return a?Pt.filter(s=>s.name.includes(a)||s.cat.includes(a)).slice(0,e):Pt.slice(0,e)}function Na(t){return Pt.find(e=>e.id===t)}const qa=["清炒","香煎","白灼","清蒸","蒜蓉","凉拌","水煮","上汤","干锅","烤","炒","煮","煎","蒸"],Pa=[[/青菜|绿叶菜|小青菜/g,"时蔬"],[/鸡胸肉|鸡胸/g,"鸡胸"],[/鸡蛋|水煮蛋|煎蛋/g,"蛋"],[/糙米饭|杂粮米饭/g,"杂粮饭"],[/白米饭|大米饭/g,"米饭"],[/牛奶|鲜奶/g,"牛奶"],[/酸奶/g,"酸奶"],[/豆花|豆腐脑/g,"豆腐"]];function Ca(t){let e=t.replace(/（.*?）/g,"").replace(/\(.*?\)/g,"");return qa.forEach(a=>{e=e.split(a).join("")}),e.replace(/(肉|块|片)$/g,"")}function Ae(t){let e=t.replace(/（.*?）/g,"");return Pa.forEach(([a,s])=>{e=e.replace(a,s)}),e}function Ha(t){const e=Ae(t),a=[];for(const s of Pt){const n=s.name.replace(/（.*?）/g,""),c=Ae(Ca(s.name));c&&(e.includes(n)?a.push({food:s,score:100+n.length}):e.includes(c)&&a.push({food:s,score:c.length}))}return a.sort((s,n)=>n.score-s.score).filter((s,n,c)=>c.findIndex(i=>i.food.id===s.food.id)===n).map(s=>s.food)}const me=[{name:"燕麦牛奶杯",kcal:260,protein:12,fat:6,carb:38,tags:["平和","痰湿"],tier:1,meal:"breakfast",portion:"1 杯 300ml"},{name:"水煮蛋 + 全麦面包",kcal:224,protein:12,fat:5,carb:29,tags:["平和"],tier:1,meal:"breakfast",portion:"1 蛋 2 片"},{name:"山药小米粥",kcal:230,protein:6,fat:2,carb:46,tags:["气虚","阳虚"],tier:1,meal:"breakfast",portion:"1 碗 350g"},{name:"无糖豆浆 + 蒸红薯",kcal:211,protein:8,fat:3,carb:39,tags:["气虚","阴虚"],tier:1,meal:"breakfast",portion:"250ml + 150g"},{name:"牛油果鸡蛋吐司",kcal:320,protein:13,fat:14,carb:30,tags:["平和"],tier:2,meal:"breakfast",portion:"1 份"},{name:"希腊酸奶坚果碗",kcal:280,protein:16,fat:11,carb:22,tags:["痰湿","平和"],tier:2,meal:"breakfast",portion:"1 碗"},{name:"糙米鸡肉便当",kcal:520,protein:36,fat:12,carb:55,tags:["平和"],tier:2,meal:"main",portion:"1 份"},{name:"清蒸鲈鱼 + 杂粮饭 + 西兰花",kcal:470,protein:33,fat:8,carb:52,tags:["气虚","平和"],tier:2,meal:"main",portion:"1 份"},{name:"番茄牛腩 + 米饭 + 上汤娃娃菜",kcal:540,protein:30,fat:14,carb:60,tags:["气虚"],tier:2,meal:"main",portion:"1 份"},{name:"麻婆豆腐（少油）+ 杂粮饭",kcal:480,protein:22,fat:16,carb:55,tags:["阴虚","湿热"],tier:1,meal:"main",portion:"1 份"},{name:"冬瓜汆丸子 + 小碗米饭",kcal:420,protein:24,fat:12,carb:48,tags:["痰湿","湿热"],tier:1,meal:"main",portion:"1 份"},{name:"白灼虾仁 + 荞麦面 + 菜心",kcal:430,protein:28,fat:5,carb:62,tags:["阳虚","湿热"],tier:2,meal:"main",portion:"1 份"},{name:"香菇滑鸡 + 米饭 + 青菜",kcal:500,protein:30,fat:10,carb:58,tags:["气虚"],tier:1,meal:"main",portion:"1 份"},{name:"蒜香烤鸡翅（去皮）+ 藜麦沙拉",kcal:490,protein:32,fat:15,carb:46,tags:["平和"],tier:3,meal:"main",portion:"1 份"},{name:"三文鱼 + 藜麦 + 菠菜",kcal:520,protein:30,fat:18,carb:44,tags:["血瘀"],tier:3,meal:"main",portion:"1 份"},{name:"瘦肉炒木耳山药 + 米饭",kcal:470,protein:26,fat:10,carb:56,tags:["血瘀","气虚"],tier:2,meal:"main",portion:"1 份"},{name:"虾仁滑蛋 + 小碗米饭 + 西兰花",kcal:455,protein:31,fat:12,carb:48,tags:["平和","阳虚"],tier:2,meal:"main",portion:"1 份"},{name:"低脂牛奶 + 全麦面包",kcal:180,protein:8,fat:3,carb:28,tags:[],tier:1,meal:"snack",portion:"1 份"},{name:"小番茄 + 水煮蛋",kcal:100,protein:7,fat:5,carb:3,tags:[],tier:1,meal:"snack",portion:"1 份"},{name:"原味坚果 + 无糖茶",kcal:92,protein:3,fat:8,carb:2,tags:[],tier:2,meal:"snack",portion:"15g"},{name:"希腊酸奶",kcal:90,protein:10,fat:1,carb:6,tags:[],tier:2,meal:"snack",portion:"150g"}],Re={燕麦:{cat:"主食",qty:"1 袋 500g"},牛奶:{cat:"乳品",qty:"1 箱 1L"},鸡蛋:{cat:"肉蛋",qty:"10 个"},全麦面包:{cat:"主食",qty:"1 袋"},山药:{cat:"蔬菜",qty:"500g"},小米:{cat:"主食",qty:"1 袋 500g"},红薯:{cat:"蔬菜",qty:"4 个"},豆浆:{cat:"乳品",qty:"1L"},吐司:{cat:"主食",qty:"1 袋"},牛油果:{cat:"水果",qty:"2 个"},酸奶:{cat:"乳品",qty:"4 杯"},坚果:{cat:"调料",qty:"1 袋 200g"},鸡胸肉:{cat:"肉蛋",qty:"700g"},糙米:{cat:"主食",qty:"500g"},鲈鱼:{cat:"肉蛋",qty:"2 条"},杂粮米:{cat:"主食",qty:"500g"},西兰花:{cat:"蔬菜",qty:"3 颗"},牛腩:{cat:"肉蛋",qty:"500g"},娃娃菜:{cat:"蔬菜",qty:"2 颗"},豆腐:{cat:"蔬菜",qty:"2 盒"},冬瓜:{cat:"蔬菜",qty:"1 个"},虾仁:{cat:"肉蛋",qty:"400g"},荞麦面:{cat:"主食",qty:"2 袋"},菜心:{cat:"蔬菜",qty:"2 把"},香菇:{cat:"蔬菜",qty:"300g"},鸡翅:{cat:"肉蛋",qty:"8 个"},三文鱼:{cat:"肉蛋",qty:"300g"},藜麦:{cat:"主食",qty:"300g"},菠菜:{cat:"蔬菜",qty:"2 把"},木耳:{cat:"蔬菜",qty:"1 袋"},里脊肉:{cat:"肉蛋",qty:"400g"},小番茄:{cat:"蔬菜",qty:"1 盒"},茶:{cat:"调料",qty:"1 盒"}};function Ne(t,e){return t[Math.floor(e()*t.length)%t.length]}function Fa(t){let e=t||1;return()=>(e=(e*9301+49297)%233280,e/233280)}const Wa={香菜:["香菜"],海鲜:["虾","鱼","鲈","蟹","贝","海带","海鲜"],花生:["花生"],牛奶:["牛奶","酸奶","奶酪","拿铁"],鸡蛋:["蛋"],麸质:["面包","吐司","馒头","面","饺","饼"],坚果:["坚果","花生","核桃","杏仁"],牛羊:["牛","羊"],辛辣:["辣","麻婆","麻辣"],酒:["酒","醉"]};function ve(t,e){return e.some(a=>{if(!a)return!1;const s=a.replace(/过敏/g,"");return(Wa[s]||[s]).some(c=>c&&t.includes(c))})}function sa(t,e){const a=ct(t),s=t.constitutionTags?.length?t.constitutionTags:[t.constitution||"平和"],n=Fa(Date.now()%1e5),c=$=>$.tier<=e.tier&&!ve($.name,e.allergens),i=($,x)=>{const k=me.filter(v=>v.meal===$&&x(v));return k.length?k:me.filter(v=>v.meal===$&&!ve(v.name,e.allergens))},l=i("breakfast",c),o=i("main",c),r=i("snack",c),d=$=>$.tags.filter(x=>s.includes(x)).length,u=[],f=new Date;for(let $=0;$<7;$++){const x=new Date(f);x.setDate(f.getDate()+$);const k=`${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,"0")}-${String(x.getDate()).padStart(2,"0")}`;let v=[],I=1/0;for(let T=0;T<16;T++){const N=new Set,P=X=>{let lt=X.filter(se=>!N.has(se.name));lt.length||(lt=X);const Vt=lt.filter(se=>d(se)>0),ut=Vt.length&&n()>.35?Ne(Vt,n):Ne(lt,n);return N.add(ut.name),ut},z=P(l),R=P(o),G=P(o),et=a.budget*.1>60&&r.length?P(r):null,Tt=[{meal:"breakfast",items:[{name:z.name,portion:z.portion,kcal:z.kcal,protein:z.protein,fat:z.fat,carb:z.carb}],kcal:z.kcal},{meal:"lunch",items:[{name:R.name,portion:R.portion,kcal:R.kcal,protein:R.protein,fat:R.fat,carb:R.carb}],kcal:R.kcal},{meal:"dinner",items:[{name:G.name,portion:G.portion,kcal:G.kcal,protein:G.protein,fat:G.fat,carb:G.carb}],kcal:G.kcal}];et&&Tt.push({meal:"snack",items:[{name:et.name,portion:et.portion,kcal:et.kcal,protein:et.protein,fat:et.fat,carb:et.carb}],kcal:et.kcal});const Kt=Tt.reduce((X,lt)=>X+lt.kcal,0),F=Math.abs(Kt-a.budget);if(F<I&&(I=F,v=Tt),F/a.budget<.06)break}const j=v.reduce((T,N)=>T+N.kcal,0);u.push({day:$+1,date:k,meals:v,total:j})}const m=Object.keys(Re).map($=>({kw:$,key:$})),h=new Set;u.forEach($=>$.meals.forEach(x=>x.items.forEach(k=>{m.forEach(({kw:v,key:I})=>{k.name.includes(v)&&h.add(I)})})));const w=new Map;return h.forEach($=>{const x=Re[$];x&&(w.has(x.cat)||w.set(x.cat,[]),w.get(x.cat).push({name:$,qty:x.qty,done:!1}))}),{id:ft("plan"),createdAt:new Date().toISOString(),flavor:e.flavor,tier:e.tier,days:u,shopping:Array.from(w.entries()).map(([$,x])=>({cat:$,items:x}))}}function Ba(t){let e=0,a=0;return t.days.forEach(s=>s.meals.forEach(n=>{a+=1,n.items.every(c=>c.done)&&(e+=1)})),{done:e,total:a,rate:a?Math.round(e/a*100):0}}function Ka(t){return t.days.find(e=>e.date===O())||null}const Et=t=>Math.round(t*10)/10;function Va(t,e=.86){return t.map(a=>Pt.find(s=>s.name.replace(/（.*?）/g,"")===a||s.name===a)).filter(Boolean).map(a=>{const s=a;return{name:s.name,kcal:s.kcal,kcalLow:Math.round(s.kcal*.8),kcalHigh:Math.round(s.kcal*1.2),protein:Et(s.protein),fat:Et(s.fat),carb:Et(s.carb),portion:s.portion,confidence:e}})}function Ua(t){const e=Ha(t).slice(0,4);if(e.length)return{items:e.map(s=>({name:s.name,kcal:s.kcal,kcalLow:Math.round(s.kcal*.8),kcalHigh:Math.round(s.kcal*1.2),protein:Et(s.protein),fat:Et(s.fat),carb:Et(s.carb),portion:s.portion,confidence:.88})),mode:"matched"};const a=480;return{items:[{name:"一份家常正餐（按常见份量估算）",kcal:a,kcalLow:Math.round(a*.65),kcalHigh:Math.round(a*1.35),protein:22,fat:18,carb:52,portion:"按「一荤一素 + 一小碗主食」的常见份量假设",confidence:.42}],mode:"guess"}}function Ya(t="平和"){return{items:Va(t==="痰湿"||t==="湿热"?["杂粮饭","白灼西兰花","清蒸鲈鱼"]:t==="气虚"?["米饭","香菇青菜","去皮鸡腿肉"]:["米饭","白灼西兰花","香煎鸡胸肉"],.74),mode:"matched"}}const ot=t=>`今天预算 ${t.budget??"—"} kcal，已记 ${t.used??0}，还剩 ${t.remaining??"—"} kcal`+(t.tag?`；体质倾向「${t.tag}」`:"")+(t.allergens&&t.allergens.length?`；忌口：${t.allergens.join("、")}`:"");function Ja(t,e={}){const a=t.trim();if(/外卖|点餐|外面吃|快餐/.test(a))return{text:`🥗 点外卖按「蛋白 → 主食 → 蔬菜」三步挑就稳了：

| 类别 | 优先选 | 尽量避开 |
| --- | --- | --- |
| 蛋白 | 清蒸鱼、白灼虾、鸡胸、豆腐 | 糖醋、红烧挂汁 |
| 主食 | 杂粮饭、米饭半碗、玉米 | 炒饭、油泼面 |
| 蔬菜 | 白灼或清炒绿叶菜 | 干锅、地三鲜 |

💡 按 ${ot(e)}，这一餐控制在 **${Math.round((e.remaining??500)/2)} kcal** 上下比较合适。订单页截个图发我，我帮你拆一下热量。`,actions:[{label:"记录这一餐",act:"record"},{label:"看看今日预算",act:"home"}]};if(/平台期|不掉|卡住|停住/.test(a))return{text:`📈 平台期通常是三件事叠在一起：水分波动、记录偏差、活动量下降。

- **先看数据**：连续 14 天晨起空腹称重，波动在 0.3kg 以内，才算真的停住（体重每天会浮动 0.5–1kg）。
- **再查漏记**：饮料、酱料、坚果、零食，这些加起来常有 200–300 kcal。

🥗 ${ot(e)}。如果两周确实没动，先把蛋白质提到每公斤体重 1.6g，再把每日步数加 1500 步，比继续压热量更稳。`,actions:[{label:"记录体重",act:"trend"},{label:"记一餐",act:"record"}]};if(/蛋白|肌肉|掉肌肉/.test(a))return{text:`🥩 减脂期蛋白质建议每公斤体重 1.2–1.6g，按你的体重一天大约 **${e.weight?Math.round(e.weight*1.6):90} g**。

| 餐次 | 建议蛋白 | 食物换算 |
| --- | ---: | --- |
| 早餐 | 20g | 鸡蛋 2 个 + 牛奶 250ml |
| 午餐 | 30g | 鸡胸 100g + 豆腐 100g |
| 晚餐 | 30g | 清蒸鱼 120g |

💡 分摊到三餐更好吸收。${ot(e)}。`,actions:[{label:"记一餐",act:"record"}]};if(/碳水|主食|米饭|面条/.test(a))return{text:`碳水不是敌人，份量和时机更重要。
• 每餐一小碗（约 150g 熟重）是常见起点，训练日可以放到一碗半。
• 优先杂粮饭、玉米、红薯、荞麦面，饱腹感更久。
• 晚餐主食别全砍，容易半夜饿，第二天反而吃多。

${ot(e)}。`,actions:[{label:"记一餐",act:"record"}]};if(/水|喝水|饮料/.test(a))return{text:`按 35ml/kg 算，你一天大约 ${e.weight?Math.round(e.weight*35):2100}ml 水，分 6-8 次喝比一次猛灌更好。
无糖茶和黑咖啡可以算进总量，含糖饮料不算。
一个小技巧：每次记录饮食之前先喝半杯水，能减少「其实不饿但想吃」的次数。`,actions:[{label:"记一餐",act:"record"}]};if(/运动|跑步|健身|练/.test(a))return{text:`饮食和运动不用二选一。减脂期更省力的顺序是：先把三餐记清楚，再补每周 2-3 次力量训练。
力量训练保肌肉，肌肉在，基础代谢就不会掉太快；有氧放在力量之后或单独一天都行。
走路是最容易坚持的：每天 6000 步起步，比一开始就冲刺更容易长期做下去。`,actions:[{label:"看看今日预算",act:"home"}]};if(/体质|痰湿|湿气|阳虚|阴虚|气虚|气郁|血瘀|特禀|养生|食养/.test(a))return{text:`体质这块，我给的是饮食方向的参考，不作为诊断。
你现在倾向「${e.tag||"平和"}」，可以从三件小事开始：
1. 早餐吃热的，少空腹喝冰饮；
2. 每餐先吃蔬菜和蛋白质，主食放后面；
3. 一周里挑两天把晚餐提前到 19:00 前。

如果是孕产期、未成年，或有明确疾病，请先咨询医生再调整饮食结构。`,actions:[{label:"生成食养计划",act:"plan"}]};if(/情绪|压力|焦虑|想吃|嘴馋|暴食/.test(a))return{text:`想吃东西不一定是因为饿。先分一下：
• 肚子有声音、手有点抖 → 是真饿，吃点有蛋白质的。
• 刚吃完饭还是想吃、想吃甜的 → 更像情绪性进食，先喝口水，等 10 分钟。

不评判，记下来就行。记录本身会让这件事变清楚：${ot(e)}。`,actions:[{label:"记一餐",act:"record"},{label:"看看今日预算",act:"home"}]};if(/还能吃|剩多少|还剩|够不够|预算还/.test(a)){const s=e.remaining??500;return{text:`🥗 今天还剩 **${s} kcal**，可以这样分：

- 正餐一顿控制在 **${Math.min(700,Math.round(s*.6))} kcal** 左右（一掌蛋白 + 一拳主食 + 两拳蔬菜）；
- 留 **${Math.round(s*.25)} kcal** 给水果或一杯牛奶，避免晚上饿。

💡 ${ot(e)}。报一下你打算吃的，我给你带区间的估算。`,actions:[{label:"记一餐",act:"record"},{label:"生成食养计划",act:"plan"}]}}if(/晚饭|晚餐|早餐|午餐|吃什么|怎么吃|搭配|一餐/.test(a)){const s=e.remaining??500,n=Math.min(650,Math.max(300,Math.round(s*.6)));return{text:`🍽️ 按「一掌蛋白 + 一拳主食 + 两拳蔬菜」搭一餐，热量好控也不容易饿：

| 组成 | 推荐份量 | 参考热量 |
| --- | --- | ---: |
| 蛋白 | 清蒸鱼 120g / 白灼虾 10 只 / 鸡胸 100g | 120–140 kcal |
| 主食 | 米饭 150g / 杂粮饭 / 玉米一根 | 约 174 kcal |
| 蔬菜 | 清炒时蔬 150g，油多过一下水 | 约 90 kcal |
| 烹调油 | 控制在 10g 以内 | 约 90 kcal |

💡 这样一餐大约 **${Math.round(n)} kcal**。${ot(e)}。${s<400?"今天余额偏紧，主食减到半碗、蔬菜加倍更稳。":"余额还宽裕，可以按上面吃。"}`,actions:[{label:"记这一餐",act:"record"},{label:"看看今日预算",act:"home"}]}}return/多少|热量|卡路里|kcal|千卡/.test(a)?{text:`📊 估算热量最稳的方式是拆成「主食 + 蛋白质 + 蔬菜」三块：

| 食物 | 常见份量 | 参考热量 |
| --- | --- | ---: |
| 米饭 | 1 小碗 150g | 174 kcal |
| 水煮蛋 | 1 个 | 72 kcal |
| 鸡胸肉 | 100g | 133 kcal |
| 清炒时蔬 | 150g | 约 90 kcal |

💡 误差通常来自油和酱料（5–10g 油约 45–90 kcal）。${ot(e)}。把这一餐说给我，我给你带区间的估算。`,actions:[{label:"记一餐",act:"record"}]}:{text:`收到。${ot(e)}。
你可以直接告诉我「吃了什么」，我会给你一个带区间的估算；也可以问具体的搭配、外卖怎么选、平台期怎么办。
所有估算都是参考值，会有 20% 左右的误差，最终以你自己确认的份量为准。`,actions:[{label:"记一餐",act:"record"},{label:"看看今日预算",act:"home"}]}}const Qa=["今天还能吃多少？","外卖怎么点？","平台期怎么办？","蛋白质要吃多少？"],Ga={};function Me(){const t=_().settings;if(t.apiBase)return t.apiBase.replace(/\/$/,"");const e=Ga?.VITE_API_BASE;return e?String(e).replace(/\/$/,""):""}async function na(){try{const t=Me(),e=await fetch(`${t}/api/config`,{cache:"no-store"});if(!e.ok)throw new Error("bad status");const a=await e.json();return{configured:!!a.configured,assistantName:a.assistantName||""}}catch{return{configured:!1,assistantName:""}}}async function Xa(t){const{configured:e}=_().settings;if(!e)return Za(t);const a=Me();try{const s=await fetch(`${a}/api/chat`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:t.message,conversation_id:t.conversationId||"",user_id:"syj-user",context:t.context,images:t.images||[]})});if(!s.ok||!s.body)throw new Error(`HTTP ${s.status}`);const n=s.body.getReader(),c=new TextDecoder;let i="",l="",o="",r=t.conversationId||"",d=!1;for(;;){const{value:u,done:f}=await n.read();if(f)break;i+=c.decode(u,{stream:!0});const m=i.split(`

`);i=m.pop()||"";for(const h of m){const w=h.split(`
`).find(I=>I.startsWith("event:")),$=w?w.slice(6).trim():"",x=h.split(`
`).filter(I=>I.startsWith("data:"));if(!x.length)continue;const k=x.map(I=>I.slice(5).trim()).join(`
`);if(k==="[DONE]")continue;let v;try{v=JSON.parse(k)}catch{continue}if(v.conversation_id&&(r=v.conversation_id),v.status==="failed"&&v.last_error&&v.last_error.code){d||(d=!0,t.onError(String(v.last_error.msg||"智能体执行失败")));continue}if($==="proxy.error"||$==="error"||v.event==="proxy.error"||typeof v.code=="number"&&v.code>0&&!v.type&&!v.content){d=!0,t.onError(v.msg||"智能体暂时不可用");continue}v.type==="answer"&&typeof v.content=="string"&&v.content&&($.includes("completed")?o=v.content:(l+=v.content,t.onDelta(v.content)))}}if(!d){const u=o||l;u.trim()?t.onDone(u,r):t.onError("没有收到内容（上游未返回文本）")}}catch(s){t.onError(String(s?.message||s))}}function Za(t){const e=Ja(t.message,ts(t.context)),a=t.images?.length||0,s=a?`（演示模式：这 ${a} 张图我这边看不到，接入智能体后才能识图）

${e.text}`:e.text;return new Promise(n=>{let c=0;const i=window.setInterval(()=>{const l=3+Math.floor(Math.random()*4),o=s.slice(c,c+l);c+=l,o&&t.onDelta(o),c>=s.length&&(window.clearInterval(i),t.onDone(s,t.conversationId||"demo-conversation"),t.actions=e.actions,n())},26)})}function ts(t){const e={},a=t.match(/今日预算\s*(\d+)/)||t.match(/预算\s*(\d+)/);a&&(e.budget=Number(a[1]));const s=t.match(/已记\s*(\d+)/);s&&(e.used=Number(s[1]));const n=t.match(/还剩\s*(\d+)/);n&&(e.remaining=Number(n[1]));const c=t.match(/体质倾向「(.+?)」/);c&&(e.tag=c[1]);const i=t.match(/体重\s*([\d.]+)kg/);return i&&(e.weight=Number(i[1])),e}async function es(t){const e=_();if(e.settings.configured)try{const n=Me(),i=await(await fetch(`${n}/api/estimate`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)})).json();return i?.ok&&Array.isArray(i.items)&&i.items.length?{items:i.items}:{items:[],fallback:!0,raw:i?.raw||i?.msg||"AI 这次没有返回可用的估算结果，可以重试一次，或者手动填写这一餐的热量。"}}catch{return{items:[],fallback:!0,raw:"网络开小差了，没能连上智能体。可以检查网络后重试，或先手动填写这一餐的热量。"}}await new Promise(n=>setTimeout(n,700+Math.random()*500));const a=e.profile?.constitution||"平和";return t.mode==="photo"?{items:Ya(a).items}:{items:Ua(t.text||"").items}}function ia(t){return bt.find(e=>e.key===t)?.label||"餐"}const as=["","","【回答版式（必须遵守，前端会直接渲染）】","- 开头先用一句结论回应用户，句首可带 1 个贴合语义的表情；全文用 2–4 个表情即可（如 🥗🍚🥩🥬🍎💧📊📈💡⚠️🏃😴），不要每句都加。","- 用 ### 小标题分成 1–3 个短小节，正文以短列表或短段落为主，不写长篇大段。","- 只要出现多组数值、对比、餐单或营养数据，必须使用 Markdown 表格（2–5 行、3–4 列，首列是项目名，数字列用 | --- | ---: | 右对齐）。","- 需要展示比例、进度或对比时，在表格后加 1 个 ```chart 代码块（最多 1 个，严格 JSON，不要注释、不要尾逗号）。只允许两种类型：",'  bar 示例：{"type":"bar","title":"今日热量分配","unit":"kcal","items":[{"label":"已摄入","value":850},{"label":"剩余可用","value":604}]}','  progress 示例：{"type":"progress","title":"三大营养素完成度","items":[{"label":"蛋白质","value":46,"max":87,"unit":"g"}]}',"  图表里的数字必须与上下文完全一致，绝对值不需要转百分比。",'- 做总结、给一餐搭配时，可在开头加 1 个 ```card 代码块（最多 1 个，严格 JSON）：{"type":"summary","title":"今日还可安排","emoji":"🥗","items":[{"label":"剩余热量","value":"604","unit":"kcal"}],"note":"已记录 850 kcal。"}；餐单把 type 换成 "meal"。',"- 不要输出 HTML，不要贴出原始 context 或大段重复数字，回答总字数控制在 260 字以内。"].join(`
`);function qe(t){const e=new Date;return e.setDate(e.getDate()+t),O(e)}function ss(t){const e=_(),a=e.profile;if(!a)return"<context>未建档</context>";const s=ct(a),n=Ht(),c=Ft(n),i=Nt(a),l=we.find(j=>j.value===a.activity)?.label||String(a.activity),o=bt.map(j=>{const T=n.filter(z=>z.meal===j.key);if(!T.length)return"";const N=T.map(z=>z.items&&z.items.length?z.items.map(R=>`${R.name}${R.portion?`（${R.portion}）`:""}`).join("、"):z.name).join("、"),P=T.reduce((z,R)=>z+R.totalKcal,0);return`${j.label}：${N}，共${P}kcal`}).filter(Boolean).join("；"),r=[...e.weights].sort((j,T)=>(j.date+j.time).localeCompare(T.date+T.time)),d=qe(-29),u=r.filter(j=>j.date>=d),f=r[r.length-1];let m="暂无体重记录";if(f){const j=u[0]||r[0],T=+(f.value-j.value).toFixed(1),N=+(f.value-a.targetWeight).toFixed(1),P=r.slice(-7);m=[`共${r.length}条体重记录，档案体重${a.weight}kg`,`最新${f.value}kg（${f.date}${f.time==="morning"?"晨起空腹":"其他时间"}）`,`较近30天最早记录 ${j.date} 的${j.value}kg ${T===0?"持平":T>0?`上升${T}kg`:`下降${Math.abs(T)}kg`}`,N>0?`距目标${a.targetWeight}kg还差${N}kg`:`已达到目标${a.targetWeight}kg`,`近7次记录：${P.map(z=>`${z.date.slice(5)} ${z.value}kg${z.time==="morning"?"":"(其他时间)"}`).join("、")}`,ee(r)?"存在平台期特征（近两周晨起体重波动<0.3kg）":"暂无平台期提示"].join("；")}const h=Xe(e.records),w=[...Array(7)].map((j,T)=>{const N=qe(-(6-T));return e.records.filter(P=>P.date===N).reduce((P,z)=>P+z.totalKcal,0)}),$=Math.round(w.reduce((j,T)=>j+T,0)/7),x=`近7天有记录${h.list.filter(j=>j.on).length}天（坚持率${h.rate}%），日均摄入${$}kcal（预算${s.budget}kcal/天）`;let k="尚未生成 7 日食养计划";const v=e.plan;if(v&&v.days.length){const j=v.tier===1?"10元档":v.tier===2?"30元档":"50元档",T=O(),N=v.days[0].date,P=v.days[v.days.length-1].date;let z=0,R=0;const G=v.days.map(F=>{const X=F.meals.map(lt=>{const Vt=lt.items.map(ut=>(R+=1,ut.done&&(z+=1),`${ut.name}${ut.portion?`（${ut.portion}）`:""}${ut.done?"✓已打卡":""}`)).join("、");return`${ia(lt.meal)}：${Vt}`}).join("；");return`${F.date===T?"【今天】":""}第${F.day}天 ${F.date.slice(5)}：${X}（合计${F.total}kcal）`}),Bt=v.days.find(F=>F.date===T),et=Bt?`今天为第${Bt.day}天，计划合计${Bt.total}kcal`:`今天（${T}）不在本计划日期范围内`,Tt=`已完成${z}/${R}项`,Kt=v.shopping?.length?`采购清单：${v.shopping.map(F=>`${F.cat}：${F.items.map(X=>`${X.name}${X.qty?` ${X.qty}`:""}${X.done?"（已买）":""}`).join("、")}`).join("；")}`:"";k=`7日食养计划（${v.flavor}·${j}，${N}至${P}，${Tt}；${et}）：
${G.join(`
`)}${Kt?`
${Kt}`:""}`}const I=Math.max(0,s.budget-c.kcal);return`<context>用户档案：${a.sex==="female"?"女":"男"}/${i}岁/身高${a.height}cm/体重${a.weight}kg/活动${l}/目标${a.goal==="lose"?`减到${a.targetWeight}kg`:"维持"}${a.targetWeeks?`（计划周期${a.targetWeeks}周）`:""}；BMI ${s.bmi}，BMR ${s.bmr}kcal，TDEE ${s.tdee}kcal；今日预算${s.budget}kcal，已记${c.kcal}kcal，还剩${I}kcal；营养素目标：蛋白质${s.protein}g、脂肪${s.fat}g、碳水${s.carb}g，饮水目标${s.water}ml，今日已摄入蛋白质${Math.round(c.protein)}g、脂肪${Math.round(c.fat)}g、碳水${Math.round(c.carb)}g；体质倾向「${a.constitution||"未测"}」${a.constitutionTags?.length?`（${a.constitutionTags.join(" / ")}）`:""}；忌口：${a.allergens.length?a.allergens.join("、"):"无"}；今日已记录：${o||"暂无"}；减重趋势：${m}；${x}；当前日期：${O()}。</context>

【食养计划】${k}

【回答要求】1) 回答必须优先参考上面的档案、今日记录、减重趋势和完整7日食谱计划，数字与上面保持一致，不要重新推算预算、剩余、体重变化或计划内容；2) 严禁推荐用户忌口/过敏的食材，提到食谱时也要避开；3) 若用户问今天/明天/这周吃什么、计划怎么吃或采购，优先结合完整7日计划、今日打卡和剩余预算给出具体建议；4) 若计划与记录有出入，以实际已记录为准并提醒用户；5) 用户问体重变化、减重趋势或平台期时，必须基于上面的体重记录、近7天摄入与坚持率回答，不得编造未记录的体重；6) 用户问具体食物热量或营养成分时：若下方已附【官方离线营养库检索结果】，必须直接采用其中的数值和官方链接，不要改动数字、不要另给一套估算；回答由你组织，保持你的语气和完整回答。若未附该结果，则按你自身的知识和工具尽力查证，不得凭印象编造精确营养数值，也不得把估算值写成确定值；确实查不到权威数据时，明确说明“未查到权威数据”，最多给出参考范围并标注为“估算值，仅供参考”，并附官方查询入口 https://nlc.chinanutri.cn/fq/；不要只反问“是不是有其他叫法”，也不要要求用户确认后再查；7) 回答简洁但有清晰结构，营养数据优先用表格展示，不要输出思考过程或工具调用过程。${t?`

【官方离线营养库检索结果（来自中国疾控中心营养与健康所「食物营养成分查询平台」，与本次问题直接相关时请采用其数值与链接，用你自己的话完整回答用户）】
${t}`:""}${as}`}function ns(){const t=_(),e=t.profile;if(!e)return"";const a=ct(e),s=Ft(Ht()),n=t.plan?.days.find(i=>i.date===O()),c=n?`今日食谱计划：${n.meals.map(i=>`${ia(i.meal)}：${i.items.map(l=>`${l.name}${l.portion?`（${l.portion}）`:""}`).join("、")}`).join("；")}；`:"";return`<context>用户档案：${e.sex==="female"?"女":"男"}/${Nt(e)}岁/身高${e.height}cm/体重${e.weight}kg/目标${e.goal==="lose"?`减到${e.targetWeight}kg`:"维持"}；今日预算${a.budget}kcal，已记${s.kcal}kcal，还剩${Math.max(0,a.budget-s.kcal)}kcal；${c}体质倾向「${e.constitution||"未测"}」；忌口：${e.allergens.length?e.allergens.join("、"):"无"}。</context>

【估算要求】识别图片/描述里的食物并按常见份量估算；如果食物里含有用户忌口成分，必须在菜品名或份量假设中提醒，不要隐瞒；如果与今日计划重复或明显超出剩余预算，可简短提醒。</context>`}function ca(t,e=1280,a=.82){return new Promise((s,n)=>{const c=URL.createObjectURL(t),i=new Image;i.onload=()=>{try{const l=Math.min(1,e/Math.max(i.width,i.height)),o=Math.max(1,Math.round(i.width*l)),r=Math.max(1,Math.round(i.height*l)),d=document.createElement("canvas");d.width=o,d.height=r;const u=d.getContext("2d");if(!u){URL.revokeObjectURL(c),n(new Error("canvas 不可用"));return}u.drawImage(i,0,0,o,r),URL.revokeObjectURL(c),s(d.toDataURL("image/jpeg",a))}catch(l){URL.revokeObjectURL(c),n(l)}},i.onerror=()=>{URL.revokeObjectURL(c),n(new Error("图片读取失败"))},i.src=c})}let st="text",ae="lunch",Zt=!1,Q=null,St="",nt="",Y=[],V="",q=null;function is(){const t=new Date().getHours();return t<10?"breakfast":t<15?"lunch":t<21?"dinner":"snack"}function cs(){const t=_();return t.profile?t.consent.health?!0:(S("需要先同意健康数据处理，才能使用记录功能"),!1):(S("先完成建档，才能记录"),!1)}function Ee(t){cs()&&(st="text",ae=t||is(),Zt=!1,Q=null,St="",nt="",Y=[],V="",te(`<div class="sheet__head">
      <div class="h2">记一餐</div>
      <div class="spacer"></div>
      <span class="badge">${g("sparkles",11)} AI 估算</span>
      <button class="btn btn--icon btn--ghost" data-close>${g("close",18)}</button>
    </div>
    <div class="sheet__body" id="rsBody"></div>`,e=>{q=e,Z()}),p("[data-close]")?.addEventListener("click",J))}function Z(){q&&(q.innerHTML=Zt?ps():Q?ms():ls(),Je(q),vs())}function ls(){const t=[{k:"photo",label:"拍照",icon:"camera"},{k:"text",label:"说一句",icon:"mic"},{k:"search",label:"搜索",icon:"search"}];return`
    <div style="display:flex;flex-direction:column;gap:14px;padding-bottom:8px">
      <div class="chips" style="justify-content:center">
        ${bt.map(e=>`<div class="chip ${ae===e.key?"chip--on":""}" data-meal="${e.key}">${e.label}</div>`).join("")}
      </div>

      <div class="seg">
        ${t.map(e=>`<div class="seg__item ${st===e.k?"seg__item--on":""}" data-mode="${e.k}" style="display:flex;align-items:center;justify-content:center;gap:5px">
              ${g(e.icon,16)} ${e.label}</div>`).join("")}
      </div>

      ${st==="photo"?os():""}
      ${st==="text"?rs():""}
      ${st==="search"?ds():""}

      <div class="tiny" style="line-height:1.7">
        AI 估算会有约 20% 的误差，会给出热量区间与份量假设，最终以你确认的份量为准。
      </div>
    </div>`}function os(){return`
    <div style="text-align:center">
      ${nt?`<img src="${nt}" style="width:100%;max-height:190px;object-fit:cover;border-radius:14px;margin-bottom:10px" alt="">`:`<div style="border:1.5px dashed var(--c-border);border-radius:16px;padding:26px 16px;background:var(--c-surface)">
              <div style="display:flex;justify-content:center;color:var(--c-primary)">${g("camera",34)}</div>
              <div style="font-size:13.5px;font-weight:600;margin-top:8px">拍一张，或者从相册选</div>
              <div class="tiny" style="margin-top:4px">一份餐盘、一碗面都行</div>
            </div>`}
      <input type="file" accept="image/*" capture="environment" id="photoInput" style="display:none">
      <button class="btn btn--primary btn--block" id="pickPhoto" style="margin-top:12px;height:46px">${g("camera",18)} ${nt?"重新拍":"拍照识别"}</button>
      <div class="chips" style="margin-top:10px;justify-content:center">
        <div class="chip" data-sample="中式午餐">试试示例：中式午餐</div>
        <div class="chip" data-sample="面食">试试示例：一碗面</div>
      </div>
    </div>`}function rs(){return`
    <div class="field">
      <div class="field__label">用一句话说说吃了什么</div>
      <textarea class="input" id="desc" rows="3" style="resize:none;line-height:1.6"
        placeholder="例如：米饭一碗，煎鸡胸一块，还有炒青菜">${L(V)}</textarea>
    </div>
    <div class="chips" style="margin-top:2px">
      ${["米饭一碗 煎鸡胸一块 炒青菜","一碗牛肉面","两个鸡蛋 一杯无糖豆浆","外卖：麻辣烫加鸡胸"].map(t=>`<div class="chip" data-fill="${L(t)}">${L(t)}</div>`).join("")}
    </div>
    <button class="btn btn--primary btn--block" id="doEstimate" style="height:46px;margin-top:4px">${g("sparkles",18)} 让 AI 估一下</button>`}function ds(){const t=Ra(V,40);return`
    <div class="field">
      <input class="input" id="searchInput" placeholder="搜食物，例如：米饭、鸡胸、西兰花" value="${L(V)}">
    </div>
    ${Y.length?`<div class="card--soft" style="background:var(--c-primary-soft);border-radius:12px;padding:10px">
            <div class="tiny" style="margin-bottom:6px">已选 ${Y.length} 项 · 合计 ${Y.reduce((e,a)=>e+a.kcal,0)} kcal</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              ${Y.map(e=>`<span class="badge badge--ok" data-del="${e.id}">${L(e.name)} ×${g("close",10)}</span>`).join("")}
            </div>
          </div>`:""}
    <div style="max-height:36vh;overflow-y:auto;border-radius:12px">
      ${t.map(e=>`<div class="rrow" data-add="${e.id}" style="cursor:pointer">
            <div class="rrow__icon" style="width:34px;height:34px">${g("leaf",16)}</div>
            <div class="rrow__main"><div class="rrow__name" style="font-size:13.5px">${L(e.name)}</div><div class="rrow__meta">${L(e.portion)}</div></div>
            <div class="rrow__kcal mono" style="font-size:13px">${e.kcal}</div>
          </div>`).join("")||'<div class="empty"><div class="empty__desc">没找到，换一个关键词试试</div></div>'}
    </div>
    <button class="btn btn--primary btn--block" id="confirmSearch" style="height:46px" ${Y.length?"":"disabled"}>确认加入今日记录</button>`}function ps(){return`<div style="padding:8px 0 18px;text-align:center">
    <img src="./assets/mascot-think.webp" class="mascot mascot--float" width="86" height="86" alt="" style="object-fit:contain">
    <div class="h3" style="margin-top:6px">正在估算这一餐</div>
    <div class="tiny" style="margin-top:4px">拆成主食、蛋白质、蔬菜三块分别估</div>
    <div class="card--flat" style="background:var(--c-surface);border-radius:12px;padding:14px;margin-top:14px;text-align:left">
      <div class="skeleton" style="height:14px;width:56%;margin-bottom:10px"></div>
      <div class="skeleton" style="height:34px;width:38%;margin-bottom:12px"></div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">
        <div class="skeleton" style="height:44px"></div><div class="skeleton" style="height:44px"></div><div class="skeleton" style="height:44px"></div>
      </div>
    </div>
  </div>`}function ms(){const t=Q||[],e=t.reduce((c,i)=>c+i.kcal,0),a=t.reduce((c,i)=>c+i.kcalLow,0),s=t.reduce((c,i)=>c+i.kcalHigh,0),n=t.length?Math.round(t.reduce((c,i)=>c+i.confidence,0)/t.length*100):0;return St?`<div class="stack">
      <div class="card" style="background:var(--c-surface-2)">
        <div class="hrow" style="margin-bottom:8px">${Gt()}<span class="tiny">智能体这次没有返回可用的估算结果</span></div>
        <div style="font-size:13px;line-height:1.7;white-space:pre-wrap">${L(St)}</div>
      </div>
      <div class="field"><div class="field__label">手动填一个总热量，先记上</div>
        <input class="input mono" id="manualKcal" inputmode="numeric" value="500" style="font-size:20px;text-align:center">
      </div>
      <button class="btn btn--primary btn--block" id="confirmFallback" style="height:46px">确认此餐</button>
    </div>`:`<div class="stack">
    <div class="est-card">
      <div class="est-head">
        <span class="est-name">${L(t.map(c=>c.name.replace(/（.*?）/g,"")).join(" + "))}</span>
        ${Qe()}${Gt()}
      </div>
      <div class="hrow" style="align-items:baseline;gap:8px">
        <span class="est-kcal mono" id="estKcal">${e}</span>
        <span class="tiny">kcal · 区间 ${a}-${s}</span>
      </div>
      <div class="est-range" style="margin-top:2px">按「${L(t[0]?.portion||"常见份量")}」估算，误差约 ±20%</div>
      <div class="est-grid">
        <div><div class="v mono">${Math.round(t.reduce((c,i)=>c+i.protein,0))}g</div><div class="k">蛋白质</div></div>
        <div><div class="v mono">${Math.round(t.reduce((c,i)=>c+i.fat,0))}g</div><div class="k">脂肪</div></div>
        <div><div class="v mono">${Math.round(t.reduce((c,i)=>c+i.carb,0))}g</div><div class="k">碳水</div></div>
      </div>
      <div class="est-assume">份量假设：${t.map(c=>`${L(c.name)}·${L(c.portion)}`).join("；")}</div>
      <div class="hrow" style="gap:6px">
        <span class="tiny">置信度</span>
        <div style="flex:1;height:5px;border-radius:3px;background:var(--c-surface);overflow:hidden">
          <div style="height:100%;width:${n}%;background:${n>70?"var(--c-primary)":"var(--c-orange)"}"></div>
        </div>
        <span class="tiny mono">${n}%</span>
      </div>
    </div>

    <div class="field">
      <div class="field__label">总热量可以自己改</div>
      <input class="input mono" id="editKcal" inputmode="numeric" value="${e}" style="font-size:18px;text-align:center">
    </div>

    <div class="hrow" style="gap:8px">
      <button class="btn btn--ghost" id="reEstimate" style="flex:1">${g("refresh",16)} 重新估</button>
      <button class="btn btn--primary" id="confirmRecord" style="flex:2;height:46px">${g("check",18)} 确认加入记录</button>
    </div>
    <div class="tiny center">确认后会写入今日记录，24 小时内可以修改</div>
  </div>`}function vs(){q&&(p("[data-close]")?.addEventListener("click",J),D("[data-meal]",q).forEach(t=>t.addEventListener("click",()=>{ae=t.dataset.meal,Z()})),D("[data-mode]",q).forEach(t=>t.addEventListener("click",()=>{st=t.dataset.mode,V="",Z()})),p("#pickPhoto",q)?.addEventListener("click",()=>p("#photoInput",q)?.click()),p("#photoInput",q)?.addEventListener("change",async t=>{const e=t.target,a=e.files?.[0];if(e.value="",!!a)try{nt=await ca(a),le("photo")}catch{S("这张图读不出来，换一张试试")}}),D("[data-sample]",q).forEach(t=>t.addEventListener("click",()=>{nt="./assets/sample-plate.svg",V="一份中式午餐：米饭一碗、煎鸡胸肉一块、炒青菜一份",le("photo")})),D("[data-fill]",q).forEach(t=>t.addEventListener("click",()=>{V=t.dataset.fill||"",Z()})),p("#desc",q)?.addEventListener("input",t=>{V=t.target.value}),p("#doEstimate",q)?.addEventListener("click",()=>{const t=p("#desc",q)?.value.trim()||V.trim();if(!t){S("先说说吃了什么");return}V=t,le("text")}),p("#searchInput",q)?.addEventListener("input",t=>{V=t.target.value;const e=t.target.selectionStart;Z();const a=p("#searchInput",q);a&&(a.focus(),e!=null&&a.setSelectionRange(e,e))}),D("[data-add]",q).forEach(t=>t.addEventListener("click",()=>{const e=Na(t.dataset.add||"");e&&!Y.find(a=>a.id===e.id)&&(Y.push(e),Z())})),D("[data-del]",q).forEach(t=>t.addEventListener("click",()=>{Y=Y.filter(e=>e.id!==t.dataset.del),Z()})),p("#confirmSearch",q)?.addEventListener("click",()=>{Y.length&&(Q=Y.map(t=>({name:t.name,kcal:t.kcal,kcalLow:Math.round(t.kcal*.9),kcalHigh:Math.round(t.kcal*1.1),protein:t.protein,fat:t.fat,carb:t.carb,portion:t.portion,confidence:.98})),Z())}),p("#reEstimate",q)?.addEventListener("click",()=>{Q=null,st=st==="photo"?"photo":"text",Z()}),p("#confirmRecord",q)?.addEventListener("click",()=>{const t=p("#editKcal",q),e=Number(t?.value||0);Pe(e)}),p("#confirmFallback",q)?.addEventListener("click",()=>{const t=Number(p("#manualKcal",q)?.value||500);Q=[{name:"手动确认的一餐",kcal:t,kcalLow:Math.round(t*.8),kcalHigh:Math.round(t*1.2),protein:Math.round(t*.2/4),fat:Math.round(t*.3/9),carb:Math.round(t*.5/4),portion:"按你填写的总热量",confidence:1}],St="",Pe(t)}))}async function le(t){Zt=!0,Z();const e=t==="photo"&&nt.startsWith("data:image/"),a=await es({mode:t,text:t==="text"||t==="photo"&&!e?V:void 0,imageData:e?nt:void 0,context:ns()});Zt=!1,a.fallback?(St=a.raw||"",Q=[]):(Q=a.items,St=""),nt=t==="photo"?nt:"",Z()}function Pe(t){if(!Q||!Q.length)return;const e=Q;let a=e.reduce((o,r)=>o+r.kcal,0);const s=e.reduce((o,r)=>o+r.protein,0),n=e.reduce((o,r)=>o+r.fat,0),c=e.reduce((o,r)=>o+r.carb,0);t&&t>0&&(a=t);const i=a/(e.reduce((o,r)=>o+r.kcal,0)||a),l={id:ft("rec"),date:O(),meal:ae,source:st==="photo"?"photo":st==="search"?"quick":"text",name:e.map(o=>o.name.replace(/（.*?）/g,"")).join(" + "),items:e,totalKcal:Math.round(a),protein:Math.round(s*i*10)/10,fat:Math.round(n*i*10)/10,carb:Math.round(c*i*10)/10,createdAt:new Date().toISOString(),editableUntil:new Date(Date.now()+24*3600*1e3).toISOString(),userConfirmed:!0};$e(l),Q=null,J(),b.render(),setTimeout(()=>{const o=p("#tour-budget");o?.classList.add("flash"),setTimeout(()=>o?.classList.remove("flash"),600)},120),S(`已记录 ${l.totalKcal} kcal，预算已更新`)}function us(t){const a=_().records.find(n=>n.id===t);if(!a)return;const s=new Date(a.editableUntil)>new Date;te(`<div class="sheet__head">
      <div class="h2">记录详情</div><div class="spacer"></div>
      <button class="btn btn--icon btn--ghost" data-close>${g("close",18)}</button>
    </div>
    <div class="sheet__body">
      <div class="stack">
        <div class="card">
          <div class="hrow"><div class="h3">${L(a.name)}</div><div class="spacer"></div>${Qe()}</div>
          <div class="tiny" style="margin-top:4px">${a.date} · ${bt.find(n=>n.key===a.meal)?.label} · ${a.source==="photo"?"拍照":a.source==="text"?"文字描述":a.source==="plan"?"食谱打卡":"食物搜索"}</div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:12px;text-align:center">
            <div><div class="mono" style="font-size:16px;font-weight:700">${a.totalKcal}</div><div class="tiny">kcal</div></div>
            <div><div class="mono" style="font-size:16px;font-weight:700">${Math.round(a.protein)}</div><div class="tiny">蛋白 g</div></div>
            <div><div class="mono" style="font-size:16px;font-weight:700">${Math.round(a.fat)}</div><div class="tiny">脂肪 g</div></div>
            <div><div class="mono" style="font-size:16px;font-weight:700">${Math.round(a.carb)}</div><div class="tiny">碳水 g</div></div>
          </div>
        </div>

        <div class="card">
          <div class="h3" style="margin-bottom:8px">明细与份量假设</div>
          ${a.items.map(n=>`<div class="rrow" style="padding:8px 0">
                <div class="rrow__main">
                  <div class="rrow__name" style="font-size:13.5px">${L(n.name)}</div>
                  <div class="rrow__meta">${L(n.portion)} · 置信度 ${Math.round(n.confidence*100)}%</div>
                </div>
                <div class="rrow__kcal mono" style="font-size:13px">${n.kcal}</div>
              </div>`).join("")}
        </div>

        ${s?`<div class="field"><div class="field__label">改成实际的热量</div>
                <input class="input mono" id="detailKcal" inputmode="numeric" value="${a.totalKcal}" style="font-size:18px;text-align:center">
                <div class="tiny">24 小时内可修改，剩余 ${Math.max(0,Math.round((new Date(a.editableUntil).getTime()-Date.now())/36e5))} 小时</div>
              </div>
              <button class="btn btn--primary btn--block" id="saveDetail" style="height:46px">保存修改</button>`:`<div class="disclaimer">这条记录已超过 24 小时，按规则不可再修改。如需更正，可以删掉后重新记录。</div>
              <button class="btn btn--block" id="addAgain" style="height:46px">重新记一条</button>`}

        <button class="btn btn--danger btn--block" id="delRecord">${g("trash",16)} 删除这条记录</button>
        <div class="tiny center">删除后预算会同步退回，5 秒内可撤销</div>
      </div>
    </div>`,n=>{p("[data-close]")?.addEventListener("click",J),p("#saveDetail",n)?.addEventListener("click",()=>{const c=Number(p("#detailKcal",n)?.value||0);if(c<=0){S("热量要大于 0");return}const i=c/(a.totalKcal||c);ka({...a,totalKcal:Math.round(c),protein:Math.round(a.protein*i*10)/10,fat:Math.round(a.fat*i*10)/10,carb:Math.round(a.carb*i*10)/10,aiOriginal:a.aiOriginal||a.totalKcal}),J(),b.render(),S("已更新，预算同步调整")}),p("#addAgain",n)?.addEventListener("click",()=>{J(),Ee(a.meal)}),p("#delRecord",n)?.addEventListener("click",()=>{kt({title:"删除这条记录？",body:"删除后今日预算会同步退回，5 秒内可撤销。",actions:[{label:"取消",value:"cancel"},{label:"删除",value:"ok",danger:!0}]}).then(c=>{if(c.value!=="ok")return;const i={...a};Ye(a.id),J(),b.render(),S(`已删除 ${a.totalKcal} kcal`,{actionLabel:"撤销",onAction:()=>{$e(i),b.render(),S("已恢复")}})})})})}const Ce=["平和","气虚","阳虚","阴虚","痰湿","湿热","血瘀","气郁","特禀"],wt=[{title:"一天的精力状态，更像哪一种？",options:[{text:"精力比较稳，白天不太困",score:{平和:2}},{text:"容易累，说话多一点就没劲",score:{气虚:2}},{text:"下午容易燥、手心脚心发热",score:{阴虚:2}},{text:"身体沉，懒得动，容易困重",score:{痰湿:2}}]},{title:"手脚的温度通常是？",options:[{text:"四季都温暖",score:{平和:2}},{text:"经常冰凉，冬天更难暖",score:{阳虚:2}},{text:"手心脚心偏热，喜欢贴凉的东西",score:{阴虚:2}},{text:"忽冷忽热，情绪一波动就变",score:{气郁:2}}]},{title:"面部和头皮出油情况？",options:[{text:"清爽，不太出油",score:{平和:1}},{text:"容易出油，舌苔偏厚",score:{痰湿:2}},{text:"油而且容易长痘、口苦",score:{湿热:2}},{text:"偏干，换季会脱屑",score:{阴虚:1,血瘀:1}}]},{title:"排便情况更接近？",options:[{text:"规律成形，每天差不多",score:{平和:2}},{text:"偏稀、次数多，吃完就想上厕所",score:{气虚:1,阳虚:1}},{text:"偏干，两三天一次",score:{阴虚:2}},{text:"黏马桶，冲不太干净",score:{痰湿:2}}]},{title:"情绪状态更像？",options:[{text:"比较平稳",score:{平和:2}},{text:"容易闷，胸口像堵着一口气",score:{气郁:2}},{text:"容易急躁上火",score:{湿热:1,气郁:1}},{text:"容易紧张、想得多",score:{气郁:1,气虚:1}}]},{title:"皮肤容易出现哪种状况？",options:[{text:"基本正常",score:{平和:1}},{text:"容易淤青，脸色偏暗",score:{血瘀:2}},{text:"容易起红疹、发痒",score:{特禀:2}},{text:"干燥，冬天会起皮",score:{阴虚:1,血瘀:1}}]},{title:"过敏相关的情况？",options:[{text:"基本没有",score:{平和:2}},{text:"花粉、尘螨过敏",score:{特禀:2}},{text:"有明确的食物过敏",score:{特禀:2}},{text:"换季容易鼻子或皮肤不舒服",score:{特禀:1,气虚:1}}]},{title:"出汗情况？",options:[{text:"运动后出汗，平时正常",score:{平和:2}},{text:"稍微动一下就大汗",score:{气虚:2}},{text:"夜里会盗汗",score:{阴虚:2}},{text:"很少出汗，夏天也不太出",score:{阳虚:1,痰湿:1}}]},{title:"口腔感觉更接近？",options:[{text:"正常，没什么特别",score:{平和:2}},{text:"嘴里黏，偏甜腻",score:{痰湿:2}},{text:"口苦口干，想喝凉的",score:{湿热:2}},{text:"口淡没味道，喜欢热饮",score:{阳虚:1,气虚:1}}]},{title:"身体整体感受？",options:[{text:"比较舒服，不怕冷也不怕热",score:{平和:2}},{text:"怕冷，喜欢热饮和暖气",score:{阳虚:2}},{text:"怕热，喜欢冷饮和空调",score:{阴虚:1,湿热:1}},{text:"容易肿、身体沉",score:{痰湿:2}}]}],gs={平和:{name:"平和",summary:"各项表现比较均衡，属于好打理的一类，重点是别把节奏打乱。",diet:["三餐时间尽量固定，别长时间空着胃","主食粗细各半，蔬菜每天两大捧","吃到七八分饱，比刻意少吃更稳"]},气虚:{name:"气虚",summary:"容易累、稍动就出汗，吃饭要规律，别用「少吃」换疲惫。",diet:["早餐别省，山药、小米这类好消化的主食友好","蛋白质分开到三餐，比一顿吃很多更好吸收","少喝冰饮，饭后散步 10 分钟"]},阳虚:{name:"阳虚",summary:"手脚容易凉、喜欢热饮，饮食上更适合温热做法。",diet:["少生冷、少冰镇，汤和蒸菜更合适","姜枣茶、桂圆这类温性食材适量","早餐吃热的，别空腹喝冷饮"]},阴虚:{name:"阴虚",summary:"容易口干、手心热，补水比补热量更重要。",diet:["多喝温水，少熬夜","豆腐、豆浆、银耳这类润的食材友好","少辛辣、少酒，避免越吃越燥"]},痰湿:{name:"痰湿",summary:"容易困重、舌苔厚，甜腻和油炸是主要需要避开的方向。",diet:["少甜腻、少油炸，奶茶换成无糖茶","薏米、冬瓜、白萝卜这类利水的食材","主食控制份量，晚餐早一点吃"]},湿热:{name:"湿热",summary:"容易出油长痘、口苦，重口味会让状态更明显。",diet:["少辛辣油炸，少烧烤","绿豆、薏米、冬瓜这类清爽的食材","多喝水，少含糖饮料"]},血瘀:{name:"血瘀",summary:"容易淤青、脸色偏暗，久坐是主要需要打断的习惯。",diet:["每小时起来动 2 分钟","深色蔬果、三文鱼这类食材适量","少过咸，多喝水"]},气郁:{name:"气郁",summary:"容易闷、想得多，情绪和进食常常绑在一起，先照顾情绪再谈热量。",diet:["别靠吃东西缓解情绪，先喝口水走一走","规律三餐，别跳餐","柑橘类、萝卜这类清爽食材友好"]},特禀:{name:"特禀",summary:"有明确过敏或换季不适，忌口清单比热量预算更要紧。",diet:["建档里填的忌口，每餐都要先看一遍","新食材少量尝试，别一次吃一大份","外食时先问清配料"]}};function hs(t){const e=Object.fromEntries(Ce.map(i=>[i,0]));t.forEach((i,l)=>{const o=wt[l]?.options[i];if(o)for(const[r,d]of Object.entries(o.score))e[r]+=d});const a=Ce.map(i=>({t:i,v:e[i]})).sort((i,l)=>l.v-i.v),s=a[0],n=a[1];if(s.t==="平和")return{tags:["平和"],detail:e};const c=[s.t];return n.v>0&&s.v-n.v<=1&&c.push(n.t),{tags:c,detail:e}}let Qt=[],gt=0,W=null;function Wt(){Qt=[],gt=0,W=null,ue()}function fs(){Wt()}function ue(){p(".quiz-page")?.remove();const t=document.createElement("div");if(t.className="quiz-page",t.style.cssText="position:absolute;inset:0;z-index:44;background:var(--c-bg);display:flex;flex-direction:column;animation:push-in .3s cubic-bezier(.22,.8,.3,1) both",W){const e=W.tags[0],a=gs[e];t.innerHTML=`
      <div class="hdr" style="border-bottom:1px solid var(--c-border)">
        <button class="btn btn--icon btn--ghost" data-close>${g("close",20)}</button>
        <div class="hdr__title" style="font-size:16px">测评结果</div>
        <div class="spacer"></div>
      </div>
      <div class="page" style="padding-bottom:30px">
        <div class="disclaimer" style="margin:6px 16px 0">养生参考，非医疗诊断；孕产期、未成年及患有疾病者请咨询医生。</div>

        <div class="page-enter" style="padding:16px">
          <div class="card" style="text-align:center;padding:22px 16px">
            <img src="./assets/mascot-plate.webp" class="mascot" width="96" height="96" alt="" style="object-fit:contain">
            <div class="tiny" style="margin-top:6px">你的体质倾向是</div>
            <div class="h1" style="font-size:28px;margin-top:6px;color:var(--c-primary-deep)">${W.tags.join(" · ")}</div>
            <p class="p" style="margin-top:10px">${a.summary}</p>
          </div>

          <div class="card" style="margin-top:12px">
            <div class="h3" style="margin-bottom:10px">这个体质，饮食上可以先做三件事</div>
            <div class="stack stack--sm">
              ${a.diet.map((s,n)=>`<div class="hrow" style="align-items:flex-start;gap:8px">
                    <span class="badge badge--ok" style="margin-top:1px">${n+1}</span>
                    <span style="font-size:13px;line-height:1.6">${s}</span>
                  </div>`).join("")}
            </div>
          </div>

          <div class="card card--soft" style="margin-top:12px">
            <div class="tiny">${W.tags.length>1?"两项分数接近，都列出来了。":"其余体质的分数较低，暂不单列。"}分数仅作饮食方向的参考。</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
              ${Object.entries(W.detail).sort((s,n)=>n[1]-s[1]).slice(0,5).map(([s,n])=>`<span class="badge">${s} ${n}</span>`).join("")}
            </div>
          </div>

          <div class="disclaimer" style="margin-top:14px">养生参考，非医疗诊断；孕产期、未成年及患有疾病者请咨询医生。</div>
        </div>
      </div>
      <div style="padding:12px 16px calc(16px + env(safe-area-inset-bottom))">
        <button class="btn btn--primary btn--block" id="saveResult" style="height:48px">保存结果，用于食养建议</button>
        <button class="btn btn--block" id="redo" style="margin-top:8px">重新测评</button>
      </div>`}else{const e=wt[gt];t.innerHTML=`
      <div class="hdr" style="border-bottom:1px solid var(--c-border)">
        <button class="btn btn--icon btn--ghost" data-close>${g("back",20)}</button>
        <div class="hdr__title" style="font-size:16px">体质测评</div>
        <div class="spacer"></div>
        <span class="tiny mono">${gt+1} / ${wt.length}</span>
      </div>
      <div style="padding:10px 16px 0">
        <div class="progress"><div class="progress__fill" style="width:${(gt+1)/wt.length*100}%"></div></div>
      </div>
      <div class="page" style="padding-bottom:40px">
        <div class="page-enter">
          <div class="h1" style="font-size:19px;margin-top:20px;line-height:1.45">${e.title}</div>
          <div class="stack stack--sm" style="margin-top:18px">
            ${e.options.map((a,s)=>`<div class="opt" data-opt="${s}">
                  <div class="opt__main"><div class="opt__title" style="font-weight:500;font-size:14px;line-height:1.55">${a.text}</div></div>
                  <span style="color:var(--c-text-2)">${g("check",18)}</span>
                </div>`).join("")}
          </div>
          ${gt===wt.length-1?'<div class="disclaimer" style="margin-top:20px">养生参考，非医疗诊断；孕产期、未成年及患有疾病者请咨询医生。</div>':""}
        </div>
      </div>`}$t().append(t),p("[data-close]",t)?.addEventListener("click",()=>{t.remove(),W&&b.render()}),D("[data-opt]",t).forEach(e=>e.addEventListener("click",()=>{Qt[gt]=Number(e.dataset.opt),gt<wt.length-1?(gt+=1,ue()):(W=hs(Qt),ue())})),p("#redo",t)?.addEventListener("click",()=>Wt()),p("#saveResult",t)?.addEventListener("click",()=>{if(!W)return;const e=_(),a=W.detail;A({quiz:{answers:[...Qt],tags:W.tags,detail:a,at:new Date().toISOString(),history:[...e.quiz?.history||[],{tags:W.tags,at:new Date().toISOString()}]}});const s=ya();s&&A({profile:{...s,constitution:W.tags[0],constitutionTags:W.tags}}),S("已保存，之后的建议会参考这个体质"),t.remove(),b.render()})}const bs=Object.freeze(Object.defineProperty({__proto__:null,startQuiz:Wt,startQuizFromMe:fs},Symbol.toStringTag,{value:"Module"})),oe=[["小寒",1,6],["大寒",1,20],["立春",2,4],["雨水",2,19],["惊蛰",3,6],["春分",3,21],["清明",4,5],["谷雨",4,20],["立夏",5,6],["小满",5,21],["芒种",6,6],["夏至",6,21],["小暑",7,7],["大暑",7,23],["立秋",8,8],["处暑",8,23],["白露",9,8],["秋分",9,23],["寒露",10,8],["霜降",10,23],["立冬",11,7],["小雪",11,22],["大雪",12,7],["冬至",12,22]],ys={立春:"春天从一碗热汤开始",雨水:"湿气渐起，少甜腻",惊蛰:"笋和菌菇正当时",春分:"昼夜平分，三餐也平分",清明:"清淡一点，多绿叶菜",谷雨:"春末养胃，少生冷",立夏:"天热了，水里补回来",小满:"苦味蔬菜可以上桌",芒种:"主食换成杂粮更稳",夏至:"冬瓜薏米是老朋友",小暑:"少油炸，多蒸煮",大暑:"补水比补热量要紧",立秋:"秋天开始，慢慢加蛋白",处暑:"燥起来了，银耳汤安排",白露:"早晚凉，早餐吃热的",秋分:"梨和百合润一润",寒露:"山药莲藕都不错",霜降:"柿子好吃，别空腹吃",立冬:"进补先看脾胃受不受得住",小雪:"一碗萝卜汤，暖胃又清淡",大雪:"热汤热饭，少冰饮",冬至:"饺子可以吃，份量看预算",小寒:"早睡比少吃更管用",大寒:"一年里最冷，热食为主"};function $s(t=new Date){const e=t.getMonth()+1,a=t.getDate();let s=oe[oe.length-1];for(const c of oe)(e>c[1]||e===c[1]&&a>=c[2])&&(s=c);const n=s[0];return{name:n,text:ys[n]||"按自己的节奏吃就好"}}function ks(t=new Date){return["周日","周一","周二","周三","周四","周五","周六"][t.getDay()]}function He(){const t=_(),e=new Set(t.records.map(n=>n.date));let a=0;const s=new Date;e.has(O(s))||s.setDate(s.getDate()-1);for(let n=0;n<400;n++){const c=O(s);if(!e.has(c))break;a++,s.setDate(s.getDate()-1)}return a}function xs(t,e,a,s){return a===0?s<10?"今天还没记，先从早餐开始也行。":s<14?"还没记录，吃过的话随手记一句就好。":"今天还没记，现在补一条也不晚。":t>e?"今天稍微超了一点，明天接着记就好，不用往回找。":t<e*.5&&s>=16?"今天还很宽松，晚餐可以吃得踏实一点。":t<e*.3?"记下来了。接下来按自己的节奏走就好。":"节奏挺稳的，保持记录就够了。"}function Fe(){const t=_(),e=t.profile,a=new Date;if(!e)return`<div class="page page-enter">
      <div class="hdr">
        <img src="./assets/mascot-hero.webp" class="mascot mascot--float" width="54" height="54" alt="" style="object-fit:contain">
        <div><div class="hdr__title">${Ie(a)}</div><div class="hdr__sub">还没建档，预算还没算</div></div>
      </div>
      <div class="empty">
        <img class="empty__mascot mascot" src="./assets/mascot-think.webp" alt="">
        <div class="empty__title">先花一分钟建档</div>
        <div class="empty__desc">身高、体重、活动量和目标填一下，就能算出今天的热量预算。</div>
        <button class="btn btn--primary" id="toOnboard" style="margin-top:8px">去建档</button>
      </div>
    </div>`;const s=ct(e),n=Ht(),c=Ft(n),i=Math.max(0,s.budget-c.kcal),l=c.kcal>s.budget,o=s.budget?c.kcal/s.budget*100:0,r=$s(a),d=!!t.quiz,u=ee(t.weights),f=n.length===0,m=t.plan?Ka(t.plan):null,h=m?m.meals.map($=>`${bt.find(x=>x.key===$.meal)?.label||"餐"} ${$.items.map(x=>x.name).join("、")}`).join(" · "):"",w=bt.map($=>{const x=n.filter(k=>k.meal===$.key);return x.length?`<div style="margin-top:12px">
      <div class="hrow" style="margin-bottom:6px">
        <span style="color:var(--c-text-2);display:flex">${g($.icon,15)}</span>
        <span class="tiny" style="font-weight:700">${$.label}</span>
        <span class="spacer"></span>
        <span class="tiny mono">${x.reduce((k,v)=>k+v.totalKcal,0)} kcal</span>
      </div>
      ${x.map(k=>`<div class="rrow" data-rec="${k.id}">
        <div class="rrow__icon">${g(k.source==="plan"?"plan":"leaf",18)}</div>
        <div class="rrow__main">
          <div class="rrow__name">${k.name}</div>
          <div class="rrow__meta">${k.source==="photo"?"拍照":k.source==="text"?"文字":k.source==="plan"?"食谱打卡":"搜索"} · ${k.items.length} 项 · 蛋白 ${Math.round(k.protein)}g</div>
        </div>
        <div class="rrow__kcal mono">${k.totalKcal}</div>
      </div>`).join("")}
    </div>`:""}).join("");return`<div class="page page-enter">
    <div class="hdr">
      <img src="./assets/mascot-hero.webp" class="mascot mascot--float" width="54" height="54" alt="" style="object-fit:contain">
      <div style="flex:1;min-width:0">
        <div class="hdr__title">${Ie(a)}</div>
        <div class="hdr__sub">${a.getMonth()+1}月${a.getDate()}日 ${ks(a)} · 今日已记 ${n.length} 餐${He()>1?` · 连续 ${He()} 天`:""}</div>
      </div>
      <span class="badge">${r.name}</span>
    </div>

    <div class="stack stagger">
      <div class="card card--v2" id="tour-budget" style="padding:14px 16px 13px">
        <div class="hrow" style="align-items:center;gap:16px">
          ${_a({size:118,stroke:11,percent:o,color:l?"var(--c-orange)":"var(--c-primary)",center:`<div class="ring-kcal mono" id="ringRemain" data-to="${i}">${i}</div><div class="ring-label">kcal 可用</div>`})}
          <div style="flex:1;min-width:0">
            <div class="ledger">
              <div class="ledger__row">今日预算 <b class="mono">${s.budget}</b> kcal</div>
              <div class="ledger__row">已记录 <b class="mono">${c.kcal}</b> kcal</div>
              <div class="ledger__row ledger__row--hi">${l?"已超出":"还可安排"} <b class="mono">${l?c.kcal-s.budget:i}</b> kcal</div>
            </div>
            <div class="tiny" style="margin-top:9px;line-height:1.55">${f?"还没有记录，记一餐就实时更新":`已用掉今日预算的 ${Math.min(100,Math.round(o))}%`}</div>
          </div>
        </div>

        <div class="stack stack--sm" style="margin-top:12px">
          ${[{k:"蛋白质",v:c.protein,target:s.protein,color:"var(--c-blue)",unit:"g"},{k:"脂肪",v:c.fat,target:s.fat,color:"var(--c-yellow)",unit:"g"},{k:"碳水",v:c.carb,target:s.carb,color:"var(--c-primary)",unit:"g"}].map($=>`<div class="nut">
                <div class="nut__head"><span>${$.k}</span><span><span class="nut__val mono">${Math.round($.v)}</span><span class="mono"> / ${$.target}${$.unit}</span></span></div>
                <div class="nut__track"><div class="nut__fill" style="width:${Math.min(100,$.v/($.target||1)*100)}%;background:${$.color}"></div></div>
              </div>`).join("")}
          ${c.kcal===0?'<div class="nut__empty" style="margin-top:2px">记一餐后，这里会显示三大营养素的完成进度</div>':""}
        </div>
      </div>

      <div class="card" style="display:flex;gap:10px;align-items:center">
        <img src="./assets/mascot-hero.webp" class="mascot" width="40" height="40" alt="" style="object-fit:contain">
        <div style="flex:1;min-width:0">
          <div class="h3" style="font-size:13.5px">${xs(c.kcal,s.budget,n.length,a.getHours())}</div>
          <div class="tiny" style="margin-top:3px">${f?"记一餐就能看到预算变化":`还剩 ${i} kcal，想问问怎么安排？`}</div>
        </div>
        <button class="btn btn--sm btn--line" id="goChat">问管家</button>
      </div>

      ${m?`<div class="card" style="display:flex;gap:10px;align-items:center">
              <div style="width:40px;height:40px;border-radius:12px;background:var(--c-primary-soft);display:flex;align-items:center;justify-content:center;color:var(--c-primary-deep);flex-shrink:0">${g("plan",18)}</div>
              <div style="flex:1;min-width:0">
                <div class="h3" style="font-size:13px">今日食谱已排好</div>
                <div class="tiny" style="margin-top:2px;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical">${h}</div>
              </div>
              <button class="btn btn--sm btn--line" id="goPlan">看计划</button>
            </div>`:""}

      <div class="hrow" style="margin:2px 2px 0">
        <span class="h2">今日记录</span>
        <span class="spacer"></span>
        ${n.length?`<span class="tiny">全部 ${n.length} 条</span>`:""}
      </div>

      <div class="card card--flat" style="padding:6px 16px 10px">
        ${n.length?w:`<div class="rrow" style="padding:14px 2px">
                <div class="rrow__icon" style="width:38px;height:38px">${g("plus",18)}</div>
                <div class="rrow__main">
                  <div class="rrow__name">今天还没有记录</div>
                  <div class="rrow__meta">拍张照，或者说一句「米饭一碗」</div>
                </div>
                <button class="btn btn--sm btn--line" id="emptyAdd">记一餐</button>
              </div>`}
      </div>

      <div class="card card--decider">
        <div class="cdr-ico">${g("sparkles",18)}</div>
        <div style="flex:1;min-width:0">
          <div class="h3" style="font-size:13.5px">今晚吃什么？</div>
          <div class="tiny" style="margin-top:2px">还剩 ${i} kcal${Math.round(s.protein-c.protein)>10?` · 蛋白差 ${Math.round(s.protein-c.protein)}g`:""}，3 秒帮你定</div>
        </div>
        <button class="btn btn--sm btn--primary" id="openDecider">帮我定</button>
      </div>

      <div class="card card--soft" style="display:flex;gap:12px;align-items:center">
        <img src="./assets/mascot-plate.webp" class="mascot" width="52" height="52" alt="" style="object-fit:contain">
        <div style="flex:1">
          <div class="h3" style="font-size:13px">${r.name} · ${r.text}</div>
          <div class="tiny" style="margin-top:3px">节气食养只是参考，按你的预算来就好</div>
        </div>
      </div>

      ${d?"":`<div class="card" style="display:flex;gap:12px;align-items:center">
              <div style="width:40px;height:40px;border-radius:12px;background:var(--c-primary-soft);display:flex;align-items:center;justify-content:center;color:var(--c-primary-deep)">${g("leaf",18)}</div>
              <div style="flex:1"><div class="h3" style="font-size:13.5px">还没做体质测评</div><div class="tiny" style="margin-top:2px">10 题，约 1 分钟，用来调整食养方向</div></div>
              <button class="btn btn--sm btn--line" id="toQuiz">去测评</button>
            </div>`}

      ${u?`<div class="card" style="display:flex;gap:12px;align-items:center;border-left:3px solid var(--c-yellow)">
              <div style="flex:1"><div class="h3" style="font-size:13.5px">体重最近两周比较平</div><div class="tiny" style="margin-top:2px">可能是水分波动或记录偏差，看看管家怎么说</div></div>
              <button class="btn btn--sm btn--line" id="plateauAsk">去看看</button>
            </div>`:""}

      <div class="tiny center" style="margin-top:6px;line-height:1.7">
        热量与营养均为估算值，误差约 20% · ${Gt()}<br>
        养生参考，非医疗诊断
      </div>
      <div style="height:6px"></div>
    </div>
  </div>`}function We(t){Je(t),p("#toOnboard",t)?.addEventListener("click",()=>{tt(()=>Promise.resolve().then(()=>aa),void 0,import.meta.url).then(a=>{a.onboardStart(!0),_s()})}),p("#goChat",t)?.addEventListener("click",()=>b.goTab("chat")),p("#goPlan",t)?.addEventListener("click",()=>b.goTab("plan")),p("#openDecider",t)?.addEventListener("click",()=>{tt(()=>import("./decider-DgFBvqPC.js"),[],import.meta.url).then(a=>a.openDecider())}),p("#emptyAdd",t)?.addEventListener("click",()=>b.openRecord()),p("#toQuiz",t)?.addEventListener("click",()=>Wt()),p("#plateauAsk",t)?.addEventListener("click",()=>{b.goTab("chat"),setTimeout(()=>{const a=p("#chatInput");a&&(a.value="平台期怎么办？",a.focus())},220)}),D("[data-rec]",t).forEach(a=>a.addEventListener("click",()=>us(a.dataset.rec||"")));const e=_();e.settings.tour!==null&&e.settings.tour===0&&e.profile&&setTimeout(()=>{Ma([{selector:"#tour-budget",title:"今日热量钱包",text:"预算、已用、剩余都在这张卡上，记一餐就实时更新。"},{selector:".tabbar__fab",title:"10 秒记一餐",text:"拍照、说一句、搜食物都从这里进。",mascot:"./assets/mascot-plate.webp"},{selector:'[data-tab="chat"]',title:"随时问管家",text:"预算不够怎么吃、外卖怎么点，都可以直接问。",mascot:"./assets/mascot-think.webp"}],()=>{const a=_();A({settings:{...a.settings,tour:null,coachDone:!0}}),S("可以开始了，先记一餐试试")})},420)}function _s(){b.render()}const ge="https://nlc.chinanutri.cn/fq/foodinfo/",he={牛奶:916,纯牛奶:916,鲜牛奶:916,牛乳:916,酸奶:958,无糖酸奶:958,鸡胸肉:880,鸡胸:880,鸡脯肉:880,鸡蛋:978,水煮蛋:978,煮鸡蛋:978,米饭:287,白米饭:287,蒸米饭:287,大米饭:287,苹果:613,红富士:615,红富士苹果:615,国光苹果:614,香蕉:726,土豆:313,马铃薯:313,红薯:316,地瓜:316,山芋:316,番茄:405,西红柿:405,西兰花:465,绿菜花:465,燕麦:1274,燕麦片:1274,豆浆:338,豆腐:333,鲈鱼:1050,鸡肉:876,鸡腿:882,鸡翅:881,白菜:450,大白菜:450,小白菜:452,橙子:704,橙:704,橘子:705,桔子:705,柑橘:705,大米:280,稻米:280,三文鱼:1052,鲑鱼:1052,基围虾:1093,牛油果:652,鳄梨:652,黄鳝:1008,鳝鱼:1008,银鱼:1016};let Ut=null;function ws(t){return t.replace(/[（(【\[].*?[）)】\]]/g,"")}function Le(t){return ws(t).replace(/[\s·・]/g,"").replace(/[，,、]/g,"").toLowerCase()}async function Se(){return Ut||(Ut=(async()=>{try{const t=await fetch("./assets/food-nutrition.json",{cache:"force-cache"});if(!t.ok)return null;const e=await t.json();if(!Array.isArray(e)||!e.length)return null;const a=new Map,s=new Map;for(const n of e){a.set(n.id,n);const c=Le(n.n);if(!c)continue;const i=s.get(c);(!i||n.n.includes("均值")&&!i.n.includes("均值"))&&s.set(c,n)}return{rows:e,byId:a,byKey:s}}catch{return null}})(),Ut)}function la(t,e){const a=Le(e).replace(/^(我|今天|刚才)?(吃了|喝了|吃|喝)/,"").replace(/(吃了|喝了)$/,"");if(!a||a==="鱼"||a==="鱼肉")return null;const s=i=>{const l=he[i];return l&&t.byId.has(l)?t.byId.get(l):t.byKey.get(i)||null},n=s(a);if(n)return n;const c=a.replace(/^[一二两三四五六七八九十百半\d]+(?:个|碗|杯|颗|份|根|袋|瓶|盒|块|片|只|串|把|勺)?/,"");return c&&c!==a?s(c):null}function Ms(t){let e=t.trim().replace(/\s+/g,"");e=e.replace(/^(请问|想问一下|我想知道|我想问|帮我查一下|帮我查|查一下|问一下|请告诉我)/,"");const a=/(?:每?100(?:g|克|ml|毫升)|每百克)?([\u4e00-\u9fa5A-Za-z]{1,12}?)(?:每?100(?:g|克|ml|毫升)|每百克)?(?:的)?(?:含|有)?(?:多少|几)?(?:大卡|千卡|卡路里|热量|kcal|卡|能量|营养成分|营养|蛋白质|碳水化合物|碳水|脂肪|是多少|有多少|高吗|高不高|怎么样|含量)/i,s=e.match(a);return s?(s[1]||"").replace(/^(的|请问)+|的+$/g,""):""}function pt(t,e=""){if(t==null||!Number.isFinite(Number(t)))return"—";const a=Number(t),s=Math.abs(a-Math.round(a))<.05?String(Math.round(a)):a.toFixed(1);return e?`${s} ${e}`:s}function oa(t){const e=`${ge}${t.id}.html`;return[`**${t.n}** 每 100g 可食部营养数据：`,"","| 项目 | 每 100g |","| --- | ---: |",`| 能量 | ${pt(t.e,"kcal")} |`,`| 蛋白质 | ${pt(t.p,"g")} |`,`| 脂肪 | ${pt(t.f,"g")} |`,`| 碳水化合物 | ${pt(t.c,"g")} |`,`| 膳食纤维 | ${pt(t.fib,"g")} |`,`| 钠 | ${pt(t.na,"mg")} |`,"","数据来源：中国疾控中心营养与健康所「食物营养成分查询平台」",`官方核对：${e}`].join(`
`)}function ra(t){return/热量|卡路里|大卡|千卡|kcal|卡|能量|营养|蛋白质|碳水|脂肪/i.test(t)}async function Es(t){if(!ra(t))return null;const e=Ms(t);if(!e)return null;const a=await Se();if(!a)return null;const s=la(a,e);return s?oa(s):null}async function Ls(t){if(!/热量|大卡|千卡|卡路里|能量|kcal|卡/i.test(t)||!/哪个|谁|对比|比起来|vs/i.test(t)&&!/还是/.test(t))return null;const e=await Se();if(!e)return null;const a=Le(t),s=[];for(const[f,m]of e.byKey)f.length>=2&&s.push({key:f,row:m});for(const f of Object.keys(he)){if(f.length<2)continue;const m=e.byId.get(he[f]);m&&s.push({key:f,row:m})}s.sort((f,m)=>m.key.length-f.key.length);const n=[],c=[],i=new Set;for(const{key:f,row:m}of s){const h=a.indexOf(f);if(h<0||i.has(m.id))continue;const w=h+f.length;if(!n.some(([$,x])=>h<x&&w>$)&&(n.push([h,w]),i.add(m.id),c.push({pos:h,row:m}),c.length>=2))break}if(c.length<2)return null;const[l,o]=c.sort((f,m)=>f.pos-m.pos).map(f=>f.row),r=l.e-o.e,d=r>=0?l:o,u=r>=0?o:l;return[`每 100g 可食部热量：**${l.n}** ${pt(l.e,"kcal")}，**${o.n}** ${pt(o.e,"kcal")}。`,"",`**${d.n}** 热量更高，每 100g 比 ${u.n} 高 ${pt(Math.abs(r),"kcal")}。`,"","数据来源：中国疾控中心营养与健康所「食物营养成分查询平台」",`官方核对：${ge}${l.id}.html`,`官方核对：${ge}${o.id}.html`].join(`
`)}async function Ss(t,e=!1){let a=await Ls(t);return a||(a=await Es(t)),!a&&e&&(a=await js(t)),a}async function js(t){let e=t.trim().replace(/[\s，,。！!？?]+/g,"");if(e=e.replace(/^(那如果|那要是|如果是|要是|那么|换成|换|还有|再问|那|如果)+/,"").replace(/(呢|呀|啊|吧)$/,""),!e||e.length>8)return null;const a=await Se();if(!a)return null;const s=la(a,e);return s?oa(s):null}const H=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),Ts={plate:"./assets/sample-plate.svg",mascot:"./assets/mascot-hero.webp","mascot-hero":"./assets/mascot-hero.webp","mascot-plate":"./assets/mascot-plate.webp","mascot-think":"./assets/mascot-think.webp"},Ds=[{re:/^(?:✅|✔️|✔)\s*/,name:"check",tone:"ok"},{re:/^(?:❌|✖️|✖|⛔)\s*/,name:"close",tone:"bad"},{re:/^(?:⚠️|⚠|❗)\s*|^!\s+/,name:"alert",tone:"warn"},{re:/^(?:💡|🔎|📌)\s*/,name:"sparkles",tone:"tip"},{re:/^(?:🔥|⚡)\s*/,name:"fire",tone:"hot"},{re:/^(?:🟢)\s*/,name:"",tone:"dot-ok"},{re:/^(?:🟡)\s*/,name:"",tone:"dot-warn"},{re:/^(?:🔴)\s*/,name:"",tone:"dot-bad"}],Is=/(\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}|\p{Emoji_Modifier})*)/gu,Os=/\p{Extended_Pictographic}/u;function je(t,e=!1){for(const a of Ds){if(!a.re.test(t))continue;const s=t.replace(a.re,""),n=a.name?`<span class="md-pill__i">${g(a.name,13)}</span>`:'<span class="md-pill__dot"></span>';return e||s.length>16?`<span class="md-mark md-mark--${a.tone}">${n}</span>${it(s)}`:`<span class="md-pill md-pill--${a.tone}">${n}${it(s)}</span>`}return null}function it(t){let e=H(t);const a=[];return e=e.replace(/`([^`]+)`/g,(s,n)=>(a.push(n),`\0C${a.length-1}\0`)),e=e.replace(/!\[[^\]]*\]\(asset:([a-z0-9-]+)\)/gi,(s,n)=>{const c=Ts[n.toLowerCase()];return c?`<img class="md-img" src="${c}" alt="" loading="lazy">`:""}),e=e.replace(/\*\*\*([^*]+)\*\*\*/g,"<strong><em>$1</em></strong>").replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/(^|[\s（(，。、])\*([^*\n]+)\*(?=[\s）)，。、]|$)/g,"$1<em>$2</em>").replace(/~~([^~]+)~~/g,"<del>$1</del>").replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>').replace(/(^|[\s(（])(https?:\/\/[^\s<）)]+)/g,'$1<a href="$2" target="_blank" rel="noopener">$2</a>').replace(/(\d+(?:[.,]\d+)?)\s*(kcal|千卡|大卡|克|毫升|ml|g|%)/gi,(s,n,c)=>`<span class="md-num2">${n}<i class="md-u">${c}</i></span>`),e=e.replace(Is,'<span class="md-emoji">$1</span>'),e=e.replace(/\u0000C(\d+)\u0000/g,(s,n)=>`<code>${a[Number(n)]}</code>`),e}const zs=t=>/^[\d.,+\-~%≈<>（）()\s]*(?:kcal|千卡|大卡|g|克|ml|毫升|份|个|次|天|小时)?[\d.,+\-~%≈<>（）()\s]*$/i.test(t.trim()),As=t=>/^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$/.test(t);function fe(t){let e=t.trim();return e.startsWith("|")&&(e=e.slice(1)),e.endsWith("|")&&(e=e.slice(0,-1)),e.split("|").map(a=>a.trim())}const Rs=t=>fe(t).map(a=>{const s=a.startsWith(":"),n=a.endsWith(":");return s&&n?"center":n?"right":"left"}),Ns=[{re:/早餐|午餐|晚餐|加餐|夜宵|餐次/,name:"calendar"},{re:/热量|能量|kcal|卡/,name:"fire"},{re:/蛋白|肉|蛋|鱼/,name:"drumstick"},{re:/主食|碳水|谷|米|面/,name:"wheat"},{re:/蔬菜|绿叶|青菜/,name:"leaf"},{re:/水|汤|饮/,name:"droplet"}];function qs(t,e,a){const s=je(t),n=["md-t-"+e];a&&n.push("md-first"),zs(t)&&n.push("md-num");let c=s||it(t);if(a&&!s){const i=Ns.find(l=>l.re.test(t));i&&(c=`<span class="md-cell__ico">${g(i.name,13)}</span>${c}`)}return`<td class="${n.join(" ")}">${c}</td>`}function Ps(t,e){const a=Rs(e),s=fe(t[0]),n=t.slice(1).map(fe),c=s.map((l,o)=>`<th class="md-t-${a[o]||"left"}">${it(l)}</th>`).join(""),i=n.map(l=>`<tr>${l.map((o,r)=>qs(o,a[r]||"left",r===0)).join("")}</tr>`).join("");return`<div class="md-table"><div class="md-table__inner"><table><thead><tr>${c}</tr></thead><tbody>${i}</tbody></table></div></div>`}function Cs(t){let e=t.trim();if(!e)return null;const a=e.indexOf("{"),s=e.lastIndexOf("}");a>=0&&s>a&&(e=e.slice(a,s+1)),e=e.replace(/[“”]/g,'"').replace(/,\s*([}\]])/g,"$1");try{const n=JSON.parse(e);return n&&typeof n=="object"&&!Array.isArray(n)?n:null}catch{return null}}const Hs=(t,e,a)=>Math.min(a,Math.max(e,t));function Be(t){if(typeof t=="number")return Number.isFinite(t)?t:NaN;const e=String(t??"").replace(/[^\d.\-]/g,"");if(!e)return NaN;const a=parseFloat(e);return Number.isFinite(a)?a:NaN}const B=(t,e=40)=>String(t??"").replace(/[\u0000-\u001f]/g," ").replace(/\s+/g," ").trim().slice(0,e);function re(t){if(!Number.isFinite(t))return"—";const e=Math.round(t*10)/10;return Number.isInteger(e)?String(e):e.toFixed(1)}function Fs(t){if(!t||!Array.isArray(t.items))return"";const e=t.items.slice(0,6).map(r=>{const d=Be(r?.max);return{label:B(r?.label,16),value:Be(r?.value),unit:B(r?.unit||t.unit||"",8),max:Number.isFinite(d)&&d>0?d:null}}).filter(r=>r.label&&Number.isFinite(r.value)&&r.value>=0);if(!e.length)return"";const a=B(t.type,16).toLowerCase(),n=a==="progress"||a==="ring"||a==="donut"||e.some(r=>r.max)?"progress":"bar",c=B(t.title,26)||(n==="progress"?"完成进度":"数据对比"),i=B(t.note,60),l=Math.max(...e.map(r=>r.value),1),o=e.map((r,d)=>{const u=r.max||l,f=Hs(r.value/u*100,0,100),m=r.value>u+1e-6,h=f<=0?0:Math.max(4,Math.round(f)),w=Math.round(r.value/u*100),$=n==="progress"&&r.max?`${re(r.value)} / ${re(r.max)}${r.unit?`<i class="md-u">${H(r.unit)}</i>`:""}`:`${re(r.value)}${r.unit?`<i class="md-u">${H(r.unit)}</i>`:""}`,x=n==="progress"?`<span class="md-chart__pct${m?" md-chart__pct--over":""}">${m?"+":""}${w}%</span>`:"";return`<div class="md-chart__row">
        <div class="md-chart__lb"><span class="md-chart__label">${H(r.label)}</span><span class="md-chart__val"><b>${$}</b>${x}</span></div>
        <div class="md-chart__track"><i class="md-chart__fill${m?" md-chart__fill--over":""}" style="--w:${h}%;--d:${d*55}ms"></i></div>
      </div>`}).join("");return`<div class="md-chart md-chart--${n}">
    <div class="md-chart__head"><span class="md-chart__ico">${g("trend",14)}</span><span class="md-chart__title">${H(c)}</span><span class="md-chart__tag">${n==="progress"?"进度":"对比"}</span></div>
    <div class="md-chart__rows">${o}</div>
    ${i?`<div class="md-chart__note">${H(i)}</div>`:""}
  </div>`}function Ws(t){if(!t||!Array.isArray(t.items))return"";const e=B(t.tone||t.type,16).toLowerCase(),a=/meal|餐/.test(e)?"meal":/warn|alert|注意|提醒/.test(e)?"warn":/tip|note|建议/.test(e)?"tip":"summary",s=B(t.title,26)||"速览",n=B(t.subtitle||t.sub,40),c=B(t.note,80),i=B(t.emoji,8),l=i&&Os.test(i)?i:a==="meal"?"🍽️":a==="warn"?"⚠️":a==="tip"?"💡":"🥗",o=t.items.slice(0,6).map(d=>({label:B(d?.label,16),value:B(d?.value,32),unit:B(d?.unit,8),note:B(d?.note,30)})).filter(d=>d.label&&d.value);if(!o.length)return"";const r=o.map(d=>`<div class="md-card__item">
        <span class="md-card__label">${H(d.label)}</span>
        <span class="md-card__value${/^[\d.,+\-~≈<>%]+$/.test(d.value)?" md-card__value--num":""}">${H(d.value)}${d.unit?`<i class="md-u">${H(d.unit)}</i>`:""}</span>
        ${d.note?`<span class="md-card__note">${H(d.note)}</span>`:""}
      </div>`).join("");return`<div class="md-card md-card--${a}">
    <div class="md-card__head">
      <span class="md-card__emoji" aria-hidden="true">${H(l)}</span>
      <div class="md-card__ht"><div class="md-card__title">${H(s)}</div>${n?`<div class="md-card__sub">${H(n)}</div>`:""}</div>
    </div>
    <div class="md-card__grid">${r}</div>
    ${c?`<div class="md-card__foot">${H(c)}</div>`:""}
  </div>`}const Bs=[{re:/热量|能量|卡路里|kcal|油脂|脂肪|油炸/,name:"fire"},{re:/蛋白|肉|蛋|鱼|水产|豆/,name:"drumstick"},{re:/主食|碳水|谷|米|面|薯/,name:"wheat"},{re:/水|饮|盐|汤/,name:"droplet"},{re:/早餐/,name:"sunrise"},{re:/午餐|中餐/,name:"sun"},{re:/晚餐|夜宵|晚间/,name:"sunset"},{re:/加餐|零食|甜|水果/,name:"cookie"},{re:/份量|克数|总量|预算|估算/,name:"scale"},{re:/中医|体质|忌口|过敏/,name:"shield"},{re:/运动|跑步|走路|消耗/,name:"trend"},{re:/时间|几点|餐次|间隔/,name:"calendar"}];function Ks(t,e){const a=Bs.find(r=>r.re.test(e))?.name||"leaf";if(t>=4)return`<h4 class="md-h md-h4">${it(e)}</h4>`;const s=e.match(/^(\d{1,2})\s*[·.、)]\s*(.*)$/),n=s?s[1]:"",c=s?s[2]:e,i=c.indexOf("·"),l=i>0?c.slice(0,i).trim():"",o=i>0?c.slice(i+1).trim():c;return`<h3 class="md-h md-h3 md-h3--rich">
    ${n?`<span class="md-h3__num">${n}</span>`:`<span class="md-h3__ico">${g(a,15)}</span>`}
    <span class="md-h3__body">${l?`<span class="md-h3__src">${it(l)}</span>`:""}<span class="md-h3__title">${it(o)}</span></span>
  </h3>`}function Vs(t){let e="",a=-1,s="";for(const n of t){const c=Math.min(2,Math.floor(n.indent/2));if(c>a)for(let l=a;l<c;l++)s=n.ordered?"ol":"ul",e+=`<${s}>`,a++;else if(c<a)for(;a>c;)e+=`</${s}>`,a--;const i=je(n.text,!0);e+=i?`<li class="md-li--marked">${i}</li>`:`<li>${it(n.text)}</li>`}for(;a>=0;)e+=`</${s}>`,a--;return`<div class="md-list">${e}</div>`}function da(t,e={}){const a=String(t||"").replace(/\r\n?/g,`
`).replace(/\u0000/g,"").split(`
`);let s="",n=0;const c=i=>{if(!i.length)return"";const l=i.join(`
`).trim();return l?`<p>${(l.includes(`
`)?null:je(l))||it(l).replace(/\n/g,"<br>")}</p>`:""};for(;n<a.length;){const l=a[n].trim();if(!l){n++;continue}if(l.startsWith("```")){const u=l.slice(3).trim().toLowerCase().split(/\s+/)[0]||"",f=[];let m=!1;for(n++;n<a.length;){if(a[n].trim().startsWith("```")){m=!0,n++;break}f.push(a[n]),n++}if(u==="chart"||u==="card"){if(!m){e.streaming&&(s+='<div class="md-rich-skeleton" aria-hidden="true"><i></i><i></i><i></i></div>');continue}const h=Cs(f.join(`
`)),w=h?u==="chart"?Fs(h):Ws(h):"";w&&(s+=w);continue}s+=`<pre class="md-code${u?" md-code--"+u.replace(/[^a-z0-9]/gi,""):""}"><code>${H(f.join(`
`))}</code></pre>`;continue}const o=l.match(/^(#{1,6})\s+(.*)$/);if(o){const d=Math.min(4,o[1].length);s+=Ks(d,o[2]),n++;continue}if(/^(-{3,}|\*{3,}|_{3,})$/.test(l)){s+='<hr class="md-hr">',n++;continue}if(l.includes("|")&&n+1<a.length&&As(a[n+1])){const d=[l],u=a[n+1];for(n+=2;n<a.length&&a[n].trim().includes("|")&&a[n].trim();)d.push(a[n].trim()),n++;s+=Ps(d,u);continue}if(l.startsWith(">")){const d=[];for(;n<a.length&&a[n].trim().startsWith(">");)d.push(a[n].trim().replace(/^>\s?/,"")),n++;s+=`<blockquote class="md-quote">${d.map(u=>it(u)).join("<br>")}</blockquote>`;continue}if(/^([-*+]|\d+[.)])\s+/.test(l)){const d=[];for(;n<a.length;){const u=a[n],f=u.trim(),m=f.match(/^([-*+]|\d+[.)])\s+(.*)$/);if(!m){if(!f)break;d.length&&(d[d.length-1].text+=" "+f),n++;continue}const h=u.length-u.trimStart().length;d.push({indent:h,ordered:/\d/.test(m[1]),text:m[2]}),n++}s+=Vs(d);continue}const r=[];for(;n<a.length&&a[n].trim()&&!/^(#{1,6}\s|>|```|[-*+]\s|\d+[.)]\s)/.test(a[n].trim());)r.push(a[n]),n++;r.length||(r.push(a[n]||""),n++),s+=c(r)}return s}const It=(t,e)=>"```"+t+`
`+JSON.stringify(e)+"\n```";function rt(t){return String(Math.round(t))}function Us(t){const e=_(),a=e.profile;if(!a)return[];const s=t.replace(/\s+/g,""),n=ct(a),c=Ft(Ht()),i=Math.max(0,Math.round(n.budget-c.kcal)),l=[],o=/还能吃|剩多少|还剩|剩余|预算还|够不够|今天怎么吃|今天吃多少|今日预算/.test(s),d=!/每\s*100|每百克|一百克|热量是多少|多少热量|营养|鸡胸|鸡蛋|牛奶|豆腐|虾|鱼|牛肉|香蕉|苹果|冬枣|米饭/.test(s)&&/蛋白质|蛋白/.test(s),u=/外卖|食堂|下馆子|聚餐|晚餐|早餐|午餐|加餐|吃什么|怎么吃|怎么点|搭配/.test(s),f=/平台期|体重|趋势|周报|不掉|卡住|瘦了|掉秤/.test(s);if(o){const m=c.kcal>n.budget,h=n.budget>0?Math.round(c.kcal/n.budget*100):0;l.push({kind:"card",md:It("card",{type:"summary",title:"今日热量账本",emoji:"🥗",items:[{label:"剩余可用",value:rt(i),unit:"kcal"},{label:"已记录",value:rt(c.kcal),unit:"kcal"},{label:"今日预算",value:rt(n.budget),unit:"kcal"}],note:m?`已超出预算 ${rt(c.kcal-n.budget)} kcal，下一餐清淡一点、多走一走就好。`:`已用掉今日预算的 ${h}%，还可以安排 ${rt(i)} kcal。`})}),l.push({kind:"chart",md:It("chart",{type:"progress",title:"三大营养素进度",items:[{label:"蛋白质",value:Math.round(c.protein),max:n.protein,unit:"g"},{label:"脂肪",value:Math.round(c.fat),max:n.fat,unit:"g"},{label:"碳水",value:Math.round(c.carb),max:n.carb,unit:"g"}]})})}if(d&&!o&&l.push({kind:"chart",md:It("chart",{type:"progress",title:"今日蛋白质进度",items:[{label:"蛋白质",value:Math.round(c.protein),max:n.protein,unit:"g"}],note:`已摄入 ${Math.round(c.protein)}g，距目标还差 ${Math.max(0,Math.round(n.protein-c.protein))}g。`})}),u&&!o){const m=Math.max(120,Math.min(i||120,Math.round(n.budget*.35)));l.push({kind:"card",md:It("card",{type:"meal",title:"这一餐的预算参考",emoji:"🍽️",items:[{label:"今日剩余",value:rt(i),unit:"kcal"},{label:"本餐建议",value:rt(m),unit:"kcal"},{label:"蛋白质缺口",value:rt(Math.max(0,n.protein-c.protein)),unit:"g"}],note:`按剩余预算 ${rt(i)} kcal 来搭配，优先选蒸、煮、白灼和清炒。`})})}if(f){const m=[...e.weights].sort((h,w)=>h.date.localeCompare(w.date));if(m.length){const h=m[m.length-1],w=new Date;w.setDate(w.getDate()-29);const $=O(w),x=m.filter(R=>R.date>=$),k=x.length?x[0]:m[0],v=h.value-k.value,I=Math.max(0,h.value-a.targetWeight),j=new Date;j.setDate(j.getDate()-6);const T=O(j),N=new Map;for(const R of e.records)R.date>=T&&R.date<=O()&&N.set(R.date,(N.get(R.date)||0)+R.totalKcal);const P=N.size?Math.round([...N.values()].reduce((R,G)=>R+G,0)/N.size):0,z=Math.abs(v)<.05?"较月初持平":`较月初 ${v>0?"+":""}${v.toFixed(1)} kg`;l.push({kind:"card",md:It("card",{type:"summary",title:"减重趋势速览",emoji:"📈",items:[{label:"最新体重",value:h.value.toFixed(1),unit:"kg"},{label:"距目标",value:I.toFixed(1),unit:"kg"},{label:"近7日均值",value:P?String(P):"—",unit:P?"kcal":""}],note:`${z}${ee(e.weights)?" · 出现平台期特征":""}`})})}}return l}function de(t,e){const a=Us(t);if(!a.length)return e;const s=/```\s*card\b/i.test(e),n=/```\s*chart\b/i.test(e),c=a.filter(i=>i.kind==="card"?!s:!n);return c.length?c.map(i=>i.md).join(`

`)+`

`+e:e}function pe(t){const e=(t||"").replace(/\s+/g,"");return e?/平台期|体重|趋势|周报|不掉秤|不掉|卡住|瘦了|掉秤/.test(e)?[{label:"看趋势周报",act:"trend"},{label:"记一餐",act:"record"}]:/外卖|食堂|下馆子|聚餐|晚餐|早餐|午餐|加餐|吃什么|怎么吃|怎么点|搭配|还能吃|剩多少|还剩|预算/.test(e)?[{label:"记一餐",act:"record"},{label:"看今日预算",act:"home"}]:/蛋白|碳水|脂肪|热量|卡路里|kcal|千卡|喝水|运动/.test(e)?[{label:"记一餐",act:"record"},{label:"看今日预算",act:"home"}]:/体质|食养|计划|采购|一周|7天|七天/.test(e)?[{label:"看 7 日计划",act:"plan"},{label:"记一餐",act:"record"}]:[]:[]}let U=[];const Ot=3;function zt(){document.querySelectorAll(".md-table").forEach(t=>{const e=t.querySelector(".md-table__inner");e&&t.classList.toggle("md-table--scroll",e.scrollWidth>e.clientWidth+6)})}function Ys(){const t=_(),e=t.chat.msgs,a=t.profile,s=a?ct(a):null,n=Ft(Ht()),c=s?Math.max(0,s.budget-n.kcal):0,i=!e.length,l=o=>{if(o.role==="user"){const r=o.images?.length?`<div class="msg__imgs">${o.images.map(d=>`<img class="msg__img" src="${d}" alt="">`).join("")}</div>`:"";return`<div class="msg msg--user" data-mid="${o.id}"><div class="msg__stack">${r}${o.text?`<div class="msg__bubble">${L(o.text)}</div>`:""}</div></div>`}return`<div class="msg msg--ai" data-mid="${o.id}">
      <img class="msg__avatar mascot" src="./assets/mascot-hero.webp" alt="">
      <div class="msg__col">
        <div class="msg__bubble md">${da(o.text,{streaming:!!o.streaming})}${o.streaming?`${o.text?"":'<span class="msg__thinking">正在查资料，稍等一下…</span>'}<span class="typing"></span>`:""}</div>
        <div class="msg__meta">
          ${Gt()}
          <button class="msg__fb ${o.feedback==="up"?"msg__fb--on":""}" data-fb="up" data-mid="${o.id}">有用</button>
          <button class="msg__fb ${o.feedback==="down"?"msg__fb--on":""}" data-fb="down" data-mid="${o.id}">不准</button>
        </div>
        ${o.actions&&o.actions.length?`<div class="msg__actions">${o.actions.map(r=>`<button class="msg__action" data-act="${r.act}">${L(r.label)}</button>`).join("")}</div>`:""}
      </div>
    </div>`};return`<div class="chat-page">
    <div class="hdr" style="border-bottom:1px solid var(--c-border)">
      <img src="./assets/mascot-hero.webp" class="mascot" width="44" height="44" alt="" style="object-fit:contain">
      <div style="flex:1">
        <div class="hdr__title" style="font-size:17px">${L(t.settings.assistantName)}</div>
        <div class="hdr__sub">${t.settings.configured?'<span class="dot-live"></span>在线':"离线 · 内置营养库可用"} · 今日还可安排 ${c} kcal</div>
      </div>
      <button class="btn btn--icon btn--ghost" id="clearChat" title="开启新会话">${g("refresh",18)}</button>
    </div>

    <div class="chat-scroll" id="chatScroll">
      ${i?`<div class="chat-welcome">
              <img class="chat-welcome__mascot" src="./assets/mascot-hero.webp" alt="">
              <div class="chat-welcome__title">我是${L(t.settings.assistantName)}</div>
              <div class="chat-welcome__desc">一句话、一张照片都能聊。回答会参考你的档案、减重趋势、7 日食养计划和今天的记录。</div>
              <div class="chat-caps">
                <button class="chat-cap" data-quick="今天还能吃多少？">
                  <span class="chat-cap__ico">${g("scale",18)}</span>
                  <b>今天怎么吃</b><i>按剩余预算排一天</i>
                </button>
                <button class="chat-cap" data-quick="外卖怎么点？">
                  <span class="chat-cap__ico">${g("drumstick",18)}</span>
                  <b>外卖怎么点</b><i>给出可落地的搭配</i>
                </button>
                <button class="chat-cap" data-quick="平台期怎么办？">
                  <span class="chat-cap__ico">${g("trend",18)}</span>
                  <b>平台期怎么办</b><i>先看数据再给判断</i>
                </button>
                <button class="chat-cap" data-cap="photo">
                  <span class="chat-cap__ico">${g("camera",18)}</span>
                  <b>拍一张估热量</b><i>拍下这盘菜就行</i>
                </button>
              </div>
            </div>`:e.map(l).join("")}
    </div>

    <div class="chat-chips" style="padding:0 12px 8px">
      <div class="chips">
        ${Qa.map(o=>`<div class="chip" data-quick="${L(o)}">${L(o)}</div>`).join("")}
      </div>
    </div>

    <div class="chat-tray" id="chatTray" ${U.length?"":"hidden"}>
      ${U.map((o,r)=>`<div class="chat-thumb"><img src="${o}" alt=""><button class="chat-thumb__x" data-rm="${r}" aria-label="移除">×</button></div>`).join("")}
    </div>

    <div class="chat-bar">
      <button class="chat-plus" id="chatPlus" title="拍照、发图或提问">${g("camera",20)}</button>
      <input class="chat-input" id="chatInput" placeholder="发消息，也可以发图让我看看">
      <button class="btn btn--icon btn--primary" id="chatSend" title="发送">${g("send",18)}</button>
    </div>
    <input type="file" id="pickCam" accept="image/*" capture="environment" hidden>
    <input type="file" id="pickAlbum" accept="image/*" multiple hidden>
  </div>`}function Js(t){const e=p("#chatScroll",t);e&&(e.scrollTop=_().chat.msgs.length?e.scrollHeight:0),requestAnimationFrame(zt);const a=async(i,l=[])=>{const o=_(),r=i.trim();if(!r&&!l.length)return;if(!o.profile){S("先完成建档，我才能按你的数据回答");return}const d=[...o.chat.msgs].reverse().find(k=>k.role==="user"&&!(k.images&&k.images.length)),u=!!d&&ra(d.text),f=ft("msg");ie({id:f,role:"user",text:r,images:l.length?l.slice(0,Ot):void 0,at:new Date().toISOString()}),U=[];let m=null;if(l.length||(m=await Ss(r,u)),!o.settings.configured&&m){ie({id:ft("msg"),role:"ai",text:de(r,`（离线模式：以下来自内置官方食物营养库）

${m}`),at:new Date().toISOString(),streaming:!1,actions:pe(r)}),b.render();const k=p("#chatScroll");k&&(k.scrollTop=k.scrollHeight),zt();return}const h=ft("msg");ie({id:h,role:"ai",text:"",at:new Date().toISOString(),streaming:!0}),b.render();const w=p("#chatScroll");w&&(w.scrollTop=w.scrollHeight);const $=()=>p(`[data-mid="${h}"] .msg__bubble`);let x=0;await Xa({message:r,images:l.slice(0,Ot),context:ss(m),conversationId:o.chat.conversationId,onDelta:k=>{const v=$();if(!v)return;const I=(v.dataset.full||"")+k;v.dataset.full=I;const j=Date.now();if(j-x<50)return;x=j,v.innerHTML=da(I,{streaming:!0})+'<span class="typing"></span>';const T=p("#chatScroll");T&&(T.scrollTop=T.scrollHeight),zt()},onDone:(k,v)=>{const I=de(r,k||"（没有收到回复）"),j=pe(r);ce(h,{text:I,streaming:!1,actions:j});const T=_();T.chat.conversationId=v,b.render();const N=p("#chatScroll");N&&(N.scrollTop=N.scrollHeight),zt()},onError:k=>{const v=/扣子|4015|4002|令牌|发布/.test(k),I=m?`⚠️ 在线智能体暂时没有返回（${k}）。以下为内置官方食物营养库的离线查询结果：

${m}`:v?`⚠️ ${k}`:`AI 有点忙（${k}）。你可以先用「记一餐」手动记，或者稍后再问一次。`;ce(h,{text:de(r,I),streaming:!1,actions:pe(r)}),b.render(),zt()}})};p("#chatSend",t)?.addEventListener("click",()=>{const i=p("#chatInput",t),l=i?.value||"";i&&(i.value=""),a(l,U)}),p("#chatInput",t)?.addEventListener("keydown",i=>{if(i.key==="Enter"&&!i.shiftKey){i.preventDefault();const l=p("#chatInput",t),o=l?.value||"";l&&(l.value=""),a(o,U)}}),D("[data-quick]",t).forEach(i=>i.addEventListener("click",()=>a(i.dataset.quick||""))),D("[data-cap]",t).forEach(i=>i.addEventListener("click",()=>{i.dataset.cap==="photo"&&p("#pickCam",t)?.click()})),D("[data-fb]",t).forEach(i=>i.addEventListener("click",()=>{const l=i.dataset.mid||"",o=i.dataset.fb;ce(l,{feedback:o}),S(o==="up"?"记下了，会往这个方向调":"收到，会记录这次偏差"),b.render()})),D("[data-act]",t).forEach(i=>i.addEventListener("click",()=>{const l=i.dataset.act;l==="record"?b.openRecord():l==="home"?b.goTab("home"):l==="plan"?b.goTab("plan"):l==="trend"&&b.goTab("trend")}));const s=()=>p("#chatTray",t),n=()=>{const i=s();i&&(i.hidden=!U.length,i.innerHTML=U.map((l,o)=>`<div class="chat-thumb"><img src="${l}" alt=""><button class="chat-thumb__x" data-rm="${o}" aria-label="移除">×</button></div>`).join(""),D("[data-rm]",i).forEach(l=>l.addEventListener("click",()=>{U.splice(Number(l.dataset.rm||0),1),n()})))},c=async i=>{if(!i||!i.length)return;const l=Ot-U.length;if(l<=0){S(`最多一次发 ${Ot} 张图`);return}const o=Array.from(i).filter(d=>d.type.startsWith("image/")).slice(0,l);for(const d of o)try{U.push(await ca(d))}catch{S("这张图读不出来，换一张试试")}n();const r=p("#chatInput",t);r&&U.length&&(r.placeholder="加一句话说明，或者直接发送让我看图")};p("#chatPlus",t)?.addEventListener("click",()=>{te(`<div class="sheet__head"><div class="sheet__title">想让我做什么</div></div>
       <div class="sheet__body">
         <div class="sheet__list">
           <button class="sheet__opt" data-opt="photo">${g("camera",22)}<span><b>拍照</b><i>拍下这盘菜，我来估热量</i></span></button>
           <button class="sheet__opt" data-opt="album">${g("file",22)}<span><b>从相册选</b><i>一次最多 ${Ot} 张</i></span></button>
           <button class="sheet__opt" data-opt="ask">${g("chat",22)}<span><b>直接提问</b><i>预算、外卖、平台期都能问</i></span></button>
           <button class="sheet__opt" data-opt="record">${g("drumstick",22)}<span><b>记一餐</b><i>手动记录，顺手算好热量</i></span></button>
         </div>
       </div>`,i=>{D("[data-opt]",i).forEach(l=>l.addEventListener("click",()=>{const o=l.dataset.opt;J(),o==="photo"?p("#pickCam",t)?.click():o==="album"?p("#pickAlbum",t)?.click():o==="ask"?setTimeout(()=>p("#chatInput",t)?.focus(),120):o==="record"&&b.openRecord()}))})}),p("#pickCam",t)?.addEventListener("change",i=>{const l=i.target;c(l.files),l.value=""}),p("#pickAlbum",t)?.addEventListener("change",i=>{const l=i.target;c(l.files),l.value=""}),n(),p("#clearChat",t)?.addEventListener("click",()=>{kt({title:"开启新会话？",body:"当前对话会清空，历史记录不受影响。",actions:[{label:"取消",value:"cancel"},{label:"新会话",value:"ok",primary:!0}]}).then(i=>{i.value==="ok"&&(xa(),U=[],b.render(),S("已开启新会话"))})})}let Ct="清淡",Lt=2,be=!1,Mt=[1];function Qs(){const t=_(),e=t.profile;if(!e)return`<div class="page page-enter"><div class="empty" style="margin-top:60px">
      <img class="empty__mascot mascot" src="./assets/mascot-plate.webp" alt="">
      <div class="empty__title">还没有档案</div>
      <div class="empty__desc">建档之后，计划会按你的预算和体质来排。</div>
    </div></div>`;const a=ct(e),s=t.plan;if(be)return`<div class="page page-enter">
      <div class="hdr"><div class="hdr__title">7 日食养计划</div></div>
      <div class="empty">
        <img class="empty__mascot mascot mascot--float" src="./assets/mascot-think.webp" alt="">
        <div class="empty__title">正在按你的预算排菜</div>
        <div class="empty__desc">每天三餐控制在 ${a.budget} kcal 上下，先按「${Ct} · ${Lt===1?"10 元":Lt===2?"30 元":"50 元"}档」排。</div>
      </div>
      <div style="padding:0 16px" class="stack stack--sm">
        ${[1,2,3,4].map(()=>'<div class="skeleton" style="height:64px"></div>').join("")}
      </div>
    </div>`;if(!s)return`<div class="page page-enter">
      <div class="hdr">
        <img src="./assets/mascot-plate.webp" class="mascot" width="44" height="44" alt="" style="object-fit:contain">
        <div><div class="hdr__title" style="font-size:18px">7 日食养计划</div><div class="hdr__sub">按你的预算、体质与忌口排菜</div></div>
      </div>
      <div class="stack" style="padding:0 16px">
        <div class="card">
          <div class="h3" style="margin-bottom:10px">口味</div>
          <div class="seg">
            ${["清淡","微辣","不忌辣"].map(d=>`<div class="seg__item ${Ct===d?"seg__item--on":""}" data-flavor="${d}">${d}</div>`).join("")}
          </div>
        </div>
        <div class="card">
          <div class="h3" style="margin-bottom:10px">每餐预算档位</div>
          <div class="seg">
            ${[{v:1,label:"10 元"},{v:2,label:"30 元"},{v:3,label:"50 元"}].map(d=>`<div class="seg__item ${Lt===d.v?"seg__item--on":""}" data-tier="${d.v}">${d.label}</div>`).join("")}
          </div>
          <div class="tiny" style="margin-top:8px">档位只影响食材选择，不影响热量目标。</div>
        </div>
        <div class="card card--soft">
          <div class="hrow"><span class="tiny">忌口</span><span class="spacer"></span><span class="tiny">${e.allergens.length?e.allergens.join("、"):"无"}</span></div>
          <div class="tiny" style="margin-top:6px">体质倾向：${e.constitution||"未测评"}${e.constitutionTags?.length>1?`（${e.constitutionTags.join(" / ")}）`:""}</div>
        </div>
        <button class="btn btn--primary btn--block" id="genPlan" style="height:48px">${g("sparkles",18)} 生成 7 天计划</button>
        <div class="tiny center">计划是食养参考，不替代医嘱</div>
      </div>
    </div>`;const n=Ba(s),c=t.planRegen.date===O()?t.planRegen.count:0,i=O(),l=s.days[s.days.length-1]?.date||"",o=!!l&&l<i;s.days[0]?.date&&s.days[0].date<=i;const r=(e.allergens||[]).filter(d=>s.days.some(u=>u.meals.some(f=>f.items.some(m=>ve(m.name,[d])))));return`<div class="page page-enter">
    <div class="hdr">
      <img src="./assets/mascot-plate.webp" class="mascot" width="44" height="44" alt="" style="object-fit:contain">
      <div style="flex:1"><div class="hdr__title" style="font-size:18px">7 日食养计划</div>
        <div class="hdr__sub">${s.flavor} · ${s.tier===1?"10 元":s.tier===2?"30 元":"50 元"}档 · 每天约 ${a.budget} kcal</div>
      </div>
      <span class="badge badge--ok">已完成 ${n.done}/${n.total}</span>
    </div>

    <div style="padding:0 16px">
      <div class="progress"><div class="progress__fill" style="width:${n.rate}%"></div></div>
    </div>

    ${o?`<div style="padding:12px 16px 0">
            <div class="card card--soft" style="display:flex;gap:10px;align-items:center;border-left:3px solid var(--c-yellow)">
              <div style="flex:1">
                <div class="h3" style="font-size:13px">这一期在 ${l.slice(5)} 结束了</div>
                <div class="tiny" style="margin-top:3px">按同样的偏好排新一期，从今天开始算 7 天</div>
              </div>
              <button class="btn btn--sm btn--line" id="renewPlan">排新一期</button>
            </div>
          </div>`:""}

    ${r.length?`<div style="padding:12px 16px 0">
            <div class="card card--soft" style="display:flex;gap:10px;align-items:center;border-left:3px solid var(--c-red)">
              <div style="flex:1">
                <div class="h3" style="font-size:13px">计划里含当前忌口：${L(r.join("、"))}</div>
                <div class="tiny" style="margin-top:3px">你在更新档案后新增了忌口，建议按新忌口重排 7 天计划，已记录的热量不会丢</div>
              </div>
              <button class="btn btn--sm btn--line" id="regenAllergen">重排计划</button>
            </div>
          </div>`:""}

    <div class="stack" style="padding:12px 16px 0">
      ${s.days.map(d=>{const u=Mt.includes(d.day),f=Math.abs(d.total-a.budget)/a.budget<=.1;return`<div class="plan-day">
            <div class="plan-day__head" data-day="${d.day}">
              <div style="flex:1">
                <div class="plan-day__no">Day ${d.day} <span class="tiny" style="font-weight:400">${d.date===i?"今天":d.date.slice(5)}</span></div>
                <div class="plan-day__kcal mono">合计 ${d.total} kcal · 目标 ${a.budget}</div>
              </div>
              ${f?'<span class="tag">±10% 内</span>':`<span class="tag" style="background:rgba(255,138,101,.14);color:#b8562f">${d.total>a.budget?"偏高":"偏低"}</span>`}
              <span style="color:var(--c-text-2);display:flex">${g(u?"up":"down",18)}</span>
            </div>
            ${u?`<div class="plan-day__body">
                    ${d.meals.map(m=>`<div class="plan-meal">
                          <div class="plan-meal__head">
                            ${g(bt.find(h=>h.key===m.meal)?.icon||"sun",14)}
                            <span class="plan-meal__title">${bt.find(h=>h.key===m.meal)?.label||"餐"}</span>
                            <span class="spacer"></span>
                            <span class="tiny mono">${m.kcal} kcal</span>
                            <span class="check ${m.items.every(h=>h.done)?"check--on":""}" data-check="${d.day}-${m.meal}">${g("check",12)}</span>
                          </div>
                          ${m.items.map(h=>`<div class="plan-item">
                                <span style="flex:1">${L(h.name)}</span>
                                <span class="tiny">${L(h.portion)}</span>
                                <span class="mono tiny" style="color:var(--c-text);font-weight:700">${h.kcal}</span>
                              </div>`).join("")}
                        </div>`).join("")}
                  </div>`:""}
          </div>`}).join("")}

      <div class="card">
        <div class="card__head"><div class="h3">采购清单</div><span class="tiny">${s.shopping.reduce((d,u)=>d+u.items.length,0)} 项</span></div>
        ${s.shopping.map(d=>`<div style="margin-bottom:10px">
              <div class="tiny" style="font-weight:700;margin-bottom:4px">${d.cat}</div>
              <div style="display:flex;flex-wrap:wrap;gap:8px">
                ${d.items.map(u=>`<span class="chip ${u.done?"chip--on":""}" data-shop="${L(d.cat)}|${L(u.name)}" style="height:32px;font-size:12px;padding:0 10px">${L(u.name)} · ${L(u.qty)}</span>`).join("")}
              </div>
            </div>`).join("")}
        <button class="btn btn--ghost btn--block btn--sm" id="copyShop" style="margin-top:4px">${g("file",14)} 复制清单文本</button>
      </div>

      <div class="hrow" style="gap:8px">
        <button class="btn btn--ghost" id="regen" style="flex:1" ${c>=3?"disabled":""}>${g("refresh",16)} 换一版（今日 ${c}/3）</button>
        <button class="btn btn--line" id="resetPlan" style="flex:1">重新设置偏好</button>
      </div>
      <div class="tiny center" style="margin-bottom:8px">计划是食养参考，不替代医嘱</div>
    </div>
  </div>`}function Gs(t){D("[data-flavor]",t).forEach(e=>e.addEventListener("click",()=>{Ct=e.dataset.flavor,b.render()})),D("[data-tier]",t).forEach(e=>e.addEventListener("click",()=>{Lt=Number(e.dataset.tier),b.render()})),p("#genPlan",t)?.addEventListener("click",()=>Yt(0)),p("#regen",t)?.addEventListener("click",()=>Yt(1)),p("#renewPlan",t)?.addEventListener("click",()=>{const e=_().plan;e&&(Ct=e.flavor||"清淡",Lt=e.tier||2),Yt(0)}),p("#regenAllergen",t)?.addEventListener("click",()=>Yt(0)),p("#resetPlan",t)?.addEventListener("click",()=>{A({plan:null}),b.render()}),D("[data-day]",t).forEach(e=>e.addEventListener("click",()=>{const a=Number(e.dataset.day);Mt=Mt.includes(a)?Mt.filter(s=>s!==a):[...Mt,a],b.render()})),D("[data-check]",t).forEach(e=>e.addEventListener("click",a=>{a.stopPropagation();const s=e.dataset.check||"",[n,c]=s.split("-"),i=_();if(!i.plan)return;const l=JSON.parse(JSON.stringify(i.plan)),o=l.days.find(u=>String(u.day)===n),r=o?.meals.find(u=>u.meal===c);if(!o||!r)return;const d=!r.items.every(u=>u.done);r.items.forEach(u=>u.done=d),A({plan:l}),tn(l,o.date,r.meal,d),b.render(),d&&S(o.date===O()?"这一餐打卡完成，已计入今日记录":"这一餐打卡完成")})),D("[data-shop]",t).forEach(e=>e.addEventListener("click",()=>{const[a,s]=(e.dataset.shop||"").split("|"),n=_();if(!n.plan)return;const c=JSON.parse(JSON.stringify(n.plan)),l=c.shopping.find(o=>o.cat===a)?.items.find(o=>o.name===s);l&&(l.done=!l.done,A({plan:c}),b.render())})),p("#copyShop",t)?.addEventListener("click",()=>{const e=_().plan;if(!e)return;const a=`食养记 · 采购清单
`+e.shopping.map(s=>`【${s.cat}】
`+s.items.map(n=>`· ${n.name} ${n.qty}`).join(`
`)).join(`
`);navigator.clipboard?.writeText(a).then(()=>S("采购清单已复制"),()=>S("复制失败，长按手动选择吧"))})}function Xs(t,e,a){return`rec_plan_${t}_${e}_${a}`}function Zs(t,e){const a=me.find(s=>s.name===t);return{protein:e?.protein??a?.protein??0,fat:e?.fat??a?.fat??0,carb:e?.carb??a?.carb??0}}function tn(t,e,a,s){const n=t.days.find(r=>r.date===e),c=n?.meals.find(r=>r.meal===a);if(!n||!c)return;const i=Xs(t.id,e,a);if(Ye(i),!s||e!==O())return;const l=c.items.map(r=>{const d=Zs(r.name,r);return{name:r.name,kcal:r.kcal,kcalLow:Math.round(r.kcal*.9),kcalHigh:Math.round(r.kcal*1.1),protein:d.protein,fat:d.fat,carb:d.carb,portion:r.portion||"1 份",confidence:.85}}),o=l.reduce((r,d)=>r+d.kcal,0);$e({id:i,date:e,meal:c.meal,source:"plan",name:c.items.map(r=>r.name).join(" + "),items:l,totalKcal:o,protein:Math.round(l.reduce((r,d)=>r+d.protein,0)*10)/10,fat:Math.round(l.reduce((r,d)=>r+d.fat,0)*10)/10,carb:Math.round(l.reduce((r,d)=>r+d.carb,0)*10)/10,createdAt:new Date().toISOString(),editableUntil:new Date(Date.now()+24*3600*1e3).toISOString(),userConfirmed:!0})}function Yt(t){const e=_();if(e.profile){if(t){const a=e.planRegen.date===O()?e.planRegen.count:0;if(a>=3){S("今天的换一版次数用完了，明天再来");return}A({planRegen:{date:O(),count:a+1}})}be=!0,b.render(),setTimeout(()=>{const a=_().profile;if(!a)return;_().plan;const s=sa(a,{flavor:Ct,tier:Lt,allergens:a.allergens});be=!1,Mt=[1],A({plan:s}),b.render(),S("计划已生成，可以一条条打卡")},900)}}function en(){const t=_(),e=t.profile;if(!e)return`<div class="page page-enter"><div class="empty" style="margin-top:60px">
      <img class="empty__mascot mascot" src="./assets/mascot-hero.webp" alt="">
      <div class="empty__title">还没有档案</div>
      <div class="empty__desc">建档后就能看到体重趋势与目标线。</div>
    </div></div>`;const a=ct(e),s=[...t.weights].sort((v,I)=>(v.date+v.time).localeCompare(I.date+I.time)),c=s.filter(v=>v.time==="morning").filter(v=>v.date>=O(new Date(Date.now()-29*864e5))),i=s[s.length-1],l=s[s.length-2],o=i&&l?+(i.value-l.value).toFixed(1):0,d=+((i?.value??e.weight)-e.targetWeight).toFixed(1),u=Xe(t.records),f=ee(t.weights),m=["日","一","二","三","四","五","六"],h=[...Array(7)].map((v,I)=>{const j=new Date;j.setDate(j.getDate()-(6-I));const T=O(j),N=t.records.filter(P=>P.date===T).reduce((P,z)=>P+z.totalKcal,0);return{ds:T,kcal:N,label:m[j.getDay()],isToday:I===6}}),w=Math.max(a.budget,...h.map(v=>v.kcal),1),$=h.reduce((v,I)=>v+I.kcal,0),x=Math.round($/7),k=h.some(v=>v.kcal>0);return`<div class="page page-enter">
    <div class="hdr">
      <div style="flex:1"><div class="hdr__title">趋势</div><div class="hdr__sub">晨起空腹称重最稳定</div></div>
      <button class="btn btn--sm btn--line" id="openReport">${g("sparkles",14)} 本周报告</button>
      <button class="btn btn--sm btn--line" id="addWeight">${g("plus",14)} 记体重</button>
    </div>

    <div class="stack stagger" style="padding:0 16px">
      <div class="card card--v2">
        <div class="hrow" style="align-items:baseline;gap:8px">
          <span class="big-num mono" id="bigWeight">${i?i.value.toFixed(1):"—"}</span>
          <span class="tiny">kg</span>
          ${i&&l?`<span class="badge ${o>0?"":"badge--ok"}">${o>0?"+":""}${o} kg</span>`:""}
          <span class="spacer"></span>
          <span class="tiny">目标 ${e.targetWeight}kg</span>
        </div>
        <div class="tiny" style="margin-top:8px">${d>0?`距离目标还有 ${d} kg`:"已到达目标体重，接下来是维持"}${i?` · 最近记录 ${i.date.slice(5)}`:""}</div>
      </div>

      <div class="card">
        <div class="card__head"><div class="h3">体重曲线</div><span class="tiny">最近 30 天</span></div>
        ${c.length>=2?sn(c,e.targetWeight):an()}
        <div class="hrow" style="gap:14px;margin-top:10px">
          <span class="tiny"><span style="display:inline-block;width:14px;height:2px;background:var(--c-primary);vertical-align:middle"></span> 晨起体重</span>
          <span class="tiny"><span style="display:inline-block;width:14px;height:2px;background:var(--c-wood);vertical-align:middle"></span> 目标线</span>
        </div>
      </div>

      <div class="card">
        <div class="card__head"><div class="h3">最近 7 天摄入</div><span class="tiny">预算 ${a.budget} kcal / 天</span></div>
        ${k?`<div class="bars">
          <div class="bars__line" style="bottom:${Math.round(18+a.budget/w*82)}px"></div>
          ${h.map(v=>`<div class="bars__col">
                <div class="bars__track">
                  <div class="bars__bar ${v.kcal>a.budget*1.05?"bars__bar--over":""} ${v.isToday?"bars__bar--today":""}" style="height:${v.kcal?Math.max(3,v.kcal/w*100):0}%"></div>
                </div>
                <div class="bars__lb ${v.isToday?"bars__lb--today":""}">${v.label}</div>
              </div>`).join("")}
        </div>`:`<div class="empty" style="padding:18px 6px 14px">
                <img class="empty__mascot mascot" src="./assets/mascot-think.webp" alt="" style="width:60px;height:60px">
                <div class="empty__title">这 7 天还没有记录</div>
                <div class="empty__desc">记一餐就能看到每天的热量分布。</div>
                <button class="btn btn--primary btn--sm" id="emptyRecord" style="margin-top:4px">记一餐</button>
              </div>`}
        <div class="hrow" style="margin-top:10px">
          <span class="tiny">7 天平均 <b class="mono" style="color:var(--c-text)">${x}</b> kcal</span>
          <span class="spacer"></span>
          <span class="tiny">${x>a.budget?"整体略高于预算":"整体在预算内"}</span>
        </div>
      </div>

      <div class="card">
        <div class="card__head"><div class="h3">本周记录坚持率</div><span class="mono" style="font-weight:700;color:var(--c-primary-deep)">${u.rate}%</span></div>
        <div class="days">
          ${u.list.map(v=>`<div class="days__cell ${v.on?"days__cell--on":""}">
                <span>${["一","二","三","四","五","六","日"][new Date(v.date).getDay()===0?6:new Date(v.date).getDay()-1]}</span>
                <span style="font-size:13px">${v.on?"✓":"·"}</span>
              </div>`).join("")}
        </div>
        <div class="tiny" style="margin-top:8px">记录天数 ${u.list.filter(v=>v.on).length}/7，只要每天记一次就算坚持。</div>
      </div>

      ${f?`<div class="card" style="border-left:3px solid var(--c-yellow)">
              <div class="hrow"><div class="h3">平台期提示</div><span class="spacer"></span><img src="./assets/mascot-think.webp" class="mascot" width="42" height="42" alt="" style="object-fit:contain"></div>
              <div class="tiny" style="margin-top:6px;line-height:1.7">最近两周晨起体重波动小于 0.3kg。这不一定是问题，先看看记录是否完整、睡眠和活动量有没有变化。</div>
              <button class="btn btn--sm btn--line" id="askPlateau" style="margin-top:10px">问问管家怎么调整</button>
            </div>`:""}

      <div class="card card--soft">
        <div class="hrow" style="gap:8px">
          <img src="./assets/mascot-hero.webp" class="mascot" width="40" height="40" alt="" style="object-fit:contain">
          <div class="tiny" style="flex:1;line-height:1.6">体重每天会浮动 0.5-1kg，看一周的平均值比看单天更有意义。</div>
        </div>
      </div>
      <div style="height:8px"></div>
    </div>
  </div>`}function an(){return`<div class="empty" style="padding:22px 8px">
    <img class="empty__mascot mascot" src="./assets/mascot-think.webp" alt="" style="width:66px;height:66px">
    <div class="empty__title">数据还不够画曲线</div>
    <div class="empty__desc">至少记两次晨起体重，曲线就会出来。</div>
    <button class="btn btn--primary btn--sm" id="addWeight2" style="margin-top:4px">记一次体重</button>
  </div>`}function sn(t,e){const o=t.map(v=>v.value).concat([e]);let r=Math.min(...o),d=Math.max(...o);const u=Math.max(1.5,d-r);r-=u*.15,d+=u*.15;const f=v=>8+v*280/Math.max(1,t.length-1),m=v=>14+(d-v)/(d-r)*118,h=t.map((v,I)=>`${I===0?"M":"L"}${f(I).toFixed(1)},${m(v.value).toFixed(1)}`).join(" "),w=m(e),$=t[t.length-1],x=f(t.length-1),k=m($.value);return`<svg class="trend-svg" viewBox="0 0 322 150" preserveAspectRatio="xMidYMid meet">
    <line x1="8" y1="${w}" x2="294" y2="${w}" stroke="var(--c-wood)" stroke-width="1.2" stroke-dasharray="4 4" opacity=".7"/>
    <path d="${h}" fill="none" stroke="var(--c-primary)" stroke-width="2.4" stroke-linecap="round"
      style="stroke-dasharray:1200;stroke-dashoffset:1200;animation:draw-path 1.4s cubic-bezier(.22,.8,.3,1) forwards"/>
    <circle cx="${x}" cy="${k}" r="4.5" fill="var(--c-primary)" stroke="#fff" stroke-width="2"/>
    <text x="${x-6}" y="${k-10}" text-anchor="end" font-size="10" fill="var(--c-text)" style="font-family:var(--font-num)">${$.value.toFixed(1)}</text>
    <text x="296" y="${w+3}" font-size="9" fill="var(--c-wood)" style="font-family:var(--font-num)">${e}</text>
  </svg>`}function nn(t){p("#addWeight",t)?.addEventListener("click",Ke),p("#addWeight2",t)?.addEventListener("click",Ke),p("#emptyRecord",t)?.addEventListener("click",()=>b.openRecord()),p("#openReport",t)?.addEventListener("click",()=>{tt(()=>import("./report-C4EiO7lr.js"),__vite__mapDeps([0,1]),import.meta.url).then(e=>e.openReport())}),p("#askPlateau",t)?.addEventListener("click",()=>{b.goTab("chat"),setTimeout(()=>{const e=p("#chatInput");e&&(e.value="平台期怎么办？",e.focus())},220)})}function Ke(){const t=_().profile;t&&te(`<div class="sheet__head"><div class="h2">记录体重</div><div class="spacer"></div>
      <button class="btn btn--icon btn--ghost" data-close>${g("close",18)}</button></div>
    <div class="sheet__body">
      <div class="stack">
        <div class="card">
          <div class="field__label" style="margin-bottom:8px">体重（kg）</div>
          <input class="input mono" id="wVal" inputmode="decimal" value="${(_().weights.slice().sort((e,a)=>(e.date+e.time).localeCompare(a.date+a.time)).pop()?.value??t.weight).toFixed(1)}" style="font-size:24px;text-align:center">
        </div>
        <div class="card">
          <div class="field__label" style="margin-bottom:10px">称重时段</div>
          <div class="seg">
            <div class="seg__item seg__item--on" data-time="morning">晨起空腹</div>
            <div class="seg__item" data-time="post">其他时间</div>
          </div>
          <div class="tiny" style="margin-top:8px">晨起空腹的数据最稳定，曲线默认用它。</div>
        </div>
        <button class="btn btn--primary btn--block" id="saveWeight" style="height:46px">保存</button>
      </div>
    </div>`,e=>{let a="morning";p("[data-close]")?.addEventListener("click",J),D("[data-time]",e).forEach(s=>s.addEventListener("click",()=>{a=s.dataset.time,D("[data-time]",e).forEach(n=>n.classList.remove("seg__item--on")),s.classList.add("seg__item--on")})),p("#saveWeight",e)?.addEventListener("click",()=>{const s=Number(p("#wVal",e)?.value||0);if(!s||s<30||s>250){S("体重填 30-250kg 之间");return}const n=_(),c=O(),i=n.weights.find(u=>u.date===c&&u.time===a),l=i?n.weights.map(u=>u.id===i.id?{...u,value:s}:u):[...n.weights,{id:ft("w"),date:c,value:s,time:a,createdAt:new Date().toISOString()}],o=n.profile,r=o?Math.abs(s-o.weight):0;J();const d=u=>{const f=_(),m={weights:l};u&&f.profile&&(m.profile={...f.profile,weight:s}),A(m),b.render(),S(u?"体重已更新，预算按新体重重算":"体重已记录")};o&&r>=.8?kt({title:"要按新体重重算预算吗？",body:`新体重 ${s}kg 与档案里的 ${o.weight}kg 相差 ${r.toFixed(1)}kg。重算后 TDEE、每日摄入与营养目标都会更新。`,actions:[{label:"只记体重",value:"only"},{label:"重算预算",value:"recalc",primary:!0}]}).then(u=>d(u.value==="recalc")):d(!1)})})}function pa(){const t=_(),e=t.profile,a=e?ct(e):null,s=t.settings.theme==="dark";return`<div class="page page-enter">
    <div class="hdr"><div class="hdr__title">我的</div><div class="spacer"></div>
      <button class="btn btn--icon btn--ghost" id="themeBtn">${g(s?"sun":"moon",18)}</button>
    </div>

    <div class="stack stagger" style="padding:0 16px">
      <div class="ip-card">
        <img src="./assets/mascot-hero.webp" class="mascot mascot--float" width="64" height="64" alt="" style="object-fit:contain">
        <div style="flex:1;min-width:0">
          <div class="h2">${t.account?.phone?cn(t.account.phone):t.account?.email||"演示账号"}</div>
          <div class="tiny" style="margin-top:4px">${e?`${e.sex==="female"?"女":"男"} · ${Nt(e)}岁 · ${e.height}cm · ${e.weight}kg`:"未建档"}</div>
          <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">
            ${e?`<span class="badge badge--ok">${e.constitution||"未测评"}</span>`:""}
            ${a?`<span class="badge">预算 ${a.budget} kcal</span>`:""}
          </div>
        </div>
      </div>

      <div class="lgroup">
        <div class="lrow" data-go="profile">
          <div class="lrow__dot">${g("user",18)}</div>
          <div class="lrow__main"><div class="lrow__title">身体档案</div>
            <div class="lrow__desc">${e?`${e.sex==="female"?"女":"男"} ${Nt(e)}岁 ${e.height}cm ${e.weight}kg · ${we.find(n=>n.value===e.activity)?.label||""}活动量`:"去建档"}</div>
          </div>
          <span style="color:var(--c-text-2)">${g("back",16)}</span>
        </div>
        <div class="lrow" data-go="goal">
          <div class="lrow__dot">${g("plan",18)}</div>
          <div class="lrow__main"><div class="lrow__title">目标与周期</div>
            <div class="lrow__desc">${e?`目标 ${e.targetWeight}kg · ${e.targetWeeks||16} 周 · 预算 ${a?a.budget:0} kcal`:"去建档"}</div>
          </div>
          <span style="color:var(--c-text-2)">${g("back",16)}</span>
        </div>
        <div class="lrow" data-go="quiz">
          <div class="lrow__dot">${g("leaf",18)}</div>
          <div class="lrow__main"><div class="lrow__title">体质测评</div>
            <div class="lrow__desc">${t.quiz?`上次结果：${t.quiz.tags.join(" · ")}`:"10 题，约 1 分钟"}</div>
          </div>
          <span style="color:var(--c-text-2)">${g("back",16)}</span>
        </div>
        <div class="lrow" data-go="allergy">
          <div class="lrow__dot">${g("alert",18)}</div>
          <div class="lrow__main"><div class="lrow__title">忌口与过敏</div>
            <div class="lrow__desc">${e?.allergens.length?e.allergens.join("、"):"未设置"}</div>
          </div>
          <span style="color:var(--c-text-2)">${g("back",16)}</span>
        </div>
        <div class="lrow" data-go="restart">
          <div class="lrow__dot">${g("refresh",18)}</div>
          <div class="lrow__main"><div class="lrow__title">重新填写个人档案</div>
            <div class="lrow__desc">从头再填一遍：性别年龄、身高体重、活动量、目标、忌口</div></div>
          <span style="color:var(--c-text-2)">${g("back",16)}</span>
        </div>
      </div>

      <div class="lgroup">
        <div class="lrow" data-go="export">
          <div class="lrow__dot">${g("download",18)}</div>
          <div class="lrow__main"><div class="lrow__title">导出我的数据</div><div class="lrow__desc">饮食、体重、测评、计划，打包成 JSON</div></div>
          <span style="color:var(--c-text-2)">${g("back",16)}</span>
        </div>
        <div class="lrow" data-go="clear">
          <div class="lrow__dot">${g("trash",18)}</div>
          <div class="lrow__main"><div class="lrow__title">清除我的记录</div><div class="lrow__desc">保留账号与档案，只清空记录类数据</div></div>
          <span style="color:var(--c-text-2)">${g("back",16)}</span>
        </div>
        <div class="lrow" data-go="seed">
          <div class="lrow__dot">${g("sparkles",18)}</div>
          <div class="lrow__main"><div class="lrow__title">重置为演示数据（7 天）</div><div class="lrow__desc">覆盖现有记录，回到演示状态；档案与设置保留</div></div>
          <span style="color:var(--c-text-2)">${g("back",16)}</span>
        </div>
        <div class="lrow" data-go="delete">
          <div class="lrow__dot" style="color:var(--c-red)">${g("alert",18)}</div>
          <div class="lrow__main"><div class="lrow__title" style="color:var(--c-red)">注销账号</div><div class="lrow__desc">彻底删除全部数据，不可恢复</div></div>
          <span style="color:var(--c-text-2)">${g("back",16)}</span>
        </div>
      </div>

      <div class="lgroup">
        <div class="lrow" data-go="terms">
          <div class="lrow__dot">${g("file",18)}</div>
          <div class="lrow__main"><div class="lrow__title">用户协议</div></div>
          <span style="color:var(--c-text-2)">${g("back",16)}</span>
        </div>
        <div class="lrow" data-go="privacy">
          <div class="lrow__dot">${g("shield",18)}</div>
          <div class="lrow__main"><div class="lrow__title">隐私政策</div><div class="lrow__desc">含健康数据处理说明</div></div>
          <span style="color:var(--c-text-2)">${g("back",16)}</span>
        </div>
        <div class="lrow" data-go="help">
          <div class="lrow__dot">${g("help",18)}</div>
          <div class="lrow__main"><div class="lrow__title">帮助与反馈</div><div class="lrow__desc">估算不准、使用问题都可以提交</div></div>
          <span style="color:var(--c-text-2)">${g("back",16)}</span>
        </div>
        <div class="lrow" data-go="server">
          <div class="lrow__dot">${g("refresh",18)}</div>
          <div class="lrow__main"><div class="lrow__title">在线服务地址</div><div class="lrow__desc">${t.settings.apiBase?L(t.settings.apiBase):"默认（当前网站）"}</div></div>
          <span style="color:var(--c-text-2)">${g("back",16)}</span>
        </div>
        <div class="lrow" data-go="status">
          <div class="lrow__dot">${g("shield",18)}</div>
          <div class="lrow__main"><div class="lrow__title">运行状态自检</div><div class="lrow__desc">服务、AI 管家、公网访问三项检查</div></div>
          <span style="color:var(--c-text-2)">${g("back",16)}</span>
        </div>
      </div>

      <div class="disclaimer">
        养生参考，非医疗诊断；本 App 不提供医疗建议。孕产期、未成年及患有疾病者请咨询医生。
      </div>

      <div class="tiny center" style="margin:6px 0 10px;line-height:1.8">
        食养记 v0.7.0 · 协议版本 2026.11<br>
        ${t.settings.configured?'<span class="dot-live"></span>管家在线':"离线模式 · 内置营养库可用"}
      </div>
    </div>
  </div>`}function cn(t){return t.length>=7?`${t.slice(0,3)}****${t.slice(-4)}`:t}function ma(t){p("#themeBtn",t)?.addEventListener("click",()=>{const e=_(),a=e.settings.theme==="dark"?"light":"dark";A({settings:{...e.settings,theme:a}}),document.documentElement.dataset.theme=a,b.render()}),D("[data-go]",t).forEach(e=>e.addEventListener("click",()=>{const a=e.dataset.go;a==="profile"?(Rt(!1,{from:1,edit:!0}),b.render()):a==="goal"?(Rt(!1,{from:4,edit:!0}),b.render()):a==="allergy"?(Rt(!1,{from:5,edit:!0}),b.render()):a==="restart"?on():a==="quiz"?Wt():a==="terms"?Xt(_e,"用户协议"):a==="privacy"?Xt(xe,"隐私政策"):a==="export"?rn():a==="seed"?pn():a==="clear"?mn():a==="delete"?vn():a==="help"?un():a==="server"?ln():a==="status"&&window.open("./status.html","_blank")}))}function ln(){_().settings.apiBase,kt({title:"在线服务地址",body:'<div style="font-size:12.5px;line-height:1.8;color:var(--c-text-2)">默认使用当前网站自带的在线服务，一般不需要修改。<br>只有在你自建中转服务、或手机端连到独立服务地址时才需要填写；留空表示使用当前网站地址。</div>',input:{placeholder:"https://your-service.example.com",hint:"需支持 /api/config、/api/chat、/api/estimate 接口"},actions:[{label:"取消",value:"cancel"},{label:"保存",value:"ok",primary:!0}]}).then(async t=>{if(t.value!=="ok")return;const e=t.inputValue.trim().replace(/\/+$/,""),a=_();A({settings:{...a.settings,apiBase:e}});const s=await na(),n=_();A({settings:{...n.settings,configured:s.configured,assistantName:s.assistantName||n.settings.assistantName}}),S(e?s.configured?"已连接，管家在线":"地址已保存，但还没连上":"已恢复默认地址"),b.render()})}function on(){kt({title:"重新填写个人档案",body:'<div style="font-size:12.5px;line-height:1.8;color:var(--c-text-2)">会从第一步开始重新填：性别与年龄、身高体重、活动量、目标与周期、忌口。<br>饮食记录、体重记录和测评结果都会保留；预算会按新档案重新计算。</div>',actions:[{label:"取消",value:"cancel"},{label:"开始重填",value:"ok",primary:!0}]}).then(t=>{t.value==="ok"&&(Rt(!0,{edit:!0}),b.render())})}function rn(){const t=_(),e={exportedAt:new Date().toISOString(),app:"食养记",version:"0.7.0",consent:t.consent,profile:t.profile,records:t.records,weights:t.weights,quiz:t.quiz,plan:t.plan,chat:{messages:t.chat.msgs}},a=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),s=URL.createObjectURL(a),n=document.createElement("a");n.href=s,n.download=`shiyangji-data-${O()}.json`,n.click(),setTimeout(()=>URL.revokeObjectURL(s),2e3),S("已导出 JSON，含全部记录与测评")}function va(){_().profile||A({consent:{legal:!0,health:!0,at:new Date().toISOString(),version:"2026.11"},profile:{sex:"female",birthYear:1996,height:162,weight:62,activity:1.375,goal:"lose",targetWeight:56,targetWeeks:16,allergens:["香菜"],constitution:"平和",constitutionTags:["平和"]}});const e=_().profile;e&&!_().plan&&A({plan:sa(e,{flavor:"清淡",tier:2,allergens:e.allergens})}),dn(!0)}const Ve=[[{meal:"breakfast",name:"燕麦牛奶粥 + 水煮蛋",kcal:238,p:14,f:7,c:30,portion:"1 碗 + 1 个"},{meal:"lunch",name:"番茄牛腩 + 米饭 + 上汤娃娃菜",kcal:612,p:32,f:18,c:72,portion:"1 份"},{meal:"dinner",name:"香煎鸡胸 + 杂粮饭 + 清炒时蔬",kcal:520,p:42,f:14,c:48,portion:"1 份"},{meal:"snack",name:"希腊酸奶",kcal:90,p:9,f:3,c:6,portion:"150g"}],[{meal:"breakfast",name:"全麦吐司 + 无糖豆浆",kcal:210,p:11,f:4,c:32,portion:"2 片 + 250ml"},{meal:"lunch",name:"香菇滑鸡饭 + 西兰花",kcal:580,p:30,f:16,c:70,portion:"1 份"},{meal:"dinner",name:"清蒸鲈鱼 + 小米粥 + 木耳菜",kcal:540,p:38,f:15,c:52,portion:"1 份"}],[{meal:"breakfast",name:"鸡蛋蔬菜饼 + 牛奶",kcal:260,p:16,f:10,c:28,portion:"1 份"},{meal:"lunch",name:"虾仁滑蛋 + 糙米饭 + 菜心",kcal:640,p:36,f:19,c:74,portion:"1 份"},{meal:"dinner",name:"鸡丝荞麦面 + 凉拌黄瓜",kcal:560,p:34,f:13,c:66,portion:"1 碗"},{meal:"snack",name:"小番茄",kcal:80,p:1,f:0,c:18,portion:"1 盒 200g"}],[{meal:"breakfast",name:"杂粮粥 + 卤蛋",kcal:230,p:12,f:6,c:34,portion:"1 碗 + 1 个"},{meal:"lunch",name:"青椒牛肉 + 米饭 + 冬瓜汤",kcal:590,p:33,f:17,c:68,portion:"1 份"},{meal:"dinner",name:"豆腐煲 + 山药 + 青菜",kcal:500,p:26,f:16,c:48,portion:"1 份"},{meal:"snack",name:"坚果一小把",kcal:120,p:3,f:10,c:5,portion:"15g"}],[{meal:"breakfast",name:"牛油果鸡蛋吐司",kcal:250,p:12,f:12,c:24,portion:"1 份"},{meal:"lunch",name:"照烧鸡腿饭 + 西兰花",kcal:620,p:34,f:20,c:70,portion:"1 份"},{meal:"dinner",name:"番茄鱼片汤 + 杂粮饭",kcal:530,p:36,f:12,c:58,portion:"1 份"},{meal:"snack",name:"无糖酸奶",kcal:90,p:9,f:3,c:6,portion:"150g"}],[{meal:"breakfast",name:"小米粥 + 水煮蛋 + 凉拌菠菜",kcal:220,p:13,f:6,c:28,portion:"1 份"},{meal:"lunch",name:"咖喱鸡肉饭 + 生菜",kcal:560,p:30,f:16,c:68,portion:"1 份"},{meal:"dinner",name:"清炒虾仁 + 荞麦面 + 时蔬",kcal:480,p:34,f:10,c:56,portion:"1 份"},{meal:"snack",name:"苹果",kcal:100,p:0,f:0,c:26,portion:"1 个 200g"}]];function dn(t=!1){const e=_(),a=new Date,s=o=>String(o).padStart(2,"0"),n=o=>`${o.getFullYear()}-${s(o.getMonth()+1)}-${s(o.getDate())}`,c=[],i=[],l=[62.4,62.2,62,61.9,61.7,61.5,61.4];for(let o=6;o>=(t?0:1);o--){const r=new Date(a);r.setDate(a.getDate()-o);const d=n(r);e.weights.some(m=>m.date===d)||c.push({id:ft(),date:d,value:l[6-o],time:"morning",createdAt:r.toISOString()});const u=Ve[(6-o)%Ve.length],f=o===0?u.slice(0,2):u;if(!e.records.some(m=>m.date===d))for(const m of f){const h=[{name:m.name,kcal:m.kcal,kcalLow:Math.round(m.kcal*.84),kcalHigh:Math.round(m.kcal*1.16),protein:m.p,fat:m.f,carb:m.c,portion:m.portion,confidence:.86}];i.push({id:ft(),date:d,meal:m.meal,source:"text",name:m.name,items:h,totalKcal:m.kcal,protein:m.p,fat:m.f,carb:m.c,createdAt:r.toISOString(),editableUntil:r.toISOString(),userConfirmed:!0})}}A({weights:[...e.weights,...c],records:[...e.records,...i]}),t||S(`已补入 ${c.length} 条体重、${i.length} 条记录（演示数据）`),b.render()}function pn(){ke("重置为演示数据","会用 7 天演示数据覆盖当前的饮食记录与体重记录，档案、忌口与设置保留。<br>适合演示前把状态恢复干净。","重置").then(t=>{t&&(A({records:[],weights:[]}),va(),S("已重置为演示数据"))})}function mn(){ke("清除我的记录","会清空饮食记录、体重记录、测评结果、对话与计划；账号与身体档案会保留。<br>此操作不可撤销。","清除").then(t=>{t&&(A({records:[],weights:[],quiz:null,plan:null,chat:{date:O(),conversationId:"",msgs:[]}}),b.render(),S("记录已清空，档案还在"))})}function vn(){ke("注销账号","将<b>彻底删除</b>以下数据：账号、身体档案、全部饮食与体重记录、测评结果、对话与计划，以及同意记录之外的所有数据。<br>删除后不可恢复，也无法找回。","注销").then(t=>{if(!t){S("已取消");return}const e=document.createElement("div");e.style.cssText="position:absolute;inset:0;z-index:56;background:var(--c-bg);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px",e.innerHTML=`
      <img src="./assets/mascot-think.webp" class="mascot" width="86" height="86" alt="" style="object-fit:contain">
      <div class="h3">正在删除全部数据…</div>
      <div class="tiny">删除完成后会回到登录页</div>`,document.querySelector(".phone")?.append(e),setTimeout(()=>{ba(),document.documentElement.dataset.theme="light",e.remove(),b.render(),S("账号已注销，数据已删除")},1600)})}function un(){kt({title:"帮助与反馈",body:`<div style="font-size:12.5px;line-height:1.8;color:var(--c-text-2)">
      <b>常见问题</b><br>
      · 估算不准：AI 估算有约 20% 误差，确认前可以自己改数字。<br>
      · 记录改不了：超过 24 小时的记录不可修改，可以删掉重记。<br>
      · 不想被记录：在隐私设置里撤回健康数据同意即可。<br><br>
      <b>提交反馈</b><br>把遇到的问题写在下面，会连同设备信息一起记录。</div>`,input:{placeholder:"例如：拍黄瓜的估算偏高了 100 千卡"},actions:[{label:"取消",value:"cancel"},{label:"提交",value:"ok",primary:!0}]}).then(t=>{if(t.value==="ok"){if(!t.inputValue.trim()){S("写两句再提交吧");return}S("已收到，会尽快处理")}})}const ua=Object.freeze(Object.defineProperty({__proto__:null,meHTML:pa,meMount:ma,seedAll:va},Symbol.toStringTag,{value:"Module"})),gn=[{key:"home",label:"今日",icon:"home"},{key:"chat",label:"管家",icon:"chat"},{key:"plan",label:"计划",icon:"plan"},{key:"trend",label:"趋势",icon:"trend"},{key:"me",label:"我的",icon:"user"}];function hn(){const t=p("#app");t&&(p(".phone")||(t.innerHTML='<div class="phone"><div class="stage" style="flex:1;min-height:0;display:flex;flex-direction:column;overflow:hidden"></div></div>'))}function jt(){const t=_();hn();const e=p(".stage");if(!e)return;let a="",s=null,n=!1;if(t.stage==="auth")a=Ea(),s=La;else if(Ze())a=ta(),s=ea;else if(!t.profile)a=Fe(),s=We,n=!0;else switch(n=!0,t.tab){case"chat":a=Ys(),s=Js;break;case"plan":a=Qs(),s=Gs;break;case"trend":a=en(),s=nn;break;case"me":a=pa(),s=ma;break;default:a=Fe(),s=We}e.innerHTML=a,s&&s(e),fn(n,t.tab)}function fn(t,e){const a=p(".phone");if(!a)return;let s=p(".tabbar",a);if(!t){s?.remove();return}s||(s=document.createElement("div"),s.className="tabbar",a.append(s));const n=gn.map(i=>`<div class="tabbar__item ${i.key===e?"tabbar__item--on":""}" data-tab="${i.key}" id="tab-${i.key}">
      <div class="tabbar__icon">${g(i.icon,22)}</div><div>${i.label}</div></div>`),c=`<div class="tabbar__center"><div class="tabbar__fab" id="fabRecord" title="记一餐">${g("plus",24)}</div></div>`;s.innerHTML=n.slice(0,2).join("")+c+n.slice(2).join(""),s.querySelectorAll("[data-tab]").forEach(i=>i.addEventListener("click",()=>{const l=i.dataset.tab;A({tab:l}),jt()})),p("#fabRecord",s)?.addEventListener("click",()=>Ee())}b.render=jt;b.goTab=t=>{A({tab:t}),jt()};b.openRecord=t=>Ee(t);document.documentElement.dataset.theme=_().settings.theme;jt();const Ue=new URLSearchParams(location.search);if(Ue.get("demo")==="1"){const t=Ue.get("open");tt(()=>Promise.resolve().then(()=>ua),void 0,import.meta.url).then(async e=>{e.seedAll(),A({stage:"main",tab:"home"}),jt(),t&&(t==="decider"&&(await tt(async()=>{const{openDecider:a}=await import("./decider-DgFBvqPC.js");return{openDecider:a}},[],import.meta.url)).openDecider(),t==="report"&&(await tt(async()=>{const{openReport:a}=await import("./report-C4EiO7lr.js");return{openReport:a}},__vite__mapDeps([0,1]),import.meta.url)).openReport(),t==="card"&&await(await tt(async()=>{const{openShareCard:a}=await import("./shareCard-CD6pm9q5.js");return{openShareCard:a}},[],import.meta.url)).openShareCard())})}setTimeout(()=>{const t=p("#boot");t?.classList.add("boot--out"),setTimeout(()=>t?.remove(),520)},560);na().then(t=>{if(!t.configured)return;const e=_();A({settings:{...e.settings,configured:!0,assistantName:t.assistantName||e.settings.assistantName}}),jt()});export{me as D,bt as M,ct as a,Ft as b,O as c,$e as d,b as e,ve as f,_ as g,$t as h,g as i,Me as j,p as q,Ht as r,S as t,ft as u};
