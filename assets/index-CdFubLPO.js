const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./report-C8V-0cmo.js","./shareCard-Ca3i4akJ.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const l of i.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&n(l)}).observe(document,{childList:!0,subtree:!0});function a(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(s){if(s.ep)return;s.ep=!0;const i=a(s);fetch(s.href,i)}})();const bn="modulepreload",yn=function(t,e){return new URL(t,e).href},oa={},ot=function(e,a,n){let s=Promise.resolve();if(a&&a.length>0){const l=document.getElementsByTagName("link"),r=document.querySelector("meta[property=csp-nonce]"),c=r?.nonce||r?.getAttribute("nonce");s=Promise.allSettled(a.map(o=>{if(o=yn(o,n),o in oa)return;oa[o]=!0;const d=o.endsWith(".css"),p=d?'[rel="stylesheet"]':"";if(!!n)for(let g=l.length-1;g>=0;g--){const f=l[g];if(f.href===o&&(!d||f.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${o}"]${p}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":bn,d||(m.as="script"),m.crossOrigin="",m.href=o,c&&m.setAttribute("nonce",c),document.head.appendChild(m),d)return new Promise((g,f)=>{m.addEventListener("load",g),m.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${o}`)))})}))}function i(l){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=l,window.dispatchEvent(r),!r.defaultPrevented)throw l}return s.then(l=>{for(const r of l||[])r.status==="rejected"&&i(r.reason);return e().catch(i)})},Ge="syj.state.v1";function L(t=new Date){const e=t.getFullYear(),a=String(t.getMonth()+1).padStart(2,"0"),n=String(t.getDate()).padStart(2,"0");return`${e}-${a}-${n}`}function ht(t="id"){return`${t}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}const pe=()=>({stage:"auth",tab:"home",account:null,consent:{legal:!1,health:!1,at:null,version:"2026.11"},profile:null,records:[],weights:[],quiz:null,chat:{date:L(),conversationId:"",ctxSig:"",msgs:[]},plan:null,planRegen:{date:L(),count:0},settings:{theme:"light",assistantName:"苗苗管家",configured:!1,apiBase:"",tour:null,coachDone:!1}});let Y=$n();function $n(){try{const t=localStorage.getItem(Ge);if(!t)return pe();const e=JSON.parse(t),a=pe(),n={...a,...e,settings:{...a.settings,...e.settings||{}}};n.chat.date!==L()&&(n.chat={date:L(),conversationId:"",msgs:[]});try{localStorage.getItem("syj.chatRev")!=="0.6.3"&&(n.chat={date:L(),conversationId:"",msgs:[]},localStorage.setItem("syj.chatRev","0.6.3"))}catch{}return n}catch{return pe()}}function _(){return Y}let Ae=null;function wt(){Ae&&window.clearTimeout(Ae),Ae=window.setTimeout(()=>{try{localStorage.setItem(Ge,JSON.stringify(Y))}catch{}},60)}function I(t){Y={...Y,...t},wt()}function kn(){Y=pe(),localStorage.removeItem(Ge),wt()}function xn(){return Y.profile}function _n(t){Y.profile=t,wt()}function Jt(t=L()){return Y.records.filter(e=>e.date===t)}function $e(t){Y.records=[...Y.records,t],wt()}function Ra(t){Y.records=Y.records.filter(e=>e.id!==t),wt()}function wn(t){Y.records=Y.records.map(e=>e.id===t.id?t:e),wt()}function Te(t){Y.chat.msgs=[...Y.chat.msgs,t],wt()}function De(t,e){Y.chat.msgs=Y.chat.msgs.map(a=>a.id===t?{...a,...e}:a),wt()}function Mn(){Y.chat={date:L(),conversationId:"",msgs:[]},wt()}const A=(t,e="",a="none")=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="${a}" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${t}${e}</svg>`,da={home:()=>A('<path d="M3.6 11.2 12 3.9l8.4 7.3"/><path d="M5.9 10.2V19a1 1 0 0 0 1 1h3.9v-5.3h2.4V20h3.9a1 1 0 0 0 1-1V10.2"/>'),chat:()=>A('<path d="M4.4 6.1a2 2 0 0 1 2-2h11.2a2 2 0 0 1 2 2v7.4a2 2 0 0 1-2 2H9.6L5 19.1v-3.6H6.4a2 2 0 0 1-2-2z"/>'),plan:()=>A('<path d="M6 5.2h12a1.4 1.4 0 0 1 1.4 1.4v13a1.4 1.4 0 0 1-1.4 1.4H6a1.4 1.4 0 0 1-1.4-1.4V6.6A1.4 1.4 0 0 1 6 5.2z"/><path d="M8.6 3.4h6.8a.8.8 0 0 1 .8.8v2.2H7.8V4.2a.8.8 0 0 1 .8-.8z"/><path d="M8.6 11.4h6.8M8.6 15.2h4.4"/>'),trend:()=>A('<path d="M3.4 17.6 9 11.9l4 3.3 7.6-7.9"/><path d="M15.8 7.3h4.8v4.8"/>'),user:()=>A('<circle cx="12" cy="8.2" r="4"/><path d="M4.6 20.2a7.6 7.6 0 0 1 14.8 0"/>'),plus:()=>A('<path d="M12 5.4v13.2M5.4 12h13.2" stroke-width="2"/>'),camera:()=>A('<path d="M4.4 8.6a1.6 1.6 0 0 1 1.6-1.6h1.9l1.3-2.1h5.6l1.3 2.1h1.9a1.6 1.6 0 0 1 1.6 1.6v9a1.6 1.6 0 0 1-1.6 1.6H6a1.6 1.6 0 0 1-1.6-1.6z"/><circle cx="12" cy="13" r="3.6"/>'),mic:()=>A('<rect x="9.1" y="3.2" width="5.8" height="10.6" rx="2.9"/><path d="M5.4 11.4a6.6 6.6 0 0 0 13.2 0"/><path d="M12 18v3"/>'),search:()=>A('<circle cx="10.8" cy="10.8" r="6.2"/><path d="M15.4 15.4 20.6 20.6"/>'),edit:()=>A('<path d="M4.6 19.4h3.9l9.5-9.5a2.3 2.3 0 0 0-3.3-3.3l-9.5 9.5z"/><path d="M14.1 6.9l3.3 3.3"/>'),trash:()=>A('<path d="M4.8 6.9h14.4"/><path d="M7.4 6.9 8 19.2a1.4 1.4 0 0 0 1.4 1.3h5.2a1.4 1.4 0 0 0 1.4-1.3l.6-12.3"/><path d="M9.4 6.9V4.6a1 1 0 0 1 1-1h3.2a1 1 0 0 1 1 1v2.3"/>'),check:()=>A('<path d="M4.8 12.6 9.4 17.2 19.2 7.4" stroke-width="2"/>'),close:()=>A('<path d="M6.2 6.2 17.8 17.8M17.8 6.2 6.2 17.8" stroke-width="2"/>'),back:()=>A('<path d="M14.6 5.6 8.2 12l6.4 6.4"/>'),down:()=>A('<path d="M5.6 9.4 12 15.8l6.4-6.4"/>'),up:()=>A('<path d="M5.6 15.2 12 8.8l6.4 6.4"/>'),fire:()=>A('<path d="M12 3.2c1 3 4.6 4.8 4.6 8.8a4.6 4.6 0 0 1-9.2 0c0-2.3 1.7-4 2.6-5.6.3 1.2.6 2.1 1.9 3.6z"/>'),drumstick:()=>A('<circle cx="8.4" cy="15.6" r="4.2"/><path d="M11.5 12.5 19.6 4.4"/><path d="M16.6 7.4 19.6 4.4"/>'),droplet:()=>A('<path d="M12 3.4c3.2 4.4 5.4 6.6 5.4 9.6a5.4 5.4 0 0 1-10.8 0c0-3 2.2-5.2 5.4-9.6z"/>'),wheat:()=>A('<path d="M12 20.4V8.6"/><path d="M12 11.4 8.6 8v-3l3.4 3.4"/><path d="M12 11.4 15.4 8v-3L12 8.4"/><path d="M12 15.6 8.6 12.2v-3L12 12.6"/><path d="M12 15.6 15.4 12.2v-3L12 12.6"/>'),leaf:()=>A('<path d="M19 4.4c-9.6-.6-14.6 4-14.6 9.6a5 5 0 0 0 9.8 1.6c2-4.4 4.4-6.6 4.8-11.2z"/><path d="M11.2 12.8 4.6 19.4"/>'),sunrise:()=>A('<path d="M3.4 19h17.2"/><path d="M6.4 15.6a5.6 5.6 0 0 1 11.2 0"/><path d="M12 3.4v2.2M5.2 6.6l1.6 1.6M18.8 6.6l-1.6 1.6"/>'),sun:()=>A('<circle cx="12" cy="12" r="4.4"/><path d="M12 3.4v2.4M12 18.2v2.4M3.4 12h2.4M18.2 12h2.4M5.9 5.9l1.7 1.7M16.4 16.4l1.7 1.7M18.1 5.9l-1.7 1.7M7.6 16.4l-1.7 1.7"/>'),sunset:()=>A('<path d="M3.4 19h17.2"/><path d="M6.4 15.6a5.6 5.6 0 0 1 11.2 0"/><path d="M12 8.2V3.4M9.2 6.2 12 3.4l2.8 2.8"/>'),cookie:()=>A('<circle cx="12" cy="12" r="8.2"/><circle cx="9.2" cy="10" r="1"/><circle cx="14.4" cy="10.6" r="1"/><circle cx="11" cy="14.8" r="1"/>'),bell:()=>A('<path d="M17.6 15.6V10a5.6 5.6 0 0 0-11.2 0v5.6L4.6 17.6h14.8z"/><path d="M9.8 17.6a2.2 2.2 0 0 0 4.4 0"/>'),shield:()=>A('<path d="M12 3.6 4.8 6.6v6.2c0 4.2 3.4 6.4 7.2 7.6 3.8-1.2 7.2-3.4 7.2-7.6V6.6z"/><path d="M8.8 12.2 11.4 15l4-5"/>'),download:()=>A('<path d="M12 4.2v10.8"/><path d="M8 11.6 12 15.6l4-4"/><path d="M4.8 18.6h14.4"/>'),refresh:()=>A('<path d="M20 8.4V4.6M20 4.6h-3.8"/><path d="M18.4 14.6a6.6 6.6 0 0 1-11.8 2.4"/><path d="M4 15.6v3.8M4 19.4h3.8"/><path d="M5.6 9.4a6.6 6.6 0 0 1 11.8-2.4"/>'),scale:()=>A('<rect x="3.6" y="4.6" width="16.8" height="14.8" rx="3"/><path d="M8 8.4h8"/><circle cx="12" cy="13.4" r="2.6"/>'),settings:()=>A('<circle cx="12" cy="12" r="3.2"/><path d="M12 3.4v2.2M12 18.4v2.2M3.4 12h2.2M18.4 12h2.2M6.3 6.3l1.6 1.6M16.1 16.1l1.6 1.6M17.7 6.3l-1.6 1.6M7.9 16.1l-1.6 1.6"/>'),help:()=>A('<circle cx="12" cy="12" r="8.4"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.2 2.4c-.8.3-.8 1-.8 1.8"/><circle cx="12" cy="16.8" r=".9"/>'),file:()=>A('<path d="M13.6 3.6H6.6a1.6 1.6 0 0 0-1.6 1.6v13.6a1.6 1.6 0 0 0 1.6 1.6h10.8a1.6 1.6 0 0 0 1.6-1.6V8.4z"/><path d="M13.6 3.6v4.8h4.8"/><path d="M8.4 13h7.2M8.4 16.4h4.8"/>'),moon:()=>A('<path d="M20 14.6a8.6 8.6 0 0 1-10.6-10.6 8.6 8.6 0 0 0 10.6 10.6z"/>'),info:()=>A('<circle cx="12" cy="12" r="8.4"/><path d="M12 11v5.6"/><circle cx="12" cy="7.7" r=".9"/>'),alert:()=>A('<path d="M12 3.6 20.4 19H3.6z"/><path d="M12 9.4v4.6"/><circle cx="12" cy="16.6" r=".9"/>'),send:()=>A('<path d="M20.4 3.8 3.6 10.4l6.6 2.8 2.8 6.6z"/><path d="M20.4 3.8 10.2 13.2"/>'),sparkles:()=>A('<path d="M12 3.4 13.6 8.4 18.6 10 13.6 11.6 12 16.6 10.4 11.6 5.4 10 10.4 8.4z"/><path d="M18.4 15.2l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8"/>'),calendar:()=>A('<rect x="3.8" y="5.4" width="16.4" height="14.8" rx="2.4"/><path d="M3.8 10h16.4M8 3.4v3.4M16 3.4v3.4"/>'),scaleDown:()=>A('<path d="M4.6 7.4h14.8M4.6 16.6h9.6"/><path d="M15.4 18.4 19.4 14l4 4.4" stroke-width="0"/>')};function y(t,e=24,a=""){return(da[t]||da.info)().replace("<svg ",`<svg class="ic ${a}" aria-hidden="true" width="${e}" height="${e}" `)}const h=(t,e)=>(e||document).querySelector(t),R=(t,e)=>Array.from((e||document).querySelectorAll(t));function D(t){return t.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function Nt(){return h(".phone")||document.body}function Sn(t){const e=t.size??132,a=t.stroke??12,n=(e-a)/2,s=2*Math.PI*n,i=Math.max(0,Math.min(100,t.percent)),l=s*(1-i/100);return`<div class="ring-wrap" style="width:${e}px;height:${e}px">
    <svg class="ring-svg" width="${e}" height="${e}" viewBox="0 0 ${e} ${e}">
      <circle cx="${e/2}" cy="${e/2}" r="${n}" fill="none" stroke="${t.track||"var(--c-surface-2)"}" stroke-width="${a}"/>
      <circle class="ring-fg" cx="${e/2}" cy="${e/2}" r="${n}" fill="none" stroke="${t.color||"var(--c-primary)"}"
        stroke-width="${a}" stroke-linecap="round" stroke-dasharray="${s}" stroke-dashoffset="${l}"
        data-target="${l}" data-circ="${s}"/>
    </svg>
    <div class="ring-center">${t.center||""}${t.label?`<div class="ring-label">${t.label}</div>`:""}</div>
  </div>`}function za(t=document){R(".ring-fg",t).forEach(e=>{const a=Number(e.dataset.target||0),n=Number(e.dataset.circ||0);e.style.strokeDashoffset=String(n),requestAnimationFrame(()=>{e.style.transition="stroke-dashoffset .7s cubic-bezier(.22,.8,.3,1)",e.style.strokeDashoffset=String(a)})})}function En(t,e,a,n=650,s=0){const i=performance.now(),l=r=>{const c=Math.min(1,(r-i)/n),o=1-Math.pow(1-c,3);t.textContent=(e+(a-e)*o).toFixed(s),c<1&&requestAnimationFrame(l)};requestAnimationFrame(l)}let ut=null,Tt=null;function st(){if(!ut)return;const t=ut,e=Tt;t.classList.remove("sheet--in"),e?.classList.remove("mask--in"),setTimeout(()=>{t.remove(),e?.remove()},280),ut=null,Tt=null}function ke(t,e){st(),Tt=document.createElement("div"),Tt.className="mask",Tt.addEventListener("click",st),ut=document.createElement("div"),ut.className="sheet",ut.innerHTML=`<div class="sheet__handle"></div>${t}`,Nt().append(Tt,ut),ut.offsetHeight,requestAnimationFrame(()=>{Tt?.classList.add("mask--in"),ut?.classList.add("sheet--in")});const a=h(".sheet__body",ut);a&&e&&e(a)}function Rt(t){return new Promise(e=>{const a=document.createElement("div");a.className="mask";const n=document.createElement("div");n.className="dialog",n.innerHTML=`
      <div class="dialog__title">${D(t.title)}</div>
      <div class="dialog__body">${t.body}</div>
      ${t.input?`<div class="field" style="margin-bottom:14px">
               <input class="input dialog__input" placeholder="${D(t.input.placeholder)}" />
               ${t.input.hint?`<div class="tiny">${D(t.input.hint)}</div>`:""}
             </div>`:""}
      <div class="dialog__actions">
        ${t.actions.map(i=>`<button class="btn ${i.primary?"btn--primary":""} ${i.danger?"btn--danger":""}" data-v="${D(i.value)}">${D(i.label)}</button>`).join("")}
      </div>`,Nt().append(a,n),n.offsetHeight,requestAnimationFrame(()=>{a.classList.add("mask--in"),n.classList.add("dialog--in")});const s=(i,l)=>{n.classList.remove("dialog--in"),a.classList.remove("mask--in"),setTimeout(()=>{n.remove(),a.remove()},240),e({value:i,inputValue:l})};if(R("button[data-v]",n).forEach(i=>i.addEventListener("click",()=>{const l=h(".dialog__input",n);s(i.dataset.v||"",l?.value??"")})),a.addEventListener("click",()=>{const i=t.actions.find(l=>l.value==="cancel")||t.actions[t.actions.length-1];s(i.value,"")}),t.input?.requireExact){const i=h(".dialog__input",n),l=R("button[data-v]",n),r=l.find(o=>o.classList.contains("btn--danger"))||l[l.length-1],c=()=>{r.disabled=(i?.value.trim()??"")!==t.input.requireExact};c(),i?.addEventListener("input",c)}setTimeout(()=>h(".dialog__input",n)?.focus(),260)})}async function Qe(t,e,a){const n=await Rt({title:t,body:e,input:{placeholder:`请输入「${a}」以确认`,hint:"此操作不可撤销，请谨慎确认",requireExact:a},actions:[{label:"取消",value:"cancel"},{label:"确认",value:"ok",danger:!0}]});return n.value==="ok"&&n.inputValue.trim()===a}let Ut=null;function O(t,e={}){Ut&&Ut.remove();const a=document.createElement("div");a.className="toast",a.innerHTML=`<span>${D(t)}</span>${e.actionLabel?`<button class="toast__action">${D(e.actionLabel)}</button>`:""}`,Nt().append(a),a.offsetHeight,requestAnimationFrame(()=>a.classList.add("toast--in")),Ut=a;const n=()=>{a.classList.remove("toast--in"),setTimeout(()=>a.remove(),260),Ut===a&&(Ut=null)};h(".toast__action",a)?.addEventListener("click",()=>{e.onAction?.(),n()}),setTimeout(n,e.duration??(e.actionLabel?5e3:2200))}function Ln(t,e){let a=0;const n=document.createElement("div");n.className="coach",Nt().append(n);const s=()=>{const l=t[a];if(!l)return i();const c=h(l.selector)?.getBoundingClientRect(),o=Nt().getBoundingClientRect(),d=c?c.top-o.top:o.height/2,p=c?c.left-o.left:40,u=c?c.width:o.width-80,m=c?c.height:80,g=d+m+14>o.height-200?Math.max(16,d-190):d+m+14;n.innerHTML=`
      <div class="coach__hole" style="top:${d-6}px;left:${p-6}px;width:${u+12}px;height:${m+12}px"></div>
      <div class="coach__card" style="top:${g}px">
        <img src="${l.mascot||"./assets/mascot-hero.webp"}" width="46" height="46" style="object-fit:contain;mix-blend-mode:multiply" alt="">
        <div class="coach__text"><strong>${D(l.title)}</strong><br>${D(l.text)}</div>
        <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end">
          <div class="tiny">${a+1}/${t.length}</div>
          <button class="btn btn--primary btn--sm" data-next>${a===t.length-1?"开始使用":"下一步"}</button>
          <button class="btn btn--sm" data-skip style="min-height:28px;padding:4px 8px">跳过</button>
        </div>
      </div>`,h("[data-next]",n)?.addEventListener("click",()=>{a+=1,a>=t.length?i():s()}),h("[data-skip]",n)?.addEventListener("click",i)},i=()=>{n.remove(),e()};s()}function me(){return`<span class="badge badge--aigc">${y("sparkles",11)} AI 生成</span>`}function Fa(){return'<span class="badge badge--estimate">估算</span>'}const k={render:()=>{},goTab:t=>{},openRecord:t=>{},openPlanOptions:()=>{},selfCheck:()=>{}},Xt="2026.11",Ze=`
<h2>食养记隐私政策</h2>
<p class="tiny">版本 ${Xt}｜生效日期 2026 年 11 月 21 日</p>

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
`,Xe=`
<h2>食养记用户协议</h2>
<p class="tiny">版本 ${Xt}｜生效日期 2026 年 11 月 21 日</p>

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
`;let St="phone";function jn(){return`<div class="page page-enter" style="display:flex;flex-direction:column;min-height:100%;justify-content:center;padding-bottom:60px">
    <div style="display:flex;flex-direction:column;align-items:center;gap:4px;margin-bottom:26px">
      <img src="./assets/mascot-hero.webp" class="mascot mascot--float" width="128" height="128" alt="苗苗" style="object-fit:contain">
      <div class="h1" style="letter-spacing:3px">食养记</div>
      <div class="tiny">会聊天的减脂食养管家</div>
    </div>

    <div class="card" style="padding:18px">
      <div class="seg" style="margin-bottom:16px">
        <div class="seg__item ${St==="phone"?"seg__item--on":""}" data-mode="phone">手机号</div>
        <div class="seg__item ${St==="email"?"seg__item--on":""}" data-mode="email">邮箱</div>
      </div>

      <div class="field" style="margin-bottom:12px">
        <div class="field__label">${St==="phone"?"手机号":"邮箱"}</div>
        <input class="input" id="acct" type="text" inputmode="${St==="phone"?"numeric":"email"}"
          placeholder="${St==="phone"?"输入手机号":"输入邮箱地址"}">
      </div>

      <div class="field" style="margin-bottom:18px">
        <div class="field__label">验证码</div>
        <div class="hrow" style="gap:8px">
          <input class="input" id="code" inputmode="numeric" maxlength="6" placeholder="6 位验证码" style="flex:1">
          <button class="btn btn--line" id="sendCode" style="min-width:104px">获取验证码</button>
        </div>
        <div class="tiny" id="codeHint"></div>
      </div>

      <button class="btn btn--primary btn--block" id="doLogin" style="height:48px;font-size:16px">${y("check",18)} 登录 / 注册</button>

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
  </div>`}function An(t){R("[data-mode]",t).forEach(n=>n.addEventListener("click",()=>{St=n.dataset.mode,k.render()}));let e=0,a=0;h("#sendCode",t)?.addEventListener("click",()=>{const n=h("#sendCode",t);if(!n||e>0)return;if(!h("#acct",t)?.value.trim()){O(St==="phone"?"先填一个手机号":"先填一个邮箱");return}e=60;const i=h("#codeHint",t);i&&(i.textContent='演示环境：验证码已"发送"，随便填 6 位数字即可'),n.disabled=!0;const l=()=>{n.textContent=`${e}s 后重发`,e-=1,e<0&&(window.clearInterval(a),n.disabled=!1,n.textContent="获取验证码")};l(),a=window.setInterval(l,1e3)}),h("#doLogin",t)?.addEventListener("click",()=>{const n=h("#acct",t)?.value.trim()||(St==="phone"?"13800000000":"demo@shiyangji.app");if((h("#code",t)?.value.trim()||"123456").length!==6){O("验证码填 6 位数字");return}Tn(n)}),h("#demoLogin",t)?.addEventListener("click",()=>{I({stage:"main",tab:"home",account:{email:"demo@shiyangji.app",phone:""}}),ot(()=>Promise.resolve().then(()=>gn),void 0,import.meta.url).then(n=>n.seedAll())}),R("[data-legal]",t).forEach(n=>n.addEventListener("click",s=>{s.preventDefault();const i=n.dataset.legal;ot(()=>Promise.resolve().then(()=>Nn),void 0,import.meta.url).then(l=>l.openLegal(i==="terms"?Xe:Ze,i==="terms"?"用户协议":"隐私政策"))}))}function Tn(t){const e=/^\d/.test(t),a=_();if(I({stage:"main",account:a.account||{email:e?"":t,phone:e?t:""}}),!a.profile){ot(()=>Promise.resolve().then(()=>Ba),void 0,import.meta.url).then(n=>{n.onboardStart(!0),k.render()});return}O("欢迎回来"),k.render()}const ta=[{value:1.2,label:"久坐",desc:"办公室为主，几乎不运动"},{value:1.375,label:"轻度",desc:"每周 1-3 次轻运动"},{value:1.55,label:"中等",desc:"每周 3-5 次运动"},{value:1.725,label:"高强度",desc:"每周 6-7 次训练"}],_t=[{key:"breakfast",label:"早餐",icon:"sunrise",ratio:.3},{key:"lunch",label:"午餐",icon:"sun",ratio:.4},{key:"dinner",label:"晚餐",icon:"sunset",ratio:.3},{key:"snack",label:"加餐",icon:"cookie",ratio:.1}];function ne(t){return new Date().getFullYear()-t.birthYear}function Ca(t){const e=ne(t),a=10*t.weight+6.25*t.height-5*e;return Math.round(t.sex==="male"?a+5:a-161)}function Dn(t){return Math.round(Ca(t)*t.activity)}function On(t){return t.sex==="male"?1500:1200}function pt(t){const e=Ca(t),a=Dn(t),n=On(t),s=t.goal==="lose"?Math.min(500,Math.round(a*.2)):0,i=a-s,l=Math.max(i,n),r=a-l,c=Math.round(t.weight*1.2),o=Math.round(t.weight*1.6),d=Math.round(t.weight*1.4),p=Math.round(l*.25/9),u=Math.round(l*.2/9),m=Math.round(l*.3/9),g=Math.max(0,Math.round((l-d*4-p*9)/4)),f=Math.round(t.weight*35),v=+(t.weight/Math.pow(t.height/100,2)).toFixed(1),$=Math.max(0,t.weight-t.targetWeight),S=r>0&&$>0?Math.max(1,Math.round($*7700/(r*7))):0;return{bmr:e,tdee:a,budget:Math.round(l),deficit:Math.round(r),protein:d,proteinLow:c,proteinHigh:o,fat:p,fatLow:u,fatHigh:m,carb:g,water:f,bmi:v,weeks:S,clamped:i<n}}function In(t){return t<18.5?{text:"偏瘦",tone:"warn"}:t<24?{text:"正常区间",tone:"ok"}:t<28?{text:"偏高",tone:"warn"}:{text:"较高",tone:"bad"}}function Kt(t){return t.reduce((e,a)=>({kcal:e.kcal+a.totalKcal,protein:e.protein+a.protein,fat:e.fat+a.fat,carb:e.carb+a.carb}),{kcal:0,protein:0,fat:0,carb:0})}function Pa(t,e=7){const a=[],n=new Date;for(let i=e-1;i>=0;i--){const l=new Date(n);l.setDate(n.getDate()-i);const r=`${l.getFullYear()}-${String(l.getMonth()+1).padStart(2,"0")}-${String(l.getDate()).padStart(2,"0")}`;a.push({date:r,on:t.some(c=>c.date===r)})}const s=a.filter(i=>i.on).length;return{list:a,rate:Math.round(s/e*100)}}function xe(t){const e=new Date;e.setDate(e.getDate()-13);const a=`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`,n=t.filter(i=>i.time==="morning"&&i.date>=a).sort((i,l)=>i.date.localeCompare(l.date));if(n.length<8)return!1;const s=n.map(i=>i.value);return Math.max(...s)-Math.min(...s)<.3}function pa(t=new Date){const e=t.getHours();return e<5?"夜深了":e<11?"早上好":e<14?"中午好":e<18?"下午好":e<23?"晚上好":"夜深了"}function ge(t,e){h(".legal-page")?.remove();const n=document.createElement("div");n.className="legal-page",n.style.cssText="position:absolute;inset:0;z-index:44;background:var(--c-bg);overflow-y:auto;animation:push-in .3s cubic-bezier(.22,.8,.3,1) both",n.innerHTML=`
    <div class="hdr" style="position:sticky;top:0;background:var(--c-bg);z-index:2;border-bottom:1px solid var(--c-border)">
      <button class="btn btn--icon btn--ghost" data-close>‹</button>
      <div class="hdr__title" style="font-size:16px">${e}</div>
      <div class="spacer"></div>
      <span class="tiny">版本 2026.11</span>
    </div>
    <div class="legal">${t}</div>`,Nt().append(n),h("[data-close]",n)?.addEventListener("click",()=>n.remove())}const Nn=Object.freeze(Object.defineProperty({__proto__:null,openLegal:ge},Symbol.toStringTag,{value:"Module"}));let Q=0,se=!1,xt=!1,j={},yt="";function Wa(){return se}const Rn=["香菜","海鲜","花生","牛奶","鸡蛋","麸质","坚果","牛羊","辛辣","酒"];function te(t,e={}){se=!0,xt=!!e.edit;const a=_();j=t?{sex:"female",birthYear:1998,height:162,weight:62,activity:1.375,goal:"lose",targetWeight:56,targetWeeks:16,allergens:[]}:{...a.profile,allergens:[...a.profile?.allergens||[]]},Q=t&&!xt?0:e.from??1,yt=""}const zn=6;function Ft(t,e,a){return`<div style="padding:4px 16px 2px">
    <div class="progress"><div class="progress__fill" style="width:${a/zn*100}%"></div></div>
    <div class="h1" style="font-size:24px;margin-top:18px;line-height:1.3">${t}</div>
    <p class="p" style="margin-top:8px">${e}</p>
  </div>`}function Ct(t,e=!1,a=""){return`<div style="padding:20px 16px calc(20px + env(safe-area-inset-bottom))">
    ${a}
    <button class="btn btn--primary btn--block" id="next" style="height:50px;font-size:16px" ${e?"disabled":""}>${t}</button>
    ${Q>1?'<button class="btn btn--block" id="back" style="margin-top:10px">上一步</button>':""}
    ${xt&&Q===1?'<button class="btn btn--ghost btn--block" id="cancelOnboard" style="margin-top:10px">不改了，返回</button>':""}
  </div>`}function qa(){const t=Q;if(t===0)return Fn();if(t===6){const a=j,n=pt(a),s=In(n.bmi);return`<div class="page page-enter">
      ${Ft(xt?"这是更新后的每日预算":"这是你的每日预算","按 Mifflin-St Jeor 公式估算，后续体重变化可以重算。",6)}
      <div style="padding:16px" class="stagger">
        <div class="card">
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center">
            <div><div class="mono" style="font-size:22px;font-weight:700" id="vBmr">${n.bmr}</div><div class="tiny">基础代谢</div></div>
            <div><div class="mono" style="font-size:22px;font-weight:700">${n.tdee}</div><div class="tiny">日常消耗</div></div>
            <div><div class="mono" style="font-size:22px;font-weight:700;color:var(--c-primary-deep)">${n.budget}</div><div class="tiny">建议摄入</div></div>
          </div>
          <div style="height:1px;background:var(--c-border);margin:14px 0"></div>
          <div class="stack stack--sm">
            <div class="hrow"><span class="tiny" style="width:64px">蛋白质</span><span class="mono" style="font-weight:700">${n.proteinLow}-${n.proteinHigh}g</span><span class="spacer"></span><span class="tiny">每公斤 1.2-1.6g</span></div>
            <div class="hrow"><span class="tiny" style="width:64px">脂肪</span><span class="mono" style="font-weight:700">${n.fatLow}-${n.fatHigh}g</span><span class="spacer"></span><span class="tiny">占总热量 20-30%</span></div>
            <div class="hrow"><span class="tiny" style="width:64px">碳水</span><span class="mono" style="font-weight:700">${n.carb}g</span><span class="spacer"></span><span class="tiny">剩下的热量</span></div>
            <div class="hrow"><span class="tiny" style="width:64px">饮水</span><span class="mono" style="font-weight:700">${n.water}ml</span><span class="spacer"></span><span class="tiny">每公斤 35ml</span></div>
          </div>
        </div>

        <div class="card card--soft" style="margin-top:12px">
          <div class="hrow"><span class="tiny">BMI</span><span class="mono" style="font-weight:700">${n.bmi}</span><span class="tiny">${s.text}</span></div>
          <div class="tiny" style="margin-top:6px">${n.weeks?`按当前每日预算缺口估算约 ${n.weeks} 周达到目标体重；你设定的周期是 ${a.targetWeeks||16} 周。`:"当前为维持模式，预算按日常消耗给出。"}</div>
        </div>

        ${n.clamped?'<div class="disclaimer" style="margin-top:12px">按公式算出的摄入低于安全下限（女 1200 / 男 1500 kcal），已自动抬到下限。低于这个值不建议长期执行。</div>':""}

        <p class="p" style="margin-top:14px;font-size:12px">所有数字均为估算，会随体重与活动量变化。孕产期、未满 18 周岁或有明确疾病者，请先咨询医生。</p>
      </div>
      ${Ct(xt?"保存修改":"开始使用",!1,xt?"":'<button class="btn btn--ghost btn--block" id="toQuiz" style="margin-bottom:10px">顺手做个 10 题体质测评（约 1 分钟）</button>')}
    </div>`}if(t===1){const a=j.birthYear||1998,n=[2004,2e3,1996,1992,1988];return`<div class="page page-enter">
      ${Ft("先认识一下你","性别与年龄会影响基础代谢的计算。",1)}
      <div style="padding:16px" class="stack">
        <div class="card">
          <div class="field__label" style="margin-bottom:10px">性别</div>
          <div class="seg">
            <div class="seg__item ${j.sex==="female"?"seg__item--on":""}" data-sex="female">女</div>
            <div class="seg__item ${j.sex==="male"?"seg__item--on":""}" data-sex="male">男</div>
          </div>
        </div>
        <div class="card">
          <div class="field__label" style="margin-bottom:10px">出生年份</div>
          <div class="hrow" style="gap:8px">
            <input class="input mono" id="birth" inputmode="numeric" value="${a}" style="flex:1;font-size:18px">
            <span class="tiny">年</span>
          </div>
          <div class="chips" style="margin-top:10px">
            ${n.map(s=>`<div class="chip ${a===s?"chip--on":""}" data-year="${s}">${s}</div>`).join("")}
          </div>
        </div>
      </div>
      ${Ct("下一步")}
    </div>`}if(t===2)return`<div class="page page-enter">
      ${Ft("身高与体重","体重是预算的基准，先填现在的，之后可以随时改。",2)}
      <div style="padding:16px" class="stack">
        <div class="card">
          <div class="field__label" style="margin-bottom:8px">身高（cm）</div>
          <input class="input mono" id="height" inputmode="decimal" value="${j.height}" style="font-size:22px;text-align:center">
        </div>
        <div class="card">
          <div class="field__label" style="margin-bottom:8px">体重（kg）</div>
          <input class="input mono" id="weight" inputmode="decimal" value="${j.weight}" style="font-size:22px;text-align:center">
        </div>
        ${yt?`<div class="disclaimer">${D(yt)}</div>`:""}
      </div>
      ${Ct("下一步")}
    </div>`;if(t===3)return`<div class="page page-enter">
      ${Ft("平时活动量","选最接近的一种就好，宁可保守一点。",3)}
      <div style="padding:16px" class="stack stack--sm">
        ${ta.map(a=>`<div class="opt ${j.activity===a.value?"opt--on":""}" data-act="${a.value}">
            <div class="opt__main"><div class="opt__title">${a.label}</div><div class="opt__desc">${a.desc}</div></div>
            ${j.activity===a.value?`<span style="color:var(--c-primary)">${y("check",20)}</span>`:""}
          </div>`).join("")}
      </div>
      ${Ct("下一步")}
    </div>`;if(t===4){const a=j.targetWeeks||16,n=Math.max(0,(j.weight||62)-(j.targetWeight||56)),s=a>0?n/a:0,i=s>1;return`<div class="page page-enter">
      ${Ft("想减到多少","把目标设成能长期做到的速度，比设一个遥远的数字更有用。",4)}
      <div style="padding:16px" class="stack">
        <div class="card">
          <div class="field__label" style="margin-bottom:8px">目标体重（kg）</div>
          <input class="input mono" id="target" inputmode="decimal" value="${j.targetWeight}" style="font-size:22px;text-align:center">
        </div>
        <div class="card">
          <div class="hrow"><span class="field__label">期望周期</span><span class="spacer"></span><span class="mono" style="font-weight:700">${a} 周</span></div>
          <input type="range" id="weeks" min="4" max="52" step="1" value="${a}" style="width:100%;margin-top:12px;accent-color:var(--c-primary)">
          <div class="tiny" style="margin-top:6px">每周约 ${s.toFixed(2)} kg</div>
          ${i?`<div class="disclaimer" style="margin-top:10px">每周超过 1kg 偏快，容易掉肌肉也难坚持。建议把周期拉长到 ${Math.ceil(n/.8)} 周以上。</div>`:""}
        </div>
      </div>
      ${Ct("下一步")}
    </div>`}const e=j.allergens||[];return`<div class="page page-enter">
    ${Ft("有什么忌口或过敏","这一步比热量更重要，选过的食材会在计划里避开。",5)}
    <div style="padding:16px">
      <div style="display:flex;flex-wrap:wrap;gap:8px">
        ${Rn.map(a=>`<div class="chip ${e.includes(a)?"chip--on":""}" data-all="${a}" style="height:40px">${a}</div>`).join("")}
      </div>
      <div class="field" style="margin-top:16px">
        <div class="field__label">其他（没有可以留空）</div>
        <input class="input" id="other" placeholder="例如：芒果、蘑菇">
      </div>
    </div>
    ${Ct("下一步")}
  </div>`}function Fn(){const t=_();return`<div class="page page-enter" style="padding-top:20px">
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
        <span class="check ${t.consent.legal?"check--on":""}" style="margin-top:2px">${y("check",14)}</span>
        <span style="flex:1;font-size:13px;line-height:1.6">我已阅读并同意
          <a href="#" data-legal="terms" style="color:var(--c-primary-deep)">《用户协议》</a>与
          <a href="#" data-legal="privacy" style="color:var(--c-primary-deep)">《隐私政策》</a>
        </span>
      </label>
      <div style="height:1px;background:var(--c-border);margin:12px 0"></div>
      <label class="hrow" style="align-items:flex-start;gap:10px;cursor:pointer" data-ck="health">
        <span class="check ${t.consent.health?"check--on":""}" style="margin-top:2px">${y("check",14)}</span>
        <span style="flex:1;font-size:13px;line-height:1.6">我同意食养记处理我的<b>健康与身体数据</b>，用于热量预算、体质适配与食养建议</span>
      </label>
    </div>

    <div style="padding:18px 16px calc(20px + env(safe-area-inset-bottom))">
      <button class="btn btn--primary btn--block" id="agree" style="height:50px;font-size:16px" ${t.consent.legal&&t.consent.health?"":"disabled"}>同意并继续</button>
      <button class="btn btn--block" id="browseOnly" style="margin-top:10px">暂不同意，仅浏览</button>
      <div class="tiny center" style="margin-top:12px">之后可以在「我的 → 隐私设置」里随时撤回</div>
    </div>
  </div>`}function Ha(t){const e=_();R("[data-ck]",t).forEach(n=>n.addEventListener("click",s=>{s.preventDefault();const i=n.dataset.ck;I({consent:{...e.consent,[i]:!e.consent[i],version:Xt}}),k.render()})),R("[data-legal]",t).forEach(n=>n.addEventListener("click",s=>{s.preventDefault();const i=n.dataset.legal;ge(i==="terms"?Xe:Ze,i==="terms"?"用户协议":"隐私政策")})),h("#agree",t)?.addEventListener("click",()=>{I({consent:{legal:!0,health:!0,at:new Date().toISOString(),version:Xt}}),Q=1,k.render()}),h("#browseOnly",t)?.addEventListener("click",()=>{se=!1,I({consent:{...e.consent,legal:!0,health:!1,at:new Date().toISOString(),version:Xt}}),I({stage:"main",tab:"home"}),O("已进入浏览模式，记录功能暂时不可用"),k.render()}),R("[data-sex]",t).forEach(n=>n.addEventListener("click",()=>{j.sex=n.dataset.sex,k.render()})),R("[data-year]",t).forEach(n=>n.addEventListener("click",()=>{j.birthYear=Number(n.dataset.year),k.render()})),R("[data-act]",t).forEach(n=>n.addEventListener("click",()=>{j.activity=Number(n.dataset.act),k.render()})),R("[data-all]",t).forEach(n=>n.addEventListener("click",()=>{const s=n.dataset.all,i=j.allergens||[];j.allergens=i.includes(s)?i.filter(l=>l!==s):[...i,s],k.render()}));const a=h("#weeks",t);if(a?.addEventListener("input",()=>{j.targetWeeks=Number(a.value);const n=a.parentElement?.querySelector(".mono");n&&(n.textContent=`${a.value} 周`)}),a?.addEventListener("change",()=>k.render()),h("#back",t)?.addEventListener("click",()=>{Q>1&&(ua(t),Q-=1,k.render())}),h("#cancelOnboard",t)?.addEventListener("click",()=>{se=!1,xt=!1,I({stage:"main",tab:"me"}),k.render()}),h("#next",t)?.addEventListener("click",()=>{if(Q===6){ma(!1);return}if(!ua(t)){k.render();return}Q+=1,k.render()}),h("#toQuiz",t)?.addEventListener("click",()=>ma(!0)),Q===6){const n=h("#vBmr",t);n&&En(n,0,Number(n.textContent||0),700)}}function ua(t){if(Q===1){const e=h("#birth",t);if(e&&(j.birthYear=Number(e.value)),!j.birthYear||j.birthYear<1940||j.birthYear>2012)return yt="出生年份填 1940-2012 之间",!1}if(Q===2){const e=h("#height",t),a=h("#weight",t);if(e&&(j.height=Number(e.value)),a&&(j.weight=Number(a.value)),!j.height||j.height<140||j.height>210)return yt="身高填 140-210cm 之间",!1;if(!j.weight||j.weight<35||j.weight>200)return yt="体重填 35-200kg 之间",!1;yt=""}if(Q===4){const e=h("#target",t),a=h("#weeks",t);if(e&&(j.targetWeight=Number(e.value)),a&&(j.targetWeeks=Number(a.value)),!j.targetWeight||j.weight&&j.targetWeight>=j.weight)return yt="目标体重需要小于当前体重",!1;yt=""}if(Q===5){const a=h("#other",t)?.value.trim();if(a){const n=j.allergens||[];n.includes(a)||(j.allergens=[...n,a])}}return!0}function ma(t){const e=j;e.constitutionTags=e.constitutionTags||[];const a=xt;se=!1,xt=!1,_n(e);const n=_();I({stage:"main",tab:a?"me":"home",weights:n.weights.length?n.weights:[{id:`w_${Date.now()}`,date:L(),value:e.weight,time:"morning",createdAt:new Date().toISOString()}],settings:{...n.settings,tour:n.settings.coachDone?null:0}}),O(a?"档案已更新，预算按新数据重算":"建档完成，今天的预算已经算好"),t?ot(()=>Promise.resolve().then(()=>$s),void 0,import.meta.url).then(s=>s.startQuiz()):k.render()}const Ba=Object.freeze(Object.defineProperty({__proto__:null,onboardActive:Wa,onboardHTML:qa,onboardMount:Ha,onboardStart:te},Symbol.toStringTag,{value:"Module"})),x=(t,e,a,n,s,i,l,r,c)=>({id:t,name:e,cat:a,portion:n,kcal:s,protein:i,fat:l,carb:r,tags:c}),ie=[x("rice","米饭","主食","1 小碗 150g",174,3.9,.4,38.8,["平和"]),x("mixedrice","杂粮饭","主食","1 小碗 150g",168,5,1,34.5,["痰湿","平和"]),x("mantou","全麦馒头","主食","1 个 100g",223,7.5,1.6,46,["平和"]),x("congee","白粥","主食","1 碗 250g",115,3,.5,25,["气虚"]),x("oat","燕麦片（干）","主食","40g",156,5.6,2.8,26.8,["痰湿","平和"]),x("bread","全麦面包","主食","2 片 60g",152,5.4,1.8,28.6,["平和"]),x("corn","水煮玉米","主食","1 根 150g",168,3.9,1.2,34.5,["痰湿"]),x("sweetpotato","蒸红薯","主食","1 个 150g",149,2.4,.3,35.7,["气虚"]),x("potato","蒸土豆","主食","1 个 150g",116,3,.3,25.5,[]),x("soba","荞麦面（熟）","主食","1 碗 200g",198,6.4,.9,41,["湿热"]),x("ricenoodle","米粉（熟）","主食","1 碗 200g",218,3.4,.4,49,[]),x("yam","蒸山药","主食","100g",57,1.9,.2,12.4,["气虚","阴虚"]),x("quinoa","藜麦（熟）","主食","1 碗 150g",180,6.6,2.9,31.5,["平和"]),x("egg","水煮蛋","蛋白","1 个 50g",72,6.3,4.8,.6,["平和"]),x("eggwhite","鸡蛋白","蛋白","2 个 70g",36,7.4,.2,.5,[]),x("chicken","香煎鸡胸肉","蛋白","100g",133,24.6,2.6,1,["平和"]),x("chickenleg","去皮鸡腿肉","蛋白","100g",146,18.5,6.4,.6,[]),x("bass","清蒸鲈鱼","蛋白","100g",105,18.6,3.4,0,["气虚"]),x("salmon","三文鱼","蛋白","100g",142,17.4,8.1,0,["血瘀"]),x("shrimp","白灼虾仁","蛋白","100g",87,16.8,1.2,1.5,["阳虚"]),x("beef","瘦牛肉（炒）","蛋白","100g",155,20.2,6.2,1.2,["气虚"]),x("pork","猪里脊","蛋白","100g",155,20.3,6.2,.7,[]),x("tofufirm","北豆腐","蛋白","100g",116,12.2,6.6,1.5,["阴虚"]),x("tofusilk","嫩豆腐","蛋白","100g",57,5.7,2.2,2,["阴虚","湿热"]),x("soymilk","无糖豆浆","乳品饮品","250ml",62,6,2.5,3,["阴虚"]),x("greekyogurt","无糖希腊酸奶","乳品饮品","100g",59,10,.4,3.6,["平和"]),x("milklow","低脂牛奶","乳品饮品","250ml",108,8.5,3,12,[]),x("tuna","水浸金枪鱼","蛋白","100g",116,25.5,.8,0,[]),x("broccoli","白灼西兰花","蔬菜","150g",54,4.2,.6,9,["平和","痰湿"]),x("greens","清炒时蔬","蔬菜","150g",90,2.5,5.5,6,["平和"]),x("cucumber","凉拌黄瓜","蔬菜","150g",35,1,.3,5,["湿热"]),x("tomatoegg","番茄炒蛋","蔬菜","150g",118,6.5,7.2,5,[]),x("spinach","蒜蓉菠菜","蔬菜","150g",78,3.3,4.5,5,["血瘀"]),x("wintermelon","冬瓜汤","蔬菜","200g",40,1.2,.5,6,["痰湿","湿热"]),x("babycabbage","上汤娃娃菜","蔬菜","200g",62,2.6,2.8,6,[]),x("choy","白灼菜心","蔬菜","150g",45,2.2,.5,6.5,["湿热"]),x("fungus","木耳炒山药","蔬菜","150g",92,2.4,4.2,12,["血瘀","气虚"]),x("mushroom","香菇青菜","蔬菜","150g",68,2.8,3.6,6,["气虚"]),x("kelp","海带汤","蔬菜","200g",36,1.6,.3,5.6,["痰湿"]),x("tomato","小番茄（生）","蔬菜","150g",27,1.4,.3,5.4,[]),x("salad","绿叶沙拉（无酱）","蔬菜","120g",30,1.8,.4,4.2,["湿热"]),x("apple","苹果","水果","1 个 180g",94,.3,.3,24,["平和"]),x("banana","香蕉","水果","1 根 120g",112,1.6,.3,26,[]),x("blueberry","蓝莓","水果","100g",57,.7,.3,14.5,["血瘀"]),x("orange","橙子","水果","1 个 150g",71,1.4,.2,17,[]),x("cherrytomato","圣女果","水果","100g",25,.9,.2,5.8,[]),x("kiwi","猕猴桃","水果","1 个 100g",61,1.1,.5,14.5,[]),x("watermelon","西瓜","水果","200g",60,1.2,.2,15,["湿热"]),x("misosoup","味噌汤","乳品饮品","200ml",45,3,1.5,5,[]),x("coffee","无糖黑咖啡","乳品饮品","250ml",5,.3,0,.6,[]),x("tea","无糖茶","乳品饮品","250ml",2,0,0,.4,[]),x("gingertea","姜枣茶","乳品饮品","250ml",60,.5,.2,14,["阳虚"]),x("barley","薏米冬瓜汤","乳品饮品","250g",48,1.8,.4,9,["痰湿","湿热"]),x("mungbean","绿豆薏米汤","乳品饮品","250g",110,3.5,1,22,["湿热"]),x("nuts","原味混合坚果","加餐","15g",90,2.6,7.8,2.2,[]),x("yogurtberry","希腊酸奶配蓝莓","加餐","150g",110,10.5,1.5,9,[]),x("eggtomato","水煮蛋配小番茄","加餐","100g",100,7,5,3,[]),x("proteinbar","蛋白棒","加餐","1 根 40g",150,15,5,12,[]),x("darkchoco","85% 黑巧克力","加餐","10g",60,1,5,3,["血瘀"])];function Cn(t,e=30){const a=t.trim();return a?ie.filter(n=>n.name.includes(a)||n.cat.includes(a)).slice(0,e):ie.slice(0,e)}function Pn(t){return ie.find(e=>e.id===t)}const Wn=["清炒","香煎","白灼","清蒸","蒜蓉","凉拌","水煮","上汤","干锅","烤","炒","煮","煎","蒸"],qn=[[/青菜|绿叶菜|小青菜/g,"时蔬"],[/鸡胸肉|鸡胸/g,"鸡胸"],[/鸡蛋|水煮蛋|煎蛋/g,"蛋"],[/糙米饭|杂粮米饭/g,"杂粮饭"],[/白米饭|大米饭/g,"米饭"],[/牛奶|鲜奶/g,"牛奶"],[/酸奶/g,"酸奶"],[/豆花|豆腐脑/g,"豆腐"]];function Hn(t){let e=t.replace(/（.*?）/g,"").replace(/\(.*?\)/g,"");return Wn.forEach(a=>{e=e.split(a).join("")}),e.replace(/(肉|块|片)$/g,"")}function ga(t){let e=t.replace(/（.*?）/g,"");return qn.forEach(([a,n])=>{e=e.replace(a,n)}),e}function Bn(t){const e=ga(t),a=[];for(const n of ie){const s=n.name.replace(/（.*?）/g,""),i=ga(Hn(n.name));i&&(e.includes(s)?a.push({food:n,score:100+s.length}):e.includes(i)&&a.push({food:n,score:i.length}))}return a.sort((n,s)=>s.score-n.score).filter((n,s,i)=>i.findIndex(l=>l.food.id===n.food.id)===s).map(n=>n.food)}const le=[{name:"燕麦牛奶杯",kcal:260,protein:12,fat:6,carb:38,tags:["平和","痰湿"],tier:1,meal:"breakfast",portion:"1 杯 300ml"},{name:"水煮蛋 + 全麦面包",kcal:224,protein:12,fat:5,carb:29,tags:["平和"],tier:1,meal:"breakfast",portion:"1 蛋 2 片"},{name:"山药小米粥",kcal:230,protein:6,fat:2,carb:46,tags:["气虚","阳虚"],tier:1,meal:"breakfast",portion:"1 碗 350g"},{name:"无糖豆浆 + 蒸红薯",kcal:211,protein:8,fat:3,carb:39,tags:["气虚","阴虚"],tier:1,meal:"breakfast",portion:"250ml + 150g"},{name:"牛油果鸡蛋吐司",kcal:320,protein:13,fat:14,carb:30,tags:["平和"],tier:2,meal:"breakfast",portion:"1 份"},{name:"希腊酸奶坚果碗",kcal:280,protein:16,fat:11,carb:22,tags:["痰湿","平和"],tier:2,meal:"breakfast",portion:"1 碗"},{name:"糙米鸡肉便当",kcal:520,protein:36,fat:12,carb:55,tags:["平和"],tier:2,meal:"main",portion:"1 份"},{name:"清蒸鲈鱼 + 杂粮饭 + 西兰花",kcal:470,protein:33,fat:8,carb:52,tags:["气虚","平和"],tier:2,meal:"main",portion:"1 份"},{name:"番茄牛腩 + 米饭 + 上汤娃娃菜",kcal:540,protein:30,fat:14,carb:60,tags:["气虚"],tier:2,meal:"main",portion:"1 份"},{name:"麻婆豆腐（少油）+ 杂粮饭",kcal:480,protein:22,fat:16,carb:55,tags:["阴虚","湿热"],tier:1,meal:"main",portion:"1 份"},{name:"冬瓜汆丸子 + 小碗米饭",kcal:420,protein:24,fat:12,carb:48,tags:["痰湿","湿热"],tier:1,meal:"main",portion:"1 份"},{name:"白灼虾仁 + 荞麦面 + 菜心",kcal:430,protein:28,fat:5,carb:62,tags:["阳虚","湿热"],tier:2,meal:"main",portion:"1 份"},{name:"香菇滑鸡 + 米饭 + 青菜",kcal:500,protein:30,fat:10,carb:58,tags:["气虚"],tier:1,meal:"main",portion:"1 份"},{name:"蒜香烤鸡翅（去皮）+ 藜麦沙拉",kcal:490,protein:32,fat:15,carb:46,tags:["平和"],tier:3,meal:"main",portion:"1 份"},{name:"三文鱼 + 藜麦 + 菠菜",kcal:520,protein:30,fat:18,carb:44,tags:["血瘀"],tier:3,meal:"main",portion:"1 份"},{name:"瘦肉炒木耳山药 + 米饭",kcal:470,protein:26,fat:10,carb:56,tags:["血瘀","气虚"],tier:2,meal:"main",portion:"1 份"},{name:"虾仁滑蛋 + 小碗米饭 + 西兰花",kcal:455,protein:31,fat:12,carb:48,tags:["平和","阳虚"],tier:2,meal:"main",portion:"1 份"},{name:"低脂牛奶 + 全麦面包",kcal:180,protein:8,fat:3,carb:28,tags:[],tier:1,meal:"snack",portion:"1 份"},{name:"小番茄 + 水煮蛋",kcal:100,protein:7,fat:5,carb:3,tags:[],tier:1,meal:"snack",portion:"1 份"},{name:"原味坚果 + 无糖茶",kcal:92,protein:3,fat:8,carb:2,tags:[],tier:2,meal:"snack",portion:"15g"},{name:"希腊酸奶",kcal:90,protein:10,fat:1,carb:6,tags:[],tier:2,meal:"snack",portion:"150g"}],ha={燕麦:{cat:"主食",qty:"1 袋 500g"},牛奶:{cat:"乳品",qty:"1 箱 1L"},鸡蛋:{cat:"肉蛋",qty:"10 个"},全麦面包:{cat:"主食",qty:"1 袋"},山药:{cat:"蔬菜",qty:"500g"},小米:{cat:"主食",qty:"1 袋 500g"},红薯:{cat:"蔬菜",qty:"4 个"},豆浆:{cat:"乳品",qty:"1L"},吐司:{cat:"主食",qty:"1 袋"},牛油果:{cat:"水果",qty:"2 个"},酸奶:{cat:"乳品",qty:"4 杯"},坚果:{cat:"调料",qty:"1 袋 200g"},鸡胸肉:{cat:"肉蛋",qty:"700g"},糙米:{cat:"主食",qty:"500g"},鲈鱼:{cat:"肉蛋",qty:"2 条"},杂粮米:{cat:"主食",qty:"500g"},西兰花:{cat:"蔬菜",qty:"3 颗"},牛腩:{cat:"肉蛋",qty:"500g"},娃娃菜:{cat:"蔬菜",qty:"2 颗"},豆腐:{cat:"蔬菜",qty:"2 盒"},冬瓜:{cat:"蔬菜",qty:"1 个"},虾仁:{cat:"肉蛋",qty:"400g"},荞麦面:{cat:"主食",qty:"2 袋"},菜心:{cat:"蔬菜",qty:"2 把"},香菇:{cat:"蔬菜",qty:"300g"},鸡翅:{cat:"肉蛋",qty:"8 个"},三文鱼:{cat:"肉蛋",qty:"300g"},藜麦:{cat:"主食",qty:"300g"},菠菜:{cat:"蔬菜",qty:"2 把"},木耳:{cat:"蔬菜",qty:"1 袋"},里脊肉:{cat:"肉蛋",qty:"400g"},小番茄:{cat:"蔬菜",qty:"1 盒"},茶:{cat:"调料",qty:"1 盒"}};function fa(t,e){return t[Math.floor(e()*t.length)%t.length]}function Jn(t){let e=t||1;return()=>(e=(e*9301+49297)%233280,e/233280)}const Kn={香菜:["香菜"],海鲜:["虾","鱼","鲈","蟹","贝","海带","海鲜"],花生:["花生"],牛奶:["牛奶","酸奶","奶酪","拿铁"],鸡蛋:["蛋"],麸质:["面包","吐司","馒头","面","饺","饼"],坚果:["坚果","花生","核桃","杏仁"],牛羊:["牛","羊"],辛辣:["辣","麻婆","麻辣"],酒:["酒","醉"]};function qt(t,e){return e.some(a=>{if(!a)return!1;const n=a.replace(/过敏/g,"");return(Kn[n]||[n]).some(i=>i&&t.includes(i))})}function _e(t,e){const a=pt(t),n=t.constitutionTags?.length?t.constitutionTags:[t.constitution||"平和"],s=Jn(Date.now()%1e5),i=m=>m.tier<=e.tier&&!qt(m.name,e.allergens),l=(m,g)=>{const f=le.filter(v=>v.meal===m&&g(v));return f.length?f:le.filter(v=>v.meal===m&&!qt(v.name,e.allergens))},r=l("breakfast",i),c=l("main",i),o=l("snack",i),d=m=>m.tags.filter(g=>n.includes(g)).length,p=[],u=new Date;for(let m=0;m<7;m++){const g=new Date(u);g.setDate(u.getDate()+m);const f=`${g.getFullYear()}-${String(g.getMonth()+1).padStart(2,"0")}-${String(g.getDate()).padStart(2,"0")}`;let v=[],$=1/0;for(let b=0;b<16;b++){const T=new Set,M=ft=>{let w=ft.filter(K=>!T.has(K.name));w.length||(w=ft);const B=w.filter(K=>d(K)>0),Z=B.length&&s()>.35?fa(B,s):fa(w,s);return T.add(Z.name),Z},E=M(r),N=M(c),F=M(c),H=a.budget*.1>60&&o.length?M(o):null,et=[{meal:"breakfast",items:[{name:E.name,portion:E.portion,kcal:E.kcal,protein:E.protein,fat:E.fat,carb:E.carb}],kcal:E.kcal},{meal:"lunch",items:[{name:N.name,portion:N.portion,kcal:N.kcal,protein:N.protein,fat:N.fat,carb:N.carb}],kcal:N.kcal},{meal:"dinner",items:[{name:F.name,portion:F.portion,kcal:F.kcal,protein:F.protein,fat:F.fat,carb:F.carb}],kcal:F.kcal}];H&&et.push({meal:"snack",items:[{name:H.name,portion:H.portion,kcal:H.kcal,protein:H.protein,fat:H.fat,carb:H.carb}],kcal:H.kcal});const C=et.reduce((ft,w)=>ft+w.kcal,0),J=Math.abs(C-a.budget);if(J<$&&($=J,v=et),J/a.budget<.06)break}const S=v.reduce((b,T)=>b+T.kcal,0);p.push({day:m+1,date:f,meals:v,total:S})}return{id:ht("plan"),createdAt:new Date().toISOString(),flavor:e.flavor,tier:e.tier,days:p,shopping:Ja(p)}}function Ja(t){const e=Object.keys(ha).map(s=>({kw:s,key:s})),a=new Set;t.forEach(s=>s.meals.forEach(i=>i.items.forEach(l=>{e.forEach(({kw:r,key:c})=>{l.name.includes(r)&&a.add(c)})})));const n=new Map;return a.forEach(s=>{const i=ha[s];i&&(n.has(i.cat)||n.set(i.cat,[]),n.get(i.cat).push({name:s,qty:i.qty,done:!1}))}),Array.from(n.entries()).map(([s,i])=>({cat:s,items:i}))}function he(t){let e=0,a=0;return t.days.forEach(n=>n.meals.forEach(s=>{a+=1,s.items.every(i=>i.done)&&(e+=1)})),{done:e,total:a,rate:a?Math.round(e/a*100):0}}function qe(t){return t.days.find(e=>e.date===L())||null}const Wt=t=>Math.round(t*10)/10;function Yn(t,e=.86){return t.map(a=>ie.find(n=>n.name.replace(/（.*?）/g,"")===a||n.name===a)).filter(Boolean).map(a=>{const n=a;return{name:n.name,kcal:n.kcal,kcalLow:Math.round(n.kcal*.8),kcalHigh:Math.round(n.kcal*1.2),protein:Wt(n.protein),fat:Wt(n.fat),carb:Wt(n.carb),portion:n.portion,confidence:e}})}function Vn(t){const e=Bn(t).slice(0,4);if(e.length)return{items:e.map(n=>({name:n.name,kcal:n.kcal,kcalLow:Math.round(n.kcal*.8),kcalHigh:Math.round(n.kcal*1.2),protein:Wt(n.protein),fat:Wt(n.fat),carb:Wt(n.carb),portion:n.portion,confidence:.88})),mode:"matched"};const a=480;return{items:[{name:"一份家常正餐（按常见份量估算）",kcal:a,kcalLow:Math.round(a*.65),kcalHigh:Math.round(a*1.35),protein:22,fat:18,carb:52,portion:"按「一荤一素 + 一小碗主食」的常见份量假设",confidence:.42}],mode:"guess"}}function Un(t="平和"){return{items:Yn(t==="痰湿"||t==="湿热"?["杂粮饭","白灼西兰花","清蒸鲈鱼"]:t==="气虚"?["米饭","香菇青菜","去皮鸡腿肉"]:["米饭","白灼西兰花","香煎鸡胸肉"],.74),mode:"matched"}}const bt=t=>`今天预算 ${t.budget??"—"} kcal，已记 ${t.used??0}，还剩 ${t.remaining??"—"} kcal`+(t.tag?`；体质倾向「${t.tag}」`:"")+(t.allergens&&t.allergens.length?`；忌口：${t.allergens.join("、")}`:"");function Gn(t,e={}){const a=t.trim();if(/重新生成|重新排|重排|换一版|排新一期/.test(a)&&/计划|7\s*日|7\s*天|七天|一周/.test(a)){const s=a.match(/清淡|微辣|不忌辣/)?.[0],i=a.match(/(10|30|50)\s*元/),l=i?i[1]==="10"?1:i[1]==="30"?2:3:void 0,r={type:"regenerate_plan"};return s&&(r.flavor=s),l&&(r.tier=l),{text:`🥗 好，我按你的要求重新排一版 7 日计划，已经同步到计划页和首页。

\`\`\`action
${JSON.stringify(r)}
\`\`\``,actions:[{label:"查看 7 日计划",act:"plan"}]}}const n=a.match(/(?:把|将)?([\u4e00-\u9fa5]{1,5}?)(?:加入|加到|列入|放进)(?:我的)?忌口|(?:我)?不吃([\u4e00-\u9fa5]{1,5})|(?:我)?对([\u4e00-\u9fa5]{1,5})过敏/);if(n&&!/什么|哪些|有没有|清单/.test(a)){const s=n[1]||n[2]||n[3]||"";if(s)return{text:`好的，我把「${s}」加到忌口里，之后的推荐和计划会避开它。

\`\`\`action
${JSON.stringify({type:"add_allergen",value:s})}
\`\`\``,actions:[{label:"回首页",act:"home"}]}}if(/外卖|点餐|外面吃|快餐/.test(a))return{text:`🥗 点外卖按「蛋白 → 主食 → 蔬菜」三步挑就稳了：

| 类别 | 优先选 | 尽量避开 |
| --- | --- | --- |
| 蛋白 | 清蒸鱼、白灼虾、鸡胸、豆腐 | 糖醋、红烧挂汁 |
| 主食 | 杂粮饭、米饭半碗、玉米 | 炒饭、油泼面 |
| 蔬菜 | 白灼或清炒绿叶菜 | 干锅、地三鲜 |

💡 按 ${bt(e)}，这一餐控制在 **${Math.round((e.remaining??500)/2)} kcal** 上下比较合适。订单页截个图发我，我帮你拆一下热量。`,actions:[{label:"记录这一餐",act:"record"},{label:"看看今日预算",act:"home"}]};if(/平台期|不掉|卡住|停住/.test(a))return{text:`📈 平台期通常是三件事叠在一起：水分波动、记录偏差、活动量下降。

- **先看数据**：连续 14 天晨起空腹称重，波动在 0.3kg 以内，才算真的停住（体重每天会浮动 0.5–1kg）。
- **再查漏记**：饮料、酱料、坚果、零食，这些加起来常有 200–300 kcal。

🥗 ${bt(e)}。如果两周确实没动，先把蛋白质提到每公斤体重 1.6g，再把每日步数加 1500 步，比继续压热量更稳。`,actions:[{label:"记录体重",act:"trend"},{label:"记一餐",act:"record"}]};if(/蛋白|肌肉|掉肌肉/.test(a))return{text:`🥩 减脂期蛋白质建议每公斤体重 1.2–1.6g，按你的体重一天大约 **${e.weight?Math.round(e.weight*1.6):90} g**。

| 餐次 | 建议蛋白 | 食物换算 |
| --- | ---: | --- |
| 早餐 | 20g | 鸡蛋 2 个 + 牛奶 250ml |
| 午餐 | 30g | 鸡胸 100g + 豆腐 100g |
| 晚餐 | 30g | 清蒸鱼 120g |

💡 分摊到三餐更好吸收。${bt(e)}。`,actions:[{label:"记一餐",act:"record"}]};if(/碳水|主食|米饭|面条/.test(a))return{text:`碳水不是敌人，份量和时机更重要。
• 每餐一小碗（约 150g 熟重）是常见起点，训练日可以放到一碗半。
• 优先杂粮饭、玉米、红薯、荞麦面，饱腹感更久。
• 晚餐主食别全砍，容易半夜饿，第二天反而吃多。

${bt(e)}。`,actions:[{label:"记一餐",act:"record"}]};if(/水|喝水|饮料/.test(a))return{text:`按 35ml/kg 算，你一天大约 ${e.weight?Math.round(e.weight*35):2100}ml 水，分 6-8 次喝比一次猛灌更好。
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

不评判，记下来就行。记录本身会让这件事变清楚：${bt(e)}。`,actions:[{label:"记一餐",act:"record"},{label:"看看今日预算",act:"home"}]};if(/还能吃|剩多少|还剩|够不够|预算还/.test(a)){const s=e.remaining??500;return{text:`🥗 今天还剩 **${s} kcal**，可以这样分：

- 正餐一顿控制在 **${Math.min(700,Math.round(s*.6))} kcal** 左右（一掌蛋白 + 一拳主食 + 两拳蔬菜）；
- 留 **${Math.round(s*.25)} kcal** 给水果或一杯牛奶，避免晚上饿。

💡 ${bt(e)}。报一下你打算吃的，我给你带区间的估算。`,actions:[{label:"记一餐",act:"record"},{label:"生成食养计划",act:"plan"}]}}if(/晚饭|晚餐|早餐|午餐|吃什么|怎么吃|搭配|一餐/.test(a)){const s=e.remaining??500,i=Math.min(650,Math.max(300,Math.round(s*.6)));return{text:`🍽️ 按「一掌蛋白 + 一拳主食 + 两拳蔬菜」搭一餐，热量好控也不容易饿：

| 组成 | 推荐份量 | 参考热量 |
| --- | --- | ---: |
| 蛋白 | 清蒸鱼 120g / 白灼虾 10 只 / 鸡胸 100g | 120–140 kcal |
| 主食 | 米饭 150g / 杂粮饭 / 玉米一根 | 约 174 kcal |
| 蔬菜 | 清炒时蔬 150g，油多过一下水 | 约 90 kcal |
| 烹调油 | 控制在 10g 以内 | 约 90 kcal |

💡 这样一餐大约 **${Math.round(i)} kcal**。${bt(e)}。${s<400?"今天余额偏紧，主食减到半碗、蔬菜加倍更稳。":"余额还宽裕，可以按上面吃。"}`,actions:[{label:"记这一餐",act:"record"},{label:"看看今日预算",act:"home"}]}}return/多少|热量|卡路里|kcal|千卡/.test(a)?{text:`📊 估算热量最稳的方式是拆成「主食 + 蛋白质 + 蔬菜」三块：

| 食物 | 常见份量 | 参考热量 |
| --- | --- | ---: |
| 米饭 | 1 小碗 150g | 174 kcal |
| 水煮蛋 | 1 个 | 72 kcal |
| 鸡胸肉 | 100g | 133 kcal |
| 清炒时蔬 | 150g | 约 90 kcal |

💡 误差通常来自油和酱料（5–10g 油约 45–90 kcal）。${bt(e)}。把这一餐说给我，我给你带区间的估算。`,actions:[{label:"记一餐",act:"record"}]}:{text:`收到。${bt(e)}。
你可以直接告诉我「吃了什么」，我会给你一个带区间的估算；也可以问具体的搭配、外卖怎么选、平台期怎么办。
所有估算都是参考值，会有 20% 左右的误差，最终以你自己确认的份量为准。`,actions:[{label:"记一餐",act:"record"},{label:"看看今日预算",act:"home"}]}}const Qn=["今天还能吃多少？","外卖怎么点？","平台期怎么办？","蛋白质要吃多少？"],Zn={};function ea(){const t=_().settings;if(t.apiBase)return t.apiBase.replace(/\/$/,"");const e=Zn?.VITE_API_BASE;return e?String(e).replace(/\/$/,""):""}async function Ka(){try{const t=ea(),e=await fetch(`${t}/api/config`,{cache:"no-store"});if(!e.ok)throw new Error("bad status");const a=await e.json();return{configured:!!a.configured,assistantName:a.assistantName||""}}catch{return{configured:!1,assistantName:""}}}async function Xn(t){const{configured:e}=_().settings;if(!e)return ts(t);const a=ea();try{const n=await fetch(`${a}/api/chat`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:t.message,conversation_id:t.conversationId||"",user_id:"syj-user",context:t.context,images:t.images||[]})});if(!n.ok||!n.body)throw new Error(`HTTP ${n.status}`);const s=n.body.getReader(),i=new TextDecoder;let l="",r="",c="",o=t.conversationId||"",d=!1;for(;;){const{value:p,done:u}=await s.read();if(u)break;l+=i.decode(p,{stream:!0});const m=l.split(`

`);l=m.pop()||"";for(const g of m){const f=g.split(`
`).find(T=>T.startsWith("event:")),v=f?f.slice(6).trim():"",$=g.split(`
`).filter(T=>T.startsWith("data:"));if(!$.length)continue;const S=$.map(T=>T.slice(5).trim()).join(`
`);if(S==="[DONE]")continue;let b;try{b=JSON.parse(S)}catch{continue}if(b.conversation_id&&(o=b.conversation_id),b.status==="failed"&&b.last_error&&b.last_error.code){d||(d=!0,t.onError(String(b.last_error.msg||"智能体执行失败")));continue}if(v==="proxy.error"||v==="error"||b.event==="proxy.error"||typeof b.code=="number"&&b.code>0&&!b.type&&!b.content){d=!0,t.onError(b.msg||"智能体暂时不可用");continue}b.type==="answer"&&typeof b.content=="string"&&b.content&&(v.includes("completed")?c=b.content:(r+=b.content,t.onDelta(b.content)))}}if(!d){const p=c||r;p.trim()?t.onDone(p,o):t.onError("没有收到内容（上游未返回文本）")}}catch(n){t.onError(String(n?.message||n))}}function ts(t){const e=Gn(t.message,es(t.context)),a=t.images?.length||0,n=a?`（演示模式：这 ${a} 张图我这边看不到，接入智能体后才能识图）

${e.text}`:e.text;return new Promise(s=>{let i=0;const l=window.setInterval(()=>{const r=3+Math.floor(Math.random()*4),c=n.slice(i,i+r);i+=r,c&&t.onDelta(c),i>=n.length&&(window.clearInterval(l),t.onDone(n,t.conversationId||"demo-conversation"),t.actions=e.actions,s())},26)})}function es(t){const e={},a=t.match(/今日预算\s*(\d+)/)||t.match(/预算\s*(\d+)/);a&&(e.budget=Number(a[1]));const n=t.match(/已记\s*(\d+)/);n&&(e.used=Number(n[1]));const s=t.match(/还剩\s*(\d+)/);s&&(e.remaining=Number(s[1]));const i=t.match(/体质倾向「(.+?)」/);i&&(e.tag=i[1]);const l=t.match(/体重\s*([\d.]+)kg/);return l&&(e.weight=Number(l[1])),e}async function as(t){const e=_();if(e.settings.configured)try{const s=ea(),l=await(await fetch(`${s}/api/estimate`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)})).json();return l?.ok&&Array.isArray(l.items)&&l.items.length?{items:l.items}:{items:[],fallback:!0,raw:l?.raw||l?.msg||"AI 这次没有返回可用的估算结果，可以重试一次，或者手动填写这一餐的热量。"}}catch{return{items:[],fallback:!0,raw:"网络开小差了，没能连上智能体。可以检查网络后重试，或先手动填写这一餐的热量。"}}await new Promise(s=>setTimeout(s,700+Math.random()*500));const a=e.profile?.constitution||"平和";return t.mode==="photo"?{items:Un(a).items}:{items:Vn(t.text||"").items}}function Ya(t){return _t.find(e=>e.key===t)?.label||"餐"}const ns=["","","【回答版式（必须遵守，前端会直接渲染成卡片/图表/表格）】","- 每条回答都必须“可视化”：开头 1 张 ```card 摘要卡 + 正文（2–4 个短段或短列表，带 2–4 个表情）+ 至少 1 个 ```chart 图表或 Markdown 表格。正文第一句句首必须有 1 个贴合语义的表情（如 🥗🍚🥩🥬💧📊📈💡⚠️🏃😴🌿）。","- 小表情/小图标必须和具体食物一一对应：苹果🍎、青苹果🍏、香蕉🍌、橙子🍊、柠檬🍋、西瓜🍉、葡萄🍇、蓝莓🫐、草莓🍓、樱桃/车厘子🍒（冬枣用 food:jujube、红枣用 food:redjujube，不要用🍒冒充枣）、桃🍑、梨🍐、猕猴桃🥝、芒果🥭、菠萝🍍、牛油果🥑、番茄🍅、西兰花🥦、黄瓜🥒、胡萝卜🥕、玉米🌽、土豆🥔、红薯🍠、蘑菇🍄、鸡蛋🥚、鸡肉🍗、牛肉🥩、鱼🐟、虾🦐、牛奶🥛、米饭🍚、面条🍜。禁止默认用🍎代替所有水果；卡片 emoji、正文首表情、图表 label 都必须用对应食物图标；两食物对比用⚖️。","- 不要写大段纯文字，不写“首先/其次/最后”长篇；正文只做简洁解读，信息尽量放进卡、图、表。总字数控制在 280 字以内。","- 只要出现多组数值、对比、餐单或营养数据，必须用 Markdown 表格（2–4 列、2–5 行，首列是项目名，数字列用 | --- | ---: | 右对齐）。3 列及以上前端会自动变成手机卡片列表，每格不超过 16 字，不会横向截断。","- 需要展示比例、进度、对比或趋势时，在正文后加 1 个 ```chart 代码块（最多 1 个，严格 JSON，不要注释、不要尾逗号）。只允许四种类型：",'  bar 对比：{"type":"bar","title":"今日热量分配","unit":"kcal","items":[{"label":"已摄入","value":850},{"label":"剩余可用","value":604}]}','  progress 多项进度：{"type":"progress","title":"三大营养素完成度","items":[{"label":"蛋白质","value":46,"max":87,"unit":"g"}]}','  ring 单项环形进度（只有 1 个指标时用这个）：{"type":"ring","title":"今日蛋白质进度","items":[{"label":"蛋白质","value":46,"max":87,"unit":"g"}]}','  line 趋势折线（体重/热量随时间变化，3–7 个点）：{"type":"line","title":"体重趋势","unit":"kg","items":[{"label":"12-11","value":62.4},{"label":"12-15","value":61.8}]}',"  图表里的数字必须与上下文完全一致，绝对值不需要转百分比；趋势只能用上下文里真实存在的日期和数值。",'- 开头摘要卡示例（最多 1 个，严格 JSON）：{"type":"summary","title":"今日还可安排","emoji":"🥗","items":[{"label":"剩余热量","value":"604","unit":"kcal"},{"label":"蛋白质缺口","value":"41","unit":"g"},{"label":"今日已记","value":"850","unit":"kcal"}],"note":"已记录 2 餐，晚餐优先补蛋白质。"}；餐单把 type 换成 "meal"，提醒建议换成 "tip"。卡片标题不超过 12 字，items 3–4 个，note 不超过 40 字。',"- 不要输出 HTML，不要贴出原始 context 或大段重复数字；不要因为字数限制删除卡片/图表/表格。"].join(`
`),ss=["","","【可执行操作（与 App 功能同步，必须遵守）】","只有当用户明确要求修改，或在你的建议后明确回答“好的/可以/确认/换吧/记吧”时，才在回复最后附 1 个 ```action 代码块（严格 JSON，一次只做用户要求的事；每个块一个 JSON，多件事分多个块）。前端会立即执行并同步到对应页面，你在正文里只自然说一句“已帮你改好”即可，不要提 JSON、action 或代码块。只是咨询/问建议时禁止输出 action 块。","可用动作（type 必须完全是下列之一）：",'1) 生成/重排/换一版 7 日计划：{"type":"regenerate_plan","flavor":"清淡|微辣|不忌辣","tier":1|2|3}；tier 必须换算成数字：1=10元档、2=30元档、3=50元档（例如用户说“30元档”就填 2，不能填 3）；用户没指定偏好就省略 flavor 和 tier（会沿用当前偏好或默认清淡30元档）；用户只说“换一版/重新排一版”就写 {"type":"regenerate_plan"}。','2) 换掉某一天某一餐：{"type":"plan_meal","date":"YYYY-MM-DD","meal":"breakfast|lunch|dinner|snack","items":[{"name":"菜名","portion":"份量如1碗150g","kcal":整数,"protein":数字,"fat":数字,"carb":数字}]}；date 必须取上下文 7 日计划里的日期，meal 用英文键；items 1–3 项，kcal 要按常见份量给合理值，不得含用户忌口。用户说“今晚换别的”但没说换什么时，先给 2–3 个安全选项并问一句，等用户选/确认后再输出动作。','3) 打卡/取消打卡：{"type":"check_plan_meal","date":"YYYY-MM-DD","meal":"lunch","done":true}；取消时 done 为 false。','4) 新增/移除忌口：{"type":"add_allergen","value":"香菜"}；{"type":"remove_allergen","value":"香菜"}。新增后若计划含该食材，前端会自动重排。','5) 记体重：{"type":"log_weight","value":61.2,"time":"morning|post","recalc":false}；用户只说记体重就不重算预算；只有用户明确说“按新体重重算/改体重”才 recalc:true。','6) 修改减重目标：{"type":"set_target","targetWeight":55,"targetWeeks":12}；targetWeight 必须小于当前体重。','7) 记一餐：{"type":"add_record","date":"YYYY-MM-DD","meal":"lunch","name":"餐食总称","items":[{"name":"菜名","portion":"1碗约150g","kcal":整数,"protein":数字,"fat":数字,"carb":数字}]}；只有用户明确说“帮我记/记一下/确认记入”或确认了你的记录建议时才输出；date 默认今天，meal 用英文键；kcal 为合理估算，不要编造精确值。',"输出 action 前先核对 context 里的当前状态：忌口清单已有的食材不要重复添加；没有计划时不要改餐/打卡；日期不在计划内先问清；不确定用户要改哪一餐、换成什么就先问一句。","重要：用户要改计划/档案/记录，必须通过 action 块落地，不能只在正文里口头答应；用户没有确认时先说明方案并问“要帮你改吗？”，不要提前输出 action。若 action 执行失败前端会展示回执，你无需再重复执行。"].join(`
`);function va(t){const e=new Date;return e.setDate(e.getDate()+t),L(e)}function Va(){const t=_(),e=t.profile,a=t.plan,n=JSON.stringify({d:L(),p:e?[e.sex,e.birthYear,e.height,e.weight,e.activity,e.goal,e.targetWeight,e.targetWeeks,e.allergens,e.constitution,e.constitutionTags]:null,q:t.quiz?Object.keys(t.quiz).sort():null,plan:a?{id:a.id,flavor:a.flavor,tier:a.tier,updatedAt:a.updatedAt||"",days:a.days.map(i=>[i.date,i.total,i.meals.map(l=>[l.meal,l.kcal,l.items.map(r=>[r.name,r.portion,r.kcal,!!r.done])])]),shop:a.shopping.map(i=>[i.cat,i.items.map(l=>[l.name,!!l.done])])}:null,rec:t.records.map(i=>[i.id,i.date,i.meal,i.name,i.totalKcal,i.protein,i.fat,i.carb]),w:t.weights.map(i=>[i.date,i.time,i.value])});let s=5381;for(let i=0;i<n.length;i++)s=(s*33^n.charCodeAt(i))>>>0;return s.toString(36)+"-"+n.length.toString(36)}function is(t){const e=_(),a=e.profile;if(!a)return"<context>未建档</context>";const n=pt(a),s=Jt(),i=Kt(s),l=ne(a),r=ta.find(M=>M.value===a.activity)?.label||String(a.activity),c=_t.map(M=>{const E=s.filter(z=>z.meal===M.key);if(!E.length)return"";const N=E.map(z=>z.items&&z.items.length?z.items.map(H=>`${H.name}${H.portion?`（${H.portion}）`:""}`).join("、"):z.name).join("、"),F=E.reduce((z,H)=>z+H.totalKcal,0);return`${M.label}：${N}，共${F}kcal`}).filter(Boolean).join("；"),o=[...e.weights].sort((M,E)=>(M.date+M.time).localeCompare(E.date+E.time)),d=va(-29),p=o.filter(M=>M.date>=d),u=o[o.length-1];let m="暂无体重记录";if(u){const M=p[0]||o[0],E=+(u.value-M.value).toFixed(1),N=+(u.value-a.targetWeight).toFixed(1),F=o.slice(-7);m=[`共${o.length}条体重记录，档案体重${a.weight}kg`,`最新${u.value}kg（${u.date}${u.time==="morning"?"晨起空腹":"其他时间"}）`,`较近30天最早记录 ${M.date} 的${M.value}kg ${E===0?"持平":E>0?`上升${E}kg`:`下降${Math.abs(E)}kg`}`,N>0?`距目标${a.targetWeight}kg还差${N}kg`:`已达到目标${a.targetWeight}kg`,`近7次记录：${F.map(z=>`${z.date.slice(5)} ${z.value}kg${z.time==="morning"?"":"(其他时间)"}`).join("、")}`,xe(o)?"存在平台期特征（近两周晨起体重波动<0.3kg）":"暂无平台期提示"].join("；")}const g=Pa(e.records),f=[...Array(7)].map((M,E)=>{const N=va(-(6-E));return e.records.filter(F=>F.date===N).reduce((F,z)=>F+z.totalKcal,0)}),v=Math.round(f.reduce((M,E)=>M+E,0)/7),$=`近7天有记录${g.list.filter(M=>M.on).length}天（坚持率${g.rate}%），日均摄入${v}kcal（预算${n.budget}kcal/天）`;let S="尚未生成 7 日食养计划";const b=e.plan;if(b&&b.days.length){const M=b.tier===1?"10元档":b.tier===2?"30元档":"50元档",E=L(),N=b.days[0].date,F=b.days[b.days.length-1].date;let z=0,H=0;const et=b.days.map(K=>{const lt=K.meals.map(zt=>{const Lt=zt.items.map(jt=>(H+=1,jt.done&&(z+=1),`${jt.name}${jt.portion?`（${jt.portion}）`:""}${jt.done?"✓已打卡":""}`)).join("、");return`${Ya(zt.meal)}：${Lt}`}).join("；");return`${K.date===E?"【今天】":""}第${K.day}天 ${K.date.slice(5)}：${lt}（合计${K.total}kcal）`}),C=b.days.find(K=>K.date===E),J=C?`今天为第${C.day}天，计划合计${C.total}kcal`:`今天（${E}）不在本计划日期范围内`,ft=`已完成${z}/${H}项`,w=b.shopping?.length?`采购清单：${b.shopping.map(K=>`${K.cat}：${K.items.map(lt=>`${lt.name}${lt.qty?` ${lt.qty}`:""}${lt.done?"（已买）":""}`).join("、")}`).join("；")}`:"",B=(a.allergens||[]).filter(K=>b.days.some(lt=>lt.meals.some(zt=>zt.items.some(Lt=>qt(Lt.name,[K]))))),Z=b.updatedAt?`，最近修改于 ${b.updatedAt.slice(5,16).replace("T"," ")}`:`，生成于 ${b.createdAt.slice(5,16).replace("T"," ")}`;S=`7日食养计划（${b.flavor}·${M}，${N}至${F}，${ft}；${J}${Z}）：
${et.join(`
`)}${B.length?`
⚠️ 注意：当前计划里仍含用户忌口「${B.join("、")}」，不要推荐这些菜，应主动提醒用户并建议重排计划。`:""}${w?`
${w}`:""}`}const T=Math.max(0,n.budget-i.kcal);return`<context>用户档案：${a.sex==="female"?"女":"男"}/${l}岁/身高${a.height}cm/体重${a.weight}kg/活动${r}/目标${a.goal==="lose"?`减到${a.targetWeight}kg`:"维持"}${a.targetWeeks?`（计划周期${a.targetWeeks}周）`:""}；BMI ${n.bmi}，BMR ${n.bmr}kcal，TDEE ${n.tdee}kcal；今日预算${n.budget}kcal，已记${i.kcal}kcal，还剩${T}kcal；营养素目标：蛋白质${n.protein}g、脂肪${n.fat}g、碳水${n.carb}g，饮水目标${n.water}ml，今日已摄入蛋白质${Math.round(i.protein)}g、脂肪${Math.round(i.fat)}g、碳水${Math.round(i.carb)}g；体质倾向「${a.constitution||"未测"}」${a.constitutionTags?.length?`（${a.constitutionTags.join(" / ")}）`:""}；忌口：${a.allergens.length?a.allergens.join("、"):"无"}；今日已记录：${c||"暂无"}；减重趋势：${m}；${$}；当前日期：${L()}。</context>

【食养计划】${S}

【回答要求】1) 回答必须优先参考上面的档案、今日记录、减重趋势和完整7日食谱计划，数字与上面保持一致，不要重新推算预算、剩余、体重变化或计划内容；2) 严禁推荐用户忌口/过敏的食材，提到食谱时也要避开；3) 若用户问今天/明天/这周吃什么、计划怎么吃或采购，优先结合完整7日计划、今日打卡和剩余预算给出具体建议；4) 若计划与记录有出入，以实际已记录为准并提醒用户；5) 用户问体重变化、减重趋势或平台期时，必须基于上面的体重记录、近7天摄入与坚持率回答，不得编造未记录的体重；6) 用户问具体食物热量或营养成分时：若下方已附【官方离线营养库检索结果】，必须直接采用其中的数值和官方链接，不要改动数字、不要另给一套估算；回答由你组织，保持你的语气和完整回答。若未附该结果，则按你自身的知识和工具尽力查证，不得凭印象编造精确营养数值，也不得把估算值写成确定值；确实查不到权威数据时，明确说明“未查到权威数据”，最多给出参考范围并标注为“估算值，仅供参考”，并附官方查询入口 https://nlc.chinanutri.cn/fq/；不要只反问“是不是有其他叫法”，也不要要求用户确认后再查；7) 回答简洁但有清晰结构，营养数据优先用表格展示，不要输出思考过程或工具调用过程。${t?`

【官方离线营养库检索结果（来自中国疾控中心营养与健康所「食物营养成分查询平台」，与本次问题直接相关时请采用其数值与链接，用你自己的话完整回答用户）】
${t}`:""}

【同步状态】以上是截至 ${L()} ${new Date().toTimeString().slice(0,5)} 的最新数据快照（${Va()}）。如果与本会话早前内容不一致，一律以本次最新 context 为准。${ns}${ss}`}function ls(){const t=_(),e=t.profile;if(!e)return"";const a=pt(e),n=Kt(Jt()),s=t.plan?.days.find(l=>l.date===L()),i=s?`今日食谱计划：${s.meals.map(l=>`${Ya(l.meal)}：${l.items.map(r=>`${r.name}${r.portion?`（${r.portion}）`:""}`).join("、")}`).join("；")}；`:"";return`<context>用户档案：${e.sex==="female"?"女":"男"}/${ne(e)}岁/身高${e.height}cm/体重${e.weight}kg/目标${e.goal==="lose"?`减到${e.targetWeight}kg`:"维持"}；今日预算${a.budget}kcal，已记${n.kcal}kcal，还剩${Math.max(0,a.budget-n.kcal)}kcal；${i}体质倾向「${e.constitution||"未测"}」；忌口：${e.allergens.length?e.allergens.join("、"):"无"}。</context>

【估算要求】识别图片/描述里的食物并按常见份量估算；如果食物里含有用户忌口成分，必须在菜品名或份量假设中提醒，不要隐瞒；如果与今日计划重复或明显超出剩余预算，可简短提醒。</context>`}function Ua(t,e=1280,a=.82){return new Promise((n,s)=>{const i=URL.createObjectURL(t),l=new Image;l.onload=()=>{try{const r=Math.min(1,e/Math.max(l.width,l.height)),c=Math.max(1,Math.round(l.width*r)),o=Math.max(1,Math.round(l.height*r)),d=document.createElement("canvas");d.width=c,d.height=o;const p=d.getContext("2d");if(!p){URL.revokeObjectURL(i),s(new Error("canvas 不可用"));return}p.drawImage(l,0,0,c,o),URL.revokeObjectURL(i),n(d.toDataURL("image/jpeg",a))}catch(r){URL.revokeObjectURL(i),s(r)}},l.onerror=()=>{URL.revokeObjectURL(i),s(new Error("图片读取失败"))},l.src=i})}let mt="text",we="lunch",fe=!1,it=null,Ht="",gt="",nt=[],tt="",W=null;function rs(){const t=new Date().getHours();return t<10?"breakfast":t<15?"lunch":t<21?"dinner":"snack"}function cs(){const t=_();return t.profile?t.consent.health?!0:(O("需要先同意健康数据处理，才能使用记录功能"),!1):(O("先完成建档，才能记录"),!1)}function aa(t){cs()&&(mt="text",we=t||rs(),fe=!1,it=null,Ht="",gt="",nt=[],tt="",ke(`<div class="sheet__head">
      <div class="h2">记一餐</div>
      <div class="spacer"></div>
      <span class="badge">${y("sparkles",11)} AI 估算</span>
      <button class="btn btn--icon btn--ghost" data-close>${y("close",18)}</button>
    </div>
    <div class="sheet__body" id="rsBody"></div>`,e=>{W=e,rt()}),h("[data-close]")?.addEventListener("click",st))}function rt(){W&&(W.innerHTML=fe?ms():it?gs():os(),za(W),hs())}function os(){const t=[{k:"photo",label:"拍照",icon:"camera"},{k:"text",label:"说一句",icon:"mic"},{k:"search",label:"搜索",icon:"search"}];return`
    <div style="display:flex;flex-direction:column;gap:14px;padding-bottom:8px">
      <div class="chips" style="justify-content:center">
        ${_t.map(e=>`<div class="chip ${we===e.key?"chip--on":""}" data-meal="${e.key}">${e.label}</div>`).join("")}
      </div>

      <div class="seg">
        ${t.map(e=>`<div class="seg__item ${mt===e.k?"seg__item--on":""}" data-mode="${e.k}" style="display:flex;align-items:center;justify-content:center;gap:5px">
              ${y(e.icon,16)} ${e.label}</div>`).join("")}
      </div>

      ${mt==="photo"?ds():""}
      ${mt==="text"?ps():""}
      ${mt==="search"?us():""}

      <div class="tiny" style="line-height:1.7">
        AI 估算会有约 20% 的误差，会给出热量区间与份量假设，最终以你确认的份量为准。
      </div>
    </div>`}function ds(){return`
    <div style="text-align:center">
      ${gt?`<img src="${gt}" style="width:100%;max-height:190px;object-fit:cover;border-radius:14px;margin-bottom:10px" alt="">`:`<div style="border:1.5px dashed var(--c-border);border-radius:16px;padding:26px 16px;background:var(--c-surface)">
              <div style="display:flex;justify-content:center;color:var(--c-primary)">${y("camera",34)}</div>
              <div style="font-size:13.5px;font-weight:600;margin-top:8px">拍一张，或者从相册选</div>
              <div class="tiny" style="margin-top:4px">一份餐盘、一碗面都行</div>
            </div>`}
      <input type="file" accept="image/*" capture="environment" id="photoInput" style="display:none">
      <button class="btn btn--primary btn--block" id="pickPhoto" style="margin-top:12px;height:46px">${y("camera",18)} ${gt?"重新拍":"拍照识别"}</button>
      <div class="chips" style="margin-top:10px;justify-content:center">
        <div class="chip" data-sample="中式午餐">试试示例：中式午餐</div>
        <div class="chip" data-sample="面食">试试示例：一碗面</div>
      </div>
    </div>`}function ps(){return`
    <div class="field">
      <div class="field__label">用一句话说说吃了什么</div>
      <textarea class="input" id="desc" rows="3" style="resize:none;line-height:1.6"
        placeholder="例如：米饭一碗，煎鸡胸一块，还有炒青菜">${D(tt)}</textarea>
    </div>
    <div class="chips" style="margin-top:2px">
      ${["米饭一碗 煎鸡胸一块 炒青菜","一碗牛肉面","两个鸡蛋 一杯无糖豆浆","外卖：麻辣烫加鸡胸"].map(t=>`<div class="chip" data-fill="${D(t)}">${D(t)}</div>`).join("")}
    </div>
    <button class="btn btn--primary btn--block" id="doEstimate" style="height:46px;margin-top:4px">${y("sparkles",18)} 让 AI 估一下</button>`}function us(){const t=Cn(tt,40);return`
    <div class="field">
      <input class="input" id="searchInput" placeholder="搜食物，例如：米饭、鸡胸、西兰花" value="${D(tt)}">
    </div>
    ${nt.length?`<div class="card--soft" style="background:var(--c-primary-soft);border-radius:12px;padding:10px">
            <div class="tiny" style="margin-bottom:6px">已选 ${nt.length} 项 · 合计 ${nt.reduce((e,a)=>e+a.kcal,0)} kcal</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              ${nt.map(e=>`<span class="badge badge--ok" data-del="${e.id}">${D(e.name)} ×${y("close",10)}</span>`).join("")}
            </div>
          </div>`:""}
    <div style="max-height:36vh;overflow-y:auto;border-radius:12px">
      ${t.map(e=>`<div class="rrow" data-add="${e.id}" style="cursor:pointer">
            <div class="rrow__icon" style="width:34px;height:34px">${y("leaf",16)}</div>
            <div class="rrow__main"><div class="rrow__name" style="font-size:13.5px">${D(e.name)}</div><div class="rrow__meta">${D(e.portion)}</div></div>
            <div class="rrow__kcal mono" style="font-size:13px">${e.kcal}</div>
          </div>`).join("")||'<div class="empty"><div class="empty__desc">没找到，换一个关键词试试</div></div>'}
    </div>
    <button class="btn btn--primary btn--block" id="confirmSearch" style="height:46px" ${nt.length?"":"disabled"}>确认加入今日记录</button>`}function ms(){return`<div style="padding:8px 0 18px;text-align:center">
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
  </div>`}function gs(){const t=it||[],e=t.reduce((i,l)=>i+l.kcal,0),a=t.reduce((i,l)=>i+l.kcalLow,0),n=t.reduce((i,l)=>i+l.kcalHigh,0),s=t.length?Math.round(t.reduce((i,l)=>i+l.confidence,0)/t.length*100):0;return Ht?`<div class="stack">
      <div class="card" style="background:var(--c-surface-2)">
        <div class="hrow" style="margin-bottom:8px">${me()}<span class="tiny">智能体这次没有返回可用的估算结果</span></div>
        <div style="font-size:13px;line-height:1.7;white-space:pre-wrap">${D(Ht)}</div>
      </div>
      <div class="field"><div class="field__label">手动填一个总热量，先记上</div>
        <input class="input mono" id="manualKcal" inputmode="numeric" value="500" style="font-size:20px;text-align:center">
      </div>
      <button class="btn btn--primary btn--block" id="confirmFallback" style="height:46px">确认此餐</button>
    </div>`:`<div class="stack">
    <div class="est-card">
      <div class="est-head">
        <span class="est-name">${D(t.map(i=>i.name.replace(/（.*?）/g,"")).join(" + "))}</span>
        ${Fa()}${me()}
      </div>
      <div class="hrow" style="align-items:baseline;gap:8px">
        <span class="est-kcal mono" id="estKcal">${e}</span>
        <span class="tiny">kcal · 区间 ${a}-${n}</span>
      </div>
      <div class="est-range" style="margin-top:2px">按「${D(t[0]?.portion||"常见份量")}」估算，误差约 ±20%</div>
      <div class="est-grid">
        <div><div class="v mono">${Math.round(t.reduce((i,l)=>i+l.protein,0))}g</div><div class="k">蛋白质</div></div>
        <div><div class="v mono">${Math.round(t.reduce((i,l)=>i+l.fat,0))}g</div><div class="k">脂肪</div></div>
        <div><div class="v mono">${Math.round(t.reduce((i,l)=>i+l.carb,0))}g</div><div class="k">碳水</div></div>
      </div>
      <div class="est-assume">份量假设：${t.map(i=>`${D(i.name)}·${D(i.portion)}`).join("；")}</div>
      <div class="hrow" style="gap:6px">
        <span class="tiny">置信度</span>
        <div style="flex:1;height:5px;border-radius:3px;background:var(--c-surface);overflow:hidden">
          <div style="height:100%;width:${s}%;background:${s>70?"var(--c-primary)":"var(--c-orange)"}"></div>
        </div>
        <span class="tiny mono">${s}%</span>
      </div>
    </div>

    <div class="field">
      <div class="field__label">总热量可以自己改</div>
      <input class="input mono" id="editKcal" inputmode="numeric" value="${e}" style="font-size:18px;text-align:center">
    </div>

    <div class="hrow" style="gap:8px">
      <button class="btn btn--ghost" id="reEstimate" style="flex:1">${y("refresh",16)} 重新估</button>
      <button class="btn btn--primary" id="confirmRecord" style="flex:2;height:46px">${y("check",18)} 确认加入记录</button>
    </div>
    <div class="tiny center">确认后会写入今日记录，24 小时内可以修改</div>
  </div>`}function hs(){W&&(h("[data-close]")?.addEventListener("click",st),R("[data-meal]",W).forEach(t=>t.addEventListener("click",()=>{we=t.dataset.meal,rt()})),R("[data-mode]",W).forEach(t=>t.addEventListener("click",()=>{mt=t.dataset.mode,tt="",rt()})),h("#pickPhoto",W)?.addEventListener("click",()=>h("#photoInput",W)?.click()),h("#photoInput",W)?.addEventListener("change",async t=>{const e=t.target,a=e.files?.[0];if(e.value="",!!a)try{gt=await Ua(a),Oe("photo")}catch{O("这张图读不出来，换一张试试")}}),R("[data-sample]",W).forEach(t=>t.addEventListener("click",()=>{gt="./assets/sample-plate.svg",tt="一份中式午餐：米饭一碗、煎鸡胸肉一块、炒青菜一份",Oe("photo")})),R("[data-fill]",W).forEach(t=>t.addEventListener("click",()=>{tt=t.dataset.fill||"",rt()})),h("#desc",W)?.addEventListener("input",t=>{tt=t.target.value}),h("#doEstimate",W)?.addEventListener("click",()=>{const t=h("#desc",W)?.value.trim()||tt.trim();if(!t){O("先说说吃了什么");return}tt=t,Oe("text")}),h("#searchInput",W)?.addEventListener("input",t=>{tt=t.target.value;const e=t.target.selectionStart;rt();const a=h("#searchInput",W);a&&(a.focus(),e!=null&&a.setSelectionRange(e,e))}),R("[data-add]",W).forEach(t=>t.addEventListener("click",()=>{const e=Pn(t.dataset.add||"");e&&!nt.find(a=>a.id===e.id)&&(nt.push(e),rt())})),R("[data-del]",W).forEach(t=>t.addEventListener("click",()=>{nt=nt.filter(e=>e.id!==t.dataset.del),rt()})),h("#confirmSearch",W)?.addEventListener("click",()=>{nt.length&&(it=nt.map(t=>({name:t.name,kcal:t.kcal,kcalLow:Math.round(t.kcal*.9),kcalHigh:Math.round(t.kcal*1.1),protein:t.protein,fat:t.fat,carb:t.carb,portion:t.portion,confidence:.98})),rt())}),h("#reEstimate",W)?.addEventListener("click",()=>{it=null,mt=mt==="photo"?"photo":"text",rt()}),h("#confirmRecord",W)?.addEventListener("click",()=>{const t=h("#editKcal",W),e=Number(t?.value||0);ba(e)}),h("#confirmFallback",W)?.addEventListener("click",()=>{const t=Number(h("#manualKcal",W)?.value||500);it=[{name:"手动确认的一餐",kcal:t,kcalLow:Math.round(t*.8),kcalHigh:Math.round(t*1.2),protein:Math.round(t*.2/4),fat:Math.round(t*.3/9),carb:Math.round(t*.5/4),portion:"按你填写的总热量",confidence:1}],Ht="",ba(t)}))}async function Oe(t){fe=!0,rt();const e=t==="photo"&&gt.startsWith("data:image/"),a=await as({mode:t,text:t==="text"||t==="photo"&&!e?tt:void 0,imageData:e?gt:void 0,context:ls()});fe=!1,a.fallback?(Ht=a.raw||"",it=[]):(it=a.items,Ht=""),gt=t==="photo"?gt:"",rt()}function ba(t){if(!it||!it.length)return;const e=it;let a=e.reduce((c,o)=>c+o.kcal,0);const n=e.reduce((c,o)=>c+o.protein,0),s=e.reduce((c,o)=>c+o.fat,0),i=e.reduce((c,o)=>c+o.carb,0);t&&t>0&&(a=t);const l=a/(e.reduce((c,o)=>c+o.kcal,0)||a),r={id:ht("rec"),date:L(),meal:we,source:mt==="photo"?"photo":mt==="search"?"quick":"text",name:e.map(c=>c.name.replace(/（.*?）/g,"")).join(" + "),items:e,totalKcal:Math.round(a),protein:Math.round(n*l*10)/10,fat:Math.round(s*l*10)/10,carb:Math.round(i*l*10)/10,createdAt:new Date().toISOString(),editableUntil:new Date(Date.now()+24*3600*1e3).toISOString(),userConfirmed:!0};$e(r),it=null,st(),k.render(),setTimeout(()=>{const c=h("#tour-budget");c?.classList.add("flash"),setTimeout(()=>c?.classList.remove("flash"),600)},120),O(`已记录 ${r.totalKcal} kcal，预算已更新`)}function fs(t){const a=_().records.find(s=>s.id===t);if(!a)return;const n=new Date(a.editableUntil)>new Date;ke(`<div class="sheet__head">
      <div class="h2">记录详情</div><div class="spacer"></div>
      <button class="btn btn--icon btn--ghost" data-close>${y("close",18)}</button>
    </div>
    <div class="sheet__body">
      <div class="stack">
        <div class="card">
          <div class="hrow"><div class="h3">${D(a.name)}</div><div class="spacer"></div>${Fa()}</div>
          <div class="tiny" style="margin-top:4px">${a.date} · ${_t.find(s=>s.key===a.meal)?.label} · ${a.source==="photo"?"拍照":a.source==="text"?"文字描述":a.source==="plan"?"食谱打卡":"食物搜索"}</div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:12px;text-align:center">
            <div><div class="mono" style="font-size:16px;font-weight:700">${a.totalKcal}</div><div class="tiny">kcal</div></div>
            <div><div class="mono" style="font-size:16px;font-weight:700">${Math.round(a.protein)}</div><div class="tiny">蛋白 g</div></div>
            <div><div class="mono" style="font-size:16px;font-weight:700">${Math.round(a.fat)}</div><div class="tiny">脂肪 g</div></div>
            <div><div class="mono" style="font-size:16px;font-weight:700">${Math.round(a.carb)}</div><div class="tiny">碳水 g</div></div>
          </div>
        </div>

        <div class="card">
          <div class="h3" style="margin-bottom:8px">明细与份量假设</div>
          ${a.items.map(s=>`<div class="rrow" style="padding:8px 0">
                <div class="rrow__main">
                  <div class="rrow__name" style="font-size:13.5px">${D(s.name)}</div>
                  <div class="rrow__meta">${D(s.portion)} · 置信度 ${Math.round(s.confidence*100)}%</div>
                </div>
                <div class="rrow__kcal mono" style="font-size:13px">${s.kcal}</div>
              </div>`).join("")}
        </div>

        ${n?`<div class="field"><div class="field__label">改成实际的热量</div>
                <input class="input mono" id="detailKcal" inputmode="numeric" value="${a.totalKcal}" style="font-size:18px;text-align:center">
                <div class="tiny">24 小时内可修改，剩余 ${Math.max(0,Math.round((new Date(a.editableUntil).getTime()-Date.now())/36e5))} 小时</div>
              </div>
              <button class="btn btn--primary btn--block" id="saveDetail" style="height:46px">保存修改</button>`:`<div class="disclaimer">这条记录已超过 24 小时，按规则不可再修改。如需更正，可以删掉后重新记录。</div>
              <button class="btn btn--block" id="addAgain" style="height:46px">重新记一条</button>`}

        <button class="btn btn--danger btn--block" id="delRecord">${y("trash",16)} 删除这条记录</button>
        <div class="tiny center">删除后预算会同步退回，5 秒内可撤销</div>
      </div>
    </div>`,s=>{h("[data-close]")?.addEventListener("click",st),h("#saveDetail",s)?.addEventListener("click",()=>{const i=Number(h("#detailKcal",s)?.value||0);if(i<=0){O("热量要大于 0");return}const l=i/(a.totalKcal||i);wn({...a,totalKcal:Math.round(i),protein:Math.round(a.protein*l*10)/10,fat:Math.round(a.fat*l*10)/10,carb:Math.round(a.carb*l*10)/10,aiOriginal:a.aiOriginal||a.totalKcal}),st(),k.render(),O("已更新，预算同步调整")}),h("#addAgain",s)?.addEventListener("click",()=>{st(),aa(a.meal)}),h("#delRecord",s)?.addEventListener("click",()=>{Rt({title:"删除这条记录？",body:"删除后今日预算会同步退回，5 秒内可撤销。",actions:[{label:"取消",value:"cancel"},{label:"删除",value:"ok",danger:!0}]}).then(i=>{if(i.value!=="ok")return;const l={...a};Ra(a.id),st(),k.render(),O(`已删除 ${a.totalKcal} kcal`,{actionLabel:"撤销",onAction:()=>{$e(l),k.render(),O("已恢复")}})})})})}const ya=["平和","气虚","阳虚","阴虚","痰湿","湿热","血瘀","气郁","特禀"],Pt=[{title:"一天的精力状态，更像哪一种？",options:[{text:"精力比较稳，白天不太困",score:{平和:2}},{text:"容易累，说话多一点就没劲",score:{气虚:2}},{text:"下午容易燥、手心脚心发热",score:{阴虚:2}},{text:"身体沉，懒得动，容易困重",score:{痰湿:2}}]},{title:"手脚的温度通常是？",options:[{text:"四季都温暖",score:{平和:2}},{text:"经常冰凉，冬天更难暖",score:{阳虚:2}},{text:"手心脚心偏热，喜欢贴凉的东西",score:{阴虚:2}},{text:"忽冷忽热，情绪一波动就变",score:{气郁:2}}]},{title:"面部和头皮出油情况？",options:[{text:"清爽，不太出油",score:{平和:1}},{text:"容易出油，舌苔偏厚",score:{痰湿:2}},{text:"油而且容易长痘、口苦",score:{湿热:2}},{text:"偏干，换季会脱屑",score:{阴虚:1,血瘀:1}}]},{title:"排便情况更接近？",options:[{text:"规律成形，每天差不多",score:{平和:2}},{text:"偏稀、次数多，吃完就想上厕所",score:{气虚:1,阳虚:1}},{text:"偏干，两三天一次",score:{阴虚:2}},{text:"黏马桶，冲不太干净",score:{痰湿:2}}]},{title:"情绪状态更像？",options:[{text:"比较平稳",score:{平和:2}},{text:"容易闷，胸口像堵着一口气",score:{气郁:2}},{text:"容易急躁上火",score:{湿热:1,气郁:1}},{text:"容易紧张、想得多",score:{气郁:1,气虚:1}}]},{title:"皮肤容易出现哪种状况？",options:[{text:"基本正常",score:{平和:1}},{text:"容易淤青，脸色偏暗",score:{血瘀:2}},{text:"容易起红疹、发痒",score:{特禀:2}},{text:"干燥，冬天会起皮",score:{阴虚:1,血瘀:1}}]},{title:"过敏相关的情况？",options:[{text:"基本没有",score:{平和:2}},{text:"花粉、尘螨过敏",score:{特禀:2}},{text:"有明确的食物过敏",score:{特禀:2}},{text:"换季容易鼻子或皮肤不舒服",score:{特禀:1,气虚:1}}]},{title:"出汗情况？",options:[{text:"运动后出汗，平时正常",score:{平和:2}},{text:"稍微动一下就大汗",score:{气虚:2}},{text:"夜里会盗汗",score:{阴虚:2}},{text:"很少出汗，夏天也不太出",score:{阳虚:1,痰湿:1}}]},{title:"口腔感觉更接近？",options:[{text:"正常，没什么特别",score:{平和:2}},{text:"嘴里黏，偏甜腻",score:{痰湿:2}},{text:"口苦口干，想喝凉的",score:{湿热:2}},{text:"口淡没味道，喜欢热饮",score:{阳虚:1,气虚:1}}]},{title:"身体整体感受？",options:[{text:"比较舒服，不怕冷也不怕热",score:{平和:2}},{text:"怕冷，喜欢热饮和暖气",score:{阳虚:2}},{text:"怕热，喜欢冷饮和空调",score:{阴虚:1,湿热:1}},{text:"容易肿、身体沉",score:{痰湿:2}}]}],vs={平和:{name:"平和",summary:"各项表现比较均衡，属于好打理的一类，重点是别把节奏打乱。",diet:["三餐时间尽量固定，别长时间空着胃","主食粗细各半，蔬菜每天两大捧","吃到七八分饱，比刻意少吃更稳"]},气虚:{name:"气虚",summary:"容易累、稍动就出汗，吃饭要规律，别用「少吃」换疲惫。",diet:["早餐别省，山药、小米这类好消化的主食友好","蛋白质分开到三餐，比一顿吃很多更好吸收","少喝冰饮，饭后散步 10 分钟"]},阳虚:{name:"阳虚",summary:"手脚容易凉、喜欢热饮，饮食上更适合温热做法。",diet:["少生冷、少冰镇，汤和蒸菜更合适","姜枣茶、桂圆这类温性食材适量","早餐吃热的，别空腹喝冷饮"]},阴虚:{name:"阴虚",summary:"容易口干、手心热，补水比补热量更重要。",diet:["多喝温水，少熬夜","豆腐、豆浆、银耳这类润的食材友好","少辛辣、少酒，避免越吃越燥"]},痰湿:{name:"痰湿",summary:"容易困重、舌苔厚，甜腻和油炸是主要需要避开的方向。",diet:["少甜腻、少油炸，奶茶换成无糖茶","薏米、冬瓜、白萝卜这类利水的食材","主食控制份量，晚餐早一点吃"]},湿热:{name:"湿热",summary:"容易出油长痘、口苦，重口味会让状态更明显。",diet:["少辛辣油炸，少烧烤","绿豆、薏米、冬瓜这类清爽的食材","多喝水，少含糖饮料"]},血瘀:{name:"血瘀",summary:"容易淤青、脸色偏暗，久坐是主要需要打断的习惯。",diet:["每小时起来动 2 分钟","深色蔬果、三文鱼这类食材适量","少过咸，多喝水"]},气郁:{name:"气郁",summary:"容易闷、想得多，情绪和进食常常绑在一起，先照顾情绪再谈热量。",diet:["别靠吃东西缓解情绪，先喝口水走一走","规律三餐，别跳餐","柑橘类、萝卜这类清爽食材友好"]},特禀:{name:"特禀",summary:"有明确过敏或换季不适，忌口清单比热量预算更要紧。",diet:["建档里填的忌口，每餐都要先看一遍","新食材少量尝试，别一次吃一大份","外食时先问清配料"]}};function bs(t){const e=Object.fromEntries(ya.map(l=>[l,0]));t.forEach((l,r)=>{const c=Pt[r]?.options[l];if(c)for(const[o,d]of Object.entries(c.score))e[o]+=d});const a=ya.map(l=>({t:l,v:e[l]})).sort((l,r)=>r.v-l.v),n=a[0],s=a[1];if(n.t==="平和")return{tags:["平和"],detail:e};const i=[n.t];return s.v>0&&n.v-s.v<=1&&i.push(s.t),{tags:i,detail:e}}let ue=[],Mt=0,G=null;function re(){ue=[],Mt=0,G=null,He()}function ys(){re()}function He(){h(".quiz-page")?.remove();const t=document.createElement("div");if(t.className="quiz-page",t.style.cssText="position:absolute;inset:0;z-index:44;background:var(--c-bg);display:flex;flex-direction:column;animation:push-in .3s cubic-bezier(.22,.8,.3,1) both",G){const e=G.tags[0],a=vs[e];t.innerHTML=`
      <div class="hdr" style="border-bottom:1px solid var(--c-border)">
        <button class="btn btn--icon btn--ghost" data-close>${y("close",20)}</button>
        <div class="hdr__title" style="font-size:16px">测评结果</div>
        <div class="spacer"></div>
      </div>
      <div class="page" style="padding-bottom:30px">
        <div class="disclaimer" style="margin:6px 16px 0">养生参考，非医疗诊断；孕产期、未成年及患有疾病者请咨询医生。</div>

        <div class="page-enter" style="padding:16px">
          <div class="card" style="text-align:center;padding:22px 16px">
            <img src="./assets/mascot-plate.webp" class="mascot" width="96" height="96" alt="" style="object-fit:contain">
            <div class="tiny" style="margin-top:6px">你的体质倾向是</div>
            <div class="h1" style="font-size:28px;margin-top:6px;color:var(--c-primary-deep)">${G.tags.join(" · ")}</div>
            <p class="p" style="margin-top:10px">${a.summary}</p>
          </div>

          <div class="card" style="margin-top:12px">
            <div class="h3" style="margin-bottom:10px">这个体质，饮食上可以先做三件事</div>
            <div class="stack stack--sm">
              ${a.diet.map((n,s)=>`<div class="hrow" style="align-items:flex-start;gap:8px">
                    <span class="badge badge--ok" style="margin-top:1px">${s+1}</span>
                    <span style="font-size:13px;line-height:1.6">${n}</span>
                  </div>`).join("")}
            </div>
          </div>

          <div class="card card--soft" style="margin-top:12px">
            <div class="tiny">${G.tags.length>1?"两项分数接近，都列出来了。":"其余体质的分数较低，暂不单列。"}分数仅作饮食方向的参考。</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
              ${Object.entries(G.detail).sort((n,s)=>s[1]-n[1]).slice(0,5).map(([n,s])=>`<span class="badge">${n} ${s}</span>`).join("")}
            </div>
          </div>

          <div class="disclaimer" style="margin-top:14px">养生参考，非医疗诊断；孕产期、未成年及患有疾病者请咨询医生。</div>
        </div>
      </div>
      <div style="padding:12px 16px calc(16px + env(safe-area-inset-bottom))">
        <button class="btn btn--primary btn--block" id="saveResult" style="height:48px">保存结果，用于食养建议</button>
        <button class="btn btn--block" id="redo" style="margin-top:8px">重新测评</button>
      </div>`}else{const e=Pt[Mt];t.innerHTML=`
      <div class="hdr" style="border-bottom:1px solid var(--c-border)">
        <button class="btn btn--icon btn--ghost" data-close>${y("back",20)}</button>
        <div class="hdr__title" style="font-size:16px">体质测评</div>
        <div class="spacer"></div>
        <span class="tiny mono">${Mt+1} / ${Pt.length}</span>
      </div>
      <div style="padding:10px 16px 0">
        <div class="progress"><div class="progress__fill" style="width:${(Mt+1)/Pt.length*100}%"></div></div>
      </div>
      <div class="page" style="padding-bottom:40px">
        <div class="page-enter">
          <div class="h1" style="font-size:19px;margin-top:20px;line-height:1.45">${e.title}</div>
          <div class="stack stack--sm" style="margin-top:18px">
            ${e.options.map((a,n)=>`<div class="opt" data-opt="${n}">
                  <div class="opt__main"><div class="opt__title" style="font-weight:500;font-size:14px;line-height:1.55">${a.text}</div></div>
                  <span style="color:var(--c-text-2)">${y("check",18)}</span>
                </div>`).join("")}
          </div>
          ${Mt===Pt.length-1?'<div class="disclaimer" style="margin-top:20px">养生参考，非医疗诊断；孕产期、未成年及患有疾病者请咨询医生。</div>':""}
        </div>
      </div>`}Nt().append(t),h("[data-close]",t)?.addEventListener("click",()=>{t.remove(),G&&k.render()}),R("[data-opt]",t).forEach(e=>e.addEventListener("click",()=>{ue[Mt]=Number(e.dataset.opt),Mt<Pt.length-1?(Mt+=1,He()):(G=bs(ue),He())})),h("#redo",t)?.addEventListener("click",()=>re()),h("#saveResult",t)?.addEventListener("click",()=>{if(!G)return;const e=_(),a=G.detail;I({quiz:{answers:[...ue],tags:G.tags,detail:a,at:new Date().toISOString(),history:[...e.quiz?.history||[],{tags:G.tags,at:new Date().toISOString()}]}});const n=xn();n&&I({profile:{...n,constitution:G.tags[0],constitutionTags:G.tags}}),O("已保存，之后的建议会参考这个体质"),t.remove(),k.render()})}const $s=Object.freeze(Object.defineProperty({__proto__:null,startQuiz:re,startQuizFromMe:ys},Symbol.toStringTag,{value:"Module"})),Ie=[["小寒",1,6],["大寒",1,20],["立春",2,4],["雨水",2,19],["惊蛰",3,6],["春分",3,21],["清明",4,5],["谷雨",4,20],["立夏",5,6],["小满",5,21],["芒种",6,6],["夏至",6,21],["小暑",7,7],["大暑",7,23],["立秋",8,8],["处暑",8,23],["白露",9,8],["秋分",9,23],["寒露",10,8],["霜降",10,23],["立冬",11,7],["小雪",11,22],["大雪",12,7],["冬至",12,22]],ks={立春:"春天从一碗热汤开始",雨水:"湿气渐起，少甜腻",惊蛰:"笋和菌菇正当时",春分:"昼夜平分，三餐也平分",清明:"清淡一点，多绿叶菜",谷雨:"春末养胃，少生冷",立夏:"天热了，水里补回来",小满:"苦味蔬菜可以上桌",芒种:"主食换成杂粮更稳",夏至:"冬瓜薏米是老朋友",小暑:"少油炸，多蒸煮",大暑:"补水比补热量要紧",立秋:"秋天开始，慢慢加蛋白",处暑:"燥起来了，银耳汤安排",白露:"早晚凉，早餐吃热的",秋分:"梨和百合润一润",寒露:"山药莲藕都不错",霜降:"柿子好吃，别空腹吃",立冬:"进补先看脾胃受不受得住",小雪:"一碗萝卜汤，暖胃又清淡",大雪:"热汤热饭，少冰饮",冬至:"饺子可以吃，份量看预算",小寒:"早睡比少吃更管用",大寒:"一年里最冷，热食为主"};function xs(t=new Date){const e=t.getMonth()+1,a=t.getDate();let n=Ie[Ie.length-1];for(const i of Ie)(e>i[1]||e===i[1]&&a>=i[2])&&(n=i);const s=n[0];return{name:s,text:ks[s]||"按自己的节奏吃就好"}}function _s(t=new Date){return["周日","周一","周二","周三","周四","周五","周六"][t.getDay()]}function $a(){const t=_(),e=new Set(t.records.map(s=>s.date));let a=0;const n=new Date;e.has(L(n))||n.setDate(n.getDate()-1);for(let s=0;s<400;s++){const i=L(n);if(!e.has(i))break;a++,n.setDate(n.getDate()-1)}return a}function ws(t,e,a,n){return a===0?n<10?"今天还没记，先从早餐开始也行。":n<14?"还没记录，吃过的话随手记一句就好。":"今天还没记，现在补一条也不晚。":t>e?"今天稍微超了一点，明天接着记就好，不用往回找。":t<e*.5&&n>=16?"今天还很宽松，晚餐可以吃得踏实一点。":t<e*.3?"记下来了。接下来按自己的节奏走就好。":"节奏挺稳的，保持记录就够了。"}function ka(){const t=_(),e=t.profile,a=new Date;if(!e)return`<div class="page page-enter">
      <div class="hdr">
        <img src="./assets/mascot-hero.webp" class="mascot mascot--float" width="54" height="54" alt="" style="object-fit:contain">
        <div><div class="hdr__title">${pa(a)}</div><div class="hdr__sub">还没建档，预算还没算</div></div>
      </div>
      <div class="empty">
        <img class="empty__mascot mascot" src="./assets/mascot-think.webp" alt="">
        <div class="empty__title">先花一分钟建档</div>
        <div class="empty__desc">身高、体重、活动量和目标填一下，就能算出今天的热量预算。</div>
        <button class="btn btn--primary" id="toOnboard" style="margin-top:8px">去建档</button>
      </div>
    </div>`;const n=pt(e),s=Jt(),i=Kt(s),l=Math.max(0,n.budget-i.kcal),r=i.kcal>n.budget,c=n.budget?i.kcal/n.budget*100:0,o=xs(a),d=!!t.quiz,p=xe(t.weights),u=s.length===0,m=t.plan?qe(t.plan):null,g=m?m.meals.map(v=>`${_t.find($=>$.key===v.meal)?.label||"餐"} ${v.items.map($=>$.name).join("、")}`).join(" · "):"",f=_t.map(v=>{const $=s.filter(S=>S.meal===v.key);return $.length?`<div style="margin-top:12px">
      <div class="hrow" style="margin-bottom:6px">
        <span style="color:var(--c-text-2);display:flex">${y(v.icon,15)}</span>
        <span class="tiny" style="font-weight:700">${v.label}</span>
        <span class="spacer"></span>
        <span class="tiny mono">${$.reduce((S,b)=>S+b.totalKcal,0)} kcal</span>
      </div>
      ${$.map(S=>`<div class="rrow" data-rec="${S.id}">
        <div class="rrow__icon">${y(S.source==="plan"?"plan":"leaf",18)}</div>
        <div class="rrow__main">
          <div class="rrow__name">${S.name}</div>
          <div class="rrow__meta">${S.source==="photo"?"拍照":S.source==="text"?"文字":S.source==="plan"?"食谱打卡":"搜索"} · ${S.items.length} 项 · 蛋白 ${Math.round(S.protein)}g</div>
        </div>
        <div class="rrow__kcal mono">${S.totalKcal}</div>
      </div>`).join("")}
    </div>`:""}).join("");return`<div class="page page-enter">
    <div class="hdr">
      <img src="./assets/mascot-hero.webp" class="mascot mascot--float" width="54" height="54" alt="" style="object-fit:contain">
      <div style="flex:1;min-width:0">
        <div class="hdr__title">${pa(a)}</div>
        <div class="hdr__sub">${a.getMonth()+1}月${a.getDate()}日 ${_s(a)} · 今日已记 ${s.length} 餐${$a()>1?` · 连续 ${$a()} 天`:""}</div>
      </div>
      <span class="badge">${o.name}</span>
    </div>

    <div class="stack stagger">
      <div class="card card--v2" id="tour-budget" style="padding:14px 16px 13px">
        <div class="hrow" style="align-items:center;gap:16px">
          ${Sn({size:118,stroke:11,percent:c,color:r?"var(--c-orange)":"var(--c-primary)",center:`<div class="ring-kcal mono" id="ringRemain" data-to="${l}">${l}</div><div class="ring-label">kcal 可用</div>`})}
          <div style="flex:1;min-width:0">
            <div class="ledger">
              <div class="ledger__row">今日预算 <b class="mono">${n.budget}</b> kcal</div>
              <div class="ledger__row">已记录 <b class="mono">${i.kcal}</b> kcal</div>
              <div class="ledger__row ledger__row--hi">${r?"已超出":"还可安排"} <b class="mono">${r?i.kcal-n.budget:l}</b> kcal</div>
            </div>
            <div class="tiny" style="margin-top:9px;line-height:1.55">${u?"还没有记录，记一餐就实时更新":`已用掉今日预算的 ${Math.min(100,Math.round(c))}%`}</div>
          </div>
        </div>

        <div class="stack stack--sm" style="margin-top:12px">
          ${[{k:"蛋白质",v:i.protein,target:n.protein,color:"var(--c-blue)",unit:"g"},{k:"脂肪",v:i.fat,target:n.fat,color:"var(--c-yellow)",unit:"g"},{k:"碳水",v:i.carb,target:n.carb,color:"var(--c-primary)",unit:"g"}].map(v=>`<div class="nut">
                <div class="nut__head"><span>${v.k}</span><span><span class="nut__val mono">${Math.round(v.v)}</span><span class="mono"> / ${v.target}${v.unit}</span></span></div>
                <div class="nut__track"><div class="nut__fill" style="width:${Math.min(100,v.v/(v.target||1)*100)}%;background:${v.color}"></div></div>
              </div>`).join("")}
          ${i.kcal===0?'<div class="nut__empty" style="margin-top:2px">记一餐后，这里会显示三大营养素的完成进度</div>':""}
        </div>
      </div>

      <div class="card" style="display:flex;gap:10px;align-items:center">
        <img src="./assets/mascot-hero.webp" class="mascot" width="40" height="40" alt="" style="object-fit:contain">
        <div style="flex:1;min-width:0">
          <div class="h3" style="font-size:13.5px">${ws(i.kcal,n.budget,s.length,a.getHours())}</div>
          <div class="tiny" style="margin-top:3px">${u?"记一餐就能看到预算变化":`还剩 ${l} kcal，想问问怎么安排？`}</div>
        </div>
        <button class="btn btn--sm btn--line" id="goChat">问管家</button>
      </div>

      ${m?`<div class="card" style="display:flex;gap:10px;align-items:center">
              <div style="width:40px;height:40px;border-radius:12px;background:var(--c-primary-soft);display:flex;align-items:center;justify-content:center;color:var(--c-primary-deep);flex-shrink:0">${y("plan",18)}</div>
              <div style="flex:1;min-width:0">
                <div class="h3" style="font-size:13px">今日食谱已排好</div>
                <div class="tiny" style="margin-top:2px;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical">${g}</div>
              </div>
              <button class="btn btn--sm btn--line" id="goPlan">看计划</button>
            </div>`:""}

      <div class="hrow" style="margin:2px 2px 0">
        <span class="h2">今日记录</span>
        <span class="spacer"></span>
        ${s.length?`<span class="tiny">全部 ${s.length} 条</span>`:""}
      </div>

      <div class="card card--flat" style="padding:6px 16px 10px">
        ${s.length?f:`<div class="rrow" style="padding:14px 2px">
                <div class="rrow__icon" style="width:38px;height:38px">${y("plus",18)}</div>
                <div class="rrow__main">
                  <div class="rrow__name">今天还没有记录</div>
                  <div class="rrow__meta">拍张照，或者说一句「米饭一碗」</div>
                </div>
                <button class="btn btn--sm btn--line" id="emptyAdd">记一餐</button>
              </div>`}
      </div>

      <div class="card card--decider">
        <div class="cdr-ico">${y("sparkles",18)}</div>
        <div style="flex:1;min-width:0">
          <div class="h3" style="font-size:13.5px">今晚吃什么？</div>
          <div class="tiny" style="margin-top:2px">还剩 ${l} kcal${Math.round(n.protein-i.protein)>10?` · 蛋白差 ${Math.round(n.protein-i.protein)}g`:""}，3 秒帮你定</div>
        </div>
        <button class="btn btn--sm btn--primary" id="openDecider">帮我定</button>
      </div>

      <div class="card card--soft" style="display:flex;gap:12px;align-items:center">
        <img src="./assets/mascot-plate.webp" class="mascot" width="52" height="52" alt="" style="object-fit:contain">
        <div style="flex:1">
          <div class="h3" style="font-size:13px">${o.name} · ${o.text}</div>
          <div class="tiny" style="margin-top:3px">节气食养只是参考，按你的预算来就好</div>
        </div>
      </div>

      ${d?"":`<div class="card" style="display:flex;gap:12px;align-items:center">
              <div style="width:40px;height:40px;border-radius:12px;background:var(--c-primary-soft);display:flex;align-items:center;justify-content:center;color:var(--c-primary-deep)">${y("leaf",18)}</div>
              <div style="flex:1"><div class="h3" style="font-size:13.5px">还没做体质测评</div><div class="tiny" style="margin-top:2px">10 题，约 1 分钟，用来调整食养方向</div></div>
              <button class="btn btn--sm btn--line" id="toQuiz">去测评</button>
            </div>`}

      ${p?`<div class="card" style="display:flex;gap:12px;align-items:center;border-left:3px solid var(--c-yellow)">
              <div style="flex:1"><div class="h3" style="font-size:13.5px">体重最近两周比较平</div><div class="tiny" style="margin-top:2px">可能是水分波动或记录偏差，看看管家怎么说</div></div>
              <button class="btn btn--sm btn--line" id="plateauAsk">去看看</button>
            </div>`:""}

      <div class="tiny center" style="margin-top:6px;line-height:1.7">
        热量与营养均为估算值，误差约 20% · ${me()}<br>
        养生参考，非医疗诊断
      </div>
      <div style="height:6px"></div>
    </div>
  </div>`}function xa(t){za(t),h("#toOnboard",t)?.addEventListener("click",()=>{ot(()=>Promise.resolve().then(()=>Ba),void 0,import.meta.url).then(a=>{a.onboardStart(!0),Ms()})}),h("#goChat",t)?.addEventListener("click",()=>k.goTab("chat")),h("#goPlan",t)?.addEventListener("click",()=>k.goTab("plan")),h("#openDecider",t)?.addEventListener("click",()=>{ot(()=>import("./decider-B-ExALkI.js"),[],import.meta.url).then(a=>a.openDecider())}),h("#emptyAdd",t)?.addEventListener("click",()=>k.openRecord()),h("#toQuiz",t)?.addEventListener("click",()=>re()),h("#plateauAsk",t)?.addEventListener("click",()=>{k.goTab("chat"),setTimeout(()=>{const a=h("#chatInput");a&&(a.value="平台期怎么办？",a.focus())},220)}),R("[data-rec]",t).forEach(a=>a.addEventListener("click",()=>fs(a.dataset.rec||"")));const e=_();e.settings.tour!==null&&e.settings.tour===0&&e.profile&&setTimeout(()=>{Ln([{selector:"#tour-budget",title:"今日热量钱包",text:"预算、已用、剩余都在这张卡上，记一餐就实时更新。"},{selector:".tabbar__fab",title:"10 秒记一餐",text:"拍照、说一句、搜食物都从这里进。",mascot:"./assets/mascot-plate.webp"},{selector:'[data-tab="chat"]',title:"随时问管家",text:"预算不够怎么吃、外卖怎么点，都可以直接问。",mascot:"./assets/mascot-think.webp"}],()=>{const a=_();I({settings:{...a.settings,tour:null,coachDone:!0}}),O("可以开始了，先记一餐试试")})},420)}function Ms(){k.render()}const Ss=["breakfast","lunch","dinner","snack"];function Me(t){return typeof t=="string"&&Ss.includes(t)}function Es(t,e,a){return`rec_plan_${t}_${e}_${a}`}function Ls(t,e){const a=le.find(n=>n.name===t);return{protein:e?.protein??a?.protein??0,fat:e?.fat??a?.fat??0,carb:e?.carb??a?.carb??0}}function na(t,e,a){const n=Ls(t,a);if(n.protein+n.fat+n.carb>0)return{protein:n.protein,fat:n.fat,carb:n.carb};const s=Math.max(0,e);return{protein:Math.round(s*.25/4*10)/10,fat:Math.round(s*.3/9*10)/10,carb:Math.round(s*.45/4*10)/10}}function sa(t,e,a,n){const s=t.days.find(o=>o.date===e),i=s?.meals.find(o=>o.meal===a);if(!s||!i)return;const l=Es(t.id,e,a);if(Ra(l),!n||e!==L())return;const r=i.items.map(o=>{const d=na(o.name,o.kcal,o);return{name:o.name,kcal:o.kcal,kcalLow:Math.round(o.kcal*.9),kcalHigh:Math.round(o.kcal*1.1),protein:d.protein,fat:d.fat,carb:d.carb,portion:o.portion||"1 份",confidence:.85}}),c=r.reduce((o,d)=>o+d.kcal,0);$e({id:l,date:e,meal:i.meal,source:"plan",name:i.items.map(o=>o.name).join(" + "),items:r,totalKcal:c,protein:Math.round(r.reduce((o,d)=>o+d.protein,0)*10)/10,fat:Math.round(r.reduce((o,d)=>o+d.fat,0)*10)/10,carb:Math.round(r.reduce((o,d)=>o+d.carb,0)*10)/10,createdAt:new Date().toISOString(),editableUntil:new Date(Date.now()+24*3600*1e3).toISOString(),userConfirmed:!0})}function Ot(t){return t==="breakfast"?"早餐":t==="lunch"?"午餐":t==="dinner"?"晚餐":"加餐"}function js(t){return t===1?"10 元":t===2?"30 元":"50 元"}function As(t,e,a){const n=_();if(!n.plan)return{ok:!1,msg:"当前还没有 7 日计划，请先排一版计划"};if(!Me(e))return{ok:!1,msg:"没识别出是哪一餐（早餐/午餐/晚餐/加餐）"};const s=/^\d{4}-\d{2}-\d{2}$/.test(t||"")?t:L(),i=JSON.parse(JSON.stringify(n.plan)),l=i.days.find(c=>c.date===s),r=l?.meals.find(c=>c.meal===e);return!l||!r?{ok:!1,msg:`${s.slice(5)} 没有${Ot(e)}，请确认日期`}:(r.items.forEach(c=>c.done=a),i.updatedAt=new Date().toISOString(),I({plan:i}),sa(i,l.date,r.meal,a),{ok:!0,changed:!0,plan:i,msg:a?`已打卡 ${s.slice(5)} ${Ot(e)}${s===L()?"，并计入今日饮食记录":""}`:`已取消 ${s.slice(5)} ${Ot(e)} 的打卡${s===L()?"，今日记录已撤回":""}`})}function Ts(t,e,a){const n=_();if(!n.plan)return{ok:!1,msg:"当前还没有 7 日计划，请先排一版计划再改餐"};if(!Me(e))return{ok:!1,msg:"没识别出是哪一餐（早餐/午餐/晚餐/加餐）"};const s=/^\d{4}-\d{2}-\d{2}$/.test(t||"")?t:L(),i=a.filter(f=>f&&f.name&&Number(f.kcal)>0).slice(0,5);if(!i.length)return{ok:!1,msg:"没识别出要换成的菜品和热量，请再说具体一点"};const l=n.profile?.allergens||[],r=i.filter(f=>qt(f.name,l));if(r.length)return{ok:!1,msg:`「${r.map(f=>f.name).join("、")}」碰到你的忌口（${l.join("、")}），这次没有改`};const c=JSON.parse(JSON.stringify(n.plan)),o=c.days.find(f=>f.date===s),d=o?.meals.find(f=>f.meal===e);if(!o||!d)return{ok:!1,msg:`当前计划里 ${s.slice(5)} 没有${Ot(e)}，可以告诉我换哪一天`};const p=d.items.length>0&&d.items.every(f=>f.done),u=i.map(f=>{const v=le.find(S=>S.name===f.name),$=na(f.name,Number(f.kcal)||0,f);return{name:String(f.name).trim().slice(0,30),portion:(f.portion||v?.portion||"1 份").toString().slice(0,24),kcal:Math.round(Number(f.kcal)),protein:Math.round($.protein*10)/10,fat:Math.round($.fat*10)/10,carb:Math.round($.carb*10)/10,done:!1}});d.items=u,d.kcal=u.reduce((f,v)=>f+v.kcal,0),o.total=o.meals.reduce((f,v)=>f+v.kcal,0);const m=new Map;c.shopping.forEach(f=>f.items.forEach(v=>m.set(v.name,v.done))),c.shopping=Ja(c.days).map(f=>({...f,items:f.items.map(v=>({...v,done:m.get(v.name)||!1}))})),c.updatedAt=new Date().toISOString(),I({plan:c}),p&&sa(c,o.date,d.meal,!1);const g=u.map(f=>`${f.name} ${f.portion}`).join(" + ");return{ok:!0,changed:!0,plan:c,msg:`已把 ${s.slice(5)} ${Ot(e)} 换成「${g}」（${d.kcal} kcal），当日合计 ${o.total} kcal${p?"，原打卡记录已同步撤回":""}`}}function Ds(t){const e=_(),a=e.profile;if(!a)return{ok:!1,msg:"还没有个人档案，先完成建档才能排计划"};const n=e.plan,s=["清淡","微辣","不忌辣"],i=n?.flavor||"清淡",l=t?.flavor&&s.includes(t.flavor)?t.flavor:s.includes(i)?i:"清淡",r=Number(t?.tier),c=r===1||r===2||r===3?r:n?.tier===1||n?.tier===3?n.tier:2,o=_e(a,{flavor:l,tier:c,allergens:a.allergens});I({plan:o});const d=o.days[0]?.date?.slice(5)||"",p=o.days[o.days.length-1]?.date?.slice(5)||"";return{ok:!0,changed:!0,plan:o,msg:`已生成新的 7 日计划：${l} · ${js(c)}档（${d} 至 ${p}），已同步到计划页与首页`}}function Os(t){const e=_(),a=e.profile;if(!a)return{ok:!1,msg:"还没有个人档案，先在「我的」里完成建档"};const n=String(t||"").trim().replace(/过敏/g,"").slice(0,12);if(!n)return{ok:!1,msg:"没听清要忌口什么食材"};if((a.allergens||[]).includes(n))return{ok:!1,msg:`「${n}」已经在忌口清单里了`};const s={...a,allergens:[...a.allergens||[],n]};let i=e.plan,l=!1;return i&&i.days.some(c=>c.meals.some(o=>o.items.some(d=>qt(d.name,[n]))))&&(i=_e(s,{flavor:i.flavor,tier:i.tier,allergens:s.allergens}),l=!0),I(l?{profile:s,plan:i}:{profile:s}),{ok:!0,changed:!0,plan:i||void 0,msg:l?`已把「${n}」加入忌口，并自动重排了 7 日计划（已避开该食材）`:`已把「${n}」加入忌口，之后的推荐和计划都会避开它`}}function Is(t){const a=_().profile;if(!a)return{ok:!1,msg:"还没有个人档案"};const n=String(t||"").trim().replace(/过敏/g,"").slice(0,12);if(!n)return{ok:!1,msg:"没听清要取消哪个忌口"};const s=a.allergens||[];return s.includes(n)?(I({profile:{...a,allergens:s.filter(i=>i!==n)}}),{ok:!0,changed:!0,msg:`已从忌口清单移除「${n}」`}):{ok:!1,msg:`忌口清单里没有「${n}」`}}function Ns(t,e="morning",a=!1){const n=_(),s=n.profile;if(!s)return{ok:!1,msg:"还没有个人档案，先建档再记体重"};const i=Math.round(Number(t)*10)/10;if(!i||i<30||i>250)return{ok:!1,msg:"体重需要填 30-250kg 之间"};const l=L(),r=e==="post"?"post":"morning",c=n.weights.find(p=>p.date===l&&p.time===r),o=c?n.weights.map(p=>p.id===c.id?{...p,value:i}:p):[...n.weights,{id:ht("w"),date:l,value:i,time:r,createdAt:new Date().toISOString()}],d=a?{...s,weight:i}:s;return I(a?{weights:o,profile:d}:{weights:o}),{ok:!0,changed:!0,msg:`已记录今日${r==="morning"?"晨起空腹":"其他时间"}体重 ${i.toFixed(1)}kg${a?"，并已按新体重重算每日预算":""}`}}function Rs(t,e){const a=_(),n=a.profile;if(!n)return{ok:!1,msg:"还没有个人档案"};const s=Math.round(Number(t)*10)/10,i=Math.round(Number(e));if(!s||s<30||s>250)return{ok:!1,msg:"目标体重需要在 30-250kg 之间"};const l=[...a.weights].sort((c,o)=>(c.date+c.time).localeCompare(o.date+o.time)),r=l.length?l[l.length-1].value:n.weight;return s>=r?{ok:!1,msg:`目标体重需要小于当前体重 ${r.toFixed(1)}kg`}:!i||i<2||i>104?{ok:!1,msg:"目标周期需要在 2-104 周之间"}:(I({profile:{...n,targetWeight:s,targetWeeks:i}}),{ok:!0,changed:!0,msg:`已把目标更新为 ${s.toFixed(1)}kg / ${i} 周，趋势页与管家上下文已同步`})}function zs(t){if(!_().profile)return{ok:!1,msg:"还没有个人档案，先建档再记饮食"};if(!Me(t.meal))return{ok:!1,msg:"没识别出是哪一餐（早餐/午餐/晚餐/加餐）"};const n=(Array.isArray(t.items)?t.items:[]).filter(d=>d&&typeof d.name=="string"&&d.name.trim()&&Number(d.kcal)>0).slice(0,6).map(d=>{const p=String(d.name).trim().slice(0,30),u=Math.min(3e3,Math.max(1,Math.round(Number(d.kcal)))),m=le.find(f=>f.name===p),g=na(p,u,d);return{name:p,kcal:u,kcalLow:Math.round(u*.8),kcalHigh:Math.round(u*1.2),protein:Math.max(0,Math.round(g.protein*10)/10),fat:Math.max(0,Math.round(g.fat*10)/10),carb:Math.max(0,Math.round(g.carb*10)/10),portion:String(d.portion||m?.portion||"按常见份量估算").slice(0,30),confidence:.75}});if(!n.length)return{ok:!1,msg:"没识别出具体的菜品和热量，请再说清楚吃了什么"};const s=L(),i=/^\d{4}-\d{2}-\d{2}$/.test(t.date||"")?t.date:s;if(i>s)return{ok:!1,msg:"不能记录未来日期的饮食"};if(i<s.slice(0,4)+"-01-01")return{ok:!1,msg:"日期无效，请确认是哪一天"};const l=t.meal,r=n.reduce((d,p)=>d+p.kcal,0),c={id:ht("rec"),date:i,meal:l,source:"text",name:t.name&&String(t.name).trim()||n.map(d=>d.name).join(" + "),items:n,totalKcal:r,protein:Math.round(n.reduce((d,p)=>d+p.protein,0)*10)/10,fat:Math.round(n.reduce((d,p)=>d+p.fat,0)*10)/10,carb:Math.round(n.reduce((d,p)=>d+p.carb,0)*10)/10,createdAt:new Date().toISOString(),editableUntil:new Date(Date.now()+24*3600*1e3).toISOString(),userConfirmed:!0};$e(c);const o=i===s?"今日":i.slice(5);return{ok:!0,changed:!0,msg:i===s?`已记入今日${Ot(l)}：${c.name}（约 ${c.totalKcal} kcal），今日预算已同步更新`:`已记入 ${o} ${Ot(l)}：${c.name}（约 ${c.totalKcal} kcal），饮食记录已同步`}}const Be=["regenerate_plan","plan_meal","update_plan_meal","check_plan_meal","add_allergen","remove_allergen","log_weight","set_target","add_record"],Fs={breakfast:"breakfast",lunch:"lunch",dinner:"dinner",snack:"snack",早餐:"breakfast",早饭:"breakfast",午餐:"lunch",午饭:"lunch",中餐:"lunch",晚餐:"dinner",晚饭:"dinner",加餐:"snack",零食:"snack"};function Je(t){return t.replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/,\s*([}\]])/g,"$1").trim()}function _a(t){const e=t.trim().replace(/^```(?:json)?\s*/i,"").replace(/```\s*$/,"").trim(),a=[e,Je(e)];for(const i of a)try{const l=JSON.parse(i);if(Array.isArray(l))return l;if(l&&typeof l=="object"){const r=l;return Array.isArray(r.actions)?r.actions:[l]}}catch{}const n=e.indexOf("{"),s=e.lastIndexOf("}");if(n>=0&&s>n)try{return[JSON.parse(Je(e.slice(n,s+1)))]}catch{}return[]}function Cs(t){const e=[];let a=0;for(;a<t.length;){const n=t.indexOf("{",a);if(n<0)break;let s=0,i=!1,l=!1,r=-1;for(let d=n;d<t.length;d++){const p=t[d];if(i)l?l=!1:p==="\\"?l=!0:p==='"'&&(i=!1);else if(p==='"')i=!0;else if(p==="{")s++;else if(p==="}"&&(s--,s===0)){r=d;break}}if(r<0)break;const c=t.slice(n,r+1);let o=null;try{o=JSON.parse(c)}catch{try{o=JSON.parse(Je(c))}catch{o=null}}o?(e.push({start:n,end:r+1,obj:o}),a=r+1):a=n+1}return e}function Ps(t){return t.split(`
`).filter(e=>{const a=e.trim();return a?!(/^[\s`*_~>#\-•·:：,，。.!！?？;；]+$/.test(a)||/^[\s`*_~>#\-•·]*\p{Extended_Pictographic}[\s`*_~>#\-•·]*$/u.test(a)):!0}).join(`
`)}function Ne(t){const e=String(t??"").trim().toLowerCase();return Fs[e]||e}function Qt(t){if(t==null||t==="")return;const e=Number(t);return Number.isFinite(e)?e:void 0}function wa(t){return(Array.isArray(t.items)?t.items:t.name?[t]:[]).filter(a=>!!a&&typeof a=="object").map(a=>({name:String(a.name||"").trim(),portion:a.portion?String(a.portion).trim():void 0,kcal:Qt(a.kcal??a.kcal_low??a.calories),protein:Qt(a.protein??a.protein_g),fat:Qt(a.fat??a.fat_g),carb:Qt(a.carb??a.carb_g)}))}function Ws(t){const e=String(t.type||"").trim(),a=e==="update_plan_meal"?"plan_meal":e;if(!Be.includes(e)&&!Be.includes(a))return null;if(a==="regenerate_plan"){const n=typeof t.flavor=="string"?t.flavor.trim():void 0,s=Qt(t.tier);return{res:Ds({flavor:n,tier:s}),kind:"plan"}}if(a==="plan_meal"){const n=typeof t.date=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(t.date)?t.date:L(),s=Ne(t.meal),i=(wa(t)||[]).map(l=>({name:l.name||"",portion:l.portion||"1 份",kcal:Number(l.kcal)||0,protein:l.protein,fat:l.fat,carb:l.carb}));return{res:Ts(n,s,i),kind:"plan"}}if(a==="check_plan_meal"){const n=typeof t.date=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(t.date)?t.date:L(),s=Ne(t.meal),i=!(t.done===!1||t.done==="false");return{res:As(n,s,i),kind:"plan"}}if(a==="add_allergen")return{res:Os(String(t.value||t.name||t.allergen||"")),kind:"allergen"};if(a==="remove_allergen")return{res:Is(String(t.value||t.name||t.allergen||"")),kind:"profile"};if(a==="log_weight"){const n=Number(t.value??t.weight),s=t.time==="post"?"post":"morning",i=t.recalc===!0||t.recalc==="true";return{res:Ns(n,s,i),kind:"trend"}}if(a==="set_target"){const n=Number(t.targetWeight??t.target_weight),s=Number(t.targetWeeks??t.target_weeks??t.weeks);return{res:Rs(n,s),kind:"trend"}}if(a==="add_record"){const n=Ne(t.meal);return Me(n)?{res:zs({date:typeof t.date=="string"?t.date:void 0,meal:n,name:t.name?String(t.name):void 0,items:wa(t)}),kind:"record"}:{res:{ok:!1,msg:"没识别出是哪一餐（早餐/午餐/晚餐/加餐）"},kind:"record"}}return null}function Zt(t){if(!t||typeof t!="object")return!1;const e=t;return typeof e.type=="string"&&Be.includes(e.type)?!0:Array.isArray(e.actions)&&e.actions.some(a=>Zt(a))}function qs(t){const e=[],a=new Set;let n=!1,s=String(t||"");const i=/```[ \t]*([a-zA-Z0-9_-]+)[ \t]*\r?\n?([\s\S]*?)```/g,l=[],r=[];let c;for(;c=i.exec(s);){const g=(c[1]||"").toLowerCase(),f=c[2]||"";if(g==="action"){const v=_a(f);v.length&&(r.push(...v),l.push({start:c.index,end:c.index+c[0].length}))}else if(g==="json"||g==="jsonc"){const v=_a(f);if(v.length&&v.some(Zt)){const $=v.filter(Zt);r.push(...$),l.push({start:c.index,end:c.index+c[0].length})}}}l.sort((g,f)=>f.start-g.start),l.forEach(g=>{s=s.slice(0,g.start)+s.slice(g.end)});const o=[];for(const g of Cs(s)){if(!Zt(g.obj))continue;const f=g.obj;if(Array.isArray(f.actions)){const S=f.actions.filter(Zt);if(!S.length)continue;r.push(...S)}else r.push(f);let v=g.start,$=g.end;for(;v>0&&s[v-1]==="`";)v--;for(;$<s.length&&s[$]==="`";)$++;o.push({start:v,end:$})}if(o.length&&(o.sort((g,f)=>f.start-g.start),o.forEach(g=>{s=s.slice(0,g.start)+s.slice(g.end)}),s=Ps(s)),!r.length)return{text:s.trim(),changed:!1,notices:[],actions:[],kinds:[]};r.forEach(g=>{if(!g||typeof g!="object")return;const f=Ws(g);if(!f)return;const{res:v,kind:$}=f;v.ok?(n=!0,a.add($),$==="allergen"&&(a.add("profile"),a.add("plan")),e.push(`✅ ${v.msg}`)):e.push(`⚠️ ${v.msg}（这次没有改动，可以补充信息后再试）`)});const d=[],p=(g,f)=>{d.some(v=>v.act===f)||d.push({label:g,act:f})};a.has("plan")&&p("查看 7 日计划","plan"),a.has("record")&&p("回今日看记录","home"),a.has("trend")&&p("看趋势与目标","trend"),a.has("profile")&&p("回首页","home");let u=s.replace(/\n{3,}/g,`

`).trim();const m=e.length?e.map(g=>`> ${g}`).join(`
`):"";return!u&&n&&(u="已经帮你同步好了。"),m&&(u=n?u?`${u}

${m}`:m:u?`${m}

${u}`:m),{text:u,changed:n,notices:e,actions:d,kinds:Array.from(a)}}const Ke="https://nlc.chinanutri.cn/fq/foodinfo/",Ye={牛奶:916,纯牛奶:916,鲜牛奶:916,牛乳:916,酸奶:958,无糖酸奶:958,鸡胸肉:880,鸡胸:880,鸡脯肉:880,鸡蛋:978,水煮蛋:978,煮鸡蛋:978,米饭:287,白米饭:287,蒸米饭:287,大米饭:287,苹果:613,红富士:615,红富士苹果:615,国光苹果:614,香蕉:726,土豆:313,马铃薯:313,红薯:316,地瓜:316,山芋:316,番茄:405,西红柿:405,西兰花:465,绿菜花:465,燕麦:1274,燕麦片:1274,豆浆:338,豆腐:333,鲈鱼:1050,鸡肉:876,鸡腿:882,鸡翅:881,白菜:450,大白菜:450,小白菜:452,橙子:704,橙:704,橘子:705,桔子:705,柑橘:705,大米:280,稻米:280,三文鱼:1052,鲑鱼:1052,基围虾:1093,牛油果:652,鳄梨:652,黄鳝:1008,鳝鱼:1008,银鱼:1016};let ce=null;function Hs(t){return t.replace(/[（(【\[].*?[）)】\]]/g,"")}function ia(t){return Hs(t).replace(/[\s·・]/g,"").replace(/[，,、]/g,"").toLowerCase()}async function la(){return ce||(ce=(async()=>{try{const t=await fetch("./assets/food-nutrition.json",{cache:"force-cache"});if(!t.ok)return null;const e=await t.json();if(!Array.isArray(e)||!e.length)return null;const a=new Map,n=new Map;for(const s of e){a.set(s.id,s);const i=ia(s.n);if(!i)continue;const l=n.get(i);(!l||s.n.includes("均值")&&!l.n.includes("均值"))&&n.set(i,s)}return{rows:e,byId:a,byKey:n}}catch{return null}})(),ce)}function Ga(t,e){const a=ia(e).replace(/^(我|今天|刚才)?(吃了|喝了|吃|喝)/,"").replace(/(吃了|喝了)$/,"");if(!a||a==="鱼"||a==="鱼肉")return null;const n=l=>{const r=Ye[l];return r&&t.byId.has(r)?t.byId.get(r):t.byKey.get(l)||null},s=n(a);if(s)return s;const i=a.replace(/^[一二两三四五六七八九十百半\d]+(?:个|碗|杯|颗|份|根|袋|瓶|盒|块|片|只|串|把|勺)?/,"");return i&&i!==a?n(i):null}function Bs(t){let e=t.trim().replace(/\s+/g,"");e=e.replace(/^(请问|想问一下|我想知道|我想问|帮我查一下|帮我查|查一下|问一下|请告诉我)/,"");const a=/(?:每?100(?:g|克|ml|毫升)|每百克)?([\u4e00-\u9fa5A-Za-z]{1,12}?)(?:每?100(?:g|克|ml|毫升)|每百克)?(?:的)?(?:含|有)?(?:多少|几)?(?:大卡|千卡|卡路里|热量|kcal|卡|能量|营养成分|营养|蛋白质|碳水化合物|碳水|脂肪|是多少|有多少|高吗|高不高|怎么样|含量)/i,n=e.match(a);return n?(n[1]||"").replace(/^(的|请问)+|的+$/g,""):""}function $t(t,e=""){if(t==null||!Number.isFinite(Number(t)))return"—";const a=Number(t),n=Math.abs(a-Math.round(a))<.05?String(Math.round(a)):a.toFixed(1);return e?`${n} ${e}`:n}function Qa(t){const e=`${Ke}${t.id}.html`;return[`**${t.n}** 每 100g 可食部营养数据：`,"","| 项目 | 每 100g |","| --- | ---: |",`| 能量 | ${$t(t.e,"kcal")} |`,`| 蛋白质 | ${$t(t.p,"g")} |`,`| 脂肪 | ${$t(t.f,"g")} |`,`| 碳水化合物 | ${$t(t.c,"g")} |`,`| 膳食纤维 | ${$t(t.fib,"g")} |`,`| 钠 | ${$t(t.na,"mg")} |`,"","数据来源：中国疾控中心营养与健康所「食物营养成分查询平台」",`官方核对：${e}`].join(`
`)}function Za(t){return/热量|卡路里|大卡|千卡|kcal|卡|能量|营养|蛋白质|碳水|脂肪/i.test(t)}async function Js(t){if(!Za(t))return null;const e=Bs(t);if(!e)return null;const a=await la();if(!a)return null;const n=Ga(a,e);return n?Qa(n):null}async function Ks(t){if(!/热量|大卡|千卡|卡路里|能量|kcal|卡/i.test(t)||!/哪个|谁|对比|比起来|vs/i.test(t)&&!/还是/.test(t))return null;const e=await la();if(!e)return null;const a=ia(t),n=[];for(const[u,m]of e.byKey)u.length>=2&&n.push({key:u,row:m});for(const u of Object.keys(Ye)){if(u.length<2)continue;const m=e.byId.get(Ye[u]);m&&n.push({key:u,row:m})}n.sort((u,m)=>m.key.length-u.key.length);const s=[],i=[],l=new Set;for(const{key:u,row:m}of n){const g=a.indexOf(u);if(g<0||l.has(m.id))continue;const f=g+u.length;if(!s.some(([v,$])=>g<$&&f>v)&&(s.push([g,f]),l.add(m.id),i.push({pos:g,row:m}),i.length>=2))break}if(i.length<2)return null;const[r,c]=i.sort((u,m)=>u.pos-m.pos).map(u=>u.row),o=r.e-c.e,d=o>=0?r:c,p=o>=0?c:r;return[`每 100g 可食部热量：**${r.n}** ${$t(r.e,"kcal")}，**${c.n}** ${$t(c.e,"kcal")}。`,"",`**${d.n}** 热量更高，每 100g 比 ${p.n} 高 ${$t(Math.abs(o),"kcal")}。`,"","数据来源：中国疾控中心营养与健康所「食物营养成分查询平台」",`官方核对：${Ke}${r.id}.html`,`官方核对：${Ke}${c.id}.html`].join(`
`)}async function Ys(t,e=!1){let a=await Ks(t);return a||(a=await Js(t)),!a&&e&&(a=await Vs(t)),a}async function Vs(t){let e=t.trim().replace(/[\s，,。！!？?]+/g,"");if(e=e.replace(/^(那如果|那要是|如果是|要是|那么|换成|换|还有|再问|那|如果)+/,"").replace(/(呢|呀|啊|吧)$/,""),!e||e.length>8)return null;const a=await la();if(!a)return null;const n=Ga(a,e);return n?Qa(n):null}const V=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),Us={plate:"./assets/sample-plate.svg",mascot:"./assets/mascot-hero.webp","mascot-hero":"./assets/mascot-hero.webp","mascot-plate":"./assets/mascot-plate.webp","mascot-think":"./assets/mascot-think.webp"},Gs={"food:jujube":"./assets/food-jujube.svg","food:redjujube":"./assets/food-redjujube.svg"},Qs=/food:(?:jujube|redjujube)\b/g;function Xa(t){const e=Gs[String(t||"").trim()];return e?`<img class="md-emoji md-emoji--food" src="${e}" alt="" loading="lazy">`:""}function tn(t){return t.replace(Qs,e=>Xa(e)||e)}function Zs(t){return String(t||"").replace(/\s*food:(?:jujube|redjujube)\b\s*/g,"").trim()}function kt(t){return tn(V(String(t||"")))}const Xs=[{re:/^(?:✅|✔️|✔)\s*/,name:"check",tone:"ok"},{re:/^(?:❌|✖️|✖|⛔)\s*/,name:"close",tone:"bad"},{re:/^(?:⚠️|⚠|❗)\s*|^!\s+/,name:"alert",tone:"warn"},{re:/^(?:💡|🔎|📌)\s*/,name:"sparkles",tone:"tip"},{re:/^(?:🔥|⚡)\s*/,name:"fire",tone:"hot"},{re:/^(?:🟢)\s*/,name:"",tone:"dot-ok"},{re:/^(?:🟡)\s*/,name:"",tone:"dot-warn"},{re:/^(?:🔴)\s*/,name:"",tone:"dot-bad"}],ti=/(\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}|\p{Emoji_Modifier})*)/gu,ei=/\p{Extended_Pictographic}/u;function ve(t,e=!1){for(const a of Xs){if(!a.re.test(t))continue;const n=t.replace(a.re,""),s=a.name?`<span class="md-pill__i">${y(a.name,13)}</span>`:'<span class="md-pill__dot"></span>';return e||n.length>16?`<span class="md-mark md-mark--${a.tone}">${s}</span>${dt(n)}`:`<span class="md-pill md-pill--${a.tone}">${s}${dt(n)}</span>`}return null}function dt(t){let e=V(t);const a=[];return e=e.replace(/`([^`]+)`/g,(n,s)=>(a.push(s),`\0C${a.length-1}\0`)),e=e.replace(/!\[[^\]]*\]\(asset:([a-z0-9-]+)\)/gi,(n,s)=>{const i=Us[s.toLowerCase()];return i?`<img class="md-img" src="${i}" alt="" loading="lazy">`:""}),e=e.replace(/\*\*\*([^*]+)\*\*\*/g,"<strong><em>$1</em></strong>").replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/(^|[\s（(，。、])\*([^*\n]+)\*(?=[\s）)，。、]|$)/g,"$1<em>$2</em>").replace(/~~([^~]+)~~/g,"<del>$1</del>").replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,'<a class="md-link" href="$2" target="_blank" rel="noopener noreferrer">$1</a>').replace(/(^|[\s(（：:，,、；;])(https?:\/\/[^\s<）)，。；、！？】]+)/g,(n,s,i)=>{const l=(i.match(/[.,;:!?]+$/)||[""])[0],r=l?i.slice(0,-l.length):i;return`${s}<a class="md-link" href="${r}" target="_blank" rel="noopener noreferrer">${r}</a>${l}`}).replace(/(\d+(?:[.,]\d+)?)\s*(kcal|千卡|大卡|克|毫升|ml|g|%)/gi,(n,s,i)=>`<span class="md-num2">${s}<i class="md-u">${i}</i></span>`),e=tn(e),e=e.replace(ti,'<span class="md-emoji">$1</span>'),e=e.replace(/\u0000C(\d+)\u0000/g,(n,s)=>`<code>${a[Number(s)]}</code>`),e}const Ma=t=>/^[\d.,+\-~%≈<>（）()\s]*(?:kcal|千卡|大卡|g|克|ml|毫升|份|个|次|天|小时)?[\d.,+\-~%≈<>（）()\s]*$/i.test(t.trim()),ai=t=>/^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$/.test(t);function Ve(t){let e=t.trim();return e.startsWith("|")&&(e=e.slice(1)),e.endsWith("|")&&(e=e.slice(0,-1)),e.split("|").map(a=>a.trim())}const ni=t=>Ve(t).map(a=>{const n=a.startsWith(":"),s=a.endsWith(":");return n&&s?"center":s?"right":"left"}),si=[{re:/早餐|午餐|晚餐|加餐|夜宵|餐次/,name:"calendar"},{re:/热量|能量|kcal|卡/,name:"fire"},{re:/蛋白|肉|蛋|鱼/,name:"drumstick"},{re:/主食|碳水|谷|米|面/,name:"wheat"},{re:/蔬菜|绿叶|青菜/,name:"leaf"},{re:/水|汤|饮/,name:"droplet"}];function Re(t,e){const a=ve(t);let n=a||dt(t);if(e&&!a){const s=si.find(i=>i.re.test(t));s&&(n=`<span class="md-cell__ico">${y(s.name,13)}</span>${n}`)}return n}function ii(t,e){const a=ni(e),n=Ve(t[0]),s=t.slice(1).map(Ve),i=Math.max(n.length,...s.map(d=>d.length),2),l=[...Array(i)].map((d,p)=>U(n[p]||"",24)),r=s.map(d=>[...Array(i)].map((p,u)=>(d[u]||"").trim()));if(i>=3){const d=r.map(p=>{const u=Re(p[0],!0),m=p.slice(1).map((g,f)=>{const v=f+1,$=l[v]||"";return`<div class="md-mcell${Ma(g)?" md-mcell--num":""}${a[v]==="right"?" md-mcell--right":""}">
              ${$?`<span class="md-mcell__k">${V($)}</span>`:""}
              <span class="md-mcell__v">${Re(g,!1)}</span>
            </div>`}).join("");return`<div class="md-mrow" role="row">
          <div class="md-mrow__title" role="cell">${u}</div>
          ${m?`<div class="md-mrow__grid">${m}</div>`:""}
        </div>`}).join("");return`<div class="md-table md-table--cards" role="table" aria-label="${V(l[0]||"数据表")}">${d}</div>`}const c=l.map((d,p)=>`<th class="md-t-${a[p]||"left"}">${dt(d)}</th>`).join(""),o=r.map(d=>`<tr>${d.map((p,u)=>{const m=["md-t-"+(a[u]||"left")];return u===0&&m.push("md-first"),Ma(p)&&m.push("md-num"),`<td class="${m.join(" ")}">${Re(p,u===0)}</td>`}).join("")}</tr>`).join("");return`<div class="md-table md-table--simple"><table><thead><tr>${c}</tr></thead><tbody>${o}</tbody></table></div>`}function li(t){let e=t.trim();if(!e)return null;const a=e.indexOf("{"),n=e.lastIndexOf("}");a>=0&&n>a&&(e=e.slice(a,n+1)),e=e.replace(/[“”]/g,'"').replace(/,\s*([}\]])/g,"$1");try{const s=JSON.parse(e);return s&&typeof s=="object"&&!Array.isArray(s)?s:null}catch{return null}}const en=(t,e,a)=>Math.min(a,Math.max(e,t));function Sa(t){if(typeof t=="number")return Number.isFinite(t)?t:NaN;const e=String(t??"").replace(/[^\d.\-]/g,"");if(!e)return NaN;const a=parseFloat(e);return Number.isFinite(a)?a:NaN}const U=(t,e=40)=>String(t??"").replace(/[\u0000-\u001f]/g," ").replace(/\s+/g," ").trim().slice(0,e);function ct(t){if(!Number.isFinite(t))return"—";const e=Math.round(t*10)/10;return Number.isInteger(e)?String(e):e.toFixed(1)}let an=0;function ri(t){return(Array.isArray(t?.items)?t.items:Array.isArray(t?.data)?t.data:Array.isArray(t?.bars)?t.bars:[]).slice(0,7).map(a=>{if(a&&typeof a=="object"){const n=Sa(a.max??t?.max);return{label:U(a.label??a.name??a.title??a.x,32),value:Sa(a.value??a.v??a.y??a.amount),unit:U(a.unit||t.unit||t?.unit||"",8),max:Number.isFinite(n)&&n>0?n:null}}return{label:"",value:NaN,unit:"",max:null}}).filter(a=>a.label&&Number.isFinite(a.value)&&a.value>=0)}function ra(t,e,a="trend"){return`<div class="md-chart__head"><span class="md-chart__ico">${y(a,14)}</span><span class="md-chart__title">${V(t)}</span><span class="md-chart__tag">${V(e)}</span></div>`}function ci(t,e,a){const n=t.max!=null&&t.max>0,s=n?t.max:100,i=t.value>s+1e-6,l=en(t.value/s*100,0,100),r=Math.round(i?t.value/s*100:l),c=2*Math.PI*34,o=c*(1-l/100),d=`mdrg${++an}`,p=V(t.unit),u=i?`超出 ${ct(t.value-s)}${p}`:n?t.value<=0?`目标 ${ct(s)}${p}，记一餐后实时更新`:`还差 ${ct(Math.max(0,s-t.value))}${p}`:"继续记录，进度会实时更新";return`<div class="md-chart md-chart--ring">
    ${ra(e,i?"已超出":"环形进度","scale")}
    <div class="md-ring">
      <div class="md-ring__gauge">
        <svg viewBox="0 0 84 84" aria-hidden="true">
          <defs><linearGradient id="${d}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${i?"#ffc19f":"#b5dc7f"}"/><stop offset="100%" stop-color="${i?"#ff7f5c":"#6fae37"}"/>
          </linearGradient></defs>
          <circle class="md-ring__bg" cx="42" cy="42" r="34"/>
          <circle class="md-ring__bar${i?" md-ring__bar--over":""}" cx="42" cy="42" r="34"
            stroke="url(#${d})" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${o.toFixed(2)}"
            transform="rotate(-90 42 42)"/>
        </svg>
        <div class="md-ring__center"><b>${r}%</b><span>${i?"已超出":"已完成"}</span></div>
      </div>
      <div class="md-ring__info">
        <div class="md-ring__label">${kt(t.label)}</div>
        <div class="md-ring__val"><b>${ct(t.value)}</b>${n?`<i>/ ${ct(s)}${t.unit?`<span class="md-u">${p}</span>`:""}</i>`:t.unit?`<i><span class="md-u">${p}</span></i>`:""}</div>
        <div class="md-ring__hint">${u}</div>
      </div>
    </div>
    ${a?`<div class="md-chart__note">${kt(a)}</div>`:""}
  </div>`}function oi(t,e,a){const o=t.length,d=t.map(C=>C.value);let p=Math.min(...d),u=Math.max(...d);const m=Math.max(1,u-p);p-=m*.2,u+=m*.2;const g=C=>12+C*274/Math.max(1,o-1),f=C=>20+(u-C)/(u-p)*78,v=t.map((C,J)=>({...C,x:g(J),y:f(C.value)})),$=v.map((C,J)=>`${J===0?"M":"L"}${C.x.toFixed(1)},${C.y.toFixed(1)}`).join(" "),S=`${$} L${v[o-1].x.toFixed(1)},98 L${v[0].x.toFixed(1)},98 Z`,b=`mdlg${++an}`,T=+(t[o-1].value-t[0].value).toFixed(1),M=t[0].unit||"",E=Math.abs(T)<.05?"持平":`${T>0?"+":""}${ct(T)}${M}`,N=[.25,.5,.75].map(C=>`<line x1="12" y1="${(20+C*78).toFixed(1)}" x2="286" y2="${(20+C*78).toFixed(1)}" class="md-line__grid"/>`).join(""),F=v.map((C,J)=>`<circle cx="${C.x.toFixed(1)}" cy="${C.y.toFixed(1)}" r="${J===o-1?4.2:2.6}" class="md-line__dot${J===o-1?" md-line__dot--last":""}"/>`).join(""),z=o<=4?1:(o<=6,2),H=v.map((C,J)=>{if(!(J===0||J===o-1)&&J%z!==0)return"";const w=J===0?"start":J===o-1?"end":"middle";return`<text x="${C.x.toFixed(1)}" y="118" text-anchor="${w}" class="md-line__x">${V(Zs(C.label))}</text>`}).join(""),et=`<text x="${v[0].x.toFixed(1)}" y="${(v[0].y-8).toFixed(1)}" text-anchor="start" class="md-line__v">${ct(v[0].value)}</text>
    <text x="${v[o-1].x.toFixed(1)}" y="${(v[o-1].y-8).toFixed(1)}" text-anchor="end" class="md-line__v md-line__v--last">${ct(v[o-1].value)}${M?`<tspan class="md-line__u"> ${V(M)}</tspan>`:""}</text>`;return`<div class="md-chart md-chart--line">
    ${ra(e,E,"trend")}
    <div class="md-line">
      <svg viewBox="0 0 300 126" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${V(e)}">
        <defs><linearGradient id="${b}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#7cb342" stop-opacity=".26"/><stop offset="100%" stop-color="#7cb342" stop-opacity="0"/>
        </linearGradient></defs>
        ${N}
        <path d="${S}" fill="url(#${b})"/>
        <path d="${$}" class="md-line__path"/>
        ${F}${H}${et}
      </svg>
    </div>
    ${a?`<div class="md-chart__note">${kt(a)}</div>`:""}
  </div>`}function di(t){if(!t)return"";const e=ri(t);if(!e.length)return"";const a=U(t.type,16).toLowerCase(),n=U(t.title,26)||"数据一览",s=U(t.note,60);if(/line|trend|spark|曲线|趋势图/.test(a)&&e.length>=2)return oi(e,n,s);const l=/ring|donut|gauge|环形|圆环/.test(a),r=l||a==="progress"||e.some(u=>u.max);if((l||r)&&e.length===1)return ci(e[0],n,s);const c=r?"progress":"bar",o=U(t.title,26)||(c==="progress"?"完成进度":"数据对比"),d=Math.max(...e.map(u=>u.value),1),p=e.slice(0,6).map((u,m)=>{const g=u.max||d,f=en(u.value/g*100,0,100),v=u.value>g+1e-6,$=f<=0?0:Math.max(4,Math.round(f)),S=Math.round(u.value/g*100),b=c==="progress"&&u.max?`${ct(u.value)} / ${ct(u.max)}${u.unit?`<i class="md-u">${V(u.unit)}</i>`:""}`:`${ct(u.value)}${u.unit?`<i class="md-u">${V(u.unit)}</i>`:""}`,T=c==="progress"?`<span class="md-chart__pct${v?" md-chart__pct--over":""}">${v?"+":""}${S}%</span>`:"";return`<div class="md-chart__row">
        <div class="md-chart__lb"><span class="md-chart__label">${kt(u.label)}</span><span class="md-chart__val"><b>${b}</b>${T}</span></div>
        <div class="md-chart__track"><i class="md-chart__fill${v?" md-chart__fill--over":""}" style="--w:${$}%;--d:${m*55}ms"></i></div>
      </div>`}).join("");return`<div class="md-chart md-chart--${c}">
    ${ra(o,c==="progress"?"进度":"对比",c==="progress"?"scale":"trend")}
    <div class="md-chart__rows">${p}</div>
    ${s?`<div class="md-chart__note">${kt(s)}</div>`:""}
  </div>`}function pi(t){if(!t)return"";const e=Array.isArray(t.items)?t.items:t.items&&typeof t.items=="object"?Object.entries(t.items).map(([u,m])=>m&&typeof m=="object"?{label:u,...m}:{label:u,value:m}):[],a=U(t.tone||t.type,16).toLowerCase(),n=/meal|餐/.test(a)?"meal":/warn|alert|注意|提醒/.test(a)?"warn":/tip|note|建议/.test(a)?"tip":"summary",s=U(t.title,26)||"速览",i=U(t.subtitle||t.sub,40),l=U(t.note,80),r=U(t.emoji||t.icon,32),c=Xa(r),o=r&&(ei.test(r)||c)?r:n==="meal"?"🍽️":n==="warn"?"⚠️":n==="tip"?"💡":"🥗",d=e.slice(0,6).map(u=>({label:U(u?.label??u?.name??u?.title,32),value:U(u?.value??u?.amount??u?.num,32),unit:U(u?.unit,8),note:U(u?.note??u?.desc,30)})).filter(u=>u.label&&u.value);if(!d.length)return"";const p=d.map(u=>`<div class="md-card__item">
        <span class="md-card__label">${kt(u.label)}</span>
        <span class="md-card__value${/^[\d.,+\-~≈<>%]+$/.test(u.value)?" md-card__value--num":""}">${V(u.value)}${u.unit?`<i class="md-u">${V(u.unit)}</i>`:""}</span>
        ${u.note?`<span class="md-card__note">${V(u.note)}</span>`:""}
      </div>`).join("");return`<div class="md-card md-card--${n}">
    <div class="md-card__head">
      <span class="md-card__emoji" aria-hidden="true">${c||V(o)}</span>
      <div class="md-card__ht"><div class="md-card__title">${kt(s)}</div>${i?`<div class="md-card__sub">${kt(i)}</div>`:""}</div>
    </div>
    <div class="md-card__grid md-card__grid--n${Math.min(6,d.length)}">${p}</div>
    ${l?`<div class="md-card__foot">${kt(l)}</div>`:""}
  </div>`}const ui=[{re:/热量|能量|卡路里|kcal|油脂|脂肪|油炸/,name:"fire"},{re:/蛋白|肉|蛋|鱼|水产|豆/,name:"drumstick"},{re:/主食|碳水|谷|米|面|薯/,name:"wheat"},{re:/水|饮|盐|汤/,name:"droplet"},{re:/早餐/,name:"sunrise"},{re:/午餐|中餐/,name:"sun"},{re:/晚餐|夜宵|晚间/,name:"sunset"},{re:/加餐|零食|甜|水果/,name:"cookie"},{re:/份量|克数|总量|预算|估算/,name:"scale"},{re:/中医|体质|忌口|过敏/,name:"shield"},{re:/运动|跑步|走路|消耗/,name:"trend"},{re:/时间|几点|餐次|间隔/,name:"calendar"}];function mi(t,e){const a=ui.find(o=>o.re.test(e))?.name||"leaf";if(t>=4)return`<h4 class="md-h md-h4">${dt(e)}</h4>`;const n=e.match(/^(\d{1,2})\s*[·.、)]\s*(.*)$/),s=n?n[1]:"",i=n?n[2]:e,l=i.indexOf("·"),r=l>0?i.slice(0,l).trim():"",c=l>0?i.slice(l+1).trim():i;return`<h3 class="md-h md-h3 md-h3--rich">
    ${s?`<span class="md-h3__num">${s}</span>`:`<span class="md-h3__ico">${y(a,15)}</span>`}
    <span class="md-h3__body">${r?`<span class="md-h3__src">${dt(r)}</span>`:""}<span class="md-h3__title">${dt(c)}</span></span>
  </h3>`}function gi(t){let e="",a=-1,n="";for(const s of t){const i=Math.min(2,Math.floor(s.indent/2));if(i>a)for(let r=a;r<i;r++)n=s.ordered?"ol":"ul",e+=`<${n}>`,a++;else if(i<a)for(;a>i;)e+=`</${n}>`,a--;const l=ve(s.text,!0);e+=l?`<li class="md-li--marked">${l}</li>`:`<li>${dt(s.text)}</li>`}for(;a>=0;)e+=`</${n}>`,a--;return`<div class="md-list">${e}</div>`}function nn(t,e={}){const a=String(t||"").replace(/\r\n?/g,`
`).replace(/\u0000/g,"").replace(/^(\s*)[•·]\s+/gm,"$1- ").replace(/^(\s*)(\d+)、\s*/gm,"$1$2. ").split(`
`);let n="",s=0;const i=l=>{if(!l.length)return"";const r=l.join(`
`).trim();if(!r)return"";const c=r.match(/^\*\*([^*\n]{2,24})\*\*$/);return c?`<h4 class="md-h md-h4 md-h4--plain">${dt(c[1])}</h4>`:`<p>${(r.includes(`
`)?null:ve(r))||dt(r).replace(/\n/g,"<br>")}</p>`};for(;s<a.length;){const r=a[s].trim();if(!r){s++;continue}if(r.startsWith("```")){const p=r.slice(3).trim().toLowerCase().split(/\s+/)[0]||"",u=[];let m=!1;for(s++;s<a.length;){if(a[s].trim().startsWith("```")){m=!0,s++;break}u.push(a[s]),s++}if(p==="chart"||p==="card"){if(!m){e.streaming&&(n+='<div class="md-rich-skeleton" aria-hidden="true"><i></i><i></i><i></i></div>');continue}const g=li(u.join(`
`)),f=g?p==="chart"?di(g):pi(g):"";f&&(n+=f);continue}n+=`<pre class="md-code${p?" md-code--"+p.replace(/[^a-z0-9]/gi,""):""}"><code>${V(u.join(`
`))}</code></pre>`;continue}const c=r.match(/^(#{1,6})\s+(.*)$/);if(c){const d=Math.min(4,c[1].length);n+=mi(d,c[2]),s++;continue}if(/^(-{3,}|\*{3,}|_{3,})$/.test(r)){n+='<hr class="md-hr">',s++;continue}if(r.includes("|")&&s+1<a.length&&ai(a[s+1])){const d=[r],p=a[s+1];for(s+=2;s<a.length&&a[s].trim().includes("|")&&a[s].trim();)d.push(a[s].trim()),s++;n+=ii(d,p);continue}if(r.startsWith(">")){const d=[];for(;s<a.length&&a[s].trim().startsWith(">");)d.push(a[s].trim().replace(/^>\s?/,"")),s++;const p=d.join(" "),u=/^(?:✅|✔️|✔)/.test(p.trim())?" md-quote--ok":/^(?:⚠️|⚠|❗|❌|✖)/.test(p.trim())?" md-quote--warn":"";n+=`<blockquote class="md-quote${u}">${d.map(m=>ve(m)||dt(m)).join("<br>")}</blockquote>`;continue}if(/^([-*+]|\d+[.)])\s+/.test(r)){const d=[];for(;s<a.length;){const p=a[s],u=p.trim(),m=u.match(/^([-*+]|\d+[.)])\s+(.*)$/);if(!m){if(!u)break;d.length&&(d[d.length-1].text+=" "+u),s++;continue}const g=p.length-p.trimStart().length;d.push({indent:g,ordered:/\d/.test(m[1]),text:m[2]}),s++}n+=gi(d);continue}const o=[];for(;s<a.length&&a[s].trim()&&!/^(#{1,6}\s|>|```|[-*+]\s|\d+[.)]\s)/.test(a[s].trim());)o.push(a[s]),s++;o.length||(o.push(a[s]||""),s++),n+=i(o)}return n}const sn=[[["青苹果"],"🍏"],[["苹果","红富士","国光苹果"],"🍎"],[["香蕉","甘蕉","芭蕉"],"🍌"],[["橙子","脐橙","血橙","柑橘","橘子","桔子","砂糖橘","沙糖桔","蜜橘","沃柑","橙"],"🍊"],[["柠檬"],"🍋"],[["西瓜","无籽西瓜"],"🍉"],[["葡萄","提子","青提","红提","巨峰"],"🍇"],[["蓝莓"],"🫐"],[["草莓"],"🍓"],[["樱桃","车厘子"],"🍒"],[["冬枣","青枣"],"food:jujube"],[["红枣","大枣","酸枣","沙枣","蜜枣","椰枣","枣"],"food:redjujube"],[["水蜜桃","油桃","黄桃","蟠桃","桃子","桃"],"🍑"],[["雪梨","鸭梨","香梨","酥梨","皇冠梨","梨"],"🍐"],[["猕猴桃","奇异果"],"🥝"],[["芒果"],"🥭"],[["菠萝","凤梨"],"🍍"],[["椰子","椰肉"],"🥥"],[["牛油果","鳄梨"],"🥑"],[["哈密瓜","甜瓜","香瓜","木瓜","白兰瓜","羊角蜜"],"🍈"],[["火龙果","红心火龙果"],"🍈"],[["石榴"],"🍒"],[["柿子"],"🍊"],[["山楂"],"🍒"],[["荔枝"],"🍒"],[["龙眼","桂圆"],"🍒"],[["杨梅"],"🍓"],[["桑葚","蔓越莓"],"🫐"],[["西梅","李子","黑布林","杏子","杏"],"🍑"],[["枇杷","柚子","西柚","葡萄柚","文旦"],"🍊"],[["橄榄","青橄榄"],"🫒"],[["百香果"],"🥝"],[["菠萝蜜"],"🍍"],[["榴莲"],"🍍"],[["无花果"],"🍈"],[["枸杞"],"🍒"],[["圣女果","小番茄"],"🍅"],[["西兰花","绿菜花","菜花","花菜"],"🥦"],[["番茄","西红柿"],"🍅"],[["黄瓜","青瓜","冬瓜","苦瓜","丝瓜","西葫芦","佛手瓜","秋葵"],"🥒"],[["胡萝卜","红萝卜"],"🥕"],[["白萝卜","青萝卜","萝卜"],"🥬"],[["茄子"],"🍆"],[["玉米","玉米粒","玉米棒"],"🌽"],[["土豆","马铃薯","洋芋"],"🥔"],[["红薯","地瓜","山芋","紫薯"],"🍠"],[["南瓜","贝贝南瓜"],"🎃"],[["蘑菇","香菇","平菇","金针菇","杏鲍菇","口蘑","木耳","银耳"],"🍄"],[["青椒","彩椒","甜椒","柿子椒"],"🫑"],[["辣椒","小米辣","朝天椒","尖椒","干辣椒"],"🌶️"],[["洋葱","紫洋葱"],"🧅"],[["大蒜","蒜瓣","蒜末","蒜"],"🧄"],[["大白菜","小白菜","娃娃菜","白菜","青菜","菠菜","油菜","生菜","油麦菜","空心菜","茼蒿","芥蓝","菜心","卷心菜","包菜","甘蓝","紫甘蓝","苋菜","芹菜","西芹","香菜","韭菜","蒜苗","香葱","大葱","芦笋"],"🥬"],[["豆角","四季豆","长豆角","豇豆","豌豆","毛豆","荷兰豆","甜豆","豆芽","绿豆芽","黄豆芽"],"🫛"],[["豆浆","豆奶","豆腐脑"],"🥛"],[["豆腐","豆干","香干","腐竹","豆腐皮","千张","豆类","红豆","绿豆","黄豆","黑豆","鹰嘴豆"],"🫘"],[["莲藕","藕"],"🪷"],[["山药","芋头","芋艿"],"🥔"],[["生姜","老姜","姜丝","姜"],"🫚"],[["海带","紫菜","裙带菜"],"🌿"],[["竹笋","冬笋","春笋","笋"],"🎋"],[["花生米","花生酱","花生"],"🥜"],[["核桃","杏仁","腰果","开心果","榛子","夏威夷果","碧根果","板栗","栗子","坚果"],"🌰"],[["芝麻","黑芝麻","白芝麻"],"🫘"],[["奇亚籽","亚麻籽"],"🌾"],[["燕麦片","燕麦","麦片","全麦","藜麦","糙米","小米","黑米","薏米","薏仁","大麦","小麦","杂粮","谷物"],"🌾"],[["白米饭","糙米饭","大米饭","蒸米饭","米饭","炒饭","盖饭"],"🍚"],[["小米粥","八宝粥","燕麦粥","稀饭","粥"],"🥣"],[["意大利面","荞麦面","挂面","拉面","面条","意面","米线","米粉","河粉","粉丝","粉条"],"🍜"],[["全麦面包","吐司","欧包","面包","馒头","花卷"],"🍞"],[["包子","饺子","馄饨","抄手","汤圆","烧麦"],"🥟"],[["手抓饼","煎饼","烙饼","油条","饼"],"🫓"],[["粽子"],"🍙"],[["寿司"],"🍣"],[["汉堡"],"🍔"],[["披萨"],"🍕"],[["薯条"],"🍟"],[["炸鸡"],"🍗"],[["三明治"],"🥪"],[["热狗","香肠","火腿肠","腊肠"],"🌭"],[["塔可","墨西哥卷"],"🌮"],[["芝士蛋糕","慕斯","蛋糕"],"🍰"],[["曲奇","饼干"],"🍪"],[["甜甜圈"],"🍩"],[["蛋挞","派"],"🥧"],[["巧克力"],"🍫"],[["奶糖","软糖","硬糖","糖果","冰糖"],"🍬"],[["冰淇淋","冰激凌","雪糕"],"🍦"],[["布丁"],"🍮"],[["爆米花"],"🍿"],[["水煮蛋","煮鸡蛋","荷包蛋","煎蛋","炒蛋","鸡蛋","鸭蛋","鹌鹑蛋","皮蛋","咸蛋","蛋清","蛋黄"],"🥚"],[["鸡胸肉","鸡脯肉","鸡胸","鸡腿","鸡翅","鸡爪","鸡排","鸡块","鸡肉","烤鸡","烧鸡","白切鸡","鸡"],"🍗"],[["鸭肉","鸭腿","烤鸭","鸭"],"🦆"],[["牛肉丸","牛肉","牛腩","牛排","肥牛","牛腱","牛里脊"],"🥩"],[["五花肉","培根","腊肉","猪肉","猪里脊","猪排","瘦肉","里脊肉"],"🥓"],[["排骨","羊排","羊肉串","羊肉","羊腿","羊"],"🍖"],[["火腿"],"🍖"],[["鲈鱼","三文鱼","鲑鱼","鳕鱼","带鱼","草鱼","鲫鱼","鲤鱼","黄鱼","鳗鱼","金枪鱼","龙利鱼","巴沙鱼","鱼片","鱼肉","鱼"],"🐟"],[["小龙虾"],"🦞"],[["基围虾","大虾","虾仁","明虾","青虾","虾滑","虾"],"🦐"],[["大闸蟹","螃蟹","蟹肉","蟹"],"🦀"],[["蛤蜊","花甲","扇贝","生蚝","牡蛎","青口","蚬子","贝类"],"🦪"],[["鱿鱼","章鱼","墨鱼","八爪鱼"],"🦑"],[["纯牛奶","鲜牛奶","脱脂奶","全脂奶","牛乳","牛奶","酸奶","奶"],"🥛"],[["奶酪","芝士","干酪"],"🧀"],[["黑咖啡","咖啡","拿铁","美式"],"☕"],[["绿茶","红茶","乌龙茶","花茶","茶水","茶"],"🍵"],[["白开水","矿泉水","纯净水","温水","饮用水"],"💧"],[["果汁","橙汁","苹果汁"],"🧃"],[["可乐","汽水","碳酸饮料"],"🥤"],[["啤酒"],"🍺"],[["葡萄酒","红酒"],"🍷"],[["奶茶"],"🧋"],[["蜂蜜"],"🍯"],[["食盐","盐"],"🧂"],[["蔬菜沙拉","沙拉","轻食"],"🥗"],[["火锅","麻辣烫","冒菜","关东煮"],"🍲"],[["鸡汤","排骨汤","蔬菜汤","汤羹","汤"],"🍲"],[["炖菜","红烧","咖喱"],"🍲"],[["便当","盒饭"],"🍱"],[["外卖"],"🥡"]],hi=sn.flatMap(([t,e])=>t.map(a=>({key:a,icon:e}))).sort((t,e)=>e.key.length-t.key.length||t.key.localeCompare(e.key)),Ea=new Set([...sn.map(([,t])=>t),"🍽️","🥗","🍎","🍏","🍇","🍊","🍌","🍓","🍑","🍐","🍉","🍒","🥝","🥭","🍍","🥥","🥑","🫐","🍋","🍈","🫒","🌰","🥜","🍗","🥩","🐟","🦐","🥚","🥛","🍞","🍜","🍚","🍲","🍱","🥡","🥦","🍅","🥬"]),fi=new Set(["food:jujube","food:redjujube"]);function vi(t){return fi.has(String(t||"").trim())}function Se(t){return t?vi(t)||Ea.has(t)?!0:Ea.has(t.replace(/\uFE0F/g,"")):!1}function Et(t){const e=String(t||"");if(!e)return[];const a=[],n=[];for(const s of hi){let i=e.indexOf(s.key);for(;i>=0;){const l=i+s.key.length;a.some(([r,c])=>i<c&&l>r)||(a.push([i,l]),n.push({key:s.key,icon:s.icon,pos:i,end:l})),i=e.indexOf(s.key,l)}}return n.sort((s,i)=>s.pos-i.pos||i.end-s.end)}function ee(t){return Et(String(t||"").replace(/\*\*/g,"").trim())[0]?.icon||null}const bi=/哪个|谁|对比|比较|还是|vs|VS|区别|相差|哪个热量|哪个更/;function yi(t){const e=[];for(const a of t)e.some(n=>n.icon===a.icon)||e.push({name:a.key,icon:a.icon});return e}function ln(t,e){const a=String(e||""),n=a.match(/\*\*([^*\n]{1,24})\*\*\s*每\s*100g/);if(n){const c=ee(n[1]);if(c)return{mode:"single",icon:c,name:n[1].trim(),foods:[{name:n[1].trim(),icon:c}]}}if(a.match(/每\s*100g\s*可食部热量：\*\*([^*\n]+)\*\*/)){const c=[],o=/\*\*([^*\n]+)\*\*/g;let d;for(;d=o.exec(a);){const p=ee(d[1]);if(p&&!c.some(u=>u.icon===p)&&c.push({name:d[1].trim(),icon:p}),c.length>=2)break}if(c.length>=2)return{mode:"compare",icon:c[0].icon,name:c[0].name,foods:c}}const i=String(t||"").replace(/\s+/g,""),l=Et(i),r=yi(l);return r.length>=2&&bi.test(i)?{mode:"compare",icon:r[0].icon,name:r[0].name,foods:r.slice(0,2)}:l.length?{mode:"single",icon:l[0].icon,name:l[0].key,foods:[{name:l[0].key,icon:l[0].icon}]}:{mode:"none",icon:"",name:"",foods:[]}}const Ee="⚖️",q=(t,e)=>"```"+t+`
`+JSON.stringify(e)+"\n```",$i=/\p{Extended_Pictographic}/u,X=t=>Math.round(t),P=t=>String(Math.round(t)),ae=(t,e=30)=>t.replace(/\s+/g," ").trim().slice(0,e);function rn(t){return t===1?"10 元档":t===2?"30 元档":"50 元档"}function ki(t){if(!t)return{done:0,total:0};let e=0;return t.meals.forEach(a=>{a.items.length&&a.items.every(n=>n.done)&&e++}),{done:e,total:t.meals.length}}function La(t){const e=new Set(t.map(s=>s.date));let a=0;const n=new Date;e.has(L(n))||n.setDate(n.getDate()-1);for(let s=0;s<400;s++){const i=L(n);if(!e.has(i))break;a++,n.setDate(n.getDate()-1)}return a}function xi(t){let e=null,a=null;const n="数据来源：中国疾控中心营养与健康所",s=t.match(/\*\*([^*\n]{1,24})\*\*\s*每\s*100g/),i=c=>{const o=t.match(new RegExp(`\\|\\s*${c}\\s*\\|\\s*([\\d.]+)\\s*(kcal|g|mg)?`));return o?{value:o[1],unit:o[2]||""}:null},l=i("能量");if(s&&l){const c=[{label:"能量",...l},i("蛋白质")?{label:"蛋白质",...i("蛋白质")}:null,i("脂肪")?{label:"脂肪",...i("脂肪")}:null,i("碳水化合物")?{label:"碳水",...i("碳水化合物")}:null].filter(Boolean);c.length>=2&&(e={kind:"card",md:q("card",{type:"summary",title:`${ae(s[1],10)} · 每100g`,emoji:ee(s[1])||"🔍",items:c,note:`${n}「食物营养成分查询平台」`})})}const r=t.match(/每\s*100g\s*可食部热量：\*\*([^*\n]+)\*\*\s*([\d.]+)\s*kcal[，,]\s*\*\*([^*\n]+)\*\*\s*([\d.]+)\s*kcal/);if(r){const c=ae(r[1],10),o=ae(r[3],10),d=ee(c)||"",p=ee(o)||"",u=Number(r[2]),m=Number(r[4]);if(a={kind:"chart",md:q("chart",{type:"bar",title:"每 100g 热量对比",unit:"kcal",items:[{label:d?`${d} ${c}`:c,value:u},{label:p?`${p} ${o}`:o,value:m}],note:`${n}「食物营养成分查询平台」`})},!e&&Number.isFinite(u)&&Number.isFinite(m)){const g=u>=m?c:o,f=Math.abs(u-m);e={kind:"card",md:q("card",{type:"summary",title:"热量对比结论",emoji:Ee,items:[{label:d?`${d} ${c}`:c,value:u,unit:"kcal"},{label:p?`${p} ${o}`:o,value:m,unit:"kcal"},{label:"相差",value:+f.toFixed(1),unit:"kcal"}],note:`每 100g 可食部：${g}热量更高，选低热量的一方更利于控制总摄入。`})}}}return{card:e,chart:a}}function _i(t){const e=_(),a=e.profile;if(!a)return null;const n=pt(a),s=Jt(),i=Kt(s),l=Math.max(0,X(n.budget-i.kcal)),r=[];if(t.includes("record")&&(r.push({label:"今日已记",value:P(i.kcal),unit:"kcal"}),r.push({label:"还可安排",value:P(l),unit:"kcal"})),t.includes("plan"))if(e.plan){const c=he(e.plan);r.push({label:"计划进度",value:`${c.done}/${c.total}`,unit:"餐"}),r.push({label:"当前偏好",value:`${e.plan.flavor}·${rn(e.plan.tier)}`})}else r.push({label:"计划",value:"待重排"});if(t.includes("trend")){const c=[...e.weights].sort((d,p)=>(d.date+d.time).localeCompare(p.date+p.time)),o=c[c.length-1];o&&r.push({label:"最新体重",value:o.value.toFixed(1),unit:"kg"}),r.push({label:"目标体重",value:String(a.targetWeight),unit:"kg"}),r.push({label:"目标周期",value:String(a.targetWeeks||16),unit:"周"})}return t.includes("profile")&&(r.push({label:"当前忌口",value:a.allergens.length?ae(a.allergens.join("、"),12):"无"}),t.includes("plan")||r.push({label:"今日预算",value:P(n.budget),unit:"kcal"})),r.length?{kind:"card",md:q("card",{type:"summary",title:"已同步到 App",emoji:"✅",items:r.slice(0,4),note:"对应页面与管家上下文已同步更新。"})}:null}function wi(t,e){const a=_(),n=a.profile;if(!n)return{before:[],after:[]};const s=t.replace(/\s+/g,""),i=pt(n),l=Jt(),r=Kt(l),c=Math.max(0,X(i.budget-r.kcal)),o=r.kcal>i.budget,d=a.plan?qe(a.plan):null,p=ki(d),u=[],m=[];let g=!1,f=!1,v=!1;const $=w=>{!w||g||(u.push(w),g=!0)},S=w=>{!w||f||(m.push(w),f=!0)},b=w=>{!w||v||(m.push({kind:"card",md:w}),v=!0)},T=e.changedKinds||[];if(T.length){if($(_i(T)),!f)if(T.includes("plan")&&a.plan){const w=he(a.plan);S({kind:"chart",md:q("chart",{type:"ring",title:"7 日计划完成度",items:[{label:"已打卡",value:w.done,max:Math.max(1,w.total),unit:"餐"}],note:d?`今天计划合计 ${d.total} kcal，已打卡 ${p.done}/${p.total} 餐。`:void 0})})}else T.includes("record")?S({kind:"chart",md:q("chart",{type:"ring",title:"今日热量进度",items:[{label:"已摄入",value:X(r.kcal),max:Math.max(1,i.budget),unit:"kcal"}],note:o?`已超出预算 ${P(r.kcal-i.budget)} kcal。`:`还可安排 ${P(c)} kcal。`})}):T.includes("trend")&&ja(a.weights,n,S);if(T.includes("plan")&&a.plan){const w=qe(a.plan);w&&b(Aa(w))}return{before:u,after:m}}if(e.officialRef){const w=xi(e.officialRef);$(w.card),S(w.chart)}const M=/还能吃|剩多少|还剩|剩余|预算还|够不够|今天怎么吃|今天吃多少|今日预算|热量还/.test(s),E=/计划|采购|食谱|一周|7天|七天|明天吃什么|明天吃啥|下周吃什么/.test(s),N=/外卖|食堂|下馆子|聚餐|晚餐|早餐|午餐|加餐|夜宵|吃什么|怎么吃|怎么点|搭配|点餐/.test(s)&&!E,F=/平台期|体重|趋势|周报|不掉|卡住|瘦了|掉秤|减重进展/.test(s),z=/蛋白质|蛋白/.test(s)&&!M&&!E&&!N&&!F,H=/喝水|饮水|喝多少水|水分|口渴/.test(s),et=/运动|跑步|健身|走路|步数|锻炼|消耗/.test(s),C=/体质|痰湿|湿气|阳虚|阴虚|气虚|气郁|血瘀|特禀|平和|食养方向|养生/.test(s),J=/情绪|压力|焦虑|嘴馋|忍不住|暴食|心情|崩溃/.test(s),ft=/^(你好|您好|嗨|哈喽|hi|hello|谢谢|感谢|你是谁|你能做什么|能帮我什么|怎么用)/i.test(s)||s.length<=4;if(M&&($({kind:"card",md:q("card",{type:"summary",title:"今日热量账本",emoji:"🥗",items:[{label:"剩余可用",value:P(c),unit:"kcal"},{label:"已记录",value:P(r.kcal),unit:"kcal"},{label:"今日预算",value:P(i.budget),unit:"kcal"}],note:o?`已超出预算 ${P(r.kcal-i.budget)} kcal，下一餐清淡一点、多走一走就好。`:`已用掉今日预算的 ${i.budget?Math.round(r.kcal/i.budget*100):0}%，还可以安排 ${P(c)} kcal。`})}),S({kind:"chart",md:q("chart",{type:"progress",title:"三大营养素进度",items:[{label:"蛋白质",value:X(r.protein),max:i.protein,unit:"g"},{label:"脂肪",value:X(r.fat),max:i.fat,unit:"g"},{label:"碳水",value:X(r.carb),max:i.carb,unit:"g"}],note:`今日目标：蛋白质 ${i.protein}g · 脂肪 ${i.fat}g · 碳水 ${i.carb}g`})})),E)if(a.plan){const w=a.plan,B=he(w);$({kind:"card",md:q("card",{type:"summary",title:"当前 7 日计划",emoji:"📅",items:[{label:"计划偏好",value:`${w.flavor}·${rn(w.tier)}`},{label:"完成进度",value:`${B.done}/${B.total}`,unit:"餐"},{label:"今日热量",value:d?P(d.total):"—",unit:d?"kcal":""}],note:d?`今天已打卡 ${p.done}/${p.total} 餐；计划页可展开查看与打卡。`:"今天不在本计划日期范围内，可以按当前偏好重排新一期。"})}),S({kind:"chart",md:q("chart",{type:"ring",title:"7 日计划完成度",items:[{label:"已打卡",value:B.done,max:Math.max(1,B.total),unit:"餐"}],note:`采购清单共 ${w.shopping.reduce((Z,K)=>Z+K.items.length,0)} 项，已随计划同步。`})}),d&&b(Aa(d))}else $({kind:"card",md:q("card",{type:"summary",title:"还没有 7 日计划",emoji:"📅",items:[{label:"今日预算",value:P(i.budget),unit:"kcal"},{label:"蛋白质目标",value:String(i.protein),unit:"g"},{label:"饮水目标",value:String(i.water||1500),unit:"ml"}],note:"可以对我说「按清淡 30 元档排一版 7 日计划」，我会排好后同步到计划页。"})});if(N&&!M&&!E){const w=Math.max(120,Math.min(c||120,Math.round(i.budget*.35)));$({kind:"card",md:q("card",{type:"meal",title:"这一餐的预算参考",emoji:"🍽️",items:[{label:"今日剩余",value:P(c),unit:"kcal"},{label:"本餐建议",value:P(w),unit:"kcal"},{label:"蛋白质缺口",value:P(Math.max(0,X(i.protein-r.protein))),unit:"g"}],note:`按剩余预算 ${P(c)} kcal 搭配，优先蒸、煮、白灼和清炒。`})}),S({kind:"chart",md:q("chart",{type:"ring",title:"今日热量进度",items:[{label:"已摄入",value:X(r.kcal),max:Math.max(1,i.budget),unit:"kcal"}],note:o?`已超出预算 ${P(r.kcal-i.budget)} kcal。`:`还可安排 ${P(c)} kcal。`})})}if(z){const w=Math.max(0,X(i.protein-r.protein));$({kind:"card",md:q("card",{type:"summary",title:"今日蛋白质账本",emoji:"🥩",items:[{label:"已摄入",value:P(r.protein),unit:"g"},{label:"目标",value:String(i.protein),unit:"g"},{label:"还差",value:P(w),unit:"g"}],note:w>0?"优先用鸡蛋、鱼虾、鸡胸肉、豆腐和奶类补齐，分散到下一两餐更好吸收。":"蛋白质已经达标，下一餐正常搭配蔬菜和主食即可。"})}),S({kind:"chart",md:q("chart",{type:"ring",title:"今日蛋白质进度",items:[{label:"蛋白质",value:X(r.protein),max:Math.max(1,i.protein),unit:"g"}],note:`已摄入 ${X(r.protein)}g，距目标还差 ${P(w)}g。`})})}if(F){const w=[...a.weights].sort((B,Z)=>(B.date+B.time).localeCompare(Z.date+Z.time));if(w.length){const B=w[w.length-1],Z=new Date;Z.setDate(Z.getDate()-29);const K=L(Z),lt=w.filter(vt=>vt.date>=K),zt=lt.length?lt[0]:w[0],Lt=B.value-zt.value,jt=Math.max(0,B.value-n.targetWeight),Le=new Date;Le.setDate(Le.getDate()-6);const hn=L(Le),Vt=new Map;for(const vt of a.records)vt.date>=hn&&vt.date<=L()&&Vt.set(vt.date,(Vt.get(vt.date)||0)+vt.totalKcal);const je=Vt.size?Math.round([...Vt.values()].reduce((vt,vn)=>vt+vn,0)/Vt.size):0,fn=Math.abs(Lt)<.05?"较月初持平":`较月初 ${Lt>0?"+":""}${Lt.toFixed(1)} kg`;$({kind:"card",md:q("card",{type:"summary",title:"减重趋势速览",emoji:"📈",items:[{label:"最新体重",value:B.value.toFixed(1),unit:"kg"},{label:"距目标",value:jt.toFixed(1),unit:"kg"},{label:"近7日均值",value:je?String(je):"—",unit:je?"kcal":""}],note:`${fn}${xe(a.weights)?" · 出现平台期特征":""}`})}),ja(a.weights,n,S)}}if(H){const w=i.water||Math.round(n.weight*30);$({kind:"card",md:q("card",{type:"tip",title:"今日饮水安排",emoji:"💧",items:[{label:"饮水目标",value:String(w),unit:"ml"},{label:"约合",value:String(Math.max(1,Math.round(w/250))),unit:"杯"},{label:"单次建议",value:"200",unit:"ml"}],note:"分 6–8 次小口喝；起床后、两餐之间各安排一次，睡前少量即可。"})})}if(et&&$({kind:"card",md:q("card",{type:"tip",title:"本周运动参考",emoji:"🏃",items:[{label:"力量训练",value:"2–3",unit:"次"},{label:"有氧运动",value:"2",unit:"次"},{label:"日常步数",value:"6000+",unit:"步"}],note:"从每天快走 20 分钟开始，饭后走一走也算；不舒服就停下来。"})}),C){const w={平和:"饮食规律、荤素搭配即可，不必过度进补。",气虚:"主食要吃够，搭配鸡蛋、鱼肉等优质蛋白，避免空腹久饿。",阳虚:"少吃生冷冰饮，多用蒸煮炖的温热做法。",阴虚:"少辛辣烧烤，多银耳、梨、百合等润燥食材。",痰湿:"少甜腻油炸，主食粗细搭配，多绿叶菜。",湿热:"少辛辣油腻和酒，多蒸煮清淡。",气郁:"三餐规律，搭配燕麦、杂粮和深色蔬菜。",血瘀:"少久坐，多喝水，可搭配深色蔬果。",特禀:"严格避开已知过敏原，新食材少量尝试并记录。"},B=n.constitution||"平和";$({kind:"card",md:q("card",{type:"tip",title:`${B}体质食养方向`,emoji:"🫖",items:[{label:"体质倾向",value:B},{label:"今日预算",value:P(i.budget),unit:"kcal"},{label:"当前忌口",value:n.allergens.length?ae(n.allergens.join("、"),12):"无"}],note:w[B]||w.平和})})}if(J&&$({kind:"card",md:q("card",{type:"tip",title:"先稳住今天的节奏",emoji:"🌿",items:[{label:"今日已记",value:String(l.length),unit:"餐"},{label:"剩余预算",value:P(c),unit:"kcal"},{label:"蛋白质缺口",value:P(Math.max(0,X(i.protein-r.protein))),unit:"g"}],note:"先喝一杯水，等 10 分钟再决定要不要加餐；真的想吃，就留到下一餐一起安排。"})}),!g&&!f&&!v)if(ft)$({kind:"card",md:q("card",{type:"tip",title:"苗苗管家能帮你",emoji:"🌱",items:[{label:"查预算",value:"今天还能吃多少"},{label:"换菜重排",value:"7 日计划随你改"},{label:"记一餐",value:"一句话自动入库"}],note:"直接说一句话就行；你确认的修改会同步到计划、记录和趋势页。"})});else{const w=Math.max(0,X(i.protein-r.protein));$({kind:"card",md:q("card",{type:"summary",title:"今日饮食速览",emoji:"🌿",items:[{label:"剩余可用",value:P(c),unit:"kcal"},{label:"已记餐次",value:String(l.length),unit:"餐"},{label:"蛋白质缺口",value:P(w),unit:"g"}],note:o?`今天已超出预算 ${P(r.kcal-i.budget)} kcal，下一餐清淡一点。`:La(a.records)>1?`已连续记录 ${La(a.records)} 天，保持节奏。`:"记一餐后，这里的预算和营养进度会实时更新。"})})}return{before:u,after:m}}function ja(t,e,a){const n=[...t].sort((r,c)=>(r.date+r.time).localeCompare(c.date+c.time)),s=new Map;n.forEach(r=>s.set(r.date,r.value));const i=[...s.entries()].slice(-7).map(([r,c])=>({label:r.slice(5),value:c,unit:"kg"}));if(i.length>=2){const r=i[i.length-1].value-i[0].value;a({kind:"chart",md:q("chart",{type:"line",title:"体重趋势",unit:"kg",items:i,note:`最近 ${i.length} 次记录，较首次 ${r===0?"持平":`${r>0?"+":""}${r.toFixed(1)} kg`}。`})});return}const l=n[n.length-1];if(l&&e.targetWeight&&e.weight>e.targetWeight){const r=Math.max(0,e.weight-l.value),c=e.weight-e.targetWeight;a({kind:"chart",md:q("chart",{type:"ring",title:"减重目标进度",items:[{label:"已减重",value:+r.toFixed(1),max:+c.toFixed(1),unit:"kg"}],note:`目标 ${e.targetWeight}kg，继续保持记录。`})})}}function Aa(t){return`| 餐次 | 今日安排 | 热量 |
| --- | --- | ---: |
${t.meals.map(a=>{const n=_t.find(i=>i.key===a.meal)?.label||"餐",s=a.items.map(i=>i.name).join("、").replace(/\|/g,"/");return`| ${n} | ${s} | ${a.kcal} kcal |`}).join(`
`)}`}const cn="(?:\\p{Extended_Pictographic}(?:\\uFE0F|\\u200D\\p{Extended_Pictographic})*|food:[a-z0-9-]+)",ca=new RegExp(`^(\\s*(?:#{1,6}\\s+|>\\s*|[-*+]\\s+|\\d+[.)]\\s+)?)(${cn})(\\s*)`,"u"),Mi=new RegExp(`(${cn})(\\s*)$`,"u");function be(t){const e=Et(t);if(!e.length)return t;let a=t;for(let n=e.length-1;n>=0;n--){const s=e[n];if(s.pos>a.length)continue;const i=a.slice(0,s.pos),l=i.match(Mi);if(l&&Se(l[1])&&l[1]!==s.icon){const r=i.length-l[0].length;a=a.slice(0,r)+s.icon+l[2]+a.slice(i.length)}}return a}function on(t,e){const a=t.match(ca);return!a||!Se(a[2])||a[2]===e?t:a[1]+e+(a[3]||" ")+t.slice(a[0].length)}function Si(t,e){if(!t||typeof t!="object"||Array.isArray(t))return t;const a={...t},n=Array.isArray(a.items)?a.items:null,i=[a.title,a.subtitle,...(n||[]).flatMap(u=>[u?.label])].filter(Boolean).map(String).join(" "),l=a.note?String(a.note):"";let r=Et(i);!r.length&&/营养|热量|食物|能量|成分|每100g/i.test(i)&&l&&(r=Et(l));const c=[];for(const u of r)c.some(m=>m.icon===u.icon)||c.push({name:u.key,icon:u.icon});const o=String(a.title||""),d=/对比|比较|哪个|谁|区别|相差|vs/i.test(`${o} ${i} ${l}`)&&c.length>=2;let p="";return d?p=Ee:c.length===1?p=c[0].icon:!c.length&&e.mode==="single"&&/营养|热量|每100g|食物|能量|成分/.test(`${o} ${i}`)&&(p=e.icon),p?(a.emoji=p,a.title=ze(String(a.title||""),p),a.subtitle&&(a.subtitle=ze(String(a.subtitle),p)),a.note&&(a.note=ze(String(a.note),p))):a.note&&(a.note=be(String(a.note))),n&&(a.items=n.map(u=>{if(!u||typeof u!="object")return u;const m={...u};let g=String(m.label??m.name??"");if(g){const f=Et(g);if(f.length===1){const v=f[0].icon,$=g.match(ca);$?Se($[2])&&$[2]!==v&&(g=$[1]+v+($[3]||" ")+g.slice($[0].length)):g=`${v} ${g}`}}return m.label=g,m.note&&(m.note=be(String(m.note))),m})),a}function ze(t,e){if(!t)return t;const a=be(t);return on(a,e)}function Ei(t){if(!t||typeof t!="object"||Array.isArray(t))return t;const e={...t};return Array.isArray(e.items)&&(e.items=e.items.map(a=>{if(!a||typeof a!="object")return a;const n={...a},s=String(n.label??"");if(s){const i=Et(s);if(i.length===1){const l=i[0].icon,r=s.match(ca);r?Se(r[2])&&r[2]!==l&&(n.label=r[1]+l+(r[3]||" ")+s.slice(r[0].length)):n.label=`${l} ${s}`}}return n})),e}function Li(t,e,a){let n=be(t),s="";if(e.mode==="single")s=e.icon;else if(e.mode==="compare"){const i=Et(n),l=[];for(const r of i)l.includes(r.icon)||l.push(r.icon);l.length===1?s=l[0]:a&&(s=Ee)}return s&&(n=on(n,s)),n}const ji=new Set(["summary","meal","tip","note","warn","card"]),Ai=new Set(["bar","progress","ring","line","chart"]);function Ta(t){const e=String(t||"").trim().replace(/^```(?:json|jsonc)?\s*/i,"").replace(/```\s*$/,"").trim();if(!e)return null;const a=[e,e.replace(/[“”]/g,'"').replace(/[‘’]/g,"'"),e.replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/,\s*([}\]])/g,"$1")];for(const n of a)try{const s=JSON.parse(n);if(s&&typeof s=="object")return s}catch{}return null}function Fe(t){if(!t||typeof t!="object"||Array.isArray(t))return null;const e=String(t.type||"").toLowerCase();return ji.has(e)?"card":Ai.has(e)?"chart":null}function Ce(t,e){return"```"+e+`
`+JSON.stringify(t)+"\n```"}function Ti(t){if(!t)return t;let e=t.replace(/```[ \t]*([a-zA-Z0-9_-]*)[ \t]*\r?\n([\s\S]*?)```/g,(i,l,r)=>{const c=String(l||"").toLowerCase();if(c==="card"||c==="chart"||c==="action"||c&&c!=="json"&&c!=="jsonc")return i;const o=Ta(r);if(Array.isArray(o)){const p=o.map(u=>{const m=Fe(u);return m?Ce(u,m):""}).filter(Boolean);return p.length?p.join(`

`):i}const d=Fe(o);return d?Ce(o,d):i});const a=e.split(`
`),n=[];let s=0;for(;s<a.length;){const i=a[s];if(/^\s*```/.test(i)){for(n.push(i),s++;s<a.length;){if(n.push(a[s]),/^\s*```/.test(a[s])){s++;break}s++}continue}const l=i.trim();if(l.startsWith("{")){let r=!1,c=l;const o=Math.min(a.length,s+30);for(let d=s;d<o;d++){d>s&&(c+=`
`+a[d].trim());const p=Ta(c),u=Fe(p);if(u){n.push("",Ce(p,u),""),s=d+1,r=!0;break}if(d===s&&l.endsWith("}"))break}if(r)continue}n.push(i),s++}return e=n.join(`
`),e.replace(/\n{3,}/g,`

`)}function Di(t,e,a){if(!e)return e;const n=ln(t,a),i=e.replace(/```[ \t]*(card|chart)[ \t]*\r?\n([\s\S]*?)```/gi,(c,o,d)=>{try{const p=JSON.parse(String(d).trim()),u=String(o).toLowerCase()==="card"?Si(p,n):Ei(p);return"```"+String(o).toLowerCase()+`
`+JSON.stringify(u)+"\n```"}catch{return c}}).split(`
`);let l=!1,r=!0;for(let c=0;c<i.length;c++){const o=i[c];if(/^\s*```/.test(o)){l=!l;continue}l||(i[c]=Li(o,n,r),o.trim()&&!/^#{1,6}\s+/.test(o.trim())&&(r=!1))}return i.join(`
`)}function Oi(t){const e=ln(t);return e.mode==="single"?e.icon:e.mode==="compare"?Ee:/体重|趋势|平台期|周报|掉秤/.test(t)?"📈":/蛋白质|蛋白|鸡胸|鸡蛋|牛肉|鱼|虾/.test(t)?"🥩":/喝水|饮水|水/.test(t)?"💧":/运动|跑步|健身|走路|步数/.test(t)?"🏃":/外卖|食堂|聚餐|晚餐|午餐|早餐|加餐|吃/.test(t)?"🍽️":/计划|采购|一周|7天|七天/.test(t)?"📅":/体质|养生|食养|湿气/.test(t)?"🫖":/情绪|压力|焦虑|嘴馋/.test(t)?"🌿":/营养|热量|卡路里|碳水|脂肪/.test(t)?"🥗":"🌱"}function Ii(t,e){if(!t)return t;const a=t.replace(/```[\s\S]*?```/g,"");if(!a.trim()||$i.test(a)||/food:[a-z0-9-]+/i.test(a))return t;const n=Oi(e.replace(/\s+/g,"")),s=t.split(`
`);let i=!1;for(let l=0;l<s.length;l++){const r=s[l],c=r.trim();if(/^```/.test(c)){i=!i;continue}if(!i&&!(!c||c.startsWith("|")))return/^#{1,6}\s+/.test(c)?(s[l]=r.replace(/^(#{1,6}\s+)/,`$1${n} `),s.join(`
`)):/^[-*+]\s+/.test(c)?(s[l]=r.replace(/^(\s*[-*+]\s+)/,`$1${n} `),s.join(`
`)):/^\d+[.)]\s+/.test(c)?(s[l]=r.replace(/^(\s*\d+[.)]\s+)/,`$1${n} `),s.join(`
`)):c.startsWith(">")?(s[l]=r.replace(/^(\s*>\s?)/,`$1${n} `),s.join(`
`)):(s[l]=`${n} ${r}`,s.join(`
`))}return t}function Ni(t){const e=t.split(`
`);for(let a=0;a+1<e.length;a++)if(e[a].includes("|")&&/^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$/.test(e[a+1]))return!0;return!1}function Ri(t){const e=t.match(/```card\s*([\s\S]*?)```/);if(!e)return t;try{const a=JSON.parse(e[1].trim()),s=(Array.isArray(a.items)?a.items:[]).slice(0,4).map(i=>`${String(i.label||"").trim()} ${String(i.value??"").trim()}${i.unit?String(i.unit):""}`.trim()).filter(i=>i.length>2);return s.length?`> ✅ **已同步到 App**：${s.join(" · ")}。${a.note?String(a.note):""}`:t}catch{return t}}function Pe(t,e,a={}){const n=Ti(String(e||"").trim()),s=/```\s*card\b/i.test(n),i=/```\s*(?:chart|line)\b/i.test(n),l=Ni(n),r=wi(t,a),c=!!(a.changedKinds&&a.changedKinds.length),o=r.before.filter((m,g)=>c&&g===0||!s).map((m,g)=>c&&g===0&&s?Ri(m.md):m.md),d=r.after.filter(m=>m.kind==="chart"?!i:!l),p=Ii(n,t),u=[];return o.length&&u.push(o.join(`

`)),p&&u.push(p),d.length&&u.push(d.map(m=>m.md).join(`

`)),Di(t,u.join(`

`),a.officialRef)}function We(t){const e=(t||"").replace(/\s+/g,"");return e?/平台期|体重|趋势|周报|不掉秤|不掉|卡住|瘦了|掉秤/.test(e)?[{label:"看趋势周报",act:"trend"},{label:"记一餐",act:"record"}]:/计划|采购|一周|7天|七天/.test(e)?[{label:"看 7 日计划",act:"plan"},{label:"记一餐",act:"record"}]:/外卖|食堂|下馆子|聚餐|晚餐|早餐|午餐|加餐|吃什么|怎么吃|怎么点|搭配|还能吃|剩多少|还剩|预算/.test(e)?[{label:"记一餐",act:"record"},{label:"看今日预算",act:"home"}]:/蛋白|碳水|脂肪|热量|卡路里|kcal|千卡|喝水|运动|营养/.test(e)?[{label:"记一餐",act:"record"},{label:"看今日预算",act:"home"}]:/体质|食养/.test(e)?[{label:"看 7 日计划",act:"plan"},{label:"记一餐",act:"record"}]:[]:[]}let at=[];const Gt=3;let At=!1;function Da(){document.querySelectorAll(".md-table--scroll").forEach(t=>t.classList.remove("md-table--scroll"))}function oe(){const t=h("#chatScroll");t&&(t.scrollTop=t.scrollHeight),requestAnimationFrame(()=>{const e=h("#chatScroll");e&&(e.scrollTop=e.scrollHeight)})}function zi(){const t=_(),e=t.chat.msgs,a=t.profile,n=a?pt(a):null,s=Kt(Jt()),i=n?Math.max(0,n.budget-s.kcal):0,l=!e.length,r=c=>{if(c.role==="user"){const o=c.images?.length?`<div class="msg__imgs">${c.images.map(d=>`<img class="msg__img" src="${d}" alt="">`).join("")}</div>`:"";return`<div class="msg msg--user" data-mid="${c.id}"><div class="msg__stack">${o}${c.text?`<div class="msg__bubble">${D(c.text)}</div>`:""}</div></div>`}return`<div class="msg msg--ai" data-mid="${c.id}">
      <img class="msg__avatar mascot" src="./assets/mascot-hero.webp" alt="">
      <div class="msg__col">
        <div class="msg__bubble md">${nn(c.text,{streaming:!!c.streaming})}${c.streaming?`${c.text?"":'<span class="msg__thinking">正在查资料，稍等一下…</span>'}<span class="typing"></span>`:""}</div>
        <div class="msg__meta">
          ${me()}
          <button class="msg__fb ${c.feedback==="up"?"msg__fb--on":""}" data-fb="up" data-mid="${c.id}">有用</button>
          <button class="msg__fb ${c.feedback==="down"?"msg__fb--on":""}" data-fb="down" data-mid="${c.id}">不准</button>
        </div>
        ${c.actions&&c.actions.length?`<div class="msg__actions">${c.actions.map(o=>`<button class="msg__action" data-act="${o.act}">${D(o.label)}</button>`).join("")}</div>`:""}
      </div>
    </div>`};return`<div class="chat-page">
    <div class="hdr" style="border-bottom:1px solid var(--c-border)">
      <img src="./assets/mascot-hero.webp" class="mascot" width="44" height="44" alt="" style="object-fit:contain">
      <div style="flex:1">
        <div class="hdr__title" style="font-size:17px">${D(t.settings.assistantName)}</div>
        <div class="hdr__sub">${t.settings.configured?'<span class="dot-live"></span>在线':"离线 · 内置营养库可用"} · 今日还可安排 ${i} kcal</div>
      </div>
      <button class="btn btn--icon btn--ghost" id="clearChat" title="开启新会话">${y("refresh",18)}</button>
    </div>

    <div class="chat-scroll" id="chatScroll">
      ${l?`<div class="chat-welcome">
              <img class="chat-welcome__mascot" src="./assets/mascot-hero.webp" alt="">
              <div class="chat-welcome__title">我是${D(t.settings.assistantName)}</div>
              <div class="chat-welcome__desc">一句话、一张照片都能聊。回答会参考你的档案、减重趋势、7 日食养计划和今天的记录。</div>
              <div class="chat-caps">
                <button class="chat-cap" data-quick="今天还能吃多少？">
                  <span class="chat-cap__ico">${y("scale",18)}</span>
                  <b>今天怎么吃</b><i>按剩余预算排一天</i>
                </button>
                <button class="chat-cap" data-quick="外卖怎么点？">
                  <span class="chat-cap__ico">${y("drumstick",18)}</span>
                  <b>外卖怎么点</b><i>给出可落地的搭配</i>
                </button>
                <button class="chat-cap" data-quick="平台期怎么办？">
                  <span class="chat-cap__ico">${y("trend",18)}</span>
                  <b>平台期怎么办</b><i>先看数据再给判断</i>
                </button>
                <button class="chat-cap" data-cap="photo">
                  <span class="chat-cap__ico">${y("camera",18)}</span>
                  <b>拍一张估热量</b><i>拍下这盘菜就行</i>
                </button>
              </div>
            </div>`:e.map(r).join("")}
    </div>

    <div class="chat-chips" style="padding:0 12px 8px">
      <div class="chips">
        ${Qn.map(c=>`<div class="chip" data-quick="${D(c)}">${D(c)}</div>`).join("")}
      </div>
    </div>

    <div class="chat-tray" id="chatTray" ${at.length?"":"hidden"}>
      ${at.map((c,o)=>`<div class="chat-thumb"><img src="${c}" alt=""><button class="chat-thumb__x" data-rm="${o}" aria-label="移除">×</button></div>`).join("")}
    </div>

    <div class="chat-bar">
      <button class="chat-plus" id="chatPlus" title="拍照、发图或提问">${y("camera",20)}</button>
      <input class="chat-input" id="chatInput" placeholder="发消息，也可以发图让我看看">
      <button class="btn btn--icon btn--primary" id="chatSend" title="发送" ${At?"disabled":""}>${y("send",18)}</button>
    </div>
    <input type="file" id="pickCam" accept="image/*" capture="environment" hidden>
    <input type="file" id="pickAlbum" accept="image/*" multiple hidden>
  </div>`}function Fi(t){const e=h("#chatScroll",t);e&&(e.scrollTop=e.scrollHeight,requestAnimationFrame(()=>{Da();const l=h("#chatScroll");l&&(l.scrollTop=l.scrollHeight)}));const a=async(l,r=[])=>{const c=_(),o=l.trim();if(At){O("上一条还在回复中，稍等一下");return}if(!o&&!r.length)return;if(!c.profile){O("先完成建档，我才能按你的数据回答");return}At=!0;const d=[...c.chat.msgs].reverse().find(M=>M.role==="user"&&!(M.images&&M.images.length)),p=!!d&&Za(d.text),u=ht("msg");Te({id:u,role:"user",text:o,images:r.length?r.slice(0,Gt):void 0,at:new Date().toISOString()}),at=[];let m=null;if(r.length||(m=await Ys(o,p)),!c.settings.configured&&m){At=!1,Te({id:ht("msg"),role:"ai",text:Pe(o,`（离线模式：以下来自内置官方食物营养库）

${m}`,{officialRef:m}),at:new Date().toISOString(),streaming:!1,actions:We(o)}),k.render(),oe();return}const g=ht("msg");Te({id:g,role:"ai",text:"",at:new Date().toISOString(),streaming:!0}),k.render(),oe();const f=_(),v=Va(),$=!f.chat.ctxSig||f.chat.ctxSig!==v?"":f.chat.conversationId,S=()=>h(`[data-mid="${g}"] .msg__bubble`);let b=0;await Xn({message:o,images:r.slice(0,Gt),context:is(m),conversationId:$,onDelta:M=>{const E=S();if(!E)return;const N=(E.dataset.full||"")+M;E.dataset.full=N;const F=Date.now();if(F-b<50)return;b=F,E.innerHTML=nn(N,{streaming:!0})+'<span class="typing"></span>';const z=h("#chatScroll");z&&(z.scrollTop=z.scrollHeight),Da()},onDone:(M,E)=>{const N=qs(M||""),F=Pe(o,N.text||"（没有收到回复）",{officialRef:m,changedKinds:N.kinds}),z=[...N.actions];We(o).forEach(et=>{z.some(C=>C.act===et.act)||z.push(et)}),At=!1,De(g,{text:F,streaming:!1,actions:z});const H=_();I({chat:{...H.chat,conversationId:E,ctxSig:v}}),k.render(),oe(),N.changed&&O("已同步修改到对应页面")},onError:M=>{At=!1;const E=/扣子|4015|4002|令牌|发布/.test(M),N=m?`⚠️ 在线智能体暂时没有返回（${M}）。以下为内置官方食物营养库的离线查询结果：

${m}`:E?`⚠️ ${M}`:`AI 有点忙（${M}）。你可以先用「记一餐」手动记，或者稍后再问一次。`;De(g,{text:Pe(o,N,{officialRef:m}),streaming:!1,actions:We(o)}),k.render(),oe()}}),At=!1;const T=h("#chatSend");T&&T.removeAttribute("disabled")};h("#chatSend",t)?.addEventListener("click",()=>{const l=h("#chatInput",t),r=l?.value||"";l&&(l.value=""),a(r,at)}),h("#chatInput",t)?.addEventListener("keydown",l=>{if(l.key==="Enter"&&!l.shiftKey){l.preventDefault();const r=h("#chatInput",t),c=r?.value||"";r&&(r.value=""),a(c,at)}}),R("[data-quick]",t).forEach(l=>l.addEventListener("click",()=>a(l.dataset.quick||""))),R("[data-cap]",t).forEach(l=>l.addEventListener("click",()=>{l.dataset.cap==="photo"&&h("#pickCam",t)?.click()})),R("[data-fb]",t).forEach(l=>l.addEventListener("click",()=>{const r=l.dataset.mid||"",c=l.dataset.fb;De(r,{feedback:c}),O(c==="up"?"记下了，会往这个方向调":"收到，会记录这次偏差"),k.render()})),R("[data-act]",t).forEach(l=>l.addEventListener("click",()=>{const r=l.dataset.act;r==="record"?k.openRecord():r==="home"?k.goTab("home"):r==="plan"?k.goTab("plan"):r==="trend"&&k.goTab("trend")}));const n=()=>h("#chatTray",t),s=()=>{const l=n();l&&(l.hidden=!at.length,l.innerHTML=at.map((r,c)=>`<div class="chat-thumb"><img src="${r}" alt=""><button class="chat-thumb__x" data-rm="${c}" aria-label="移除">×</button></div>`).join(""),R("[data-rm]",l).forEach(r=>r.addEventListener("click",()=>{at.splice(Number(r.dataset.rm||0),1),s()})))},i=async l=>{if(!l||!l.length)return;const r=Gt-at.length;if(r<=0){O(`最多一次发 ${Gt} 张图`);return}const c=Array.from(l).filter(d=>d.type.startsWith("image/")).slice(0,r);for(const d of c)try{at.push(await Ua(d))}catch{O("这张图读不出来，换一张试试")}s();const o=h("#chatInput",t);o&&at.length&&(o.placeholder="加一句话说明，或者直接发送让我看图")};h("#chatPlus",t)?.addEventListener("click",()=>{ke(`<div class="sheet__head"><div class="sheet__title">想让我做什么</div></div>
       <div class="sheet__body">
         <div class="sheet__list">
           <button class="sheet__opt" data-opt="photo">${y("camera",22)}<span><b>拍照</b><i>拍下这盘菜，我来估热量</i></span></button>
           <button class="sheet__opt" data-opt="album">${y("file",22)}<span><b>从相册选</b><i>一次最多 ${Gt} 张</i></span></button>
           <button class="sheet__opt" data-opt="ask">${y("chat",22)}<span><b>直接提问</b><i>预算、外卖、平台期都能问</i></span></button>
           <button class="sheet__opt" data-opt="record">${y("drumstick",22)}<span><b>记一餐</b><i>手动记录，顺手算好热量</i></span></button>
         </div>
       </div>`,l=>{R("[data-opt]",l).forEach(r=>r.addEventListener("click",()=>{const c=r.dataset.opt;st(),c==="photo"?h("#pickCam",t)?.click():c==="album"?h("#pickAlbum",t)?.click():c==="ask"?setTimeout(()=>h("#chatInput",t)?.focus(),120):c==="record"&&k.openRecord()}))})}),h("#pickCam",t)?.addEventListener("change",l=>{const r=l.target;i(r.files),r.value=""}),h("#pickAlbum",t)?.addEventListener("change",l=>{const r=l.target;i(r.files),r.value=""}),s(),h("#clearChat",t)?.addEventListener("click",()=>{Rt({title:"开启新会话？",body:"当前对话会清空，历史记录不受影响。",actions:[{label:"取消",value:"cancel"},{label:"新会话",value:"ok",primary:!0}]}).then(l=>{l.value==="ok"&&(Mn(),at=[],k.render(),O("已开启新会话"))})})}let Bt="清淡",It=2,ye=!1,Dt=[1],Ue="";function dn(){const e=_().plan;e&&((e.flavor==="清淡"||e.flavor==="微辣"||e.flavor==="不忌辣")&&(Bt=e.flavor),(e.tier===1||e.tier===2||e.tier===3)&&(It=e.tier),Ue!==e.id&&(Ue=e.id,Dt=[e.days.find(n=>n.date===L())?.day||1]))}function Ci(){ye||dn();const t=_(),e=t.profile;if(!e)return`<div class="page page-enter"><div class="empty" style="margin-top:60px">
      <img class="empty__mascot mascot" src="./assets/mascot-plate.webp" alt="">
      <div class="empty__title">还没有档案</div>
      <div class="empty__desc">建档之后，计划会按你的预算和体质来排。</div>
    </div></div>`;const a=pt(e),n=t.plan;if(ye)return`<div class="page page-enter">
      <div class="hdr"><div class="hdr__title">7 日食养计划</div></div>
      <div class="empty">
        <img class="empty__mascot mascot mascot--float" src="./assets/mascot-think.webp" alt="">
        <div class="empty__title">正在按你的预算排菜</div>
        <div class="empty__desc">每天三餐控制在 ${a.budget} kcal 上下，先按「${Bt} · ${It===1?"10 元":It===2?"30 元":"50 元"}档」排。</div>
      </div>
      <div style="padding:0 16px" class="stack stack--sm">
        ${[1,2,3,4].map(()=>'<div class="skeleton" style="height:64px"></div>').join("")}
      </div>
    </div>`;if(!n)return`<div class="page page-enter">
      <div class="hdr">
        <img src="./assets/mascot-plate.webp" class="mascot" width="44" height="44" alt="" style="object-fit:contain">
        <div><div class="hdr__title" style="font-size:18px">7 日食养计划</div><div class="hdr__sub">按你的预算、体质与忌口排菜</div></div>
      </div>
      <div class="stack" style="padding:0 16px">
        <div class="card">
          <div class="h3" style="margin-bottom:10px">口味</div>
          <div class="seg">
            ${["清淡","微辣","不忌辣"].map(d=>`<div class="seg__item ${Bt===d?"seg__item--on":""}" data-flavor="${d}">${d}</div>`).join("")}
          </div>
        </div>
        <div class="card">
          <div class="h3" style="margin-bottom:10px">每餐预算档位</div>
          <div class="seg">
            ${[{v:1,label:"10 元"},{v:2,label:"30 元"},{v:3,label:"50 元"}].map(d=>`<div class="seg__item ${It===d.v?"seg__item--on":""}" data-tier="${d.v}">${d.label}</div>`).join("")}
          </div>
          <div class="tiny" style="margin-top:8px">档位只影响食材选择，不影响热量目标。</div>
        </div>
        <div class="card card--soft">
          <div class="hrow"><span class="tiny">忌口</span><span class="spacer"></span><span class="tiny">${e.allergens.length?e.allergens.join("、"):"无"}</span></div>
          <div class="tiny" style="margin-top:6px">体质倾向：${e.constitution||"未测评"}${e.constitutionTags?.length>1?`（${e.constitutionTags.join(" / ")}）`:""}</div>
        </div>
        <button class="btn btn--primary btn--block" id="genPlan" style="height:48px">${y("sparkles",18)} 生成 7 天计划</button>
        <div class="tiny center">计划是食养参考，不替代医嘱</div>
      </div>
    </div>`;const s=he(n),i=t.planRegen.date===L()?t.planRegen.count:0,l=L(),r=n.days[n.days.length-1]?.date||"",c=!!r&&r<l;n.days[0]?.date&&n.days[0].date<=l;const o=(e.allergens||[]).filter(d=>n.days.some(p=>p.meals.some(u=>u.items.some(m=>qt(m.name,[d])))));return`<div class="page page-enter">
    <div class="hdr">
      <img src="./assets/mascot-plate.webp" class="mascot" width="44" height="44" alt="" style="object-fit:contain">
      <div style="flex:1"><div class="hdr__title" style="font-size:18px">7 日食养计划</div>
        <div class="hdr__sub">${n.flavor} · ${n.tier===1?"10 元":n.tier===2?"30 元":"50 元"}档 · 每天约 ${a.budget} kcal</div>
      </div>
      <span class="badge badge--ok">已完成 ${s.done}/${s.total}</span>
    </div>

    <div style="padding:0 16px">
      <div class="progress"><div class="progress__fill" style="width:${s.rate}%"></div></div>
    </div>

    ${c?`<div style="padding:12px 16px 0">
            <div class="card card--soft" style="display:flex;gap:10px;align-items:center;border-left:3px solid var(--c-yellow)">
              <div style="flex:1">
                <div class="h3" style="font-size:13px">这一期在 ${r.slice(5)} 结束了</div>
                <div class="tiny" style="margin-top:3px">按同样的偏好排新一期，从今天开始算 7 天</div>
              </div>
              <button class="btn btn--sm btn--line" id="renewPlan">排新一期</button>
            </div>
          </div>`:""}

    ${o.length?`<div style="padding:12px 16px 0">
            <div class="card card--soft" style="display:flex;gap:10px;align-items:center;border-left:3px solid var(--c-red)">
              <div style="flex:1">
                <div class="h3" style="font-size:13px">计划里含当前忌口：${D(o.join("、"))}</div>
                <div class="tiny" style="margin-top:3px">你在更新档案后新增了忌口，建议按新忌口重排 7 天计划，已记录的热量不会丢</div>
              </div>
              <button class="btn btn--sm btn--line" id="regenAllergen">重排计划</button>
            </div>
          </div>`:""}

    <div class="stack" style="padding:12px 16px 0">
      ${n.days.map(d=>{const p=Dt.includes(d.day),u=Math.abs(d.total-a.budget)/a.budget<=.1;return`<div class="plan-day">
            <div class="plan-day__head" data-day="${d.day}">
              <div style="flex:1">
                <div class="plan-day__no">Day ${d.day} <span class="tiny" style="font-weight:400">${d.date===l?"今天":d.date.slice(5)}</span></div>
                <div class="plan-day__kcal mono">合计 ${d.total} kcal · 目标 ${a.budget}</div>
              </div>
              ${u?'<span class="tag">±10% 内</span>':`<span class="tag" style="background:rgba(255,138,101,.14);color:#b8562f">${d.total>a.budget?"偏高":"偏低"}</span>`}
              <span style="color:var(--c-text-2);display:flex">${y(p?"up":"down",18)}</span>
            </div>
            ${p?`<div class="plan-day__body">
                    ${d.meals.map(m=>`<div class="plan-meal">
                          <div class="plan-meal__head">
                            ${y(_t.find(g=>g.key===m.meal)?.icon||"sun",14)}
                            <span class="plan-meal__title">${_t.find(g=>g.key===m.meal)?.label||"餐"}</span>
                            <span class="spacer"></span>
                            <span class="tiny mono">${m.kcal} kcal</span>
                            <span class="check ${m.items.every(g=>g.done)?"check--on":""}" data-check="${d.day}-${m.meal}">${y("check",12)}</span>
                          </div>
                          ${m.items.map(g=>`<div class="plan-item">
                                <span style="flex:1">${D(g.name)}</span>
                                <span class="tiny">${D(g.portion)}</span>
                                <span class="mono tiny" style="color:var(--c-text);font-weight:700">${g.kcal}</span>
                              </div>`).join("")}
                        </div>`).join("")}
                  </div>`:""}
          </div>`}).join("")}

      <div class="card">
        <div class="card__head"><div class="h3">采购清单</div><span class="tiny">${n.shopping.reduce((d,p)=>d+p.items.length,0)} 项</span></div>
        ${n.shopping.map(d=>`<div style="margin-bottom:10px">
              <div class="tiny" style="font-weight:700;margin-bottom:4px">${d.cat}</div>
              <div style="display:flex;flex-wrap:wrap;gap:8px">
                ${d.items.map(p=>`<span class="chip ${p.done?"chip--on":""}" data-shop="${D(d.cat)}|${D(p.name)}" style="height:32px;font-size:12px;padding:0 10px">${D(p.name)} · ${D(p.qty)}</span>`).join("")}
              </div>
            </div>`).join("")}
        <button class="btn btn--ghost btn--block btn--sm" id="copyShop" style="margin-top:4px">${y("file",14)} 复制清单文本</button>
      </div>

      <div class="hrow" style="gap:8px">
        <button class="btn btn--ghost" id="regen" style="flex:1" ${i>=3?"disabled":""}>${y("refresh",16)} 换一版（今日 ${i}/3）</button>
        <button class="btn btn--line" id="resetPlan" style="flex:1">重新设置偏好</button>
      </div>
      <div class="tiny center" style="margin-bottom:8px">计划是食养参考，不替代医嘱</div>
    </div>
  </div>`}function Pi(t){dn(),R("[data-flavor]",t).forEach(e=>e.addEventListener("click",()=>{Bt=e.dataset.flavor,k.render()})),R("[data-tier]",t).forEach(e=>e.addEventListener("click",()=>{It=Number(e.dataset.tier),k.render()})),h("#genPlan",t)?.addEventListener("click",()=>de(0)),h("#regen",t)?.addEventListener("click",()=>de(1)),h("#renewPlan",t)?.addEventListener("click",()=>{const e=_().plan;e&&(Bt=e.flavor||"清淡",It=e.tier||2),de(0)}),h("#regenAllergen",t)?.addEventListener("click",()=>de(0)),h("#resetPlan",t)?.addEventListener("click",()=>{I({plan:null}),k.render()}),R("[data-day]",t).forEach(e=>e.addEventListener("click",()=>{const a=Number(e.dataset.day);Dt=Dt.includes(a)?Dt.filter(n=>n!==a):[...Dt,a],k.render()})),R("[data-check]",t).forEach(e=>e.addEventListener("click",a=>{a.stopPropagation();const n=e.dataset.check||"",[s,i]=n.split("-"),l=_();if(!l.plan)return;const r=JSON.parse(JSON.stringify(l.plan)),c=r.days.find(p=>String(p.day)===s),o=c?.meals.find(p=>p.meal===i);if(!c||!o)return;const d=!o.items.every(p=>p.done);o.items.forEach(p=>p.done=d),r.updatedAt=new Date().toISOString(),I({plan:r}),sa(r,c.date,o.meal,d),k.render(),d&&O(c.date===L()?"这一餐打卡完成，已计入今日记录":"这一餐打卡完成")})),R("[data-shop]",t).forEach(e=>e.addEventListener("click",()=>{const[a,n]=(e.dataset.shop||"").split("|"),s=_();if(!s.plan)return;const i=JSON.parse(JSON.stringify(s.plan)),r=i.shopping.find(c=>c.cat===a)?.items.find(c=>c.name===n);r&&(r.done=!r.done,I({plan:i}),k.render())})),h("#copyShop",t)?.addEventListener("click",()=>{const e=_().plan;if(!e)return;const a=`食养记 · 采购清单
`+e.shopping.map(n=>`【${n.cat}】
`+n.items.map(s=>`· ${s.name} ${s.qty}`).join(`
`)).join(`
`);navigator.clipboard?.writeText(a).then(()=>O("采购清单已复制"),()=>O("复制失败，长按手动选择吧"))})}function de(t){const e=_();if(e.profile){if(t){const a=e.planRegen.date===L()?e.planRegen.count:0;if(a>=3){O("今天的换一版次数用完了，明天再来");return}I({planRegen:{date:L(),count:a+1}})}ye=!0,k.render(),setTimeout(()=>{const a=_().profile;if(!a)return;const n=_e(a,{flavor:Bt,tier:It,allergens:a.allergens});ye=!1,Ue=n.id,Dt=[n.days.find(i=>i.date===L())?.day||1],I({plan:n}),k.render(),O("计划已生成，可以一条条打卡")},900)}}function Wi(){const t=_(),e=t.profile;if(!e)return`<div class="page page-enter"><div class="empty" style="margin-top:60px">
      <img class="empty__mascot mascot" src="./assets/mascot-hero.webp" alt="">
      <div class="empty__title">还没有档案</div>
      <div class="empty__desc">建档后就能看到体重趋势与目标线。</div>
    </div></div>`;const a=pt(e),n=[...t.weights].sort((b,T)=>(b.date+b.time).localeCompare(T.date+T.time)),i=n.filter(b=>b.time==="morning").filter(b=>b.date>=L(new Date(Date.now()-29*864e5))),l=n[n.length-1],r=n[n.length-2],c=l&&r?+(l.value-r.value).toFixed(1):0,d=+((l?.value??e.weight)-e.targetWeight).toFixed(1),p=Pa(t.records),u=xe(t.weights),m=["日","一","二","三","四","五","六"],g=[...Array(7)].map((b,T)=>{const M=new Date;M.setDate(M.getDate()-(6-T));const E=L(M),N=t.records.filter(F=>F.date===E).reduce((F,z)=>F+z.totalKcal,0);return{ds:E,kcal:N,label:m[M.getDay()],isToday:T===6}}),f=Math.max(a.budget,...g.map(b=>b.kcal),1),v=g.reduce((b,T)=>b+T.kcal,0),$=Math.round(v/7),S=g.some(b=>b.kcal>0);return`<div class="page page-enter">
    <div class="hdr">
      <div style="flex:1"><div class="hdr__title">趋势</div><div class="hdr__sub">晨起空腹称重最稳定</div></div>
      <button class="btn btn--sm btn--line" id="openReport">${y("sparkles",14)} 本周报告</button>
      <button class="btn btn--sm btn--line" id="addWeight">${y("plus",14)} 记体重</button>
    </div>

    <div class="stack stagger" style="padding:0 16px">
      <div class="card card--v2">
        <div class="hrow" style="align-items:baseline;gap:8px">
          <span class="big-num mono" id="bigWeight">${l?l.value.toFixed(1):"—"}</span>
          <span class="tiny">kg</span>
          ${l&&r?`<span class="badge ${c>0?"":"badge--ok"}">${c>0?"+":""}${c} kg</span>`:""}
          <span class="spacer"></span>
          <span class="tiny">目标 ${e.targetWeight}kg</span>
        </div>
        <div class="tiny" style="margin-top:8px">${d>0?`距离目标还有 ${d} kg`:"已到达目标体重，接下来是维持"}${l?` · 最近记录 ${l.date.slice(5)}`:""}</div>
      </div>

      <div class="card">
        <div class="card__head"><div class="h3">体重曲线</div><span class="tiny">最近 30 天</span></div>
        ${i.length>=2?Hi(i,e.targetWeight):qi()}
        <div class="hrow" style="gap:14px;margin-top:10px">
          <span class="tiny"><span style="display:inline-block;width:14px;height:2px;background:var(--c-primary);vertical-align:middle"></span> 晨起体重</span>
          <span class="tiny"><span style="display:inline-block;width:14px;height:2px;background:var(--c-wood);vertical-align:middle"></span> 目标线</span>
        </div>
      </div>

      <div class="card">
        <div class="card__head"><div class="h3">最近 7 天摄入</div><span class="tiny">预算 ${a.budget} kcal / 天</span></div>
        ${S?`<div class="bars">
          <div class="bars__line" style="bottom:${Math.round(18+a.budget/f*82)}px"></div>
          ${g.map(b=>`<div class="bars__col">
                <div class="bars__track">
                  <div class="bars__bar ${b.kcal>a.budget*1.05?"bars__bar--over":""} ${b.isToday?"bars__bar--today":""}" style="height:${b.kcal?Math.max(3,b.kcal/f*100):0}%"></div>
                </div>
                <div class="bars__lb ${b.isToday?"bars__lb--today":""}">${b.label}</div>
              </div>`).join("")}
        </div>`:`<div class="empty" style="padding:18px 6px 14px">
                <img class="empty__mascot mascot" src="./assets/mascot-think.webp" alt="" style="width:60px;height:60px">
                <div class="empty__title">这 7 天还没有记录</div>
                <div class="empty__desc">记一餐就能看到每天的热量分布。</div>
                <button class="btn btn--primary btn--sm" id="emptyRecord" style="margin-top:4px">记一餐</button>
              </div>`}
        <div class="hrow" style="margin-top:10px">
          <span class="tiny">7 天平均 <b class="mono" style="color:var(--c-text)">${$}</b> kcal</span>
          <span class="spacer"></span>
          <span class="tiny">${$>a.budget?"整体略高于预算":"整体在预算内"}</span>
        </div>
      </div>

      <div class="card">
        <div class="card__head"><div class="h3">本周记录坚持率</div><span class="mono" style="font-weight:700;color:var(--c-primary-deep)">${p.rate}%</span></div>
        <div class="days">
          ${p.list.map(b=>`<div class="days__cell ${b.on?"days__cell--on":""}">
                <span>${["一","二","三","四","五","六","日"][new Date(b.date).getDay()===0?6:new Date(b.date).getDay()-1]}</span>
                <span style="font-size:13px">${b.on?"✓":"·"}</span>
              </div>`).join("")}
        </div>
        <div class="tiny" style="margin-top:8px">记录天数 ${p.list.filter(b=>b.on).length}/7，只要每天记一次就算坚持。</div>
      </div>

      ${u?`<div class="card" style="border-left:3px solid var(--c-yellow)">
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
  </div>`}function qi(){return`<div class="empty" style="padding:22px 8px">
    <img class="empty__mascot mascot" src="./assets/mascot-think.webp" alt="" style="width:66px;height:66px">
    <div class="empty__title">数据还不够画曲线</div>
    <div class="empty__desc">至少记两次晨起体重，曲线就会出来。</div>
    <button class="btn btn--primary btn--sm" id="addWeight2" style="margin-top:4px">记一次体重</button>
  </div>`}function Hi(t,e){const c=t.map(b=>b.value).concat([e]);let o=Math.min(...c),d=Math.max(...c);const p=Math.max(1.5,d-o);o-=p*.15,d+=p*.15;const u=b=>8+b*280/Math.max(1,t.length-1),m=b=>14+(d-b)/(d-o)*118,g=t.map((b,T)=>`${T===0?"M":"L"}${u(T).toFixed(1)},${m(b.value).toFixed(1)}`).join(" "),f=m(e),v=t[t.length-1],$=u(t.length-1),S=m(v.value);return`<svg class="trend-svg" viewBox="0 0 322 150" preserveAspectRatio="xMidYMid meet">
    <line x1="8" y1="${f}" x2="294" y2="${f}" stroke="var(--c-wood)" stroke-width="1.2" stroke-dasharray="4 4" opacity=".7"/>
    <path d="${g}" fill="none" stroke="var(--c-primary)" stroke-width="2.4" stroke-linecap="round"
      style="stroke-dasharray:1200;stroke-dashoffset:1200;animation:draw-path 1.4s cubic-bezier(.22,.8,.3,1) forwards"/>
    <circle cx="${$}" cy="${S}" r="4.5" fill="var(--c-primary)" stroke="#fff" stroke-width="2"/>
    <text x="${$-6}" y="${S-10}" text-anchor="end" font-size="10" fill="var(--c-text)" style="font-family:var(--font-num)">${v.value.toFixed(1)}</text>
    <text x="296" y="${f+3}" font-size="9" fill="var(--c-wood)" style="font-family:var(--font-num)">${e}</text>
  </svg>`}function Bi(t){h("#addWeight",t)?.addEventListener("click",Oa),h("#addWeight2",t)?.addEventListener("click",Oa),h("#emptyRecord",t)?.addEventListener("click",()=>k.openRecord()),h("#openReport",t)?.addEventListener("click",()=>{ot(()=>import("./report-C8V-0cmo.js"),__vite__mapDeps([0,1]),import.meta.url).then(e=>e.openReport())}),h("#askPlateau",t)?.addEventListener("click",()=>{k.goTab("chat"),setTimeout(()=>{const e=h("#chatInput");e&&(e.value="平台期怎么办？",e.focus())},220)})}function Oa(){const t=_().profile;t&&ke(`<div class="sheet__head"><div class="h2">记录体重</div><div class="spacer"></div>
      <button class="btn btn--icon btn--ghost" data-close>${y("close",18)}</button></div>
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
    </div>`,e=>{let a="morning";h("[data-close]")?.addEventListener("click",st),R("[data-time]",e).forEach(n=>n.addEventListener("click",()=>{a=n.dataset.time,R("[data-time]",e).forEach(s=>s.classList.remove("seg__item--on")),n.classList.add("seg__item--on")})),h("#saveWeight",e)?.addEventListener("click",()=>{const n=Number(h("#wVal",e)?.value||0);if(!n||n<30||n>250){O("体重填 30-250kg 之间");return}const s=_(),i=L(),l=s.weights.find(p=>p.date===i&&p.time===a),r=l?s.weights.map(p=>p.id===l.id?{...p,value:n}:p):[...s.weights,{id:ht("w"),date:i,value:n,time:a,createdAt:new Date().toISOString()}],c=s.profile,o=c?Math.abs(n-c.weight):0;st();const d=p=>{const u=_(),m={weights:r};p&&u.profile&&(m.profile={...u.profile,weight:n}),I(m),k.render(),O(p?"体重已更新，预算按新体重重算":"体重已记录")};c&&o>=.8?Rt({title:"要按新体重重算预算吗？",body:`新体重 ${n}kg 与档案里的 ${c.weight}kg 相差 ${o.toFixed(1)}kg。重算后 TDEE、每日摄入与营养目标都会更新。`,actions:[{label:"只记体重",value:"only"},{label:"重算预算",value:"recalc",primary:!0}]}).then(p=>d(p.value==="recalc")):d(!1)})})}function pn(){const t=_(),e=t.profile,a=e?pt(e):null,n=t.settings.theme==="dark";return`<div class="page page-enter">
    <div class="hdr"><div class="hdr__title">我的</div><div class="spacer"></div>
      <button class="btn btn--icon btn--ghost" id="themeBtn">${y(n?"sun":"moon",18)}</button>
    </div>

    <div class="stack stagger" style="padding:0 16px">
      <div class="ip-card">
        <img src="./assets/mascot-hero.webp" class="mascot mascot--float" width="64" height="64" alt="" style="object-fit:contain">
        <div style="flex:1;min-width:0">
          <div class="h2">${t.account?.phone?Ji(t.account.phone):t.account?.email||"演示账号"}</div>
          <div class="tiny" style="margin-top:4px">${e?`${e.sex==="female"?"女":"男"} · ${ne(e)}岁 · ${e.height}cm · ${e.weight}kg`:"未建档"}</div>
          <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">
            ${e?`<span class="badge badge--ok">${e.constitution||"未测评"}</span>`:""}
            ${a?`<span class="badge">预算 ${a.budget} kcal</span>`:""}
          </div>
        </div>
      </div>

      <div class="lgroup">
        <div class="lrow" data-go="profile">
          <div class="lrow__dot">${y("user",18)}</div>
          <div class="lrow__main"><div class="lrow__title">身体档案</div>
            <div class="lrow__desc">${e?`${e.sex==="female"?"女":"男"} ${ne(e)}岁 ${e.height}cm ${e.weight}kg · ${ta.find(s=>s.value===e.activity)?.label||""}活动量`:"去建档"}</div>
          </div>
          <span style="color:var(--c-text-2)">${y("back",16)}</span>
        </div>
        <div class="lrow" data-go="goal">
          <div class="lrow__dot">${y("plan",18)}</div>
          <div class="lrow__main"><div class="lrow__title">目标与周期</div>
            <div class="lrow__desc">${e?`目标 ${e.targetWeight}kg · ${e.targetWeeks||16} 周 · 预算 ${a?a.budget:0} kcal`:"去建档"}</div>
          </div>
          <span style="color:var(--c-text-2)">${y("back",16)}</span>
        </div>
        <div class="lrow" data-go="quiz">
          <div class="lrow__dot">${y("leaf",18)}</div>
          <div class="lrow__main"><div class="lrow__title">体质测评</div>
            <div class="lrow__desc">${t.quiz?`上次结果：${t.quiz.tags.join(" · ")}`:"10 题，约 1 分钟"}</div>
          </div>
          <span style="color:var(--c-text-2)">${y("back",16)}</span>
        </div>
        <div class="lrow" data-go="allergy">
          <div class="lrow__dot">${y("alert",18)}</div>
          <div class="lrow__main"><div class="lrow__title">忌口与过敏</div>
            <div class="lrow__desc">${e?.allergens.length?e.allergens.join("、"):"未设置"}</div>
          </div>
          <span style="color:var(--c-text-2)">${y("back",16)}</span>
        </div>
        <div class="lrow" data-go="restart">
          <div class="lrow__dot">${y("refresh",18)}</div>
          <div class="lrow__main"><div class="lrow__title">重新填写个人档案</div>
            <div class="lrow__desc">从头再填一遍：性别年龄、身高体重、活动量、目标、忌口</div></div>
          <span style="color:var(--c-text-2)">${y("back",16)}</span>
        </div>
      </div>

      <div class="lgroup">
        <div class="lrow" data-go="export">
          <div class="lrow__dot">${y("download",18)}</div>
          <div class="lrow__main"><div class="lrow__title">导出我的数据</div><div class="lrow__desc">饮食、体重、测评、计划，打包成 JSON</div></div>
          <span style="color:var(--c-text-2)">${y("back",16)}</span>
        </div>
        <div class="lrow" data-go="clear">
          <div class="lrow__dot">${y("trash",18)}</div>
          <div class="lrow__main"><div class="lrow__title">清除我的记录</div><div class="lrow__desc">保留账号与档案，只清空记录类数据</div></div>
          <span style="color:var(--c-text-2)">${y("back",16)}</span>
        </div>
        <div class="lrow" data-go="seed">
          <div class="lrow__dot">${y("sparkles",18)}</div>
          <div class="lrow__main"><div class="lrow__title">重置为演示数据（7 天）</div><div class="lrow__desc">覆盖现有记录，回到演示状态；档案与设置保留</div></div>
          <span style="color:var(--c-text-2)">${y("back",16)}</span>
        </div>
        <div class="lrow" data-go="delete">
          <div class="lrow__dot" style="color:var(--c-red)">${y("alert",18)}</div>
          <div class="lrow__main"><div class="lrow__title" style="color:var(--c-red)">注销账号</div><div class="lrow__desc">彻底删除全部数据，不可恢复</div></div>
          <span style="color:var(--c-text-2)">${y("back",16)}</span>
        </div>
      </div>

      <div class="lgroup">
        <div class="lrow" data-go="terms">
          <div class="lrow__dot">${y("file",18)}</div>
          <div class="lrow__main"><div class="lrow__title">用户协议</div></div>
          <span style="color:var(--c-text-2)">${y("back",16)}</span>
        </div>
        <div class="lrow" data-go="privacy">
          <div class="lrow__dot">${y("shield",18)}</div>
          <div class="lrow__main"><div class="lrow__title">隐私政策</div><div class="lrow__desc">含健康数据处理说明</div></div>
          <span style="color:var(--c-text-2)">${y("back",16)}</span>
        </div>
        <div class="lrow" data-go="help">
          <div class="lrow__dot">${y("help",18)}</div>
          <div class="lrow__main"><div class="lrow__title">帮助与反馈</div><div class="lrow__desc">估算不准、使用问题都可以提交</div></div>
          <span style="color:var(--c-text-2)">${y("back",16)}</span>
        </div>
        <div class="lrow" data-go="server">
          <div class="lrow__dot">${y("refresh",18)}</div>
          <div class="lrow__main"><div class="lrow__title">在线服务地址</div><div class="lrow__desc">${t.settings.apiBase?D(t.settings.apiBase):"默认（当前网站）"}</div></div>
          <span style="color:var(--c-text-2)">${y("back",16)}</span>
        </div>
        <div class="lrow" data-go="status">
          <div class="lrow__dot">${y("shield",18)}</div>
          <div class="lrow__main"><div class="lrow__title">运行状态自检</div><div class="lrow__desc">服务、AI 管家、公网访问三项检查</div></div>
          <span style="color:var(--c-text-2)">${y("back",16)}</span>
        </div>
      </div>

      <div class="disclaimer">
        养生参考，非医疗诊断；本 App 不提供医疗建议。孕产期、未成年及患有疾病者请咨询医生。
      </div>

      <div class="tiny center" style="margin:6px 0 10px;line-height:1.8">
        食养记 v0.7.4 · 协议版本 2026.11<br>
        ${t.settings.configured?'<span class="dot-live"></span>管家在线':"离线模式 · 内置营养库可用"}
      </div>
    </div>
  </div>`}function Ji(t){return t.length>=7?`${t.slice(0,3)}****${t.slice(-4)}`:t}function un(t){h("#themeBtn",t)?.addEventListener("click",()=>{const e=_(),a=e.settings.theme==="dark"?"light":"dark";I({settings:{...e.settings,theme:a}}),document.documentElement.dataset.theme=a,k.render()}),R("[data-go]",t).forEach(e=>e.addEventListener("click",()=>{const a=e.dataset.go;a==="profile"?(te(!1,{from:1,edit:!0}),k.render()):a==="goal"?(te(!1,{from:4,edit:!0}),k.render()):a==="allergy"?(te(!1,{from:5,edit:!0}),k.render()):a==="restart"?Yi():a==="quiz"?re():a==="terms"?ge(Xe,"用户协议"):a==="privacy"?ge(Ze,"隐私政策"):a==="export"?Vi():a==="seed"?Gi():a==="clear"?Qi():a==="delete"?Zi():a==="help"?Xi():a==="server"?Ki():a==="status"&&window.open("./status.html","_blank")}))}function Ki(){_().settings.apiBase,Rt({title:"在线服务地址",body:'<div style="font-size:12.5px;line-height:1.8;color:var(--c-text-2)">默认使用当前网站自带的在线服务，一般不需要修改。<br>只有在你自建中转服务、或手机端连到独立服务地址时才需要填写；留空表示使用当前网站地址。</div>',input:{placeholder:"https://your-service.example.com",hint:"需支持 /api/config、/api/chat、/api/estimate 接口"},actions:[{label:"取消",value:"cancel"},{label:"保存",value:"ok",primary:!0}]}).then(async t=>{if(t.value!=="ok")return;const e=t.inputValue.trim().replace(/\/+$/,""),a=_();I({settings:{...a.settings,apiBase:e}});const n=await Ka(),s=_();I({settings:{...s.settings,configured:n.configured,assistantName:n.assistantName||s.settings.assistantName}}),O(e?n.configured?"已连接，管家在线":"地址已保存，但还没连上":"已恢复默认地址"),k.render()})}function Yi(){Rt({title:"重新填写个人档案",body:'<div style="font-size:12.5px;line-height:1.8;color:var(--c-text-2)">会从第一步开始重新填：性别与年龄、身高体重、活动量、目标与周期、忌口。<br>饮食记录、体重记录和测评结果都会保留；预算会按新档案重新计算。</div>',actions:[{label:"取消",value:"cancel"},{label:"开始重填",value:"ok",primary:!0}]}).then(t=>{t.value==="ok"&&(te(!0,{edit:!0}),k.render())})}function Vi(){const t=_(),e={exportedAt:new Date().toISOString(),app:"食养记",version:"0.7.4",consent:t.consent,profile:t.profile,records:t.records,weights:t.weights,quiz:t.quiz,plan:t.plan,chat:{messages:t.chat.msgs}},a=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),n=URL.createObjectURL(a),s=document.createElement("a");s.href=n,s.download=`shiyangji-data-${L()}.json`,s.click(),setTimeout(()=>URL.revokeObjectURL(n),2e3),O("已导出 JSON，含全部记录与测评")}function mn(){_().profile||I({consent:{legal:!0,health:!0,at:new Date().toISOString(),version:"2026.11"},profile:{sex:"female",birthYear:1996,height:162,weight:62,activity:1.375,goal:"lose",targetWeight:56,targetWeeks:16,allergens:["香菜"],constitution:"平和",constitutionTags:["平和"]}});const e=_().profile;e&&!_().plan&&I({plan:_e(e,{flavor:"清淡",tier:2,allergens:e.allergens})}),Ui(!0)}const Ia=[[{meal:"breakfast",name:"燕麦牛奶粥 + 水煮蛋",kcal:238,p:14,f:7,c:30,portion:"1 碗 + 1 个"},{meal:"lunch",name:"番茄牛腩 + 米饭 + 上汤娃娃菜",kcal:612,p:32,f:18,c:72,portion:"1 份"},{meal:"dinner",name:"香煎鸡胸 + 杂粮饭 + 清炒时蔬",kcal:520,p:42,f:14,c:48,portion:"1 份"},{meal:"snack",name:"希腊酸奶",kcal:90,p:9,f:3,c:6,portion:"150g"}],[{meal:"breakfast",name:"全麦吐司 + 无糖豆浆",kcal:210,p:11,f:4,c:32,portion:"2 片 + 250ml"},{meal:"lunch",name:"香菇滑鸡饭 + 西兰花",kcal:580,p:30,f:16,c:70,portion:"1 份"},{meal:"dinner",name:"清蒸鲈鱼 + 小米粥 + 木耳菜",kcal:540,p:38,f:15,c:52,portion:"1 份"}],[{meal:"breakfast",name:"鸡蛋蔬菜饼 + 牛奶",kcal:260,p:16,f:10,c:28,portion:"1 份"},{meal:"lunch",name:"虾仁滑蛋 + 糙米饭 + 菜心",kcal:640,p:36,f:19,c:74,portion:"1 份"},{meal:"dinner",name:"鸡丝荞麦面 + 凉拌黄瓜",kcal:560,p:34,f:13,c:66,portion:"1 碗"},{meal:"snack",name:"小番茄",kcal:80,p:1,f:0,c:18,portion:"1 盒 200g"}],[{meal:"breakfast",name:"杂粮粥 + 卤蛋",kcal:230,p:12,f:6,c:34,portion:"1 碗 + 1 个"},{meal:"lunch",name:"青椒牛肉 + 米饭 + 冬瓜汤",kcal:590,p:33,f:17,c:68,portion:"1 份"},{meal:"dinner",name:"豆腐煲 + 山药 + 青菜",kcal:500,p:26,f:16,c:48,portion:"1 份"},{meal:"snack",name:"坚果一小把",kcal:120,p:3,f:10,c:5,portion:"15g"}],[{meal:"breakfast",name:"牛油果鸡蛋吐司",kcal:250,p:12,f:12,c:24,portion:"1 份"},{meal:"lunch",name:"照烧鸡腿饭 + 西兰花",kcal:620,p:34,f:20,c:70,portion:"1 份"},{meal:"dinner",name:"番茄鱼片汤 + 杂粮饭",kcal:530,p:36,f:12,c:58,portion:"1 份"},{meal:"snack",name:"无糖酸奶",kcal:90,p:9,f:3,c:6,portion:"150g"}],[{meal:"breakfast",name:"小米粥 + 水煮蛋 + 凉拌菠菜",kcal:220,p:13,f:6,c:28,portion:"1 份"},{meal:"lunch",name:"咖喱鸡肉饭 + 生菜",kcal:560,p:30,f:16,c:68,portion:"1 份"},{meal:"dinner",name:"清炒虾仁 + 荞麦面 + 时蔬",kcal:480,p:34,f:10,c:56,portion:"1 份"},{meal:"snack",name:"苹果",kcal:100,p:0,f:0,c:26,portion:"1 个 200g"}]];function Ui(t=!1){const e=_(),a=new Date,n=c=>String(c).padStart(2,"0"),s=c=>`${c.getFullYear()}-${n(c.getMonth()+1)}-${n(c.getDate())}`,i=[],l=[],r=[62.4,62.2,62,61.9,61.7,61.5,61.4];for(let c=6;c>=(t?0:1);c--){const o=new Date(a);o.setDate(a.getDate()-c);const d=s(o);e.weights.some(m=>m.date===d)||i.push({id:ht(),date:d,value:r[6-c],time:"morning",createdAt:o.toISOString()});const p=Ia[(6-c)%Ia.length],u=c===0?p.slice(0,2):p;if(!e.records.some(m=>m.date===d))for(const m of u){const g=[{name:m.name,kcal:m.kcal,kcalLow:Math.round(m.kcal*.84),kcalHigh:Math.round(m.kcal*1.16),protein:m.p,fat:m.f,carb:m.c,portion:m.portion,confidence:.86}];l.push({id:ht(),date:d,meal:m.meal,source:"text",name:m.name,items:g,totalKcal:m.kcal,protein:m.p,fat:m.f,carb:m.c,createdAt:o.toISOString(),editableUntil:o.toISOString(),userConfirmed:!0})}}I({weights:[...e.weights,...i],records:[...e.records,...l]}),t||O(`已补入 ${i.length} 条体重、${l.length} 条记录（演示数据）`),k.render()}function Gi(){Qe("重置为演示数据","会用 7 天演示数据覆盖当前的饮食记录与体重记录，档案、忌口与设置保留。<br>适合演示前把状态恢复干净。","重置").then(t=>{t&&(I({records:[],weights:[]}),mn(),O("已重置为演示数据"))})}function Qi(){Qe("清除我的记录","会清空饮食记录、体重记录、测评结果、对话与计划；账号与身体档案会保留。<br>此操作不可撤销。","清除").then(t=>{t&&(I({records:[],weights:[],quiz:null,plan:null,chat:{date:L(),conversationId:"",msgs:[]}}),k.render(),O("记录已清空，档案还在"))})}function Zi(){Qe("注销账号","将<b>彻底删除</b>以下数据：账号、身体档案、全部饮食与体重记录、测评结果、对话与计划，以及同意记录之外的所有数据。<br>删除后不可恢复，也无法找回。","注销").then(t=>{if(!t){O("已取消");return}const e=document.createElement("div");e.style.cssText="position:absolute;inset:0;z-index:56;background:var(--c-bg);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px",e.innerHTML=`
      <img src="./assets/mascot-think.webp" class="mascot" width="86" height="86" alt="" style="object-fit:contain">
      <div class="h3">正在删除全部数据…</div>
      <div class="tiny">删除完成后会回到登录页</div>`,document.querySelector(".phone")?.append(e),setTimeout(()=>{kn(),document.documentElement.dataset.theme="light",e.remove(),k.render(),O("账号已注销，数据已删除")},1600)})}function Xi(){Rt({title:"帮助与反馈",body:`<div style="font-size:12.5px;line-height:1.8;color:var(--c-text-2)">
      <b>常见问题</b><br>
      · 估算不准：AI 估算有约 20% 误差，确认前可以自己改数字。<br>
      · 记录改不了：超过 24 小时的记录不可修改，可以删掉重记。<br>
      · 不想被记录：在隐私设置里撤回健康数据同意即可。<br><br>
      <b>提交反馈</b><br>把遇到的问题写在下面，会连同设备信息一起记录。</div>`,input:{placeholder:"例如：拍黄瓜的估算偏高了 100 千卡"},actions:[{label:"取消",value:"cancel"},{label:"提交",value:"ok",primary:!0}]}).then(t=>{if(t.value==="ok"){if(!t.inputValue.trim()){O("写两句再提交吧");return}O("已收到，会尽快处理")}})}const gn=Object.freeze(Object.defineProperty({__proto__:null,meHTML:pn,meMount:un,seedAll:mn},Symbol.toStringTag,{value:"Module"})),tl=[{key:"home",label:"今日",icon:"home"},{key:"chat",label:"管家",icon:"chat"},{key:"plan",label:"计划",icon:"plan"},{key:"trend",label:"趋势",icon:"trend"},{key:"me",label:"我的",icon:"user"}];function el(){const t=h("#app");t&&(h(".phone")||(t.innerHTML='<div class="phone"><div class="stage" style="flex:1;min-height:0;display:flex;flex-direction:column;overflow:hidden"></div></div>'))}function Yt(){const t=_();el();const e=h(".stage");if(!e)return;let a="",n=null,s=!1;if(t.stage==="auth")a=jn(),n=An;else if(Wa())a=qa(),n=Ha;else if(!t.profile)a=ka(),n=xa,s=!0;else switch(s=!0,t.tab){case"chat":a=zi(),n=Fi;break;case"plan":a=Ci(),n=Pi;break;case"trend":a=Wi(),n=Bi;break;case"me":a=pn(),n=un;break;default:a=ka(),n=xa}e.innerHTML=a,n&&n(e),al(s,t.tab)}function al(t,e){const a=h(".phone");if(!a)return;let n=h(".tabbar",a);if(!t){n?.remove();return}n||(n=document.createElement("div"),n.className="tabbar",a.append(n));const s=tl.map(l=>`<div class="tabbar__item ${l.key===e?"tabbar__item--on":""}" data-tab="${l.key}" id="tab-${l.key}">
      <div class="tabbar__icon">${y(l.icon,22)}</div><div>${l.label}</div></div>`),i=`<div class="tabbar__center"><div class="tabbar__fab" id="fabRecord" title="记一餐">${y("plus",24)}</div></div>`;n.innerHTML=s.slice(0,2).join("")+i+s.slice(2).join(""),n.querySelectorAll("[data-tab]").forEach(l=>l.addEventListener("click",()=>{const r=l.dataset.tab;I({tab:r}),Yt()})),h("#fabRecord",n)?.addEventListener("click",()=>aa())}k.render=Yt;k.goTab=t=>{I({tab:t}),Yt()};k.openRecord=t=>aa(t);document.documentElement.dataset.theme=_().settings.theme;Yt();const Na=new URLSearchParams(location.search);if(Na.get("demo")==="1"){const t=Na.get("open");ot(()=>Promise.resolve().then(()=>gn),void 0,import.meta.url).then(async e=>{e.seedAll(),I({stage:"main",tab:"home"}),Yt(),t&&(t==="decider"&&(await ot(async()=>{const{openDecider:a}=await import("./decider-B-ExALkI.js");return{openDecider:a}},[],import.meta.url)).openDecider(),t==="report"&&(await ot(async()=>{const{openReport:a}=await import("./report-C8V-0cmo.js");return{openReport:a}},__vite__mapDeps([0,1]),import.meta.url)).openReport(),t==="card"&&await(await ot(async()=>{const{openShareCard:a}=await import("./shareCard-Ca3i4akJ.js");return{openShareCard:a}},[],import.meta.url)).openShareCard())})}setTimeout(()=>{const t=h("#boot");t?.classList.add("boot--out"),setTimeout(()=>t?.remove(),520)},560);Ka().then(t=>{if(!t.configured)return;const e=_();I({settings:{...e.settings,configured:!0,assistantName:t.assistantName||e.settings.assistantName}}),Yt()});export{le as D,_t as M,pt as a,Kt as b,L as c,$e as d,k as e,qt as f,_ as g,Nt as h,y as i,ea as j,h as q,Jt as r,O as t,ht as u};
