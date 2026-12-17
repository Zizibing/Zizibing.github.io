const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./report-evg8zpsC.js","./shareCard-DabmAIcP.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const c of i.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function a(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(n){if(n.ep)return;n.ep=!0;const i=a(n);fetch(n.href,i)}})();const Ta="modulepreload",Aa=function(t,e){return new URL(t,e).href},He={},Z=function(e,a,s){let n=Promise.resolve();if(a&&a.length>0){const c=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),r=l?.nonce||l?.getAttribute("nonce");n=Promise.allSettled(a.map(o=>{if(o=Aa(o,s),o in He)return;He[o]=!0;const d=o.endsWith(".css"),m=d?'[rel="stylesheet"]':"";if(!!s)for(let v=c.length-1;v>=0;v--){const g=c[v];if(g.href===o&&(!d||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${o}"]${m}`))return;const p=document.createElement("link");if(p.rel=d?"stylesheet":Ta,d||(p.as="script"),p.crossOrigin="",p.href=o,r&&p.setAttribute("nonce",r),document.head.appendChild(p),d)return new Promise((v,g)=>{p.addEventListener("load",v),p.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${o}`)))})}))}function i(c){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=c,window.dispatchEvent(l),!l.defaultPrevented)throw c}return n.then(c=>{for(const l of c||[])l.status==="rejected"&&i(l.reason);return e().catch(i)})},je="syj.state.v1";function w(t=new Date){const e=t.getFullYear(),a=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0");return`${e}-${a}-${s}`}function st(t="id"){return`${t}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}const te=()=>({stage:"auth",tab:"home",account:null,consent:{legal:!1,health:!1,at:null,version:"2026.11"},profile:null,records:[],weights:[],quiz:null,chat:{date:w(),conversationId:"",ctxSig:"",msgs:[]},plan:null,planRegen:{date:w(),count:0},settings:{theme:"light",assistantName:"苗苗管家",configured:!1,apiBase:"",tour:null,coachDone:!1}});let C=Oa();function Oa(){try{const t=localStorage.getItem(je);if(!t)return te();const e=JSON.parse(t),a=te(),s={...a,...e,settings:{...a.settings,...e.settings||{}}};s.chat.date!==w()&&(s.chat={date:w(),conversationId:"",msgs:[]});try{localStorage.getItem("syj.chatRev")!=="0.6.3"&&(s.chat={date:w(),conversationId:"",msgs:[]},localStorage.setItem("syj.chatRev","0.6.3"))}catch{}return s}catch{return te()}}function x(){return C}let ue=null;function mt(){ue&&window.clearTimeout(ue),ue=window.setTimeout(()=>{try{localStorage.setItem(je,JSON.stringify(C))}catch{}},60)}function T(t){C={...C,...t},mt()}function Ia(){C=te(),localStorage.removeItem(je),mt()}function Na(){return C.profile}function za(t){C.profile=t,mt()}function Vt(t=w()){return C.records.filter(e=>e.date===t)}function ce(t){C.records=[...C.records,t],mt()}function ra(t){C.records=C.records.filter(e=>e.id!==t),mt()}function Ra(t){C.records=C.records.map(e=>e.id===t.id?t:e),mt()}function ge(t){C.chat.msgs=[...C.chat.msgs,t],mt()}function ve(t,e){C.chat.msgs=C.chat.msgs.map(a=>a.id===t?{...a,...e}:a),mt()}function qa(){C.chat={date:w(),conversationId:"",msgs:[]},mt()}const S=(t,e="",a="none")=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="${a}" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${t}${e}</svg>`,We={home:()=>S('<path d="M3.6 11.2 12 3.9l8.4 7.3"/><path d="M5.9 10.2V19a1 1 0 0 0 1 1h3.9v-5.3h2.4V20h3.9a1 1 0 0 0 1-1V10.2"/>'),chat:()=>S('<path d="M4.4 6.1a2 2 0 0 1 2-2h11.2a2 2 0 0 1 2 2v7.4a2 2 0 0 1-2 2H9.6L5 19.1v-3.6H6.4a2 2 0 0 1-2-2z"/>'),plan:()=>S('<path d="M6 5.2h12a1.4 1.4 0 0 1 1.4 1.4v13a1.4 1.4 0 0 1-1.4 1.4H6a1.4 1.4 0 0 1-1.4-1.4V6.6A1.4 1.4 0 0 1 6 5.2z"/><path d="M8.6 3.4h6.8a.8.8 0 0 1 .8.8v2.2H7.8V4.2a.8.8 0 0 1 .8-.8z"/><path d="M8.6 11.4h6.8M8.6 15.2h4.4"/>'),trend:()=>S('<path d="M3.4 17.6 9 11.9l4 3.3 7.6-7.9"/><path d="M15.8 7.3h4.8v4.8"/>'),user:()=>S('<circle cx="12" cy="8.2" r="4"/><path d="M4.6 20.2a7.6 7.6 0 0 1 14.8 0"/>'),plus:()=>S('<path d="M12 5.4v13.2M5.4 12h13.2" stroke-width="2"/>'),camera:()=>S('<path d="M4.4 8.6a1.6 1.6 0 0 1 1.6-1.6h1.9l1.3-2.1h5.6l1.3 2.1h1.9a1.6 1.6 0 0 1 1.6 1.6v9a1.6 1.6 0 0 1-1.6 1.6H6a1.6 1.6 0 0 1-1.6-1.6z"/><circle cx="12" cy="13" r="3.6"/>'),mic:()=>S('<rect x="9.1" y="3.2" width="5.8" height="10.6" rx="2.9"/><path d="M5.4 11.4a6.6 6.6 0 0 0 13.2 0"/><path d="M12 18v3"/>'),search:()=>S('<circle cx="10.8" cy="10.8" r="6.2"/><path d="M15.4 15.4 20.6 20.6"/>'),edit:()=>S('<path d="M4.6 19.4h3.9l9.5-9.5a2.3 2.3 0 0 0-3.3-3.3l-9.5 9.5z"/><path d="M14.1 6.9l3.3 3.3"/>'),trash:()=>S('<path d="M4.8 6.9h14.4"/><path d="M7.4 6.9 8 19.2a1.4 1.4 0 0 0 1.4 1.3h5.2a1.4 1.4 0 0 0 1.4-1.3l.6-12.3"/><path d="M9.4 6.9V4.6a1 1 0 0 1 1-1h3.2a1 1 0 0 1 1 1v2.3"/>'),check:()=>S('<path d="M4.8 12.6 9.4 17.2 19.2 7.4" stroke-width="2"/>'),close:()=>S('<path d="M6.2 6.2 17.8 17.8M17.8 6.2 6.2 17.8" stroke-width="2"/>'),back:()=>S('<path d="M14.6 5.6 8.2 12l6.4 6.4"/>'),down:()=>S('<path d="M5.6 9.4 12 15.8l6.4-6.4"/>'),up:()=>S('<path d="M5.6 15.2 12 8.8l6.4 6.4"/>'),fire:()=>S('<path d="M12 3.2c1 3 4.6 4.8 4.6 8.8a4.6 4.6 0 0 1-9.2 0c0-2.3 1.7-4 2.6-5.6.3 1.2.6 2.1 1.9 3.6z"/>'),drumstick:()=>S('<circle cx="8.4" cy="15.6" r="4.2"/><path d="M11.5 12.5 19.6 4.4"/><path d="M16.6 7.4 19.6 4.4"/>'),droplet:()=>S('<path d="M12 3.4c3.2 4.4 5.4 6.6 5.4 9.6a5.4 5.4 0 0 1-10.8 0c0-3 2.2-5.2 5.4-9.6z"/>'),wheat:()=>S('<path d="M12 20.4V8.6"/><path d="M12 11.4 8.6 8v-3l3.4 3.4"/><path d="M12 11.4 15.4 8v-3L12 8.4"/><path d="M12 15.6 8.6 12.2v-3L12 12.6"/><path d="M12 15.6 15.4 12.2v-3L12 12.6"/>'),leaf:()=>S('<path d="M19 4.4c-9.6-.6-14.6 4-14.6 9.6a5 5 0 0 0 9.8 1.6c2-4.4 4.4-6.6 4.8-11.2z"/><path d="M11.2 12.8 4.6 19.4"/>'),sunrise:()=>S('<path d="M3.4 19h17.2"/><path d="M6.4 15.6a5.6 5.6 0 0 1 11.2 0"/><path d="M12 3.4v2.2M5.2 6.6l1.6 1.6M18.8 6.6l-1.6 1.6"/>'),sun:()=>S('<circle cx="12" cy="12" r="4.4"/><path d="M12 3.4v2.4M12 18.2v2.4M3.4 12h2.4M18.2 12h2.4M5.9 5.9l1.7 1.7M16.4 16.4l1.7 1.7M18.1 5.9l-1.7 1.7M7.6 16.4l-1.7 1.7"/>'),sunset:()=>S('<path d="M3.4 19h17.2"/><path d="M6.4 15.6a5.6 5.6 0 0 1 11.2 0"/><path d="M12 8.2V3.4M9.2 6.2 12 3.4l2.8 2.8"/>'),cookie:()=>S('<circle cx="12" cy="12" r="8.2"/><circle cx="9.2" cy="10" r="1"/><circle cx="14.4" cy="10.6" r="1"/><circle cx="11" cy="14.8" r="1"/>'),bell:()=>S('<path d="M17.6 15.6V10a5.6 5.6 0 0 0-11.2 0v5.6L4.6 17.6h14.8z"/><path d="M9.8 17.6a2.2 2.2 0 0 0 4.4 0"/>'),shield:()=>S('<path d="M12 3.6 4.8 6.6v6.2c0 4.2 3.4 6.4 7.2 7.6 3.8-1.2 7.2-3.4 7.2-7.6V6.6z"/><path d="M8.8 12.2 11.4 15l4-5"/>'),download:()=>S('<path d="M12 4.2v10.8"/><path d="M8 11.6 12 15.6l4-4"/><path d="M4.8 18.6h14.4"/>'),refresh:()=>S('<path d="M20 8.4V4.6M20 4.6h-3.8"/><path d="M18.4 14.6a6.6 6.6 0 0 1-11.8 2.4"/><path d="M4 15.6v3.8M4 19.4h3.8"/><path d="M5.6 9.4a6.6 6.6 0 0 1 11.8-2.4"/>'),scale:()=>S('<rect x="3.6" y="4.6" width="16.8" height="14.8" rx="3"/><path d="M8 8.4h8"/><circle cx="12" cy="13.4" r="2.6"/>'),settings:()=>S('<circle cx="12" cy="12" r="3.2"/><path d="M12 3.4v2.2M12 18.4v2.2M3.4 12h2.2M18.4 12h2.2M6.3 6.3l1.6 1.6M16.1 16.1l1.6 1.6M17.7 6.3l-1.6 1.6M7.9 16.1l-1.6 1.6"/>'),help:()=>S('<circle cx="12" cy="12" r="8.4"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.2 2.4c-.8.3-.8 1-.8 1.8"/><circle cx="12" cy="16.8" r=".9"/>'),file:()=>S('<path d="M13.6 3.6H6.6a1.6 1.6 0 0 0-1.6 1.6v13.6a1.6 1.6 0 0 0 1.6 1.6h10.8a1.6 1.6 0 0 0 1.6-1.6V8.4z"/><path d="M13.6 3.6v4.8h4.8"/><path d="M8.4 13h7.2M8.4 16.4h4.8"/>'),moon:()=>S('<path d="M20 14.6a8.6 8.6 0 0 1-10.6-10.6 8.6 8.6 0 0 0 10.6 10.6z"/>'),info:()=>S('<circle cx="12" cy="12" r="8.4"/><path d="M12 11v5.6"/><circle cx="12" cy="7.7" r=".9"/>'),alert:()=>S('<path d="M12 3.6 20.4 19H3.6z"/><path d="M12 9.4v4.6"/><circle cx="12" cy="16.6" r=".9"/>'),send:()=>S('<path d="M20.4 3.8 3.6 10.4l6.6 2.8 2.8 6.6z"/><path d="M20.4 3.8 10.2 13.2"/>'),sparkles:()=>S('<path d="M12 3.4 13.6 8.4 18.6 10 13.6 11.6 12 16.6 10.4 11.6 5.4 10 10.4 8.4z"/><path d="M18.4 15.2l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8"/>'),calendar:()=>S('<rect x="3.8" y="5.4" width="16.4" height="14.8" rx="2.4"/><path d="M3.8 10h16.4M8 3.4v3.4M16 3.4v3.4"/>'),scaleDown:()=>S('<path d="M4.6 7.4h14.8M4.6 16.6h9.6"/><path d="M15.4 18.4 19.4 14l4 4.4" stroke-width="0"/>')};function f(t,e=24,a=""){return(We[t]||We.info)().replace("<svg ",`<svg class="ic ${a}" aria-hidden="true" width="${e}" height="${e}" `)}const u=(t,e)=>(e||document).querySelector(t),I=(t,e)=>Array.from((e||document).querySelectorAll(t));function L(t){return t.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function xt(){return u(".phone")||document.body}function Pa(t){const e=t.size??132,a=t.stroke??12,s=(e-a)/2,n=2*Math.PI*s,i=Math.max(0,Math.min(100,t.percent)),c=n*(1-i/100);return`<div class="ring-wrap" style="width:${e}px;height:${e}px">
    <svg class="ring-svg" width="${e}" height="${e}" viewBox="0 0 ${e} ${e}">
      <circle cx="${e/2}" cy="${e/2}" r="${s}" fill="none" stroke="${t.track||"var(--c-surface-2)"}" stroke-width="${a}"/>
      <circle class="ring-fg" cx="${e/2}" cy="${e/2}" r="${s}" fill="none" stroke="${t.color||"var(--c-primary)"}"
        stroke-width="${a}" stroke-linecap="round" stroke-dasharray="${n}" stroke-dashoffset="${c}"
        data-target="${c}" data-circ="${n}"/>
    </svg>
    <div class="ring-center">${t.center||""}${t.label?`<div class="ring-label">${t.label}</div>`:""}</div>
  </div>`}function oa(t=document){I(".ring-fg",t).forEach(e=>{const a=Number(e.dataset.target||0),s=Number(e.dataset.circ||0);e.style.strokeDashoffset=String(s),requestAnimationFrame(()=>{e.style.transition="stroke-dashoffset .7s cubic-bezier(.22,.8,.3,1)",e.style.strokeDashoffset=String(a)})})}function Ca(t,e,a,s=650,n=0){const i=performance.now(),c=l=>{const r=Math.min(1,(l-i)/s),o=1-Math.pow(1-r,3);t.textContent=(e+(a-e)*o).toFixed(n),r<1&&requestAnimationFrame(c)};requestAnimationFrame(c)}let tt=null,yt=null;function U(){if(!tt)return;const t=tt,e=yt;t.classList.remove("sheet--in"),e?.classList.remove("mask--in"),setTimeout(()=>{t.remove(),e?.remove()},280),tt=null,yt=null}function le(t,e){U(),yt=document.createElement("div"),yt.className="mask",yt.addEventListener("click",U),tt=document.createElement("div"),tt.className="sheet",tt.innerHTML=`<div class="sheet__handle"></div>${t}`,xt().append(yt,tt),tt.offsetHeight,requestAnimationFrame(()=>{yt?.classList.add("mask--in"),tt?.classList.add("sheet--in")});const a=u(".sheet__body",tt);a&&e&&e(a)}function _t(t){return new Promise(e=>{const a=document.createElement("div");a.className="mask";const s=document.createElement("div");s.className="dialog",s.innerHTML=`
      <div class="dialog__title">${L(t.title)}</div>
      <div class="dialog__body">${t.body}</div>
      ${t.input?`<div class="field" style="margin-bottom:14px">
               <input class="input dialog__input" placeholder="${L(t.input.placeholder)}" />
               ${t.input.hint?`<div class="tiny">${L(t.input.hint)}</div>`:""}
             </div>`:""}
      <div class="dialog__actions">
        ${t.actions.map(i=>`<button class="btn ${i.primary?"btn--primary":""} ${i.danger?"btn--danger":""}" data-v="${L(i.value)}">${L(i.label)}</button>`).join("")}
      </div>`,xt().append(a,s),s.offsetHeight,requestAnimationFrame(()=>{a.classList.add("mask--in"),s.classList.add("dialog--in")});const n=(i,c)=>{s.classList.remove("dialog--in"),a.classList.remove("mask--in"),setTimeout(()=>{s.remove(),a.remove()},240),e({value:i,inputValue:c})};if(I("button[data-v]",s).forEach(i=>i.addEventListener("click",()=>{const c=u(".dialog__input",s);n(i.dataset.v||"",c?.value??"")})),a.addEventListener("click",()=>{const i=t.actions.find(c=>c.value==="cancel")||t.actions[t.actions.length-1];n(i.value,"")}),t.input?.requireExact){const i=u(".dialog__input",s),c=I("button[data-v]",s),l=c.find(o=>o.classList.contains("btn--danger"))||c[c.length-1],r=()=>{l.disabled=(i?.value.trim()??"")!==t.input.requireExact};r(),i?.addEventListener("input",r)}setTimeout(()=>u(".dialog__input",s)?.focus(),260)})}async function De(t,e,a){const s=await _t({title:t,body:e,input:{placeholder:`请输入「${a}」以确认`,hint:"此操作不可撤销，请谨慎确认",requireExact:a},actions:[{label:"取消",value:"cancel"},{label:"确认",value:"ok",danger:!0}]});return s.value==="ok"&&s.inputValue.trim()===a}let zt=null;function D(t,e={}){zt&&zt.remove();const a=document.createElement("div");a.className="toast",a.innerHTML=`<span>${L(t)}</span>${e.actionLabel?`<button class="toast__action">${L(e.actionLabel)}</button>`:""}`,xt().append(a),a.offsetHeight,requestAnimationFrame(()=>a.classList.add("toast--in")),zt=a;const s=()=>{a.classList.remove("toast--in"),setTimeout(()=>a.remove(),260),zt===a&&(zt=null)};u(".toast__action",a)?.addEventListener("click",()=>{e.onAction?.(),s()}),setTimeout(s,e.duration??(e.actionLabel?5e3:2200))}function Ha(t,e){let a=0;const s=document.createElement("div");s.className="coach",xt().append(s);const n=()=>{const c=t[a];if(!c)return i();const r=u(c.selector)?.getBoundingClientRect(),o=xt().getBoundingClientRect(),d=r?r.top-o.top:o.height/2,m=r?r.left-o.left:40,b=r?r.width:o.width-80,p=r?r.height:80,v=d+p+14>o.height-200?Math.max(16,d-190):d+p+14;s.innerHTML=`
      <div class="coach__hole" style="top:${d-6}px;left:${m-6}px;width:${b+12}px;height:${p+12}px"></div>
      <div class="coach__card" style="top:${v}px">
        <img src="${c.mascot||"./assets/mascot-hero.webp"}" width="46" height="46" style="object-fit:contain;mix-blend-mode:multiply" alt="">
        <div class="coach__text"><strong>${L(c.title)}</strong><br>${L(c.text)}</div>
        <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end">
          <div class="tiny">${a+1}/${t.length}</div>
          <button class="btn btn--primary btn--sm" data-next>${a===t.length-1?"开始使用":"下一步"}</button>
          <button class="btn btn--sm" data-skip style="min-height:28px;padding:4px 8px">跳过</button>
        </div>
      </div>`,u("[data-next]",s)?.addEventListener("click",()=>{a+=1,a>=t.length?i():n()}),u("[data-skip]",s)?.addEventListener("click",i)},i=()=>{s.remove(),e()};n()}function ae(){return`<span class="badge badge--aigc">${f("sparkles",11)} AI 生成</span>`}function da(){return'<span class="badge badge--estimate">估算</span>'}const $={render:()=>{},goTab:t=>{},openRecord:t=>{},openPlanOptions:()=>{},selfCheck:()=>{}},Ht="2026.11",Te=`
<h2>食养记隐私政策</h2>
<p class="tiny">版本 ${Ht}｜生效日期 2026 年 11 月 21 日</p>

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
`,Ae=`
<h2>食养记用户协议</h2>
<p class="tiny">版本 ${Ht}｜生效日期 2026 年 11 月 21 日</p>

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
`;let ht="phone";function Wa(){return`<div class="page page-enter" style="display:flex;flex-direction:column;min-height:100%;justify-content:center;padding-bottom:60px">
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

      <button class="btn btn--primary btn--block" id="doLogin" style="height:48px;font-size:16px">${f("check",18)} 登录 / 注册</button>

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
  </div>`}function Fa(t){I("[data-mode]",t).forEach(s=>s.addEventListener("click",()=>{ht=s.dataset.mode,$.render()}));let e=0,a=0;u("#sendCode",t)?.addEventListener("click",()=>{const s=u("#sendCode",t);if(!s||e>0)return;if(!u("#acct",t)?.value.trim()){D(ht==="phone"?"先填一个手机号":"先填一个邮箱");return}e=60;const i=u("#codeHint",t);i&&(i.textContent='演示环境：验证码已"发送"，随便填 6 位数字即可'),s.disabled=!0;const c=()=>{s.textContent=`${e}s 后重发`,e-=1,e<0&&(window.clearInterval(a),s.disabled=!1,s.textContent="获取验证码")};c(),a=window.setInterval(c,1e3)}),u("#doLogin",t)?.addEventListener("click",()=>{const s=u("#acct",t)?.value.trim()||(ht==="phone"?"13800000000":"demo@shiyangji.app");if((u("#code",t)?.value.trim()||"123456").length!==6){D("验证码填 6 位数字");return}Ba(s)}),u("#demoLogin",t)?.addEventListener("click",()=>{T({stage:"main",tab:"home",account:{email:"demo@shiyangji.app",phone:""}}),Z(()=>Promise.resolve().then(()=>Da),void 0,import.meta.url).then(s=>s.seedAll())}),I("[data-legal]",t).forEach(s=>s.addEventListener("click",n=>{n.preventDefault();const i=s.dataset.legal;Z(()=>Promise.resolve().then(()=>Ka),void 0,import.meta.url).then(c=>c.openLegal(i==="terms"?Ae:Te,i==="terms"?"用户协议":"隐私政策"))}))}function Ba(t){const e=/^\d/.test(t),a=x();if(T({stage:"main",account:a.account||{email:e?"":t,phone:e?t:""}}),!a.profile){Z(()=>Promise.resolve().then(()=>ha),void 0,import.meta.url).then(s=>{s.onboardStart(!0),$.render()});return}D("欢迎回来"),$.render()}const Oe=[{value:1.2,label:"久坐",desc:"办公室为主，几乎不运动"},{value:1.375,label:"轻度",desc:"每周 1-3 次轻运动"},{value:1.55,label:"中等",desc:"每周 3-5 次运动"},{value:1.725,label:"高强度",desc:"每周 6-7 次训练"}],ft=[{key:"breakfast",label:"早餐",icon:"sunrise",ratio:.3},{key:"lunch",label:"午餐",icon:"sun",ratio:.4},{key:"dinner",label:"晚餐",icon:"sunset",ratio:.3},{key:"snack",label:"加餐",icon:"cookie",ratio:.1}];function Ft(t){return new Date().getFullYear()-t.birthYear}function pa(t){const e=Ft(t),a=10*t.weight+6.25*t.height-5*e;return Math.round(t.sex==="male"?a+5:a-161)}function Ya(t){return Math.round(pa(t)*t.activity)}function Ja(t){return t.sex==="male"?1500:1200}function it(t){const e=pa(t),a=Ya(t),s=Ja(t),n=t.goal==="lose"?Math.min(500,Math.round(a*.2)):0,i=a-n,c=Math.max(i,s),l=a-c,r=Math.round(t.weight*1.2),o=Math.round(t.weight*1.6),d=Math.round(t.weight*1.4),m=Math.round(c*.25/9),b=Math.round(c*.2/9),p=Math.round(c*.3/9),v=Math.max(0,Math.round((c-d*4-m*9)/4)),g=Math.round(t.weight*35),y=+(t.weight/Math.pow(t.height/100,2)).toFixed(1),j=Math.max(0,t.weight-t.targetWeight),A=l>0&&j>0?Math.max(1,Math.round(j*7700/(l*7))):0;return{bmr:e,tdee:a,budget:Math.round(c),deficit:Math.round(l),protein:d,proteinLow:r,proteinHigh:o,fat:m,fatLow:b,fatHigh:p,carb:v,water:g,bmi:y,weeks:A,clamped:i<s}}function Va(t){return t<18.5?{text:"偏瘦",tone:"warn"}:t<24?{text:"正常区间",tone:"ok"}:t<28?{text:"偏高",tone:"warn"}:{text:"较高",tone:"bad"}}function Kt(t){return t.reduce((e,a)=>({kcal:e.kcal+a.totalKcal,protein:e.protein+a.protein,fat:e.fat+a.fat,carb:e.carb+a.carb}),{kcal:0,protein:0,fat:0,carb:0})}function ma(t,e=7){const a=[],s=new Date;for(let i=e-1;i>=0;i--){const c=new Date(s);c.setDate(s.getDate()-i);const l=`${c.getFullYear()}-${String(c.getMonth()+1).padStart(2,"0")}-${String(c.getDate()).padStart(2,"0")}`;a.push({date:l,on:t.some(r=>r.date===l)})}const n=a.filter(i=>i.on).length;return{list:a,rate:Math.round(n/e*100)}}function re(t){const e=new Date;e.setDate(e.getDate()-13);const a=`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`,s=t.filter(i=>i.time==="morning"&&i.date>=a).sort((i,c)=>i.date.localeCompare(c.date));if(s.length<8)return!1;const n=s.map(i=>i.value);return Math.max(...n)-Math.min(...n)<.3}function Fe(t=new Date){const e=t.getHours();return e<5?"夜深了":e<11?"早上好":e<14?"中午好":e<18?"下午好":e<23?"晚上好":"夜深了"}function se(t,e){u(".legal-page")?.remove();const s=document.createElement("div");s.className="legal-page",s.style.cssText="position:absolute;inset:0;z-index:44;background:var(--c-bg);overflow-y:auto;animation:push-in .3s cubic-bezier(.22,.8,.3,1) both",s.innerHTML=`
    <div class="hdr" style="position:sticky;top:0;background:var(--c-bg);z-index:2;border-bottom:1px solid var(--c-border)">
      <button class="btn btn--icon btn--ghost" data-close>‹</button>
      <div class="hdr__title" style="font-size:16px">${e}</div>
      <div class="spacer"></div>
      <span class="tiny">版本 2026.11</span>
    </div>
    <div class="legal">${t}</div>`,xt().append(s),u("[data-close]",s)?.addEventListener("click",()=>s.remove())}const Ka=Object.freeze(Object.defineProperty({__proto__:null,openLegal:se},Symbol.toStringTag,{value:"Module"}));let Y=0,Bt=!1,pt=!1,E={},ot="";function ua(){return Bt}const Ua=["香菜","海鲜","花生","牛奶","鸡蛋","麸质","坚果","牛羊","辛辣","酒"];function Wt(t,e={}){Bt=!0,pt=!!e.edit;const a=x();E=t?{sex:"female",birthYear:1998,height:162,weight:62,activity:1.375,goal:"lose",targetWeight:56,targetWeeks:16,allergens:[]}:{...a.profile,allergens:[...a.profile?.allergens||[]]},Y=t&&!pt?0:e.from??1,ot=""}const Qa=6;function Mt(t,e,a){return`<div style="padding:4px 16px 2px">
    <div class="progress"><div class="progress__fill" style="width:${a/Qa*100}%"></div></div>
    <div class="h1" style="font-size:24px;margin-top:18px;line-height:1.3">${t}</div>
    <p class="p" style="margin-top:8px">${e}</p>
  </div>`}function Et(t,e=!1,a=""){return`<div style="padding:20px 16px calc(20px + env(safe-area-inset-bottom))">
    ${a}
    <button class="btn btn--primary btn--block" id="next" style="height:50px;font-size:16px" ${e?"disabled":""}>${t}</button>
    ${Y>1?'<button class="btn btn--block" id="back" style="margin-top:10px">上一步</button>':""}
    ${pt&&Y===1?'<button class="btn btn--ghost btn--block" id="cancelOnboard" style="margin-top:10px">不改了，返回</button>':""}
  </div>`}function ga(){const t=Y;if(t===0)return Ga();if(t===6){const a=E,s=it(a),n=Va(s.bmi);return`<div class="page page-enter">
      ${Mt(pt?"这是更新后的每日预算":"这是你的每日预算","按 Mifflin-St Jeor 公式估算，后续体重变化可以重算。",6)}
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
      ${Et(pt?"保存修改":"开始使用",!1,pt?"":'<button class="btn btn--ghost btn--block" id="toQuiz" style="margin-bottom:10px">顺手做个 10 题体质测评（约 1 分钟）</button>')}
    </div>`}if(t===1){const a=E.birthYear||1998,s=[2004,2e3,1996,1992,1988];return`<div class="page page-enter">
      ${Mt("先认识一下你","性别与年龄会影响基础代谢的计算。",1)}
      <div style="padding:16px" class="stack">
        <div class="card">
          <div class="field__label" style="margin-bottom:10px">性别</div>
          <div class="seg">
            <div class="seg__item ${E.sex==="female"?"seg__item--on":""}" data-sex="female">女</div>
            <div class="seg__item ${E.sex==="male"?"seg__item--on":""}" data-sex="male">男</div>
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
      ${Et("下一步")}
    </div>`}if(t===2)return`<div class="page page-enter">
      ${Mt("身高与体重","体重是预算的基准，先填现在的，之后可以随时改。",2)}
      <div style="padding:16px" class="stack">
        <div class="card">
          <div class="field__label" style="margin-bottom:8px">身高（cm）</div>
          <input class="input mono" id="height" inputmode="decimal" value="${E.height}" style="font-size:22px;text-align:center">
        </div>
        <div class="card">
          <div class="field__label" style="margin-bottom:8px">体重（kg）</div>
          <input class="input mono" id="weight" inputmode="decimal" value="${E.weight}" style="font-size:22px;text-align:center">
        </div>
        ${ot?`<div class="disclaimer">${L(ot)}</div>`:""}
      </div>
      ${Et("下一步")}
    </div>`;if(t===3)return`<div class="page page-enter">
      ${Mt("平时活动量","选最接近的一种就好，宁可保守一点。",3)}
      <div style="padding:16px" class="stack stack--sm">
        ${Oe.map(a=>`<div class="opt ${E.activity===a.value?"opt--on":""}" data-act="${a.value}">
            <div class="opt__main"><div class="opt__title">${a.label}</div><div class="opt__desc">${a.desc}</div></div>
            ${E.activity===a.value?`<span style="color:var(--c-primary)">${f("check",20)}</span>`:""}
          </div>`).join("")}
      </div>
      ${Et("下一步")}
    </div>`;if(t===4){const a=E.targetWeeks||16,s=Math.max(0,(E.weight||62)-(E.targetWeight||56)),n=a>0?s/a:0,i=n>1;return`<div class="page page-enter">
      ${Mt("想减到多少","把目标设成能长期做到的速度，比设一个遥远的数字更有用。",4)}
      <div style="padding:16px" class="stack">
        <div class="card">
          <div class="field__label" style="margin-bottom:8px">目标体重（kg）</div>
          <input class="input mono" id="target" inputmode="decimal" value="${E.targetWeight}" style="font-size:22px;text-align:center">
        </div>
        <div class="card">
          <div class="hrow"><span class="field__label">期望周期</span><span class="spacer"></span><span class="mono" style="font-weight:700">${a} 周</span></div>
          <input type="range" id="weeks" min="4" max="52" step="1" value="${a}" style="width:100%;margin-top:12px;accent-color:var(--c-primary)">
          <div class="tiny" style="margin-top:6px">每周约 ${n.toFixed(2)} kg</div>
          ${i?`<div class="disclaimer" style="margin-top:10px">每周超过 1kg 偏快，容易掉肌肉也难坚持。建议把周期拉长到 ${Math.ceil(s/.8)} 周以上。</div>`:""}
        </div>
      </div>
      ${Et("下一步")}
    </div>`}const e=E.allergens||[];return`<div class="page page-enter">
    ${Mt("有什么忌口或过敏","这一步比热量更重要，选过的食材会在计划里避开。",5)}
    <div style="padding:16px">
      <div style="display:flex;flex-wrap:wrap;gap:8px">
        ${Ua.map(a=>`<div class="chip ${e.includes(a)?"chip--on":""}" data-all="${a}" style="height:40px">${a}</div>`).join("")}
      </div>
      <div class="field" style="margin-top:16px">
        <div class="field__label">其他（没有可以留空）</div>
        <input class="input" id="other" placeholder="例如：芒果、蘑菇">
      </div>
    </div>
    ${Et("下一步")}
  </div>`}function Ga(){const t=x();return`<div class="page page-enter" style="padding-top:20px">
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
        <span class="check ${t.consent.legal?"check--on":""}" style="margin-top:2px">${f("check",14)}</span>
        <span style="flex:1;font-size:13px;line-height:1.6">我已阅读并同意
          <a href="#" data-legal="terms" style="color:var(--c-primary-deep)">《用户协议》</a>与
          <a href="#" data-legal="privacy" style="color:var(--c-primary-deep)">《隐私政策》</a>
        </span>
      </label>
      <div style="height:1px;background:var(--c-border);margin:12px 0"></div>
      <label class="hrow" style="align-items:flex-start;gap:10px;cursor:pointer" data-ck="health">
        <span class="check ${t.consent.health?"check--on":""}" style="margin-top:2px">${f("check",14)}</span>
        <span style="flex:1;font-size:13px;line-height:1.6">我同意食养记处理我的<b>健康与身体数据</b>，用于热量预算、体质适配与食养建议</span>
      </label>
    </div>

    <div style="padding:18px 16px calc(20px + env(safe-area-inset-bottom))">
      <button class="btn btn--primary btn--block" id="agree" style="height:50px;font-size:16px" ${t.consent.legal&&t.consent.health?"":"disabled"}>同意并继续</button>
      <button class="btn btn--block" id="browseOnly" style="margin-top:10px">暂不同意，仅浏览</button>
      <div class="tiny center" style="margin-top:12px">之后可以在「我的 → 隐私设置」里随时撤回</div>
    </div>
  </div>`}function va(t){const e=x();I("[data-ck]",t).forEach(s=>s.addEventListener("click",n=>{n.preventDefault();const i=s.dataset.ck;T({consent:{...e.consent,[i]:!e.consent[i],version:Ht}}),$.render()})),I("[data-legal]",t).forEach(s=>s.addEventListener("click",n=>{n.preventDefault();const i=s.dataset.legal;se(i==="terms"?Ae:Te,i==="terms"?"用户协议":"隐私政策")})),u("#agree",t)?.addEventListener("click",()=>{T({consent:{legal:!0,health:!0,at:new Date().toISOString(),version:Ht}}),Y=1,$.render()}),u("#browseOnly",t)?.addEventListener("click",()=>{Bt=!1,T({consent:{...e.consent,legal:!0,health:!1,at:new Date().toISOString(),version:Ht}}),T({stage:"main",tab:"home"}),D("已进入浏览模式，记录功能暂时不可用"),$.render()}),I("[data-sex]",t).forEach(s=>s.addEventListener("click",()=>{E.sex=s.dataset.sex,$.render()})),I("[data-year]",t).forEach(s=>s.addEventListener("click",()=>{E.birthYear=Number(s.dataset.year),$.render()})),I("[data-act]",t).forEach(s=>s.addEventListener("click",()=>{E.activity=Number(s.dataset.act),$.render()})),I("[data-all]",t).forEach(s=>s.addEventListener("click",()=>{const n=s.dataset.all,i=E.allergens||[];E.allergens=i.includes(n)?i.filter(c=>c!==n):[...i,n],$.render()}));const a=u("#weeks",t);if(a?.addEventListener("input",()=>{E.targetWeeks=Number(a.value);const s=a.parentElement?.querySelector(".mono");s&&(s.textContent=`${a.value} 周`)}),a?.addEventListener("change",()=>$.render()),u("#back",t)?.addEventListener("click",()=>{Y>1&&(Be(t),Y-=1,$.render())}),u("#cancelOnboard",t)?.addEventListener("click",()=>{Bt=!1,pt=!1,T({stage:"main",tab:"me"}),$.render()}),u("#next",t)?.addEventListener("click",()=>{if(Y===6){Ye(!1);return}if(!Be(t)){$.render();return}Y+=1,$.render()}),u("#toQuiz",t)?.addEventListener("click",()=>Ye(!0)),Y===6){const s=u("#vBmr",t);s&&Ca(s,0,Number(s.textContent||0),700)}}function Be(t){if(Y===1){const e=u("#birth",t);if(e&&(E.birthYear=Number(e.value)),!E.birthYear||E.birthYear<1940||E.birthYear>2012)return ot="出生年份填 1940-2012 之间",!1}if(Y===2){const e=u("#height",t),a=u("#weight",t);if(e&&(E.height=Number(e.value)),a&&(E.weight=Number(a.value)),!E.height||E.height<140||E.height>210)return ot="身高填 140-210cm 之间",!1;if(!E.weight||E.weight<35||E.weight>200)return ot="体重填 35-200kg 之间",!1;ot=""}if(Y===4){const e=u("#target",t),a=u("#weeks",t);if(e&&(E.targetWeight=Number(e.value)),a&&(E.targetWeeks=Number(a.value)),!E.targetWeight||E.weight&&E.targetWeight>=E.weight)return ot="目标体重需要小于当前体重",!1;ot=""}if(Y===5){const a=u("#other",t)?.value.trim();if(a){const s=E.allergens||[];s.includes(a)||(E.allergens=[...s,a])}}return!0}function Ye(t){const e=E;e.constitutionTags=e.constitutionTags||[];const a=pt;Bt=!1,pt=!1,za(e);const s=x();T({stage:"main",tab:a?"me":"home",weights:s.weights.length?s.weights:[{id:`w_${Date.now()}`,date:w(),value:e.weight,time:"morning",createdAt:new Date().toISOString()}],settings:{...s.settings,tour:s.settings.coachDone?null:0}}),D(a?"档案已更新，预算按新数据重算":"建档完成，今天的预算已经算好"),t?Z(()=>Promise.resolve().then(()=>Ns),void 0,import.meta.url).then(n=>n.startQuiz()):$.render()}const ha=Object.freeze(Object.defineProperty({__proto__:null,onboardActive:ua,onboardHTML:ga,onboardMount:va,onboardStart:Wt},Symbol.toStringTag,{value:"Module"})),k=(t,e,a,s,n,i,c,l,r)=>({id:t,name:e,cat:a,portion:s,kcal:n,protein:i,fat:c,carb:l,tags:r}),Yt=[k("rice","米饭","主食","1 小碗 150g",174,3.9,.4,38.8,["平和"]),k("mixedrice","杂粮饭","主食","1 小碗 150g",168,5,1,34.5,["痰湿","平和"]),k("mantou","全麦馒头","主食","1 个 100g",223,7.5,1.6,46,["平和"]),k("congee","白粥","主食","1 碗 250g",115,3,.5,25,["气虚"]),k("oat","燕麦片（干）","主食","40g",156,5.6,2.8,26.8,["痰湿","平和"]),k("bread","全麦面包","主食","2 片 60g",152,5.4,1.8,28.6,["平和"]),k("corn","水煮玉米","主食","1 根 150g",168,3.9,1.2,34.5,["痰湿"]),k("sweetpotato","蒸红薯","主食","1 个 150g",149,2.4,.3,35.7,["气虚"]),k("potato","蒸土豆","主食","1 个 150g",116,3,.3,25.5,[]),k("soba","荞麦面（熟）","主食","1 碗 200g",198,6.4,.9,41,["湿热"]),k("ricenoodle","米粉（熟）","主食","1 碗 200g",218,3.4,.4,49,[]),k("yam","蒸山药","主食","100g",57,1.9,.2,12.4,["气虚","阴虚"]),k("quinoa","藜麦（熟）","主食","1 碗 150g",180,6.6,2.9,31.5,["平和"]),k("egg","水煮蛋","蛋白","1 个 50g",72,6.3,4.8,.6,["平和"]),k("eggwhite","鸡蛋白","蛋白","2 个 70g",36,7.4,.2,.5,[]),k("chicken","香煎鸡胸肉","蛋白","100g",133,24.6,2.6,1,["平和"]),k("chickenleg","去皮鸡腿肉","蛋白","100g",146,18.5,6.4,.6,[]),k("bass","清蒸鲈鱼","蛋白","100g",105,18.6,3.4,0,["气虚"]),k("salmon","三文鱼","蛋白","100g",142,17.4,8.1,0,["血瘀"]),k("shrimp","白灼虾仁","蛋白","100g",87,16.8,1.2,1.5,["阳虚"]),k("beef","瘦牛肉（炒）","蛋白","100g",155,20.2,6.2,1.2,["气虚"]),k("pork","猪里脊","蛋白","100g",155,20.3,6.2,.7,[]),k("tofufirm","北豆腐","蛋白","100g",116,12.2,6.6,1.5,["阴虚"]),k("tofusilk","嫩豆腐","蛋白","100g",57,5.7,2.2,2,["阴虚","湿热"]),k("soymilk","无糖豆浆","乳品饮品","250ml",62,6,2.5,3,["阴虚"]),k("greekyogurt","无糖希腊酸奶","乳品饮品","100g",59,10,.4,3.6,["平和"]),k("milklow","低脂牛奶","乳品饮品","250ml",108,8.5,3,12,[]),k("tuna","水浸金枪鱼","蛋白","100g",116,25.5,.8,0,[]),k("broccoli","白灼西兰花","蔬菜","150g",54,4.2,.6,9,["平和","痰湿"]),k("greens","清炒时蔬","蔬菜","150g",90,2.5,5.5,6,["平和"]),k("cucumber","凉拌黄瓜","蔬菜","150g",35,1,.3,5,["湿热"]),k("tomatoegg","番茄炒蛋","蔬菜","150g",118,6.5,7.2,5,[]),k("spinach","蒜蓉菠菜","蔬菜","150g",78,3.3,4.5,5,["血瘀"]),k("wintermelon","冬瓜汤","蔬菜","200g",40,1.2,.5,6,["痰湿","湿热"]),k("babycabbage","上汤娃娃菜","蔬菜","200g",62,2.6,2.8,6,[]),k("choy","白灼菜心","蔬菜","150g",45,2.2,.5,6.5,["湿热"]),k("fungus","木耳炒山药","蔬菜","150g",92,2.4,4.2,12,["血瘀","气虚"]),k("mushroom","香菇青菜","蔬菜","150g",68,2.8,3.6,6,["气虚"]),k("kelp","海带汤","蔬菜","200g",36,1.6,.3,5.6,["痰湿"]),k("tomato","小番茄（生）","蔬菜","150g",27,1.4,.3,5.4,[]),k("salad","绿叶沙拉（无酱）","蔬菜","120g",30,1.8,.4,4.2,["湿热"]),k("apple","苹果","水果","1 个 180g",94,.3,.3,24,["平和"]),k("banana","香蕉","水果","1 根 120g",112,1.6,.3,26,[]),k("blueberry","蓝莓","水果","100g",57,.7,.3,14.5,["血瘀"]),k("orange","橙子","水果","1 个 150g",71,1.4,.2,17,[]),k("cherrytomato","圣女果","水果","100g",25,.9,.2,5.8,[]),k("kiwi","猕猴桃","水果","1 个 100g",61,1.1,.5,14.5,[]),k("watermelon","西瓜","水果","200g",60,1.2,.2,15,["湿热"]),k("misosoup","味噌汤","乳品饮品","200ml",45,3,1.5,5,[]),k("coffee","无糖黑咖啡","乳品饮品","250ml",5,.3,0,.6,[]),k("tea","无糖茶","乳品饮品","250ml",2,0,0,.4,[]),k("gingertea","姜枣茶","乳品饮品","250ml",60,.5,.2,14,["阳虚"]),k("barley","薏米冬瓜汤","乳品饮品","250g",48,1.8,.4,9,["痰湿","湿热"]),k("mungbean","绿豆薏米汤","乳品饮品","250g",110,3.5,1,22,["湿热"]),k("nuts","原味混合坚果","加餐","15g",90,2.6,7.8,2.2,[]),k("yogurtberry","希腊酸奶配蓝莓","加餐","150g",110,10.5,1.5,9,[]),k("eggtomato","水煮蛋配小番茄","加餐","100g",100,7,5,3,[]),k("proteinbar","蛋白棒","加餐","1 根 40g",150,15,5,12,[]),k("darkchoco","85% 黑巧克力","加餐","10g",60,1,5,3,["血瘀"])];function Xa(t,e=30){const a=t.trim();return a?Yt.filter(s=>s.name.includes(a)||s.cat.includes(a)).slice(0,e):Yt.slice(0,e)}function Za(t){return Yt.find(e=>e.id===t)}const ts=["清炒","香煎","白灼","清蒸","蒜蓉","凉拌","水煮","上汤","干锅","烤","炒","煮","煎","蒸"],es=[[/青菜|绿叶菜|小青菜/g,"时蔬"],[/鸡胸肉|鸡胸/g,"鸡胸"],[/鸡蛋|水煮蛋|煎蛋/g,"蛋"],[/糙米饭|杂粮米饭/g,"杂粮饭"],[/白米饭|大米饭/g,"米饭"],[/牛奶|鲜奶/g,"牛奶"],[/酸奶/g,"酸奶"],[/豆花|豆腐脑/g,"豆腐"]];function as(t){let e=t.replace(/（.*?）/g,"").replace(/\(.*?\)/g,"");return ts.forEach(a=>{e=e.split(a).join("")}),e.replace(/(肉|块|片)$/g,"")}function Je(t){let e=t.replace(/（.*?）/g,"");return es.forEach(([a,s])=>{e=e.replace(a,s)}),e}function ss(t){const e=Je(t),a=[];for(const s of Yt){const n=s.name.replace(/（.*?）/g,""),i=Je(as(s.name));i&&(e.includes(n)?a.push({food:s,score:100+n.length}):e.includes(i)&&a.push({food:s,score:i.length}))}return a.sort((s,n)=>n.score-s.score).filter((s,n,i)=>i.findIndex(c=>c.food.id===s.food.id)===n).map(s=>s.food)}const Jt=[{name:"燕麦牛奶杯",kcal:260,protein:12,fat:6,carb:38,tags:["平和","痰湿"],tier:1,meal:"breakfast",portion:"1 杯 300ml"},{name:"水煮蛋 + 全麦面包",kcal:224,protein:12,fat:5,carb:29,tags:["平和"],tier:1,meal:"breakfast",portion:"1 蛋 2 片"},{name:"山药小米粥",kcal:230,protein:6,fat:2,carb:46,tags:["气虚","阳虚"],tier:1,meal:"breakfast",portion:"1 碗 350g"},{name:"无糖豆浆 + 蒸红薯",kcal:211,protein:8,fat:3,carb:39,tags:["气虚","阴虚"],tier:1,meal:"breakfast",portion:"250ml + 150g"},{name:"牛油果鸡蛋吐司",kcal:320,protein:13,fat:14,carb:30,tags:["平和"],tier:2,meal:"breakfast",portion:"1 份"},{name:"希腊酸奶坚果碗",kcal:280,protein:16,fat:11,carb:22,tags:["痰湿","平和"],tier:2,meal:"breakfast",portion:"1 碗"},{name:"糙米鸡肉便当",kcal:520,protein:36,fat:12,carb:55,tags:["平和"],tier:2,meal:"main",portion:"1 份"},{name:"清蒸鲈鱼 + 杂粮饭 + 西兰花",kcal:470,protein:33,fat:8,carb:52,tags:["气虚","平和"],tier:2,meal:"main",portion:"1 份"},{name:"番茄牛腩 + 米饭 + 上汤娃娃菜",kcal:540,protein:30,fat:14,carb:60,tags:["气虚"],tier:2,meal:"main",portion:"1 份"},{name:"麻婆豆腐（少油）+ 杂粮饭",kcal:480,protein:22,fat:16,carb:55,tags:["阴虚","湿热"],tier:1,meal:"main",portion:"1 份"},{name:"冬瓜汆丸子 + 小碗米饭",kcal:420,protein:24,fat:12,carb:48,tags:["痰湿","湿热"],tier:1,meal:"main",portion:"1 份"},{name:"白灼虾仁 + 荞麦面 + 菜心",kcal:430,protein:28,fat:5,carb:62,tags:["阳虚","湿热"],tier:2,meal:"main",portion:"1 份"},{name:"香菇滑鸡 + 米饭 + 青菜",kcal:500,protein:30,fat:10,carb:58,tags:["气虚"],tier:1,meal:"main",portion:"1 份"},{name:"蒜香烤鸡翅（去皮）+ 藜麦沙拉",kcal:490,protein:32,fat:15,carb:46,tags:["平和"],tier:3,meal:"main",portion:"1 份"},{name:"三文鱼 + 藜麦 + 菠菜",kcal:520,protein:30,fat:18,carb:44,tags:["血瘀"],tier:3,meal:"main",portion:"1 份"},{name:"瘦肉炒木耳山药 + 米饭",kcal:470,protein:26,fat:10,carb:56,tags:["血瘀","气虚"],tier:2,meal:"main",portion:"1 份"},{name:"虾仁滑蛋 + 小碗米饭 + 西兰花",kcal:455,protein:31,fat:12,carb:48,tags:["平和","阳虚"],tier:2,meal:"main",portion:"1 份"},{name:"低脂牛奶 + 全麦面包",kcal:180,protein:8,fat:3,carb:28,tags:[],tier:1,meal:"snack",portion:"1 份"},{name:"小番茄 + 水煮蛋",kcal:100,protein:7,fat:5,carb:3,tags:[],tier:1,meal:"snack",portion:"1 份"},{name:"原味坚果 + 无糖茶",kcal:92,protein:3,fat:8,carb:2,tags:[],tier:2,meal:"snack",portion:"15g"},{name:"希腊酸奶",kcal:90,protein:10,fat:1,carb:6,tags:[],tier:2,meal:"snack",portion:"150g"}],Ve={燕麦:{cat:"主食",qty:"1 袋 500g"},牛奶:{cat:"乳品",qty:"1 箱 1L"},鸡蛋:{cat:"肉蛋",qty:"10 个"},全麦面包:{cat:"主食",qty:"1 袋"},山药:{cat:"蔬菜",qty:"500g"},小米:{cat:"主食",qty:"1 袋 500g"},红薯:{cat:"蔬菜",qty:"4 个"},豆浆:{cat:"乳品",qty:"1L"},吐司:{cat:"主食",qty:"1 袋"},牛油果:{cat:"水果",qty:"2 个"},酸奶:{cat:"乳品",qty:"4 杯"},坚果:{cat:"调料",qty:"1 袋 200g"},鸡胸肉:{cat:"肉蛋",qty:"700g"},糙米:{cat:"主食",qty:"500g"},鲈鱼:{cat:"肉蛋",qty:"2 条"},杂粮米:{cat:"主食",qty:"500g"},西兰花:{cat:"蔬菜",qty:"3 颗"},牛腩:{cat:"肉蛋",qty:"500g"},娃娃菜:{cat:"蔬菜",qty:"2 颗"},豆腐:{cat:"蔬菜",qty:"2 盒"},冬瓜:{cat:"蔬菜",qty:"1 个"},虾仁:{cat:"肉蛋",qty:"400g"},荞麦面:{cat:"主食",qty:"2 袋"},菜心:{cat:"蔬菜",qty:"2 把"},香菇:{cat:"蔬菜",qty:"300g"},鸡翅:{cat:"肉蛋",qty:"8 个"},三文鱼:{cat:"肉蛋",qty:"300g"},藜麦:{cat:"主食",qty:"300g"},菠菜:{cat:"蔬菜",qty:"2 把"},木耳:{cat:"蔬菜",qty:"1 袋"},里脊肉:{cat:"肉蛋",qty:"400g"},小番茄:{cat:"蔬菜",qty:"1 盒"},茶:{cat:"调料",qty:"1 盒"}};function Ke(t,e){return t[Math.floor(e()*t.length)%t.length]}function ns(t){let e=t||1;return()=>(e=(e*9301+49297)%233280,e/233280)}const is={香菜:["香菜"],海鲜:["虾","鱼","鲈","蟹","贝","海带","海鲜"],花生:["花生"],牛奶:["牛奶","酸奶","奶酪","拿铁"],鸡蛋:["蛋"],麸质:["面包","吐司","馒头","面","饺","饼"],坚果:["坚果","花生","核桃","杏仁"],牛羊:["牛","羊"],辛辣:["辣","麻婆","麻辣"],酒:["酒","醉"]};function Dt(t,e){return e.some(a=>{if(!a)return!1;const s=a.replace(/过敏/g,"");return(is[s]||[s]).some(i=>i&&t.includes(i))})}function oe(t,e){const a=it(t),s=t.constitutionTags?.length?t.constitutionTags:[t.constitution||"平和"],n=ns(Date.now()%1e5),i=p=>p.tier<=e.tier&&!Dt(p.name,e.allergens),c=(p,v)=>{const g=Jt.filter(y=>y.meal===p&&v(y));return g.length?g:Jt.filter(y=>y.meal===p&&!Dt(y.name,e.allergens))},l=c("breakfast",i),r=c("main",i),o=c("snack",i),d=p=>p.tags.filter(v=>s.includes(v)).length,m=[],b=new Date;for(let p=0;p<7;p++){const v=new Date(b);v.setDate(b.getDate()+p);const g=`${v.getFullYear()}-${String(v.getMonth()+1).padStart(2,"0")}-${String(v.getDate()).padStart(2,"0")}`;let y=[],j=1/0;for(let h=0;h<16;h++){const q=new Set,_=wt=>{let ct=wt.filter(H=>!q.has(H.name));ct.length||(ct=wt);const It=ct.filter(H=>d(H)>0),Qt=It.length&&n()>.35?Ke(It,n):Ke(ct,n);return q.add(Qt.name),Qt},M=_(l),O=_(r),N=_(r),R=a.budget*.1>60&&o.length?_(o):null,G=[{meal:"breakfast",items:[{name:M.name,portion:M.portion,kcal:M.kcal,protein:M.protein,fat:M.fat,carb:M.carb}],kcal:M.kcal},{meal:"lunch",items:[{name:O.name,portion:O.portion,kcal:O.kcal,protein:O.protein,fat:O.fat,carb:O.carb}],kcal:O.kcal},{meal:"dinner",items:[{name:N.name,portion:N.portion,kcal:N.kcal,protein:N.protein,fat:N.fat,carb:N.carb}],kcal:N.kcal}];R&&G.push({meal:"snack",items:[{name:R.name,portion:R.portion,kcal:R.kcal,protein:R.protein,fat:R.fat,carb:R.carb}],kcal:R.kcal});const ut=G.reduce((wt,ct)=>wt+ct.kcal,0),bt=Math.abs(ut-a.budget);if(bt<j&&(j=bt,y=G),bt/a.budget<.06)break}const A=y.reduce((h,q)=>h+q.kcal,0);m.push({day:p+1,date:g,meals:y,total:A})}return{id:st("plan"),createdAt:new Date().toISOString(),flavor:e.flavor,tier:e.tier,days:m,shopping:fa(m)}}function fa(t){const e=Object.keys(Ve).map(n=>({kw:n,key:n})),a=new Set;t.forEach(n=>n.meals.forEach(i=>i.items.forEach(c=>{e.forEach(({kw:l,key:r})=>{c.name.includes(l)&&a.add(r)})})));const s=new Map;return a.forEach(n=>{const i=Ve[n];i&&(s.has(i.cat)||s.set(i.cat,[]),s.get(i.cat).push({name:n,qty:i.qty,done:!1}))}),Array.from(s.entries()).map(([n,i])=>({cat:n,items:i}))}function cs(t){let e=0,a=0;return t.days.forEach(s=>s.meals.forEach(n=>{a+=1,n.items.every(i=>i.done)&&(e+=1)})),{done:e,total:a,rate:a?Math.round(e/a*100):0}}function ls(t){return t.days.find(e=>e.date===w())||null}const Lt=t=>Math.round(t*10)/10;function rs(t,e=.86){return t.map(a=>Yt.find(s=>s.name.replace(/（.*?）/g,"")===a||s.name===a)).filter(Boolean).map(a=>{const s=a;return{name:s.name,kcal:s.kcal,kcalLow:Math.round(s.kcal*.8),kcalHigh:Math.round(s.kcal*1.2),protein:Lt(s.protein),fat:Lt(s.fat),carb:Lt(s.carb),portion:s.portion,confidence:e}})}function os(t){const e=ss(t).slice(0,4);if(e.length)return{items:e.map(s=>({name:s.name,kcal:s.kcal,kcalLow:Math.round(s.kcal*.8),kcalHigh:Math.round(s.kcal*1.2),protein:Lt(s.protein),fat:Lt(s.fat),carb:Lt(s.carb),portion:s.portion,confidence:.88})),mode:"matched"};const a=480;return{items:[{name:"一份家常正餐（按常见份量估算）",kcal:a,kcalLow:Math.round(a*.65),kcalHigh:Math.round(a*1.35),protein:22,fat:18,carb:52,portion:"按「一荤一素 + 一小碗主食」的常见份量假设",confidence:.42}],mode:"guess"}}function ds(t="平和"){return{items:rs(t==="痰湿"||t==="湿热"?["杂粮饭","白灼西兰花","清蒸鲈鱼"]:t==="气虚"?["米饭","香菇青菜","去皮鸡腿肉"]:["米饭","白灼西兰花","香煎鸡胸肉"],.74),mode:"matched"}}const lt=t=>`今天预算 ${t.budget??"—"} kcal，已记 ${t.used??0}，还剩 ${t.remaining??"—"} kcal`+(t.tag?`；体质倾向「${t.tag}」`:"")+(t.allergens&&t.allergens.length?`；忌口：${t.allergens.join("、")}`:"");function ps(t,e={}){const a=t.trim();if(/重新生成|重新排|重排|换一版|排新一期/.test(a)&&/计划|7\s*日|7\s*天|七天|一周/.test(a)){const n=a.match(/清淡|微辣|不忌辣/)?.[0],i=a.match(/(10|30|50)\s*元/),c=i?i[1]==="10"?1:i[1]==="30"?2:3:void 0,l={type:"regenerate_plan"};return n&&(l.flavor=n),c&&(l.tier=c),{text:`🥗 好，我按你的要求重新排一版 7 日计划，已经同步到计划页和首页。

\`\`\`action
${JSON.stringify(l)}
\`\`\``,actions:[{label:"查看 7 日计划",act:"plan"}]}}const s=a.match(/(?:把|将)?([\u4e00-\u9fa5]{1,5}?)(?:加入|加到|列入|放进)(?:我的)?忌口|(?:我)?不吃([\u4e00-\u9fa5]{1,5})|(?:我)?对([\u4e00-\u9fa5]{1,5})过敏/);if(s&&!/什么|哪些|有没有|清单/.test(a)){const n=s[1]||s[2]||s[3]||"";if(n)return{text:`好的，我把「${n}」加到忌口里，之后的推荐和计划会避开它。

\`\`\`action
${JSON.stringify({type:"add_allergen",value:n})}
\`\`\``,actions:[{label:"回首页",act:"home"}]}}if(/外卖|点餐|外面吃|快餐/.test(a))return{text:`🥗 点外卖按「蛋白 → 主食 → 蔬菜」三步挑就稳了：

| 类别 | 优先选 | 尽量避开 |
| --- | --- | --- |
| 蛋白 | 清蒸鱼、白灼虾、鸡胸、豆腐 | 糖醋、红烧挂汁 |
| 主食 | 杂粮饭、米饭半碗、玉米 | 炒饭、油泼面 |
| 蔬菜 | 白灼或清炒绿叶菜 | 干锅、地三鲜 |

💡 按 ${lt(e)}，这一餐控制在 **${Math.round((e.remaining??500)/2)} kcal** 上下比较合适。订单页截个图发我，我帮你拆一下热量。`,actions:[{label:"记录这一餐",act:"record"},{label:"看看今日预算",act:"home"}]};if(/平台期|不掉|卡住|停住/.test(a))return{text:`📈 平台期通常是三件事叠在一起：水分波动、记录偏差、活动量下降。

- **先看数据**：连续 14 天晨起空腹称重，波动在 0.3kg 以内，才算真的停住（体重每天会浮动 0.5–1kg）。
- **再查漏记**：饮料、酱料、坚果、零食，这些加起来常有 200–300 kcal。

🥗 ${lt(e)}。如果两周确实没动，先把蛋白质提到每公斤体重 1.6g，再把每日步数加 1500 步，比继续压热量更稳。`,actions:[{label:"记录体重",act:"trend"},{label:"记一餐",act:"record"}]};if(/蛋白|肌肉|掉肌肉/.test(a))return{text:`🥩 减脂期蛋白质建议每公斤体重 1.2–1.6g，按你的体重一天大约 **${e.weight?Math.round(e.weight*1.6):90} g**。

| 餐次 | 建议蛋白 | 食物换算 |
| --- | ---: | --- |
| 早餐 | 20g | 鸡蛋 2 个 + 牛奶 250ml |
| 午餐 | 30g | 鸡胸 100g + 豆腐 100g |
| 晚餐 | 30g | 清蒸鱼 120g |

💡 分摊到三餐更好吸收。${lt(e)}。`,actions:[{label:"记一餐",act:"record"}]};if(/碳水|主食|米饭|面条/.test(a))return{text:`碳水不是敌人，份量和时机更重要。
• 每餐一小碗（约 150g 熟重）是常见起点，训练日可以放到一碗半。
• 优先杂粮饭、玉米、红薯、荞麦面，饱腹感更久。
• 晚餐主食别全砍，容易半夜饿，第二天反而吃多。

${lt(e)}。`,actions:[{label:"记一餐",act:"record"}]};if(/水|喝水|饮料/.test(a))return{text:`按 35ml/kg 算，你一天大约 ${e.weight?Math.round(e.weight*35):2100}ml 水，分 6-8 次喝比一次猛灌更好。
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

不评判，记下来就行。记录本身会让这件事变清楚：${lt(e)}。`,actions:[{label:"记一餐",act:"record"},{label:"看看今日预算",act:"home"}]};if(/还能吃|剩多少|还剩|够不够|预算还/.test(a)){const n=e.remaining??500;return{text:`🥗 今天还剩 **${n} kcal**，可以这样分：

- 正餐一顿控制在 **${Math.min(700,Math.round(n*.6))} kcal** 左右（一掌蛋白 + 一拳主食 + 两拳蔬菜）；
- 留 **${Math.round(n*.25)} kcal** 给水果或一杯牛奶，避免晚上饿。

💡 ${lt(e)}。报一下你打算吃的，我给你带区间的估算。`,actions:[{label:"记一餐",act:"record"},{label:"生成食养计划",act:"plan"}]}}if(/晚饭|晚餐|早餐|午餐|吃什么|怎么吃|搭配|一餐/.test(a)){const n=e.remaining??500,i=Math.min(650,Math.max(300,Math.round(n*.6)));return{text:`🍽️ 按「一掌蛋白 + 一拳主食 + 两拳蔬菜」搭一餐，热量好控也不容易饿：

| 组成 | 推荐份量 | 参考热量 |
| --- | --- | ---: |
| 蛋白 | 清蒸鱼 120g / 白灼虾 10 只 / 鸡胸 100g | 120–140 kcal |
| 主食 | 米饭 150g / 杂粮饭 / 玉米一根 | 约 174 kcal |
| 蔬菜 | 清炒时蔬 150g，油多过一下水 | 约 90 kcal |
| 烹调油 | 控制在 10g 以内 | 约 90 kcal |

💡 这样一餐大约 **${Math.round(i)} kcal**。${lt(e)}。${n<400?"今天余额偏紧，主食减到半碗、蔬菜加倍更稳。":"余额还宽裕，可以按上面吃。"}`,actions:[{label:"记这一餐",act:"record"},{label:"看看今日预算",act:"home"}]}}return/多少|热量|卡路里|kcal|千卡/.test(a)?{text:`📊 估算热量最稳的方式是拆成「主食 + 蛋白质 + 蔬菜」三块：

| 食物 | 常见份量 | 参考热量 |
| --- | --- | ---: |
| 米饭 | 1 小碗 150g | 174 kcal |
| 水煮蛋 | 1 个 | 72 kcal |
| 鸡胸肉 | 100g | 133 kcal |
| 清炒时蔬 | 150g | 约 90 kcal |

💡 误差通常来自油和酱料（5–10g 油约 45–90 kcal）。${lt(e)}。把这一餐说给我，我给你带区间的估算。`,actions:[{label:"记一餐",act:"record"}]}:{text:`收到。${lt(e)}。
你可以直接告诉我「吃了什么」，我会给你一个带区间的估算；也可以问具体的搭配、外卖怎么选、平台期怎么办。
所有估算都是参考值，会有 20% 左右的误差，最终以你自己确认的份量为准。`,actions:[{label:"记一餐",act:"record"},{label:"看看今日预算",act:"home"}]}}const ms=["今天还能吃多少？","外卖怎么点？","平台期怎么办？","蛋白质要吃多少？"],us={};function Ie(){const t=x().settings;if(t.apiBase)return t.apiBase.replace(/\/$/,"");const e=us?.VITE_API_BASE;return e?String(e).replace(/\/$/,""):""}async function ba(){try{const t=Ie(),e=await fetch(`${t}/api/config`,{cache:"no-store"});if(!e.ok)throw new Error("bad status");const a=await e.json();return{configured:!!a.configured,assistantName:a.assistantName||""}}catch{return{configured:!1,assistantName:""}}}async function gs(t){const{configured:e}=x().settings;if(!e)return vs(t);const a=Ie();try{const s=await fetch(`${a}/api/chat`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:t.message,conversation_id:t.conversationId||"",user_id:"syj-user",context:t.context,images:t.images||[]})});if(!s.ok||!s.body)throw new Error(`HTTP ${s.status}`);const n=s.body.getReader(),i=new TextDecoder;let c="",l="",r="",o=t.conversationId||"",d=!1;for(;;){const{value:m,done:b}=await n.read();if(b)break;c+=i.decode(m,{stream:!0});const p=c.split(`

`);c=p.pop()||"";for(const v of p){const g=v.split(`
`).find(q=>q.startsWith("event:")),y=g?g.slice(6).trim():"",j=v.split(`
`).filter(q=>q.startsWith("data:"));if(!j.length)continue;const A=j.map(q=>q.slice(5).trim()).join(`
`);if(A==="[DONE]")continue;let h;try{h=JSON.parse(A)}catch{continue}if(h.conversation_id&&(o=h.conversation_id),h.status==="failed"&&h.last_error&&h.last_error.code){d||(d=!0,t.onError(String(h.last_error.msg||"智能体执行失败")));continue}if(y==="proxy.error"||y==="error"||h.event==="proxy.error"||typeof h.code=="number"&&h.code>0&&!h.type&&!h.content){d=!0,t.onError(h.msg||"智能体暂时不可用");continue}h.type==="answer"&&typeof h.content=="string"&&h.content&&(y.includes("completed")?r=h.content:(l+=h.content,t.onDelta(h.content)))}}if(!d){const m=r||l;m.trim()?t.onDone(m,o):t.onError("没有收到内容（上游未返回文本）")}}catch(s){t.onError(String(s?.message||s))}}function vs(t){const e=ps(t.message,hs(t.context)),a=t.images?.length||0,s=a?`（演示模式：这 ${a} 张图我这边看不到，接入智能体后才能识图）

${e.text}`:e.text;return new Promise(n=>{let i=0;const c=window.setInterval(()=>{const l=3+Math.floor(Math.random()*4),r=s.slice(i,i+l);i+=l,r&&t.onDelta(r),i>=s.length&&(window.clearInterval(c),t.onDone(s,t.conversationId||"demo-conversation"),t.actions=e.actions,n())},26)})}function hs(t){const e={},a=t.match(/今日预算\s*(\d+)/)||t.match(/预算\s*(\d+)/);a&&(e.budget=Number(a[1]));const s=t.match(/已记\s*(\d+)/);s&&(e.used=Number(s[1]));const n=t.match(/还剩\s*(\d+)/);n&&(e.remaining=Number(n[1]));const i=t.match(/体质倾向「(.+?)」/);i&&(e.tag=i[1]);const c=t.match(/体重\s*([\d.]+)kg/);return c&&(e.weight=Number(c[1])),e}async function fs(t){const e=x();if(e.settings.configured)try{const n=Ie(),c=await(await fetch(`${n}/api/estimate`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)})).json();return c?.ok&&Array.isArray(c.items)&&c.items.length?{items:c.items}:{items:[],fallback:!0,raw:c?.raw||c?.msg||"AI 这次没有返回可用的估算结果，可以重试一次，或者手动填写这一餐的热量。"}}catch{return{items:[],fallback:!0,raw:"网络开小差了，没能连上智能体。可以检查网络后重试，或先手动填写这一餐的热量。"}}await new Promise(n=>setTimeout(n,700+Math.random()*500));const a=e.profile?.constitution||"平和";return t.mode==="photo"?{items:ds(a).items}:{items:os(t.text||"").items}}function ya(t){return ft.find(e=>e.key===t)?.label||"餐"}const bs=["","","【回答版式（必须遵守，前端会直接渲染）】","- 开头先用一句结论回应用户，句首可带 1 个贴合语义的表情；全文用 2–4 个表情即可（如 🥗🍚🥩🥬🍎💧📊📈💡⚠️🏃😴），不要每句都加。","- 用 ### 小标题分成 1–3 个短小节，正文以短列表或短段落为主，不写长篇大段。","- 只要出现多组数值、对比、餐单或营养数据，必须使用 Markdown 表格（2–5 行、3–4 列，首列是项目名，数字列用 | --- | ---: | 右对齐）。","- 需要展示比例、进度或对比时，在表格后加 1 个 ```chart 代码块（最多 1 个，严格 JSON，不要注释、不要尾逗号）。只允许两种类型：",'  bar 示例：{"type":"bar","title":"今日热量分配","unit":"kcal","items":[{"label":"已摄入","value":850},{"label":"剩余可用","value":604}]}','  progress 示例：{"type":"progress","title":"三大营养素完成度","items":[{"label":"蛋白质","value":46,"max":87,"unit":"g"}]}',"  图表里的数字必须与上下文完全一致，绝对值不需要转百分比。",'- 做总结、给一餐搭配时，可在开头加 1 个 ```card 代码块（最多 1 个，严格 JSON）：{"type":"summary","title":"今日还可安排","emoji":"🥗","items":[{"label":"剩余热量","value":"604","unit":"kcal"}],"note":"已记录 850 kcal。"}；餐单把 type 换成 "meal"。',"- 不要输出 HTML，不要贴出原始 context 或大段重复数字，回答总字数控制在 260 字以内。"].join(`
`),ys=["","","【可执行操作（与 App 功能同步，必须遵守）】","只有当用户明确要求修改，或在你的建议后明确回答“好的/可以/确认/换吧/记吧”时，才在回复最后附 1 个 ```action 代码块（严格 JSON，一次只做用户要求的事；每个块一个 JSON，多件事分多个块）。前端会立即执行并同步到对应页面，你在正文里只自然说一句“已帮你改好”即可，不要提 JSON、action 或代码块。只是咨询/问建议时禁止输出 action 块。","可用动作（type 必须完全是下列之一）：",'1) 生成/重排/换一版 7 日计划：{"type":"regenerate_plan","flavor":"清淡|微辣|不忌辣","tier":1|2|3}；tier 必须换算成数字：1=10元档、2=30元档、3=50元档（例如用户说“30元档”就填 2，不能填 3）；用户没指定偏好就省略 flavor 和 tier（会沿用当前偏好或默认清淡30元档）；用户只说“换一版/重新排一版”就写 {"type":"regenerate_plan"}。','2) 换掉某一天某一餐：{"type":"plan_meal","date":"YYYY-MM-DD","meal":"breakfast|lunch|dinner|snack","items":[{"name":"菜名","portion":"份量如1碗150g","kcal":整数,"protein":数字,"fat":数字,"carb":数字}]}；date 必须取上下文 7 日计划里的日期，meal 用英文键；items 1–3 项，kcal 要按常见份量给合理值，不得含用户忌口。用户说“今晚换别的”但没说换什么时，先给 2–3 个安全选项并问一句，等用户选/确认后再输出动作。','3) 打卡/取消打卡：{"type":"check_plan_meal","date":"YYYY-MM-DD","meal":"lunch","done":true}；取消时 done 为 false。','4) 新增/移除忌口：{"type":"add_allergen","value":"香菜"}；{"type":"remove_allergen","value":"香菜"}。新增后若计划含该食材，前端会自动重排。','5) 记体重：{"type":"log_weight","value":61.2,"time":"morning|post","recalc":false}；用户只说记体重就不重算预算；只有用户明确说“按新体重重算/改体重”才 recalc:true。','6) 修改减重目标：{"type":"set_target","targetWeight":55,"targetWeeks":12}；targetWeight 必须小于当前体重。','7) 记一餐：{"type":"add_record","date":"YYYY-MM-DD","meal":"lunch","name":"餐食总称","items":[{"name":"菜名","portion":"1碗约150g","kcal":整数,"protein":数字,"fat":数字,"carb":数字}]}；只有用户明确说“帮我记/记一下/确认记入”或确认了你的记录建议时才输出；date 默认今天，meal 用英文键；kcal 为合理估算，不要编造精确值。',"输出 action 前先核对 context 里的当前状态：忌口清单已有的食材不要重复添加；没有计划时不要改餐/打卡；日期不在计划内先问清；不确定用户要改哪一餐、换成什么就先问一句。","重要：用户要改计划/档案/记录，必须通过 action 块落地，不能只在正文里口头答应；用户没有确认时先说明方案并问“要帮你改吗？”，不要提前输出 action。若 action 执行失败前端会展示回执，你无需再重复执行。"].join(`
`);function Ue(t){const e=new Date;return e.setDate(e.getDate()+t),w(e)}function $a(){const t=x(),e=t.profile,a=t.plan,s=JSON.stringify({d:w(),p:e?[e.sex,e.birthYear,e.height,e.weight,e.activity,e.goal,e.targetWeight,e.targetWeeks,e.allergens,e.constitution,e.constitutionTags]:null,q:t.quiz?Object.keys(t.quiz).sort():null,plan:a?{id:a.id,flavor:a.flavor,tier:a.tier,updatedAt:a.updatedAt||"",days:a.days.map(i=>[i.date,i.total,i.meals.map(c=>[c.meal,c.kcal,c.items.map(l=>[l.name,l.portion,l.kcal,!!l.done])])]),shop:a.shopping.map(i=>[i.cat,i.items.map(c=>[c.name,!!c.done])])}:null,rec:t.records.map(i=>[i.id,i.date,i.meal,i.name,i.totalKcal,i.protein,i.fat,i.carb]),w:t.weights.map(i=>[i.date,i.time,i.value])});let n=5381;for(let i=0;i<s.length;i++)n=(n*33^s.charCodeAt(i))>>>0;return n.toString(36)+"-"+s.length.toString(36)}function $s(t){const e=x(),a=e.profile;if(!a)return"<context>未建档</context>";const s=it(a),n=Vt(),i=Kt(n),c=Ft(a),l=Oe.find(_=>_.value===a.activity)?.label||String(a.activity),r=ft.map(_=>{const M=n.filter(z=>z.meal===_.key);if(!M.length)return"";const O=M.map(z=>z.items&&z.items.length?z.items.map(R=>`${R.name}${R.portion?`（${R.portion}）`:""}`).join("、"):z.name).join("、"),N=M.reduce((z,R)=>z+R.totalKcal,0);return`${_.label}：${O}，共${N}kcal`}).filter(Boolean).join("；"),o=[...e.weights].sort((_,M)=>(_.date+_.time).localeCompare(M.date+M.time)),d=Ue(-29),m=o.filter(_=>_.date>=d),b=o[o.length-1];let p="暂无体重记录";if(b){const _=m[0]||o[0],M=+(b.value-_.value).toFixed(1),O=+(b.value-a.targetWeight).toFixed(1),N=o.slice(-7);p=[`共${o.length}条体重记录，档案体重${a.weight}kg`,`最新${b.value}kg（${b.date}${b.time==="morning"?"晨起空腹":"其他时间"}）`,`较近30天最早记录 ${_.date} 的${_.value}kg ${M===0?"持平":M>0?`上升${M}kg`:`下降${Math.abs(M)}kg`}`,O>0?`距目标${a.targetWeight}kg还差${O}kg`:`已达到目标${a.targetWeight}kg`,`近7次记录：${N.map(z=>`${z.date.slice(5)} ${z.value}kg${z.time==="morning"?"":"(其他时间)"}`).join("、")}`,re(o)?"存在平台期特征（近两周晨起体重波动<0.3kg）":"暂无平台期提示"].join("；")}const v=ma(e.records),g=[...Array(7)].map((_,M)=>{const O=Ue(-(6-M));return e.records.filter(N=>N.date===O).reduce((N,z)=>N+z.totalKcal,0)}),y=Math.round(g.reduce((_,M)=>_+M,0)/7),j=`近7天有记录${v.list.filter(_=>_.on).length}天（坚持率${v.rate}%），日均摄入${y}kcal（预算${s.budget}kcal/天）`;let A="尚未生成 7 日食养计划";const h=e.plan;if(h&&h.days.length){const _=h.tier===1?"10元档":h.tier===2?"30元档":"50元档",M=w(),O=h.days[0].date,N=h.days[h.days.length-1].date;let z=0,R=0;const G=h.days.map(H=>{const gt=H.meals.map(Gt=>{const me=Gt.items.map(Nt=>(R+=1,Nt.done&&(z+=1),`${Nt.name}${Nt.portion?`（${Nt.portion}）`:""}${Nt.done?"✓已打卡":""}`)).join("、");return`${ya(Gt.meal)}：${me}`}).join("；");return`${H.date===M?"【今天】":""}第${H.day}天 ${H.date.slice(5)}：${gt}（合计${H.total}kcal）`}),ut=h.days.find(H=>H.date===M),bt=ut?`今天为第${ut.day}天，计划合计${ut.total}kcal`:`今天（${M}）不在本计划日期范围内`,wt=`已完成${z}/${R}项`,ct=h.shopping?.length?`采购清单：${h.shopping.map(H=>`${H.cat}：${H.items.map(gt=>`${gt.name}${gt.qty?` ${gt.qty}`:""}${gt.done?"（已买）":""}`).join("、")}`).join("；")}`:"",It=(a.allergens||[]).filter(H=>h.days.some(gt=>gt.meals.some(Gt=>Gt.items.some(me=>Dt(me.name,[H]))))),Qt=h.updatedAt?`，最近修改于 ${h.updatedAt.slice(5,16).replace("T"," ")}`:`，生成于 ${h.createdAt.slice(5,16).replace("T"," ")}`;A=`7日食养计划（${h.flavor}·${_}，${O}至${N}，${wt}；${bt}${Qt}）：
${G.join(`
`)}${It.length?`
⚠️ 注意：当前计划里仍含用户忌口「${It.join("、")}」，不要推荐这些菜，应主动提醒用户并建议重排计划。`:""}${ct?`
${ct}`:""}`}const q=Math.max(0,s.budget-i.kcal);return`<context>用户档案：${a.sex==="female"?"女":"男"}/${c}岁/身高${a.height}cm/体重${a.weight}kg/活动${l}/目标${a.goal==="lose"?`减到${a.targetWeight}kg`:"维持"}${a.targetWeeks?`（计划周期${a.targetWeeks}周）`:""}；BMI ${s.bmi}，BMR ${s.bmr}kcal，TDEE ${s.tdee}kcal；今日预算${s.budget}kcal，已记${i.kcal}kcal，还剩${q}kcal；营养素目标：蛋白质${s.protein}g、脂肪${s.fat}g、碳水${s.carb}g，饮水目标${s.water}ml，今日已摄入蛋白质${Math.round(i.protein)}g、脂肪${Math.round(i.fat)}g、碳水${Math.round(i.carb)}g；体质倾向「${a.constitution||"未测"}」${a.constitutionTags?.length?`（${a.constitutionTags.join(" / ")}）`:""}；忌口：${a.allergens.length?a.allergens.join("、"):"无"}；今日已记录：${r||"暂无"}；减重趋势：${p}；${j}；当前日期：${w()}。</context>

【食养计划】${A}

【回答要求】1) 回答必须优先参考上面的档案、今日记录、减重趋势和完整7日食谱计划，数字与上面保持一致，不要重新推算预算、剩余、体重变化或计划内容；2) 严禁推荐用户忌口/过敏的食材，提到食谱时也要避开；3) 若用户问今天/明天/这周吃什么、计划怎么吃或采购，优先结合完整7日计划、今日打卡和剩余预算给出具体建议；4) 若计划与记录有出入，以实际已记录为准并提醒用户；5) 用户问体重变化、减重趋势或平台期时，必须基于上面的体重记录、近7天摄入与坚持率回答，不得编造未记录的体重；6) 用户问具体食物热量或营养成分时：若下方已附【官方离线营养库检索结果】，必须直接采用其中的数值和官方链接，不要改动数字、不要另给一套估算；回答由你组织，保持你的语气和完整回答。若未附该结果，则按你自身的知识和工具尽力查证，不得凭印象编造精确营养数值，也不得把估算值写成确定值；确实查不到权威数据时，明确说明“未查到权威数据”，最多给出参考范围并标注为“估算值，仅供参考”，并附官方查询入口 https://nlc.chinanutri.cn/fq/；不要只反问“是不是有其他叫法”，也不要要求用户确认后再查；7) 回答简洁但有清晰结构，营养数据优先用表格展示，不要输出思考过程或工具调用过程。${t?`

【官方离线营养库检索结果（来自中国疾控中心营养与健康所「食物营养成分查询平台」，与本次问题直接相关时请采用其数值与链接，用你自己的话完整回答用户）】
${t}`:""}

【同步状态】以上是截至 ${w()} ${new Date().toTimeString().slice(0,5)} 的最新数据快照（${$a()}）。如果与本会话早前内容不一致，一律以本次最新 context 为准。${bs}${ys}`}function ks(){const t=x(),e=t.profile;if(!e)return"";const a=it(e),s=Kt(Vt()),n=t.plan?.days.find(c=>c.date===w()),i=n?`今日食谱计划：${n.meals.map(c=>`${ya(c.meal)}：${c.items.map(l=>`${l.name}${l.portion?`（${l.portion}）`:""}`).join("、")}`).join("；")}；`:"";return`<context>用户档案：${e.sex==="female"?"女":"男"}/${Ft(e)}岁/身高${e.height}cm/体重${e.weight}kg/目标${e.goal==="lose"?`减到${e.targetWeight}kg`:"维持"}；今日预算${a.budget}kcal，已记${s.kcal}kcal，还剩${Math.max(0,a.budget-s.kcal)}kcal；${i}体质倾向「${e.constitution||"未测"}」；忌口：${e.allergens.length?e.allergens.join("、"):"无"}。</context>

【估算要求】识别图片/描述里的食物并按常见份量估算；如果食物里含有用户忌口成分，必须在菜品名或份量假设中提醒，不要隐瞒；如果与今日计划重复或明显超出剩余预算，可简短提醒。</context>`}function ka(t,e=1280,a=.82){return new Promise((s,n)=>{const i=URL.createObjectURL(t),c=new Image;c.onload=()=>{try{const l=Math.min(1,e/Math.max(c.width,c.height)),r=Math.max(1,Math.round(c.width*l)),o=Math.max(1,Math.round(c.height*l)),d=document.createElement("canvas");d.width=r,d.height=o;const m=d.getContext("2d");if(!m){URL.revokeObjectURL(i),n(new Error("canvas 不可用"));return}m.drawImage(c,0,0,r,o),URL.revokeObjectURL(i),s(d.toDataURL("image/jpeg",a))}catch(l){URL.revokeObjectURL(i),n(l)}},c.onerror=()=>{URL.revokeObjectURL(i),n(new Error("图片读取失败"))},c.src=i})}let et="text",de="lunch",ne=!1,Q=null,Tt="",at="",K=[],J="",P=null;function xs(){const t=new Date().getHours();return t<10?"breakfast":t<15?"lunch":t<21?"dinner":"snack"}function _s(){const t=x();return t.profile?t.consent.health?!0:(D("需要先同意健康数据处理，才能使用记录功能"),!1):(D("先完成建档，才能记录"),!1)}function Ne(t){_s()&&(et="text",de=t||xs(),ne=!1,Q=null,Tt="",at="",K=[],J="",le(`<div class="sheet__head">
      <div class="h2">记一餐</div>
      <div class="spacer"></div>
      <span class="badge">${f("sparkles",11)} AI 估算</span>
      <button class="btn btn--icon btn--ghost" data-close>${f("close",18)}</button>
    </div>
    <div class="sheet__body" id="rsBody"></div>`,e=>{P=e,X()}),u("[data-close]")?.addEventListener("click",U))}function X(){P&&(P.innerHTML=ne?Ls():Q?js():ws(),oa(P),Ds())}function ws(){const t=[{k:"photo",label:"拍照",icon:"camera"},{k:"text",label:"说一句",icon:"mic"},{k:"search",label:"搜索",icon:"search"}];return`
    <div style="display:flex;flex-direction:column;gap:14px;padding-bottom:8px">
      <div class="chips" style="justify-content:center">
        ${ft.map(e=>`<div class="chip ${de===e.key?"chip--on":""}" data-meal="${e.key}">${e.label}</div>`).join("")}
      </div>

      <div class="seg">
        ${t.map(e=>`<div class="seg__item ${et===e.k?"seg__item--on":""}" data-mode="${e.k}" style="display:flex;align-items:center;justify-content:center;gap:5px">
              ${f(e.icon,16)} ${e.label}</div>`).join("")}
      </div>

      ${et==="photo"?Ms():""}
      ${et==="text"?Es():""}
      ${et==="search"?Ss():""}

      <div class="tiny" style="line-height:1.7">
        AI 估算会有约 20% 的误差，会给出热量区间与份量假设，最终以你确认的份量为准。
      </div>
    </div>`}function Ms(){return`
    <div style="text-align:center">
      ${at?`<img src="${at}" style="width:100%;max-height:190px;object-fit:cover;border-radius:14px;margin-bottom:10px" alt="">`:`<div style="border:1.5px dashed var(--c-border);border-radius:16px;padding:26px 16px;background:var(--c-surface)">
              <div style="display:flex;justify-content:center;color:var(--c-primary)">${f("camera",34)}</div>
              <div style="font-size:13.5px;font-weight:600;margin-top:8px">拍一张，或者从相册选</div>
              <div class="tiny" style="margin-top:4px">一份餐盘、一碗面都行</div>
            </div>`}
      <input type="file" accept="image/*" capture="environment" id="photoInput" style="display:none">
      <button class="btn btn--primary btn--block" id="pickPhoto" style="margin-top:12px;height:46px">${f("camera",18)} ${at?"重新拍":"拍照识别"}</button>
      <div class="chips" style="margin-top:10px;justify-content:center">
        <div class="chip" data-sample="中式午餐">试试示例：中式午餐</div>
        <div class="chip" data-sample="面食">试试示例：一碗面</div>
      </div>
    </div>`}function Es(){return`
    <div class="field">
      <div class="field__label">用一句话说说吃了什么</div>
      <textarea class="input" id="desc" rows="3" style="resize:none;line-height:1.6"
        placeholder="例如：米饭一碗，煎鸡胸一块，还有炒青菜">${L(J)}</textarea>
    </div>
    <div class="chips" style="margin-top:2px">
      ${["米饭一碗 煎鸡胸一块 炒青菜","一碗牛肉面","两个鸡蛋 一杯无糖豆浆","外卖：麻辣烫加鸡胸"].map(t=>`<div class="chip" data-fill="${L(t)}">${L(t)}</div>`).join("")}
    </div>
    <button class="btn btn--primary btn--block" id="doEstimate" style="height:46px;margin-top:4px">${f("sparkles",18)} 让 AI 估一下</button>`}function Ss(){const t=Xa(J,40);return`
    <div class="field">
      <input class="input" id="searchInput" placeholder="搜食物，例如：米饭、鸡胸、西兰花" value="${L(J)}">
    </div>
    ${K.length?`<div class="card--soft" style="background:var(--c-primary-soft);border-radius:12px;padding:10px">
            <div class="tiny" style="margin-bottom:6px">已选 ${K.length} 项 · 合计 ${K.reduce((e,a)=>e+a.kcal,0)} kcal</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              ${K.map(e=>`<span class="badge badge--ok" data-del="${e.id}">${L(e.name)} ×${f("close",10)}</span>`).join("")}
            </div>
          </div>`:""}
    <div style="max-height:36vh;overflow-y:auto;border-radius:12px">
      ${t.map(e=>`<div class="rrow" data-add="${e.id}" style="cursor:pointer">
            <div class="rrow__icon" style="width:34px;height:34px">${f("leaf",16)}</div>
            <div class="rrow__main"><div class="rrow__name" style="font-size:13.5px">${L(e.name)}</div><div class="rrow__meta">${L(e.portion)}</div></div>
            <div class="rrow__kcal mono" style="font-size:13px">${e.kcal}</div>
          </div>`).join("")||'<div class="empty"><div class="empty__desc">没找到，换一个关键词试试</div></div>'}
    </div>
    <button class="btn btn--primary btn--block" id="confirmSearch" style="height:46px" ${K.length?"":"disabled"}>确认加入今日记录</button>`}function Ls(){return`<div style="padding:8px 0 18px;text-align:center">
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
  </div>`}function js(){const t=Q||[],e=t.reduce((i,c)=>i+c.kcal,0),a=t.reduce((i,c)=>i+c.kcalLow,0),s=t.reduce((i,c)=>i+c.kcalHigh,0),n=t.length?Math.round(t.reduce((i,c)=>i+c.confidence,0)/t.length*100):0;return Tt?`<div class="stack">
      <div class="card" style="background:var(--c-surface-2)">
        <div class="hrow" style="margin-bottom:8px">${ae()}<span class="tiny">智能体这次没有返回可用的估算结果</span></div>
        <div style="font-size:13px;line-height:1.7;white-space:pre-wrap">${L(Tt)}</div>
      </div>
      <div class="field"><div class="field__label">手动填一个总热量，先记上</div>
        <input class="input mono" id="manualKcal" inputmode="numeric" value="500" style="font-size:20px;text-align:center">
      </div>
      <button class="btn btn--primary btn--block" id="confirmFallback" style="height:46px">确认此餐</button>
    </div>`:`<div class="stack">
    <div class="est-card">
      <div class="est-head">
        <span class="est-name">${L(t.map(i=>i.name.replace(/（.*?）/g,"")).join(" + "))}</span>
        ${da()}${ae()}
      </div>
      <div class="hrow" style="align-items:baseline;gap:8px">
        <span class="est-kcal mono" id="estKcal">${e}</span>
        <span class="tiny">kcal · 区间 ${a}-${s}</span>
      </div>
      <div class="est-range" style="margin-top:2px">按「${L(t[0]?.portion||"常见份量")}」估算，误差约 ±20%</div>
      <div class="est-grid">
        <div><div class="v mono">${Math.round(t.reduce((i,c)=>i+c.protein,0))}g</div><div class="k">蛋白质</div></div>
        <div><div class="v mono">${Math.round(t.reduce((i,c)=>i+c.fat,0))}g</div><div class="k">脂肪</div></div>
        <div><div class="v mono">${Math.round(t.reduce((i,c)=>i+c.carb,0))}g</div><div class="k">碳水</div></div>
      </div>
      <div class="est-assume">份量假设：${t.map(i=>`${L(i.name)}·${L(i.portion)}`).join("；")}</div>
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
      <button class="btn btn--ghost" id="reEstimate" style="flex:1">${f("refresh",16)} 重新估</button>
      <button class="btn btn--primary" id="confirmRecord" style="flex:2;height:46px">${f("check",18)} 确认加入记录</button>
    </div>
    <div class="tiny center">确认后会写入今日记录，24 小时内可以修改</div>
  </div>`}function Ds(){P&&(u("[data-close]")?.addEventListener("click",U),I("[data-meal]",P).forEach(t=>t.addEventListener("click",()=>{de=t.dataset.meal,X()})),I("[data-mode]",P).forEach(t=>t.addEventListener("click",()=>{et=t.dataset.mode,J="",X()})),u("#pickPhoto",P)?.addEventListener("click",()=>u("#photoInput",P)?.click()),u("#photoInput",P)?.addEventListener("change",async t=>{const e=t.target,a=e.files?.[0];if(e.value="",!!a)try{at=await ka(a),he("photo")}catch{D("这张图读不出来，换一张试试")}}),I("[data-sample]",P).forEach(t=>t.addEventListener("click",()=>{at="./assets/sample-plate.svg",J="一份中式午餐：米饭一碗、煎鸡胸肉一块、炒青菜一份",he("photo")})),I("[data-fill]",P).forEach(t=>t.addEventListener("click",()=>{J=t.dataset.fill||"",X()})),u("#desc",P)?.addEventListener("input",t=>{J=t.target.value}),u("#doEstimate",P)?.addEventListener("click",()=>{const t=u("#desc",P)?.value.trim()||J.trim();if(!t){D("先说说吃了什么");return}J=t,he("text")}),u("#searchInput",P)?.addEventListener("input",t=>{J=t.target.value;const e=t.target.selectionStart;X();const a=u("#searchInput",P);a&&(a.focus(),e!=null&&a.setSelectionRange(e,e))}),I("[data-add]",P).forEach(t=>t.addEventListener("click",()=>{const e=Za(t.dataset.add||"");e&&!K.find(a=>a.id===e.id)&&(K.push(e),X())})),I("[data-del]",P).forEach(t=>t.addEventListener("click",()=>{K=K.filter(e=>e.id!==t.dataset.del),X()})),u("#confirmSearch",P)?.addEventListener("click",()=>{K.length&&(Q=K.map(t=>({name:t.name,kcal:t.kcal,kcalLow:Math.round(t.kcal*.9),kcalHigh:Math.round(t.kcal*1.1),protein:t.protein,fat:t.fat,carb:t.carb,portion:t.portion,confidence:.98})),X())}),u("#reEstimate",P)?.addEventListener("click",()=>{Q=null,et=et==="photo"?"photo":"text",X()}),u("#confirmRecord",P)?.addEventListener("click",()=>{const t=u("#editKcal",P),e=Number(t?.value||0);Qe(e)}),u("#confirmFallback",P)?.addEventListener("click",()=>{const t=Number(u("#manualKcal",P)?.value||500);Q=[{name:"手动确认的一餐",kcal:t,kcalLow:Math.round(t*.8),kcalHigh:Math.round(t*1.2),protein:Math.round(t*.2/4),fat:Math.round(t*.3/9),carb:Math.round(t*.5/4),portion:"按你填写的总热量",confidence:1}],Tt="",Qe(t)}))}async function he(t){ne=!0,X();const e=t==="photo"&&at.startsWith("data:image/"),a=await fs({mode:t,text:t==="text"||t==="photo"&&!e?J:void 0,imageData:e?at:void 0,context:ks()});ne=!1,a.fallback?(Tt=a.raw||"",Q=[]):(Q=a.items,Tt=""),at=t==="photo"?at:"",X()}function Qe(t){if(!Q||!Q.length)return;const e=Q;let a=e.reduce((r,o)=>r+o.kcal,0);const s=e.reduce((r,o)=>r+o.protein,0),n=e.reduce((r,o)=>r+o.fat,0),i=e.reduce((r,o)=>r+o.carb,0);t&&t>0&&(a=t);const c=a/(e.reduce((r,o)=>r+o.kcal,0)||a),l={id:st("rec"),date:w(),meal:de,source:et==="photo"?"photo":et==="search"?"quick":"text",name:e.map(r=>r.name.replace(/（.*?）/g,"")).join(" + "),items:e,totalKcal:Math.round(a),protein:Math.round(s*c*10)/10,fat:Math.round(n*c*10)/10,carb:Math.round(i*c*10)/10,createdAt:new Date().toISOString(),editableUntil:new Date(Date.now()+24*3600*1e3).toISOString(),userConfirmed:!0};ce(l),Q=null,U(),$.render(),setTimeout(()=>{const r=u("#tour-budget");r?.classList.add("flash"),setTimeout(()=>r?.classList.remove("flash"),600)},120),D(`已记录 ${l.totalKcal} kcal，预算已更新`)}function Ts(t){const a=x().records.find(n=>n.id===t);if(!a)return;const s=new Date(a.editableUntil)>new Date;le(`<div class="sheet__head">
      <div class="h2">记录详情</div><div class="spacer"></div>
      <button class="btn btn--icon btn--ghost" data-close>${f("close",18)}</button>
    </div>
    <div class="sheet__body">
      <div class="stack">
        <div class="card">
          <div class="hrow"><div class="h3">${L(a.name)}</div><div class="spacer"></div>${da()}</div>
          <div class="tiny" style="margin-top:4px">${a.date} · ${ft.find(n=>n.key===a.meal)?.label} · ${a.source==="photo"?"拍照":a.source==="text"?"文字描述":a.source==="plan"?"食谱打卡":"食物搜索"}</div>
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

        <button class="btn btn--danger btn--block" id="delRecord">${f("trash",16)} 删除这条记录</button>
        <div class="tiny center">删除后预算会同步退回，5 秒内可撤销</div>
      </div>
    </div>`,n=>{u("[data-close]")?.addEventListener("click",U),u("#saveDetail",n)?.addEventListener("click",()=>{const i=Number(u("#detailKcal",n)?.value||0);if(i<=0){D("热量要大于 0");return}const c=i/(a.totalKcal||i);Ra({...a,totalKcal:Math.round(i),protein:Math.round(a.protein*c*10)/10,fat:Math.round(a.fat*c*10)/10,carb:Math.round(a.carb*c*10)/10,aiOriginal:a.aiOriginal||a.totalKcal}),U(),$.render(),D("已更新，预算同步调整")}),u("#addAgain",n)?.addEventListener("click",()=>{U(),Ne(a.meal)}),u("#delRecord",n)?.addEventListener("click",()=>{_t({title:"删除这条记录？",body:"删除后今日预算会同步退回，5 秒内可撤销。",actions:[{label:"取消",value:"cancel"},{label:"删除",value:"ok",danger:!0}]}).then(i=>{if(i.value!=="ok")return;const c={...a};ra(a.id),U(),$.render(),D(`已删除 ${a.totalKcal} kcal`,{actionLabel:"撤销",onAction:()=>{ce(c),$.render(),D("已恢复")}})})})})}const Ge=["平和","气虚","阳虚","阴虚","痰湿","湿热","血瘀","气郁","特禀"],St=[{title:"一天的精力状态，更像哪一种？",options:[{text:"精力比较稳，白天不太困",score:{平和:2}},{text:"容易累，说话多一点就没劲",score:{气虚:2}},{text:"下午容易燥、手心脚心发热",score:{阴虚:2}},{text:"身体沉，懒得动，容易困重",score:{痰湿:2}}]},{title:"手脚的温度通常是？",options:[{text:"四季都温暖",score:{平和:2}},{text:"经常冰凉，冬天更难暖",score:{阳虚:2}},{text:"手心脚心偏热，喜欢贴凉的东西",score:{阴虚:2}},{text:"忽冷忽热，情绪一波动就变",score:{气郁:2}}]},{title:"面部和头皮出油情况？",options:[{text:"清爽，不太出油",score:{平和:1}},{text:"容易出油，舌苔偏厚",score:{痰湿:2}},{text:"油而且容易长痘、口苦",score:{湿热:2}},{text:"偏干，换季会脱屑",score:{阴虚:1,血瘀:1}}]},{title:"排便情况更接近？",options:[{text:"规律成形，每天差不多",score:{平和:2}},{text:"偏稀、次数多，吃完就想上厕所",score:{气虚:1,阳虚:1}},{text:"偏干，两三天一次",score:{阴虚:2}},{text:"黏马桶，冲不太干净",score:{痰湿:2}}]},{title:"情绪状态更像？",options:[{text:"比较平稳",score:{平和:2}},{text:"容易闷，胸口像堵着一口气",score:{气郁:2}},{text:"容易急躁上火",score:{湿热:1,气郁:1}},{text:"容易紧张、想得多",score:{气郁:1,气虚:1}}]},{title:"皮肤容易出现哪种状况？",options:[{text:"基本正常",score:{平和:1}},{text:"容易淤青，脸色偏暗",score:{血瘀:2}},{text:"容易起红疹、发痒",score:{特禀:2}},{text:"干燥，冬天会起皮",score:{阴虚:1,血瘀:1}}]},{title:"过敏相关的情况？",options:[{text:"基本没有",score:{平和:2}},{text:"花粉、尘螨过敏",score:{特禀:2}},{text:"有明确的食物过敏",score:{特禀:2}},{text:"换季容易鼻子或皮肤不舒服",score:{特禀:1,气虚:1}}]},{title:"出汗情况？",options:[{text:"运动后出汗，平时正常",score:{平和:2}},{text:"稍微动一下就大汗",score:{气虚:2}},{text:"夜里会盗汗",score:{阴虚:2}},{text:"很少出汗，夏天也不太出",score:{阳虚:1,痰湿:1}}]},{title:"口腔感觉更接近？",options:[{text:"正常，没什么特别",score:{平和:2}},{text:"嘴里黏，偏甜腻",score:{痰湿:2}},{text:"口苦口干，想喝凉的",score:{湿热:2}},{text:"口淡没味道，喜欢热饮",score:{阳虚:1,气虚:1}}]},{title:"身体整体感受？",options:[{text:"比较舒服，不怕冷也不怕热",score:{平和:2}},{text:"怕冷，喜欢热饮和暖气",score:{阳虚:2}},{text:"怕热，喜欢冷饮和空调",score:{阴虚:1,湿热:1}},{text:"容易肿、身体沉",score:{痰湿:2}}]}],As={平和:{name:"平和",summary:"各项表现比较均衡，属于好打理的一类，重点是别把节奏打乱。",diet:["三餐时间尽量固定，别长时间空着胃","主食粗细各半，蔬菜每天两大捧","吃到七八分饱，比刻意少吃更稳"]},气虚:{name:"气虚",summary:"容易累、稍动就出汗，吃饭要规律，别用「少吃」换疲惫。",diet:["早餐别省，山药、小米这类好消化的主食友好","蛋白质分开到三餐，比一顿吃很多更好吸收","少喝冰饮，饭后散步 10 分钟"]},阳虚:{name:"阳虚",summary:"手脚容易凉、喜欢热饮，饮食上更适合温热做法。",diet:["少生冷、少冰镇，汤和蒸菜更合适","姜枣茶、桂圆这类温性食材适量","早餐吃热的，别空腹喝冷饮"]},阴虚:{name:"阴虚",summary:"容易口干、手心热，补水比补热量更重要。",diet:["多喝温水，少熬夜","豆腐、豆浆、银耳这类润的食材友好","少辛辣、少酒，避免越吃越燥"]},痰湿:{name:"痰湿",summary:"容易困重、舌苔厚，甜腻和油炸是主要需要避开的方向。",diet:["少甜腻、少油炸，奶茶换成无糖茶","薏米、冬瓜、白萝卜这类利水的食材","主食控制份量，晚餐早一点吃"]},湿热:{name:"湿热",summary:"容易出油长痘、口苦，重口味会让状态更明显。",diet:["少辛辣油炸，少烧烤","绿豆、薏米、冬瓜这类清爽的食材","多喝水，少含糖饮料"]},血瘀:{name:"血瘀",summary:"容易淤青、脸色偏暗，久坐是主要需要打断的习惯。",diet:["每小时起来动 2 分钟","深色蔬果、三文鱼这类食材适量","少过咸，多喝水"]},气郁:{name:"气郁",summary:"容易闷、想得多，情绪和进食常常绑在一起，先照顾情绪再谈热量。",diet:["别靠吃东西缓解情绪，先喝口水走一走","规律三餐，别跳餐","柑橘类、萝卜这类清爽食材友好"]},特禀:{name:"特禀",summary:"有明确过敏或换季不适，忌口清单比热量预算更要紧。",diet:["建档里填的忌口，每餐都要先看一遍","新食材少量尝试，别一次吃一大份","外食时先问清配料"]}};function Os(t){const e=Object.fromEntries(Ge.map(c=>[c,0]));t.forEach((c,l)=>{const r=St[l]?.options[c];if(r)for(const[o,d]of Object.entries(r.score))e[o]+=d});const a=Ge.map(c=>({t:c,v:e[c]})).sort((c,l)=>l.v-c.v),s=a[0],n=a[1];if(s.t==="平和")return{tags:["平和"],detail:e};const i=[s.t];return n.v>0&&s.v-n.v<=1&&i.push(n.t),{tags:i,detail:e}}let ee=[],vt=0,F=null;function Ut(){ee=[],vt=0,F=null,xe()}function Is(){Ut()}function xe(){u(".quiz-page")?.remove();const t=document.createElement("div");if(t.className="quiz-page",t.style.cssText="position:absolute;inset:0;z-index:44;background:var(--c-bg);display:flex;flex-direction:column;animation:push-in .3s cubic-bezier(.22,.8,.3,1) both",F){const e=F.tags[0],a=As[e];t.innerHTML=`
      <div class="hdr" style="border-bottom:1px solid var(--c-border)">
        <button class="btn btn--icon btn--ghost" data-close>${f("close",20)}</button>
        <div class="hdr__title" style="font-size:16px">测评结果</div>
        <div class="spacer"></div>
      </div>
      <div class="page" style="padding-bottom:30px">
        <div class="disclaimer" style="margin:6px 16px 0">养生参考，非医疗诊断；孕产期、未成年及患有疾病者请咨询医生。</div>

        <div class="page-enter" style="padding:16px">
          <div class="card" style="text-align:center;padding:22px 16px">
            <img src="./assets/mascot-plate.webp" class="mascot" width="96" height="96" alt="" style="object-fit:contain">
            <div class="tiny" style="margin-top:6px">你的体质倾向是</div>
            <div class="h1" style="font-size:28px;margin-top:6px;color:var(--c-primary-deep)">${F.tags.join(" · ")}</div>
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
            <div class="tiny">${F.tags.length>1?"两项分数接近，都列出来了。":"其余体质的分数较低，暂不单列。"}分数仅作饮食方向的参考。</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
              ${Object.entries(F.detail).sort((s,n)=>n[1]-s[1]).slice(0,5).map(([s,n])=>`<span class="badge">${s} ${n}</span>`).join("")}
            </div>
          </div>

          <div class="disclaimer" style="margin-top:14px">养生参考，非医疗诊断；孕产期、未成年及患有疾病者请咨询医生。</div>
        </div>
      </div>
      <div style="padding:12px 16px calc(16px + env(safe-area-inset-bottom))">
        <button class="btn btn--primary btn--block" id="saveResult" style="height:48px">保存结果，用于食养建议</button>
        <button class="btn btn--block" id="redo" style="margin-top:8px">重新测评</button>
      </div>`}else{const e=St[vt];t.innerHTML=`
      <div class="hdr" style="border-bottom:1px solid var(--c-border)">
        <button class="btn btn--icon btn--ghost" data-close>${f("back",20)}</button>
        <div class="hdr__title" style="font-size:16px">体质测评</div>
        <div class="spacer"></div>
        <span class="tiny mono">${vt+1} / ${St.length}</span>
      </div>
      <div style="padding:10px 16px 0">
        <div class="progress"><div class="progress__fill" style="width:${(vt+1)/St.length*100}%"></div></div>
      </div>
      <div class="page" style="padding-bottom:40px">
        <div class="page-enter">
          <div class="h1" style="font-size:19px;margin-top:20px;line-height:1.45">${e.title}</div>
          <div class="stack stack--sm" style="margin-top:18px">
            ${e.options.map((a,s)=>`<div class="opt" data-opt="${s}">
                  <div class="opt__main"><div class="opt__title" style="font-weight:500;font-size:14px;line-height:1.55">${a.text}</div></div>
                  <span style="color:var(--c-text-2)">${f("check",18)}</span>
                </div>`).join("")}
          </div>
          ${vt===St.length-1?'<div class="disclaimer" style="margin-top:20px">养生参考，非医疗诊断；孕产期、未成年及患有疾病者请咨询医生。</div>':""}
        </div>
      </div>`}xt().append(t),u("[data-close]",t)?.addEventListener("click",()=>{t.remove(),F&&$.render()}),I("[data-opt]",t).forEach(e=>e.addEventListener("click",()=>{ee[vt]=Number(e.dataset.opt),vt<St.length-1?(vt+=1,xe()):(F=Os(ee),xe())})),u("#redo",t)?.addEventListener("click",()=>Ut()),u("#saveResult",t)?.addEventListener("click",()=>{if(!F)return;const e=x(),a=F.detail;T({quiz:{answers:[...ee],tags:F.tags,detail:a,at:new Date().toISOString(),history:[...e.quiz?.history||[],{tags:F.tags,at:new Date().toISOString()}]}});const s=Na();s&&T({profile:{...s,constitution:F.tags[0],constitutionTags:F.tags}}),D("已保存，之后的建议会参考这个体质"),t.remove(),$.render()})}const Ns=Object.freeze(Object.defineProperty({__proto__:null,startQuiz:Ut,startQuizFromMe:Is},Symbol.toStringTag,{value:"Module"})),fe=[["小寒",1,6],["大寒",1,20],["立春",2,4],["雨水",2,19],["惊蛰",3,6],["春分",3,21],["清明",4,5],["谷雨",4,20],["立夏",5,6],["小满",5,21],["芒种",6,6],["夏至",6,21],["小暑",7,7],["大暑",7,23],["立秋",8,8],["处暑",8,23],["白露",9,8],["秋分",9,23],["寒露",10,8],["霜降",10,23],["立冬",11,7],["小雪",11,22],["大雪",12,7],["冬至",12,22]],zs={立春:"春天从一碗热汤开始",雨水:"湿气渐起，少甜腻",惊蛰:"笋和菌菇正当时",春分:"昼夜平分，三餐也平分",清明:"清淡一点，多绿叶菜",谷雨:"春末养胃，少生冷",立夏:"天热了，水里补回来",小满:"苦味蔬菜可以上桌",芒种:"主食换成杂粮更稳",夏至:"冬瓜薏米是老朋友",小暑:"少油炸，多蒸煮",大暑:"补水比补热量要紧",立秋:"秋天开始，慢慢加蛋白",处暑:"燥起来了，银耳汤安排",白露:"早晚凉，早餐吃热的",秋分:"梨和百合润一润",寒露:"山药莲藕都不错",霜降:"柿子好吃，别空腹吃",立冬:"进补先看脾胃受不受得住",小雪:"一碗萝卜汤，暖胃又清淡",大雪:"热汤热饭，少冰饮",冬至:"饺子可以吃，份量看预算",小寒:"早睡比少吃更管用",大寒:"一年里最冷，热食为主"};function Rs(t=new Date){const e=t.getMonth()+1,a=t.getDate();let s=fe[fe.length-1];for(const i of fe)(e>i[1]||e===i[1]&&a>=i[2])&&(s=i);const n=s[0];return{name:n,text:zs[n]||"按自己的节奏吃就好"}}function qs(t=new Date){return["周日","周一","周二","周三","周四","周五","周六"][t.getDay()]}function Xe(){const t=x(),e=new Set(t.records.map(n=>n.date));let a=0;const s=new Date;e.has(w(s))||s.setDate(s.getDate()-1);for(let n=0;n<400;n++){const i=w(s);if(!e.has(i))break;a++,s.setDate(s.getDate()-1)}return a}function Ps(t,e,a,s){return a===0?s<10?"今天还没记，先从早餐开始也行。":s<14?"还没记录，吃过的话随手记一句就好。":"今天还没记，现在补一条也不晚。":t>e?"今天稍微超了一点，明天接着记就好，不用往回找。":t<e*.5&&s>=16?"今天还很宽松，晚餐可以吃得踏实一点。":t<e*.3?"记下来了。接下来按自己的节奏走就好。":"节奏挺稳的，保持记录就够了。"}function Ze(){const t=x(),e=t.profile,a=new Date;if(!e)return`<div class="page page-enter">
      <div class="hdr">
        <img src="./assets/mascot-hero.webp" class="mascot mascot--float" width="54" height="54" alt="" style="object-fit:contain">
        <div><div class="hdr__title">${Fe(a)}</div><div class="hdr__sub">还没建档，预算还没算</div></div>
      </div>
      <div class="empty">
        <img class="empty__mascot mascot" src="./assets/mascot-think.webp" alt="">
        <div class="empty__title">先花一分钟建档</div>
        <div class="empty__desc">身高、体重、活动量和目标填一下，就能算出今天的热量预算。</div>
        <button class="btn btn--primary" id="toOnboard" style="margin-top:8px">去建档</button>
      </div>
    </div>`;const s=it(e),n=Vt(),i=Kt(n),c=Math.max(0,s.budget-i.kcal),l=i.kcal>s.budget,r=s.budget?i.kcal/s.budget*100:0,o=Rs(a),d=!!t.quiz,m=re(t.weights),b=n.length===0,p=t.plan?ls(t.plan):null,v=p?p.meals.map(y=>`${ft.find(j=>j.key===y.meal)?.label||"餐"} ${y.items.map(j=>j.name).join("、")}`).join(" · "):"",g=ft.map(y=>{const j=n.filter(A=>A.meal===y.key);return j.length?`<div style="margin-top:12px">
      <div class="hrow" style="margin-bottom:6px">
        <span style="color:var(--c-text-2);display:flex">${f(y.icon,15)}</span>
        <span class="tiny" style="font-weight:700">${y.label}</span>
        <span class="spacer"></span>
        <span class="tiny mono">${j.reduce((A,h)=>A+h.totalKcal,0)} kcal</span>
      </div>
      ${j.map(A=>`<div class="rrow" data-rec="${A.id}">
        <div class="rrow__icon">${f(A.source==="plan"?"plan":"leaf",18)}</div>
        <div class="rrow__main">
          <div class="rrow__name">${A.name}</div>
          <div class="rrow__meta">${A.source==="photo"?"拍照":A.source==="text"?"文字":A.source==="plan"?"食谱打卡":"搜索"} · ${A.items.length} 项 · 蛋白 ${Math.round(A.protein)}g</div>
        </div>
        <div class="rrow__kcal mono">${A.totalKcal}</div>
      </div>`).join("")}
    </div>`:""}).join("");return`<div class="page page-enter">
    <div class="hdr">
      <img src="./assets/mascot-hero.webp" class="mascot mascot--float" width="54" height="54" alt="" style="object-fit:contain">
      <div style="flex:1;min-width:0">
        <div class="hdr__title">${Fe(a)}</div>
        <div class="hdr__sub">${a.getMonth()+1}月${a.getDate()}日 ${qs(a)} · 今日已记 ${n.length} 餐${Xe()>1?` · 连续 ${Xe()} 天`:""}</div>
      </div>
      <span class="badge">${o.name}</span>
    </div>

    <div class="stack stagger">
      <div class="card card--v2" id="tour-budget" style="padding:14px 16px 13px">
        <div class="hrow" style="align-items:center;gap:16px">
          ${Pa({size:118,stroke:11,percent:r,color:l?"var(--c-orange)":"var(--c-primary)",center:`<div class="ring-kcal mono" id="ringRemain" data-to="${c}">${c}</div><div class="ring-label">kcal 可用</div>`})}
          <div style="flex:1;min-width:0">
            <div class="ledger">
              <div class="ledger__row">今日预算 <b class="mono">${s.budget}</b> kcal</div>
              <div class="ledger__row">已记录 <b class="mono">${i.kcal}</b> kcal</div>
              <div class="ledger__row ledger__row--hi">${l?"已超出":"还可安排"} <b class="mono">${l?i.kcal-s.budget:c}</b> kcal</div>
            </div>
            <div class="tiny" style="margin-top:9px;line-height:1.55">${b?"还没有记录，记一餐就实时更新":`已用掉今日预算的 ${Math.min(100,Math.round(r))}%`}</div>
          </div>
        </div>

        <div class="stack stack--sm" style="margin-top:12px">
          ${[{k:"蛋白质",v:i.protein,target:s.protein,color:"var(--c-blue)",unit:"g"},{k:"脂肪",v:i.fat,target:s.fat,color:"var(--c-yellow)",unit:"g"},{k:"碳水",v:i.carb,target:s.carb,color:"var(--c-primary)",unit:"g"}].map(y=>`<div class="nut">
                <div class="nut__head"><span>${y.k}</span><span><span class="nut__val mono">${Math.round(y.v)}</span><span class="mono"> / ${y.target}${y.unit}</span></span></div>
                <div class="nut__track"><div class="nut__fill" style="width:${Math.min(100,y.v/(y.target||1)*100)}%;background:${y.color}"></div></div>
              </div>`).join("")}
          ${i.kcal===0?'<div class="nut__empty" style="margin-top:2px">记一餐后，这里会显示三大营养素的完成进度</div>':""}
        </div>
      </div>

      <div class="card" style="display:flex;gap:10px;align-items:center">
        <img src="./assets/mascot-hero.webp" class="mascot" width="40" height="40" alt="" style="object-fit:contain">
        <div style="flex:1;min-width:0">
          <div class="h3" style="font-size:13.5px">${Ps(i.kcal,s.budget,n.length,a.getHours())}</div>
          <div class="tiny" style="margin-top:3px">${b?"记一餐就能看到预算变化":`还剩 ${c} kcal，想问问怎么安排？`}</div>
        </div>
        <button class="btn btn--sm btn--line" id="goChat">问管家</button>
      </div>

      ${p?`<div class="card" style="display:flex;gap:10px;align-items:center">
              <div style="width:40px;height:40px;border-radius:12px;background:var(--c-primary-soft);display:flex;align-items:center;justify-content:center;color:var(--c-primary-deep);flex-shrink:0">${f("plan",18)}</div>
              <div style="flex:1;min-width:0">
                <div class="h3" style="font-size:13px">今日食谱已排好</div>
                <div class="tiny" style="margin-top:2px;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical">${v}</div>
              </div>
              <button class="btn btn--sm btn--line" id="goPlan">看计划</button>
            </div>`:""}

      <div class="hrow" style="margin:2px 2px 0">
        <span class="h2">今日记录</span>
        <span class="spacer"></span>
        ${n.length?`<span class="tiny">全部 ${n.length} 条</span>`:""}
      </div>

      <div class="card card--flat" style="padding:6px 16px 10px">
        ${n.length?g:`<div class="rrow" style="padding:14px 2px">
                <div class="rrow__icon" style="width:38px;height:38px">${f("plus",18)}</div>
                <div class="rrow__main">
                  <div class="rrow__name">今天还没有记录</div>
                  <div class="rrow__meta">拍张照，或者说一句「米饭一碗」</div>
                </div>
                <button class="btn btn--sm btn--line" id="emptyAdd">记一餐</button>
              </div>`}
      </div>

      <div class="card card--decider">
        <div class="cdr-ico">${f("sparkles",18)}</div>
        <div style="flex:1;min-width:0">
          <div class="h3" style="font-size:13.5px">今晚吃什么？</div>
          <div class="tiny" style="margin-top:2px">还剩 ${c} kcal${Math.round(s.protein-i.protein)>10?` · 蛋白差 ${Math.round(s.protein-i.protein)}g`:""}，3 秒帮你定</div>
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
              <div style="width:40px;height:40px;border-radius:12px;background:var(--c-primary-soft);display:flex;align-items:center;justify-content:center;color:var(--c-primary-deep)">${f("leaf",18)}</div>
              <div style="flex:1"><div class="h3" style="font-size:13.5px">还没做体质测评</div><div class="tiny" style="margin-top:2px">10 题，约 1 分钟，用来调整食养方向</div></div>
              <button class="btn btn--sm btn--line" id="toQuiz">去测评</button>
            </div>`}

      ${m?`<div class="card" style="display:flex;gap:12px;align-items:center;border-left:3px solid var(--c-yellow)">
              <div style="flex:1"><div class="h3" style="font-size:13.5px">体重最近两周比较平</div><div class="tiny" style="margin-top:2px">可能是水分波动或记录偏差，看看管家怎么说</div></div>
              <button class="btn btn--sm btn--line" id="plateauAsk">去看看</button>
            </div>`:""}

      <div class="tiny center" style="margin-top:6px;line-height:1.7">
        热量与营养均为估算值，误差约 20% · ${ae()}<br>
        养生参考，非医疗诊断
      </div>
      <div style="height:6px"></div>
    </div>
  </div>`}function ta(t){oa(t),u("#toOnboard",t)?.addEventListener("click",()=>{Z(()=>Promise.resolve().then(()=>ha),void 0,import.meta.url).then(a=>{a.onboardStart(!0),Cs()})}),u("#goChat",t)?.addEventListener("click",()=>$.goTab("chat")),u("#goPlan",t)?.addEventListener("click",()=>$.goTab("plan")),u("#openDecider",t)?.addEventListener("click",()=>{Z(()=>import("./decider-CBGg10YF.js"),[],import.meta.url).then(a=>a.openDecider())}),u("#emptyAdd",t)?.addEventListener("click",()=>$.openRecord()),u("#toQuiz",t)?.addEventListener("click",()=>Ut()),u("#plateauAsk",t)?.addEventListener("click",()=>{$.goTab("chat"),setTimeout(()=>{const a=u("#chatInput");a&&(a.value="平台期怎么办？",a.focus())},220)}),I("[data-rec]",t).forEach(a=>a.addEventListener("click",()=>Ts(a.dataset.rec||"")));const e=x();e.settings.tour!==null&&e.settings.tour===0&&e.profile&&setTimeout(()=>{Ha([{selector:"#tour-budget",title:"今日热量钱包",text:"预算、已用、剩余都在这张卡上，记一餐就实时更新。"},{selector:".tabbar__fab",title:"10 秒记一餐",text:"拍照、说一句、搜食物都从这里进。",mascot:"./assets/mascot-plate.webp"},{selector:'[data-tab="chat"]',title:"随时问管家",text:"预算不够怎么吃、外卖怎么点，都可以直接问。",mascot:"./assets/mascot-think.webp"}],()=>{const a=x();T({settings:{...a.settings,tour:null,coachDone:!0}}),D("可以开始了，先记一餐试试")})},420)}function Cs(){$.render()}const Hs=["breakfast","lunch","dinner","snack"];function pe(t){return typeof t=="string"&&Hs.includes(t)}function Ws(t,e,a){return`rec_plan_${t}_${e}_${a}`}function Fs(t,e){const a=Jt.find(s=>s.name===t);return{protein:e?.protein??a?.protein??0,fat:e?.fat??a?.fat??0,carb:e?.carb??a?.carb??0}}function ze(t,e,a){const s=Fs(t,a);if(s.protein+s.fat+s.carb>0)return{protein:s.protein,fat:s.fat,carb:s.carb};const n=Math.max(0,e);return{protein:Math.round(n*.25/4*10)/10,fat:Math.round(n*.3/9*10)/10,carb:Math.round(n*.45/4*10)/10}}function Re(t,e,a,s){const n=t.days.find(o=>o.date===e),i=n?.meals.find(o=>o.meal===a);if(!n||!i)return;const c=Ws(t.id,e,a);if(ra(c),!s||e!==w())return;const l=i.items.map(o=>{const d=ze(o.name,o.kcal,o);return{name:o.name,kcal:o.kcal,kcalLow:Math.round(o.kcal*.9),kcalHigh:Math.round(o.kcal*1.1),protein:d.protein,fat:d.fat,carb:d.carb,portion:o.portion||"1 份",confidence:.85}}),r=l.reduce((o,d)=>o+d.kcal,0);ce({id:c,date:e,meal:i.meal,source:"plan",name:i.items.map(o=>o.name).join(" + "),items:l,totalKcal:r,protein:Math.round(l.reduce((o,d)=>o+d.protein,0)*10)/10,fat:Math.round(l.reduce((o,d)=>o+d.fat,0)*10)/10,carb:Math.round(l.reduce((o,d)=>o+d.carb,0)*10)/10,createdAt:new Date().toISOString(),editableUntil:new Date(Date.now()+24*3600*1e3).toISOString(),userConfirmed:!0})}function jt(t){return t==="breakfast"?"早餐":t==="lunch"?"午餐":t==="dinner"?"晚餐":"加餐"}function Bs(t){return t===1?"10 元":t===2?"30 元":"50 元"}function Ys(t,e,a){const s=x();if(!s.plan)return{ok:!1,msg:"当前还没有 7 日计划，请先排一版计划"};if(!pe(e))return{ok:!1,msg:"没识别出是哪一餐（早餐/午餐/晚餐/加餐）"};const n=/^\d{4}-\d{2}-\d{2}$/.test(t||"")?t:w(),i=JSON.parse(JSON.stringify(s.plan)),c=i.days.find(r=>r.date===n),l=c?.meals.find(r=>r.meal===e);return!c||!l?{ok:!1,msg:`${n.slice(5)} 没有${jt(e)}，请确认日期`}:(l.items.forEach(r=>r.done=a),i.updatedAt=new Date().toISOString(),T({plan:i}),Re(i,c.date,l.meal,a),{ok:!0,changed:!0,plan:i,msg:a?`已打卡 ${n.slice(5)} ${jt(e)}${n===w()?"，并计入今日饮食记录":""}`:`已取消 ${n.slice(5)} ${jt(e)} 的打卡${n===w()?"，今日记录已撤回":""}`})}function Js(t,e,a){const s=x();if(!s.plan)return{ok:!1,msg:"当前还没有 7 日计划，请先排一版计划再改餐"};if(!pe(e))return{ok:!1,msg:"没识别出是哪一餐（早餐/午餐/晚餐/加餐）"};const n=/^\d{4}-\d{2}-\d{2}$/.test(t||"")?t:w(),i=a.filter(g=>g&&g.name&&Number(g.kcal)>0).slice(0,5);if(!i.length)return{ok:!1,msg:"没识别出要换成的菜品和热量，请再说具体一点"};const c=s.profile?.allergens||[],l=i.filter(g=>Dt(g.name,c));if(l.length)return{ok:!1,msg:`「${l.map(g=>g.name).join("、")}」碰到你的忌口（${c.join("、")}），这次没有改`};const r=JSON.parse(JSON.stringify(s.plan)),o=r.days.find(g=>g.date===n),d=o?.meals.find(g=>g.meal===e);if(!o||!d)return{ok:!1,msg:`当前计划里 ${n.slice(5)} 没有${jt(e)}，可以告诉我换哪一天`};const m=d.items.length>0&&d.items.every(g=>g.done),b=i.map(g=>{const y=Jt.find(A=>A.name===g.name),j=ze(g.name,Number(g.kcal)||0,g);return{name:String(g.name).trim().slice(0,30),portion:(g.portion||y?.portion||"1 份").toString().slice(0,24),kcal:Math.round(Number(g.kcal)),protein:Math.round(j.protein*10)/10,fat:Math.round(j.fat*10)/10,carb:Math.round(j.carb*10)/10,done:!1}});d.items=b,d.kcal=b.reduce((g,y)=>g+y.kcal,0),o.total=o.meals.reduce((g,y)=>g+y.kcal,0);const p=new Map;r.shopping.forEach(g=>g.items.forEach(y=>p.set(y.name,y.done))),r.shopping=fa(r.days).map(g=>({...g,items:g.items.map(y=>({...y,done:p.get(y.name)||!1}))})),r.updatedAt=new Date().toISOString(),T({plan:r}),m&&Re(r,o.date,d.meal,!1);const v=b.map(g=>`${g.name} ${g.portion}`).join(" + ");return{ok:!0,changed:!0,plan:r,msg:`已把 ${n.slice(5)} ${jt(e)} 换成「${v}」（${d.kcal} kcal），当日合计 ${o.total} kcal${m?"，原打卡记录已同步撤回":""}`}}function Vs(t){const e=x(),a=e.profile;if(!a)return{ok:!1,msg:"还没有个人档案，先完成建档才能排计划"};const s=e.plan,n=["清淡","微辣","不忌辣"],i=s?.flavor||"清淡",c=t?.flavor&&n.includes(t.flavor)?t.flavor:n.includes(i)?i:"清淡",l=Number(t?.tier),r=l===1||l===2||l===3?l:s?.tier===1||s?.tier===3?s.tier:2,o=oe(a,{flavor:c,tier:r,allergens:a.allergens});T({plan:o});const d=o.days[0]?.date?.slice(5)||"",m=o.days[o.days.length-1]?.date?.slice(5)||"";return{ok:!0,changed:!0,plan:o,msg:`已生成新的 7 日计划：${c} · ${Bs(r)}档（${d} 至 ${m}），已同步到计划页与首页`}}function Ks(t){const e=x(),a=e.profile;if(!a)return{ok:!1,msg:"还没有个人档案，先在「我的」里完成建档"};const s=String(t||"").trim().replace(/过敏/g,"").slice(0,12);if(!s)return{ok:!1,msg:"没听清要忌口什么食材"};if((a.allergens||[]).includes(s))return{ok:!1,msg:`「${s}」已经在忌口清单里了`};const n={...a,allergens:[...a.allergens||[],s]};let i=e.plan,c=!1;return i&&i.days.some(r=>r.meals.some(o=>o.items.some(d=>Dt(d.name,[s]))))&&(i=oe(n,{flavor:i.flavor,tier:i.tier,allergens:n.allergens}),c=!0),T(c?{profile:n,plan:i}:{profile:n}),{ok:!0,changed:!0,plan:i||void 0,msg:c?`已把「${s}」加入忌口，并自动重排了 7 日计划（已避开该食材）`:`已把「${s}」加入忌口，之后的推荐和计划都会避开它`}}function Us(t){const a=x().profile;if(!a)return{ok:!1,msg:"还没有个人档案"};const s=String(t||"").trim().replace(/过敏/g,"").slice(0,12);if(!s)return{ok:!1,msg:"没听清要取消哪个忌口"};const n=a.allergens||[];return n.includes(s)?(T({profile:{...a,allergens:n.filter(i=>i!==s)}}),{ok:!0,changed:!0,msg:`已从忌口清单移除「${s}」`}):{ok:!1,msg:`忌口清单里没有「${s}」`}}function Qs(t,e="morning",a=!1){const s=x(),n=s.profile;if(!n)return{ok:!1,msg:"还没有个人档案，先建档再记体重"};const i=Math.round(Number(t)*10)/10;if(!i||i<30||i>250)return{ok:!1,msg:"体重需要填 30-250kg 之间"};const c=w(),l=e==="post"?"post":"morning",r=s.weights.find(m=>m.date===c&&m.time===l),o=r?s.weights.map(m=>m.id===r.id?{...m,value:i}:m):[...s.weights,{id:st("w"),date:c,value:i,time:l,createdAt:new Date().toISOString()}],d=a?{...n,weight:i}:n;return T(a?{weights:o,profile:d}:{weights:o}),{ok:!0,changed:!0,msg:`已记录今日${l==="morning"?"晨起空腹":"其他时间"}体重 ${i.toFixed(1)}kg${a?"，并已按新体重重算每日预算":""}`}}function Gs(t,e){const s=x().profile;if(!s)return{ok:!1,msg:"还没有个人档案"};const n=Math.round(Number(t)*10)/10,i=Math.round(Number(e));return!n||n<30||n>250?{ok:!1,msg:"目标体重需要在 30-250kg 之间"}:n>=s.weight?{ok:!1,msg:`目标体重需要小于当前体重 ${s.weight}kg`}:!i||i<2||i>104?{ok:!1,msg:"目标周期需要在 2-104 周之间"}:(T({profile:{...s,targetWeight:n,targetWeeks:i}}),{ok:!0,changed:!0,msg:`已把目标更新为 ${n}kg / ${i} 周，预算与营养目标已按新目标同步`})}function Xs(t){if(!x().profile)return{ok:!1,msg:"还没有个人档案，先建档再记饮食"};if(!pe(t.meal))return{ok:!1,msg:"没识别出是哪一餐（早餐/午餐/晚餐/加餐）"};const s=(Array.isArray(t.items)?t.items:[]).filter(d=>d&&typeof d.name=="string"&&d.name.trim()&&Number(d.kcal)>0).slice(0,6).map(d=>{const m=String(d.name).trim().slice(0,30),b=Math.min(3e3,Math.max(1,Math.round(Number(d.kcal)))),p=Jt.find(g=>g.name===m),v=ze(m,b,d);return{name:m,kcal:b,kcalLow:Math.round(b*.8),kcalHigh:Math.round(b*1.2),protein:Math.max(0,Math.round(v.protein*10)/10),fat:Math.max(0,Math.round(v.fat*10)/10),carb:Math.max(0,Math.round(v.carb*10)/10),portion:String(d.portion||p?.portion||"按常见份量估算").slice(0,30),confidence:.75}});if(!s.length)return{ok:!1,msg:"没识别出具体的菜品和热量，请再说清楚吃了什么"};const n=w(),i=/^\d{4}-\d{2}-\d{2}$/.test(t.date||"")?t.date:n;if(i>n)return{ok:!1,msg:"不能记录未来日期的饮食"};if(i<n.slice(0,4)+"-01-01")return{ok:!1,msg:"日期无效，请确认是哪一天"};const c=t.meal,l=s.reduce((d,m)=>d+m.kcal,0),r={id:st("rec"),date:i,meal:c,source:"text",name:t.name&&String(t.name).trim()||s.map(d=>d.name).join(" + "),items:s,totalKcal:l,protein:Math.round(s.reduce((d,m)=>d+m.protein,0)*10)/10,fat:Math.round(s.reduce((d,m)=>d+m.fat,0)*10)/10,carb:Math.round(s.reduce((d,m)=>d+m.carb,0)*10)/10,createdAt:new Date().toISOString(),editableUntil:new Date(Date.now()+24*3600*1e3).toISOString(),userConfirmed:!0};return ce(r),{ok:!0,changed:!0,msg:`已记入${i===n?"今日":i.slice(5)}${jt(c)}：${r.name}（约 ${r.totalKcal} kcal），今日预算已同步更新`}}const _e=["regenerate_plan","plan_meal","update_plan_meal","check_plan_meal","add_allergen","remove_allergen","log_weight","set_target","add_record"],Zs={breakfast:"breakfast",lunch:"lunch",dinner:"dinner",snack:"snack",早餐:"breakfast",早饭:"breakfast",午餐:"lunch",午饭:"lunch",中餐:"lunch",晚餐:"dinner",晚饭:"dinner",加餐:"snack",零食:"snack"};function ea(t){return t.replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/,\s*([}\]])/g,"$1").trim()}function aa(t){const e=t.trim().replace(/^```(?:json)?\s*/i,"").replace(/```\s*$/,"").trim(),a=[e,ea(e)];for(const i of a)try{const c=JSON.parse(i);if(Array.isArray(c))return c;if(c&&typeof c=="object"){const l=c;return Array.isArray(l.actions)?l.actions:[c]}}catch{}const s=e.indexOf("{"),n=e.lastIndexOf("}");if(s>=0&&n>s)try{return[JSON.parse(ea(e.slice(s,n+1)))]}catch{}return[]}function be(t){const e=String(t??"").trim().toLowerCase();return Zs[e]||e}function Ct(t){if(t==null||t==="")return;const e=Number(t);return Number.isFinite(e)?e:void 0}function sa(t){return(Array.isArray(t.items)?t.items:t.name?[t]:[]).filter(a=>!!a&&typeof a=="object").map(a=>({name:String(a.name||"").trim(),portion:a.portion?String(a.portion).trim():void 0,kcal:Ct(a.kcal??a.kcal_low??a.calories),protein:Ct(a.protein??a.protein_g),fat:Ct(a.fat??a.fat_g),carb:Ct(a.carb??a.carb_g)}))}function tn(t){const e=String(t.type||"").trim(),a=e==="update_plan_meal"?"plan_meal":e;if(!_e.includes(e)&&!_e.includes(a))return null;if(a==="regenerate_plan"){const s=typeof t.flavor=="string"?t.flavor.trim():void 0,n=Ct(t.tier);return{res:Vs({flavor:s,tier:n}),kind:"plan"}}if(a==="plan_meal"){const s=typeof t.date=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(t.date)?t.date:w(),n=be(t.meal),i=(sa(t)||[]).map(c=>({name:c.name||"",portion:c.portion||"1 份",kcal:Number(c.kcal)||0,protein:c.protein,fat:c.fat,carb:c.carb}));return{res:Js(s,n,i),kind:"plan"}}if(a==="check_plan_meal"){const s=typeof t.date=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(t.date)?t.date:w(),n=be(t.meal),i=!(t.done===!1||t.done==="false");return{res:Ys(s,n,i),kind:"plan"}}if(a==="add_allergen")return{res:Ks(String(t.value||t.name||t.allergen||"")),kind:"plan"};if(a==="remove_allergen")return{res:Us(String(t.value||t.name||t.allergen||"")),kind:"profile"};if(a==="log_weight"){const s=Number(t.value??t.weight),n=t.time==="post"?"post":"morning",i=t.recalc===!0||t.recalc==="true";return{res:Qs(s,n,i),kind:"trend"}}if(a==="set_target"){const s=Number(t.targetWeight??t.target_weight),n=Number(t.targetWeeks??t.target_weeks??t.weeks);return{res:Gs(s,n),kind:"trend"}}if(a==="add_record"){const s=be(t.meal);return pe(s)?{res:Xs({date:typeof t.date=="string"?t.date:void 0,meal:s,name:t.name?String(t.name):void 0,items:sa(t)}),kind:"record"}:{res:{ok:!1,msg:"没识别出是哪一餐（早餐/午餐/晚餐/加餐）"},kind:"record"}}return null}function we(t){if(!t||typeof t!="object")return!1;const e=t;return typeof e.type=="string"&&_e.includes(e.type)?!0:Array.isArray(e.actions)&&e.actions.some(a=>we(a))}function en(t){const e=[],a=new Set;let s=!1,n=String(t||"");const i=/```[ \t]*([a-zA-Z0-9_-]+)[ \t]*\r?\n?([\s\S]*?)```/g,c=[],l=[];let r;for(;r=i.exec(n);){const p=(r[1]||"").toLowerCase(),v=r[2]||"";if(p==="action"){const g=aa(v);g.length&&(l.push(...g),c.push({start:r.index,end:r.index+r[0].length}))}else if(p==="json"||p==="jsonc"){const g=aa(v);if(g.length&&g.some(we)){const y=g.filter(we);l.push(...y),c.push({start:r.index,end:r.index+r[0].length})}}}if(c.sort((p,v)=>v.start-p.start),c.forEach(p=>{n=n.slice(0,p.start)+n.slice(p.end)}),!l.length)return{text:n.trim(),changed:!1,notices:[],actions:[]};l.forEach(p=>{if(!p||typeof p!="object")return;const v=tn(p);if(!v)return;const{res:g,kind:y}=v;g.ok?(s=!0,a.add(y),e.push(`✅ ${g.msg}`),y==="profile"&&a.add("profile")):e.push(`⚠️ ${g.msg}（这次没有改动，可以补充信息后再试）`)});const o=[],d=(p,v)=>{o.some(g=>g.act===v)||o.push({label:p,act:v})};a.has("plan")&&d("查看 7 日计划","plan"),a.has("record")&&d("回今日看记录","home"),a.has("trend")&&d("看趋势与目标","trend"),a.has("profile")&&d("回首页","home");let m=n.replace(/\n{3,}/g,`

`).trim();const b=e.length?e.map(p=>`> ${p}`).join(`
`):"";return!m&&s&&(m="已经帮你同步好了。"),b&&(m=s?m?`${m}

${b}`:b:m?`${b}

${m}`:b),{text:m,changed:s,notices:e,actions:o}}const Me="https://nlc.chinanutri.cn/fq/foodinfo/",Ee={牛奶:916,纯牛奶:916,鲜牛奶:916,牛乳:916,酸奶:958,无糖酸奶:958,鸡胸肉:880,鸡胸:880,鸡脯肉:880,鸡蛋:978,水煮蛋:978,煮鸡蛋:978,米饭:287,白米饭:287,蒸米饭:287,大米饭:287,苹果:613,红富士:615,红富士苹果:615,国光苹果:614,香蕉:726,土豆:313,马铃薯:313,红薯:316,地瓜:316,山芋:316,番茄:405,西红柿:405,西兰花:465,绿菜花:465,燕麦:1274,燕麦片:1274,豆浆:338,豆腐:333,鲈鱼:1050,鸡肉:876,鸡腿:882,鸡翅:881,白菜:450,大白菜:450,小白菜:452,橙子:704,橙:704,橘子:705,桔子:705,柑橘:705,大米:280,稻米:280,三文鱼:1052,鲑鱼:1052,基围虾:1093,牛油果:652,鳄梨:652,黄鳝:1008,鳝鱼:1008,银鱼:1016};let Xt=null;function an(t){return t.replace(/[（(【\[].*?[）)】\]]/g,"")}function qe(t){return an(t).replace(/[\s·・]/g,"").replace(/[，,、]/g,"").toLowerCase()}async function Pe(){return Xt||(Xt=(async()=>{try{const t=await fetch("./assets/food-nutrition.json",{cache:"force-cache"});if(!t.ok)return null;const e=await t.json();if(!Array.isArray(e)||!e.length)return null;const a=new Map,s=new Map;for(const n of e){a.set(n.id,n);const i=qe(n.n);if(!i)continue;const c=s.get(i);(!c||n.n.includes("均值")&&!c.n.includes("均值"))&&s.set(i,n)}return{rows:e,byId:a,byKey:s}}catch{return null}})(),Xt)}function xa(t,e){const a=qe(e).replace(/^(我|今天|刚才)?(吃了|喝了|吃|喝)/,"").replace(/(吃了|喝了)$/,"");if(!a||a==="鱼"||a==="鱼肉")return null;const s=c=>{const l=Ee[c];return l&&t.byId.has(l)?t.byId.get(l):t.byKey.get(c)||null},n=s(a);if(n)return n;const i=a.replace(/^[一二两三四五六七八九十百半\d]+(?:个|碗|杯|颗|份|根|袋|瓶|盒|块|片|只|串|把|勺)?/,"");return i&&i!==a?s(i):null}function sn(t){let e=t.trim().replace(/\s+/g,"");e=e.replace(/^(请问|想问一下|我想知道|我想问|帮我查一下|帮我查|查一下|问一下|请告诉我)/,"");const a=/(?:每?100(?:g|克|ml|毫升)|每百克)?([\u4e00-\u9fa5A-Za-z]{1,12}?)(?:每?100(?:g|克|ml|毫升)|每百克)?(?:的)?(?:含|有)?(?:多少|几)?(?:大卡|千卡|卡路里|热量|kcal|卡|能量|营养成分|营养|蛋白质|碳水化合物|碳水|脂肪|是多少|有多少|高吗|高不高|怎么样|含量)/i,s=e.match(a);return s?(s[1]||"").replace(/^(的|请问)+|的+$/g,""):""}function dt(t,e=""){if(t==null||!Number.isFinite(Number(t)))return"—";const a=Number(t),s=Math.abs(a-Math.round(a))<.05?String(Math.round(a)):a.toFixed(1);return e?`${s} ${e}`:s}function _a(t){const e=`${Me}${t.id}.html`;return[`**${t.n}** 每 100g 可食部营养数据：`,"","| 项目 | 每 100g |","| --- | ---: |",`| 能量 | ${dt(t.e,"kcal")} |`,`| 蛋白质 | ${dt(t.p,"g")} |`,`| 脂肪 | ${dt(t.f,"g")} |`,`| 碳水化合物 | ${dt(t.c,"g")} |`,`| 膳食纤维 | ${dt(t.fib,"g")} |`,`| 钠 | ${dt(t.na,"mg")} |`,"","数据来源：中国疾控中心营养与健康所「食物营养成分查询平台」",`官方核对：${e}`].join(`
`)}function wa(t){return/热量|卡路里|大卡|千卡|kcal|卡|能量|营养|蛋白质|碳水|脂肪/i.test(t)}async function nn(t){if(!wa(t))return null;const e=sn(t);if(!e)return null;const a=await Pe();if(!a)return null;const s=xa(a,e);return s?_a(s):null}async function cn(t){if(!/热量|大卡|千卡|卡路里|能量|kcal|卡/i.test(t)||!/哪个|谁|对比|比起来|vs/i.test(t)&&!/还是/.test(t))return null;const e=await Pe();if(!e)return null;const a=qe(t),s=[];for(const[b,p]of e.byKey)b.length>=2&&s.push({key:b,row:p});for(const b of Object.keys(Ee)){if(b.length<2)continue;const p=e.byId.get(Ee[b]);p&&s.push({key:b,row:p})}s.sort((b,p)=>p.key.length-b.key.length);const n=[],i=[],c=new Set;for(const{key:b,row:p}of s){const v=a.indexOf(b);if(v<0||c.has(p.id))continue;const g=v+b.length;if(!n.some(([y,j])=>v<j&&g>y)&&(n.push([v,g]),c.add(p.id),i.push({pos:v,row:p}),i.length>=2))break}if(i.length<2)return null;const[l,r]=i.sort((b,p)=>b.pos-p.pos).map(b=>b.row),o=l.e-r.e,d=o>=0?l:r,m=o>=0?r:l;return[`每 100g 可食部热量：**${l.n}** ${dt(l.e,"kcal")}，**${r.n}** ${dt(r.e,"kcal")}。`,"",`**${d.n}** 热量更高，每 100g 比 ${m.n} 高 ${dt(Math.abs(o),"kcal")}。`,"","数据来源：中国疾控中心营养与健康所「食物营养成分查询平台」",`官方核对：${Me}${l.id}.html`,`官方核对：${Me}${r.id}.html`].join(`
`)}async function ln(t,e=!1){let a=await cn(t);return a||(a=await nn(t)),!a&&e&&(a=await rn(t)),a}async function rn(t){let e=t.trim().replace(/[\s，,。！!？?]+/g,"");if(e=e.replace(/^(那如果|那要是|如果是|要是|那么|换成|换|还有|再问|那|如果)+/,"").replace(/(呢|呀|啊|吧)$/,""),!e||e.length>8)return null;const a=await Pe();if(!a)return null;const s=xa(a,e);return s?_a(s):null}const W=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),on={plate:"./assets/sample-plate.svg",mascot:"./assets/mascot-hero.webp","mascot-hero":"./assets/mascot-hero.webp","mascot-plate":"./assets/mascot-plate.webp","mascot-think":"./assets/mascot-think.webp"},dn=[{re:/^(?:✅|✔️|✔)\s*/,name:"check",tone:"ok"},{re:/^(?:❌|✖️|✖|⛔)\s*/,name:"close",tone:"bad"},{re:/^(?:⚠️|⚠|❗)\s*|^!\s+/,name:"alert",tone:"warn"},{re:/^(?:💡|🔎|📌)\s*/,name:"sparkles",tone:"tip"},{re:/^(?:🔥|⚡)\s*/,name:"fire",tone:"hot"},{re:/^(?:🟢)\s*/,name:"",tone:"dot-ok"},{re:/^(?:🟡)\s*/,name:"",tone:"dot-warn"},{re:/^(?:🔴)\s*/,name:"",tone:"dot-bad"}],pn=/(\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}|\p{Emoji_Modifier})*)/gu,mn=/\p{Extended_Pictographic}/u;function Ce(t,e=!1){for(const a of dn){if(!a.re.test(t))continue;const s=t.replace(a.re,""),n=a.name?`<span class="md-pill__i">${f(a.name,13)}</span>`:'<span class="md-pill__dot"></span>';return e||s.length>16?`<span class="md-mark md-mark--${a.tone}">${n}</span>${nt(s)}`:`<span class="md-pill md-pill--${a.tone}">${n}${nt(s)}</span>`}return null}function nt(t){let e=W(t);const a=[];return e=e.replace(/`([^`]+)`/g,(s,n)=>(a.push(n),`\0C${a.length-1}\0`)),e=e.replace(/!\[[^\]]*\]\(asset:([a-z0-9-]+)\)/gi,(s,n)=>{const i=on[n.toLowerCase()];return i?`<img class="md-img" src="${i}" alt="" loading="lazy">`:""}),e=e.replace(/\*\*\*([^*]+)\*\*\*/g,"<strong><em>$1</em></strong>").replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/(^|[\s（(，。、])\*([^*\n]+)\*(?=[\s）)，。、]|$)/g,"$1<em>$2</em>").replace(/~~([^~]+)~~/g,"<del>$1</del>").replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>').replace(/(^|[\s(（])(https?:\/\/[^\s<）)]+)/g,'$1<a href="$2" target="_blank" rel="noopener">$2</a>').replace(/(\d+(?:[.,]\d+)?)\s*(kcal|千卡|大卡|克|毫升|ml|g|%)/gi,(s,n,i)=>`<span class="md-num2">${n}<i class="md-u">${i}</i></span>`),e=e.replace(pn,'<span class="md-emoji">$1</span>'),e=e.replace(/\u0000C(\d+)\u0000/g,(s,n)=>`<code>${a[Number(n)]}</code>`),e}const un=t=>/^[\d.,+\-~%≈<>（）()\s]*(?:kcal|千卡|大卡|g|克|ml|毫升|份|个|次|天|小时)?[\d.,+\-~%≈<>（）()\s]*$/i.test(t.trim()),gn=t=>/^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$/.test(t);function Se(t){let e=t.trim();return e.startsWith("|")&&(e=e.slice(1)),e.endsWith("|")&&(e=e.slice(0,-1)),e.split("|").map(a=>a.trim())}const vn=t=>Se(t).map(a=>{const s=a.startsWith(":"),n=a.endsWith(":");return s&&n?"center":n?"right":"left"}),hn=[{re:/早餐|午餐|晚餐|加餐|夜宵|餐次/,name:"calendar"},{re:/热量|能量|kcal|卡/,name:"fire"},{re:/蛋白|肉|蛋|鱼/,name:"drumstick"},{re:/主食|碳水|谷|米|面/,name:"wheat"},{re:/蔬菜|绿叶|青菜/,name:"leaf"},{re:/水|汤|饮/,name:"droplet"}];function fn(t,e,a){const s=Ce(t),n=["md-t-"+e];a&&n.push("md-first"),un(t)&&n.push("md-num");let i=s||nt(t);if(a&&!s){const c=hn.find(l=>l.re.test(t));c&&(i=`<span class="md-cell__ico">${f(c.name,13)}</span>${i}`)}return`<td class="${n.join(" ")}">${i}</td>`}function bn(t,e){const a=vn(e),s=Se(t[0]),n=t.slice(1).map(Se),i=s.map((l,r)=>`<th class="md-t-${a[r]||"left"}">${nt(l)}</th>`).join(""),c=n.map(l=>`<tr>${l.map((r,o)=>fn(r,a[o]||"left",o===0)).join("")}</tr>`).join("");return`<div class="md-table"><div class="md-table__inner"><table><thead><tr>${i}</tr></thead><tbody>${c}</tbody></table></div></div>`}function yn(t){let e=t.trim();if(!e)return null;const a=e.indexOf("{"),s=e.lastIndexOf("}");a>=0&&s>a&&(e=e.slice(a,s+1)),e=e.replace(/[“”]/g,'"').replace(/,\s*([}\]])/g,"$1");try{const n=JSON.parse(e);return n&&typeof n=="object"&&!Array.isArray(n)?n:null}catch{return null}}const $n=(t,e,a)=>Math.min(a,Math.max(e,t));function na(t){if(typeof t=="number")return Number.isFinite(t)?t:NaN;const e=String(t??"").replace(/[^\d.\-]/g,"");if(!e)return NaN;const a=parseFloat(e);return Number.isFinite(a)?a:NaN}const B=(t,e=40)=>String(t??"").replace(/[\u0000-\u001f]/g," ").replace(/\s+/g," ").trim().slice(0,e);function ye(t){if(!Number.isFinite(t))return"—";const e=Math.round(t*10)/10;return Number.isInteger(e)?String(e):e.toFixed(1)}function kn(t){if(!t||!Array.isArray(t.items))return"";const e=t.items.slice(0,6).map(o=>{const d=na(o?.max);return{label:B(o?.label,16),value:na(o?.value),unit:B(o?.unit||t.unit||"",8),max:Number.isFinite(d)&&d>0?d:null}}).filter(o=>o.label&&Number.isFinite(o.value)&&o.value>=0);if(!e.length)return"";const a=B(t.type,16).toLowerCase(),n=a==="progress"||a==="ring"||a==="donut"||e.some(o=>o.max)?"progress":"bar",i=B(t.title,26)||(n==="progress"?"完成进度":"数据对比"),c=B(t.note,60),l=Math.max(...e.map(o=>o.value),1),r=e.map((o,d)=>{const m=o.max||l,b=$n(o.value/m*100,0,100),p=o.value>m+1e-6,v=b<=0?0:Math.max(4,Math.round(b)),g=Math.round(o.value/m*100),y=n==="progress"&&o.max?`${ye(o.value)} / ${ye(o.max)}${o.unit?`<i class="md-u">${W(o.unit)}</i>`:""}`:`${ye(o.value)}${o.unit?`<i class="md-u">${W(o.unit)}</i>`:""}`,j=n==="progress"?`<span class="md-chart__pct${p?" md-chart__pct--over":""}">${p?"+":""}${g}%</span>`:"";return`<div class="md-chart__row">
        <div class="md-chart__lb"><span class="md-chart__label">${W(o.label)}</span><span class="md-chart__val"><b>${y}</b>${j}</span></div>
        <div class="md-chart__track"><i class="md-chart__fill${p?" md-chart__fill--over":""}" style="--w:${v}%;--d:${d*55}ms"></i></div>
      </div>`}).join("");return`<div class="md-chart md-chart--${n}">
    <div class="md-chart__head"><span class="md-chart__ico">${f("trend",14)}</span><span class="md-chart__title">${W(i)}</span><span class="md-chart__tag">${n==="progress"?"进度":"对比"}</span></div>
    <div class="md-chart__rows">${r}</div>
    ${c?`<div class="md-chart__note">${W(c)}</div>`:""}
  </div>`}function xn(t){if(!t||!Array.isArray(t.items))return"";const e=B(t.tone||t.type,16).toLowerCase(),a=/meal|餐/.test(e)?"meal":/warn|alert|注意|提醒/.test(e)?"warn":/tip|note|建议/.test(e)?"tip":"summary",s=B(t.title,26)||"速览",n=B(t.subtitle||t.sub,40),i=B(t.note,80),c=B(t.emoji,8),l=c&&mn.test(c)?c:a==="meal"?"🍽️":a==="warn"?"⚠️":a==="tip"?"💡":"🥗",r=t.items.slice(0,6).map(d=>({label:B(d?.label,16),value:B(d?.value,32),unit:B(d?.unit,8),note:B(d?.note,30)})).filter(d=>d.label&&d.value);if(!r.length)return"";const o=r.map(d=>`<div class="md-card__item">
        <span class="md-card__label">${W(d.label)}</span>
        <span class="md-card__value${/^[\d.,+\-~≈<>%]+$/.test(d.value)?" md-card__value--num":""}">${W(d.value)}${d.unit?`<i class="md-u">${W(d.unit)}</i>`:""}</span>
        ${d.note?`<span class="md-card__note">${W(d.note)}</span>`:""}
      </div>`).join("");return`<div class="md-card md-card--${a}">
    <div class="md-card__head">
      <span class="md-card__emoji" aria-hidden="true">${W(l)}</span>
      <div class="md-card__ht"><div class="md-card__title">${W(s)}</div>${n?`<div class="md-card__sub">${W(n)}</div>`:""}</div>
    </div>
    <div class="md-card__grid">${o}</div>
    ${i?`<div class="md-card__foot">${W(i)}</div>`:""}
  </div>`}const _n=[{re:/热量|能量|卡路里|kcal|油脂|脂肪|油炸/,name:"fire"},{re:/蛋白|肉|蛋|鱼|水产|豆/,name:"drumstick"},{re:/主食|碳水|谷|米|面|薯/,name:"wheat"},{re:/水|饮|盐|汤/,name:"droplet"},{re:/早餐/,name:"sunrise"},{re:/午餐|中餐/,name:"sun"},{re:/晚餐|夜宵|晚间/,name:"sunset"},{re:/加餐|零食|甜|水果/,name:"cookie"},{re:/份量|克数|总量|预算|估算/,name:"scale"},{re:/中医|体质|忌口|过敏/,name:"shield"},{re:/运动|跑步|走路|消耗/,name:"trend"},{re:/时间|几点|餐次|间隔/,name:"calendar"}];function wn(t,e){const a=_n.find(o=>o.re.test(e))?.name||"leaf";if(t>=4)return`<h4 class="md-h md-h4">${nt(e)}</h4>`;const s=e.match(/^(\d{1,2})\s*[·.、)]\s*(.*)$/),n=s?s[1]:"",i=s?s[2]:e,c=i.indexOf("·"),l=c>0?i.slice(0,c).trim():"",r=c>0?i.slice(c+1).trim():i;return`<h3 class="md-h md-h3 md-h3--rich">
    ${n?`<span class="md-h3__num">${n}</span>`:`<span class="md-h3__ico">${f(a,15)}</span>`}
    <span class="md-h3__body">${l?`<span class="md-h3__src">${nt(l)}</span>`:""}<span class="md-h3__title">${nt(r)}</span></span>
  </h3>`}function Mn(t){let e="",a=-1,s="";for(const n of t){const i=Math.min(2,Math.floor(n.indent/2));if(i>a)for(let l=a;l<i;l++)s=n.ordered?"ol":"ul",e+=`<${s}>`,a++;else if(i<a)for(;a>i;)e+=`</${s}>`,a--;const c=Ce(n.text,!0);e+=c?`<li class="md-li--marked">${c}</li>`:`<li>${nt(n.text)}</li>`}for(;a>=0;)e+=`</${s}>`,a--;return`<div class="md-list">${e}</div>`}function Ma(t,e={}){const a=String(t||"").replace(/\r\n?/g,`
`).replace(/\u0000/g,"").split(`
`);let s="",n=0;const i=c=>{if(!c.length)return"";const l=c.join(`
`).trim();return l?`<p>${(l.includes(`
`)?null:Ce(l))||nt(l).replace(/\n/g,"<br>")}</p>`:""};for(;n<a.length;){const l=a[n].trim();if(!l){n++;continue}if(l.startsWith("```")){const m=l.slice(3).trim().toLowerCase().split(/\s+/)[0]||"",b=[];let p=!1;for(n++;n<a.length;){if(a[n].trim().startsWith("```")){p=!0,n++;break}b.push(a[n]),n++}if(m==="chart"||m==="card"){if(!p){e.streaming&&(s+='<div class="md-rich-skeleton" aria-hidden="true"><i></i><i></i><i></i></div>');continue}const v=yn(b.join(`
`)),g=v?m==="chart"?kn(v):xn(v):"";g&&(s+=g);continue}s+=`<pre class="md-code${m?" md-code--"+m.replace(/[^a-z0-9]/gi,""):""}"><code>${W(b.join(`
`))}</code></pre>`;continue}const r=l.match(/^(#{1,6})\s+(.*)$/);if(r){const d=Math.min(4,r[1].length);s+=wn(d,r[2]),n++;continue}if(/^(-{3,}|\*{3,}|_{3,})$/.test(l)){s+='<hr class="md-hr">',n++;continue}if(l.includes("|")&&n+1<a.length&&gn(a[n+1])){const d=[l],m=a[n+1];for(n+=2;n<a.length&&a[n].trim().includes("|")&&a[n].trim();)d.push(a[n].trim()),n++;s+=bn(d,m);continue}if(l.startsWith(">")){const d=[];for(;n<a.length&&a[n].trim().startsWith(">");)d.push(a[n].trim().replace(/^>\s?/,"")),n++;s+=`<blockquote class="md-quote">${d.map(m=>nt(m)).join("<br>")}</blockquote>`;continue}if(/^([-*+]|\d+[.)])\s+/.test(l)){const d=[];for(;n<a.length;){const m=a[n],b=m.trim(),p=b.match(/^([-*+]|\d+[.)])\s+(.*)$/);if(!p){if(!b)break;d.length&&(d[d.length-1].text+=" "+b),n++;continue}const v=m.length-m.trimStart().length;d.push({indent:v,ordered:/\d/.test(p[1]),text:p[2]}),n++}s+=Mn(d);continue}const o=[];for(;n<a.length&&a[n].trim()&&!/^(#{1,6}\s|>|```|[-*+]\s|\d+[.)]\s)/.test(a[n].trim());)o.push(a[n]),n++;o.length||(o.push(a[n]||""),n++),s+=i(o)}return s}const Rt=(t,e)=>"```"+t+`
`+JSON.stringify(e)+"\n```";function rt(t){return String(Math.round(t))}function En(t){const e=x(),a=e.profile;if(!a)return[];const s=t.replace(/\s+/g,""),n=it(a),i=Kt(Vt()),c=Math.max(0,Math.round(n.budget-i.kcal)),l=[],r=/还能吃|剩多少|还剩|剩余|预算还|够不够|今天怎么吃|今天吃多少|今日预算/.test(s),d=!/每\s*100|每百克|一百克|热量是多少|多少热量|营养|鸡胸|鸡蛋|牛奶|豆腐|虾|鱼|牛肉|香蕉|苹果|冬枣|米饭/.test(s)&&/蛋白质|蛋白/.test(s),m=/外卖|食堂|下馆子|聚餐|晚餐|早餐|午餐|加餐|吃什么|怎么吃|怎么点|搭配/.test(s),b=/平台期|体重|趋势|周报|不掉|卡住|瘦了|掉秤/.test(s);if(r){const p=i.kcal>n.budget,v=n.budget>0?Math.round(i.kcal/n.budget*100):0;l.push({kind:"card",md:Rt("card",{type:"summary",title:"今日热量账本",emoji:"🥗",items:[{label:"剩余可用",value:rt(c),unit:"kcal"},{label:"已记录",value:rt(i.kcal),unit:"kcal"},{label:"今日预算",value:rt(n.budget),unit:"kcal"}],note:p?`已超出预算 ${rt(i.kcal-n.budget)} kcal，下一餐清淡一点、多走一走就好。`:`已用掉今日预算的 ${v}%，还可以安排 ${rt(c)} kcal。`})}),l.push({kind:"chart",md:Rt("chart",{type:"progress",title:"三大营养素进度",items:[{label:"蛋白质",value:Math.round(i.protein),max:n.protein,unit:"g"},{label:"脂肪",value:Math.round(i.fat),max:n.fat,unit:"g"},{label:"碳水",value:Math.round(i.carb),max:n.carb,unit:"g"}]})})}if(d&&!r&&l.push({kind:"chart",md:Rt("chart",{type:"progress",title:"今日蛋白质进度",items:[{label:"蛋白质",value:Math.round(i.protein),max:n.protein,unit:"g"}],note:`已摄入 ${Math.round(i.protein)}g，距目标还差 ${Math.max(0,Math.round(n.protein-i.protein))}g。`})}),m&&!r){const p=Math.max(120,Math.min(c||120,Math.round(n.budget*.35)));l.push({kind:"card",md:Rt("card",{type:"meal",title:"这一餐的预算参考",emoji:"🍽️",items:[{label:"今日剩余",value:rt(c),unit:"kcal"},{label:"本餐建议",value:rt(p),unit:"kcal"},{label:"蛋白质缺口",value:rt(Math.max(0,n.protein-i.protein)),unit:"g"}],note:`按剩余预算 ${rt(c)} kcal 来搭配，优先选蒸、煮、白灼和清炒。`})})}if(b){const p=[...e.weights].sort((v,g)=>v.date.localeCompare(g.date));if(p.length){const v=p[p.length-1],g=new Date;g.setDate(g.getDate()-29);const y=w(g),j=p.filter(R=>R.date>=y),A=j.length?j[0]:p[0],h=v.value-A.value,q=Math.max(0,v.value-a.targetWeight),_=new Date;_.setDate(_.getDate()-6);const M=w(_),O=new Map;for(const R of e.records)R.date>=M&&R.date<=w()&&O.set(R.date,(O.get(R.date)||0)+R.totalKcal);const N=O.size?Math.round([...O.values()].reduce((R,G)=>R+G,0)/O.size):0,z=Math.abs(h)<.05?"较月初持平":`较月初 ${h>0?"+":""}${h.toFixed(1)} kg`;l.push({kind:"card",md:Rt("card",{type:"summary",title:"减重趋势速览",emoji:"📈",items:[{label:"最新体重",value:v.value.toFixed(1),unit:"kg"},{label:"距目标",value:q.toFixed(1),unit:"kg"},{label:"近7日均值",value:N?String(N):"—",unit:N?"kcal":""}],note:`${z}${re(e.weights)?" · 出现平台期特征":""}`})})}}return l}function $e(t,e){const a=En(t);if(!a.length)return e;const s=/```\s*card\b/i.test(e),n=/```\s*chart\b/i.test(e),i=a.filter(c=>c.kind==="card"?!s:!n);return i.length?i.map(c=>c.md).join(`

`)+`

`+e:e}function ke(t){const e=(t||"").replace(/\s+/g,"");return e?/平台期|体重|趋势|周报|不掉秤|不掉|卡住|瘦了|掉秤/.test(e)?[{label:"看趋势周报",act:"trend"},{label:"记一餐",act:"record"}]:/外卖|食堂|下馆子|聚餐|晚餐|早餐|午餐|加餐|吃什么|怎么吃|怎么点|搭配|还能吃|剩多少|还剩|预算/.test(e)?[{label:"记一餐",act:"record"},{label:"看今日预算",act:"home"}]:/蛋白|碳水|脂肪|热量|卡路里|kcal|千卡|喝水|运动/.test(e)?[{label:"记一餐",act:"record"},{label:"看今日预算",act:"home"}]:/体质|食养|计划|采购|一周|7天|七天/.test(e)?[{label:"看 7 日计划",act:"plan"},{label:"记一餐",act:"record"}]:[]:[]}let V=[];const qt=3;function Pt(){document.querySelectorAll(".md-table").forEach(t=>{const e=t.querySelector(".md-table__inner");e&&t.classList.toggle("md-table--scroll",e.scrollWidth>e.clientWidth+6)})}function Sn(){const t=x(),e=t.chat.msgs,a=t.profile,s=a?it(a):null,n=Kt(Vt()),i=s?Math.max(0,s.budget-n.kcal):0,c=!e.length,l=r=>{if(r.role==="user"){const o=r.images?.length?`<div class="msg__imgs">${r.images.map(d=>`<img class="msg__img" src="${d}" alt="">`).join("")}</div>`:"";return`<div class="msg msg--user" data-mid="${r.id}"><div class="msg__stack">${o}${r.text?`<div class="msg__bubble">${L(r.text)}</div>`:""}</div></div>`}return`<div class="msg msg--ai" data-mid="${r.id}">
      <img class="msg__avatar mascot" src="./assets/mascot-hero.webp" alt="">
      <div class="msg__col">
        <div class="msg__bubble md">${Ma(r.text,{streaming:!!r.streaming})}${r.streaming?`${r.text?"":'<span class="msg__thinking">正在查资料，稍等一下…</span>'}<span class="typing"></span>`:""}</div>
        <div class="msg__meta">
          ${ae()}
          <button class="msg__fb ${r.feedback==="up"?"msg__fb--on":""}" data-fb="up" data-mid="${r.id}">有用</button>
          <button class="msg__fb ${r.feedback==="down"?"msg__fb--on":""}" data-fb="down" data-mid="${r.id}">不准</button>
        </div>
        ${r.actions&&r.actions.length?`<div class="msg__actions">${r.actions.map(o=>`<button class="msg__action" data-act="${o.act}">${L(o.label)}</button>`).join("")}</div>`:""}
      </div>
    </div>`};return`<div class="chat-page">
    <div class="hdr" style="border-bottom:1px solid var(--c-border)">
      <img src="./assets/mascot-hero.webp" class="mascot" width="44" height="44" alt="" style="object-fit:contain">
      <div style="flex:1">
        <div class="hdr__title" style="font-size:17px">${L(t.settings.assistantName)}</div>
        <div class="hdr__sub">${t.settings.configured?'<span class="dot-live"></span>在线':"离线 · 内置营养库可用"} · 今日还可安排 ${i} kcal</div>
      </div>
      <button class="btn btn--icon btn--ghost" id="clearChat" title="开启新会话">${f("refresh",18)}</button>
    </div>

    <div class="chat-scroll" id="chatScroll">
      ${c?`<div class="chat-welcome">
              <img class="chat-welcome__mascot" src="./assets/mascot-hero.webp" alt="">
              <div class="chat-welcome__title">我是${L(t.settings.assistantName)}</div>
              <div class="chat-welcome__desc">一句话、一张照片都能聊。回答会参考你的档案、减重趋势、7 日食养计划和今天的记录。</div>
              <div class="chat-caps">
                <button class="chat-cap" data-quick="今天还能吃多少？">
                  <span class="chat-cap__ico">${f("scale",18)}</span>
                  <b>今天怎么吃</b><i>按剩余预算排一天</i>
                </button>
                <button class="chat-cap" data-quick="外卖怎么点？">
                  <span class="chat-cap__ico">${f("drumstick",18)}</span>
                  <b>外卖怎么点</b><i>给出可落地的搭配</i>
                </button>
                <button class="chat-cap" data-quick="平台期怎么办？">
                  <span class="chat-cap__ico">${f("trend",18)}</span>
                  <b>平台期怎么办</b><i>先看数据再给判断</i>
                </button>
                <button class="chat-cap" data-cap="photo">
                  <span class="chat-cap__ico">${f("camera",18)}</span>
                  <b>拍一张估热量</b><i>拍下这盘菜就行</i>
                </button>
              </div>
            </div>`:e.map(l).join("")}
    </div>

    <div class="chat-chips" style="padding:0 12px 8px">
      <div class="chips">
        ${ms.map(r=>`<div class="chip" data-quick="${L(r)}">${L(r)}</div>`).join("")}
      </div>
    </div>

    <div class="chat-tray" id="chatTray" ${V.length?"":"hidden"}>
      ${V.map((r,o)=>`<div class="chat-thumb"><img src="${r}" alt=""><button class="chat-thumb__x" data-rm="${o}" aria-label="移除">×</button></div>`).join("")}
    </div>

    <div class="chat-bar">
      <button class="chat-plus" id="chatPlus" title="拍照、发图或提问">${f("camera",20)}</button>
      <input class="chat-input" id="chatInput" placeholder="发消息，也可以发图让我看看">
      <button class="btn btn--icon btn--primary" id="chatSend" title="发送">${f("send",18)}</button>
    </div>
    <input type="file" id="pickCam" accept="image/*" capture="environment" hidden>
    <input type="file" id="pickAlbum" accept="image/*" multiple hidden>
  </div>`}function Ln(t){const e=u("#chatScroll",t);e&&(e.scrollTop=x().chat.msgs.length?e.scrollHeight:0),requestAnimationFrame(Pt);const a=async(c,l=[])=>{const r=x(),o=c.trim();if(!o&&!l.length)return;if(!r.profile){D("先完成建档，我才能按你的数据回答");return}const d=[...r.chat.msgs].reverse().find(_=>_.role==="user"&&!(_.images&&_.images.length)),m=!!d&&wa(d.text),b=st("msg");ge({id:b,role:"user",text:o,images:l.length?l.slice(0,qt):void 0,at:new Date().toISOString()}),V=[];let p=null;if(l.length||(p=await ln(o,m)),!r.settings.configured&&p){ge({id:st("msg"),role:"ai",text:$e(o,`（离线模式：以下来自内置官方食物营养库）

${p}`),at:new Date().toISOString(),streaming:!1,actions:ke(o)}),$.render();const _=u("#chatScroll");_&&(_.scrollTop=_.scrollHeight),Pt();return}const v=st("msg");ge({id:v,role:"ai",text:"",at:new Date().toISOString(),streaming:!0}),$.render();const g=u("#chatScroll");g&&(g.scrollTop=g.scrollHeight);const y=x(),j=$a(),A=!y.chat.ctxSig||y.chat.ctxSig!==j?"":y.chat.conversationId,h=()=>u(`[data-mid="${v}"] .msg__bubble`);let q=0;await gs({message:o,images:l.slice(0,qt),context:$s(p),conversationId:A,onDelta:_=>{const M=h();if(!M)return;const O=(M.dataset.full||"")+_;M.dataset.full=O;const N=Date.now();if(N-q<50)return;q=N,M.innerHTML=Ma(O,{streaming:!0})+'<span class="typing"></span>';const z=u("#chatScroll");z&&(z.scrollTop=z.scrollHeight),Pt()},onDone:(_,M)=>{const O=en(_||""),N=$e(o,O.text||"（没有收到回复）"),z=[...O.actions];ke(o).forEach(ut=>{z.some(bt=>bt.act===ut.act)||z.push(ut)}),ve(v,{text:N,streaming:!1,actions:z});const R=x();T({chat:{...R.chat,conversationId:M,ctxSig:j}}),$.render();const G=u("#chatScroll");G&&(G.scrollTop=G.scrollHeight),Pt(),O.changed&&D("已同步修改到对应页面")},onError:_=>{const M=/扣子|4015|4002|令牌|发布/.test(_),O=p?`⚠️ 在线智能体暂时没有返回（${_}）。以下为内置官方食物营养库的离线查询结果：

${p}`:M?`⚠️ ${_}`:`AI 有点忙（${_}）。你可以先用「记一餐」手动记，或者稍后再问一次。`;ve(v,{text:$e(o,O),streaming:!1,actions:ke(o)}),$.render(),Pt()}})};u("#chatSend",t)?.addEventListener("click",()=>{const c=u("#chatInput",t),l=c?.value||"";c&&(c.value=""),a(l,V)}),u("#chatInput",t)?.addEventListener("keydown",c=>{if(c.key==="Enter"&&!c.shiftKey){c.preventDefault();const l=u("#chatInput",t),r=l?.value||"";l&&(l.value=""),a(r,V)}}),I("[data-quick]",t).forEach(c=>c.addEventListener("click",()=>a(c.dataset.quick||""))),I("[data-cap]",t).forEach(c=>c.addEventListener("click",()=>{c.dataset.cap==="photo"&&u("#pickCam",t)?.click()})),I("[data-fb]",t).forEach(c=>c.addEventListener("click",()=>{const l=c.dataset.mid||"",r=c.dataset.fb;ve(l,{feedback:r}),D(r==="up"?"记下了，会往这个方向调":"收到，会记录这次偏差"),$.render()})),I("[data-act]",t).forEach(c=>c.addEventListener("click",()=>{const l=c.dataset.act;l==="record"?$.openRecord():l==="home"?$.goTab("home"):l==="plan"?$.goTab("plan"):l==="trend"&&$.goTab("trend")}));const s=()=>u("#chatTray",t),n=()=>{const c=s();c&&(c.hidden=!V.length,c.innerHTML=V.map((l,r)=>`<div class="chat-thumb"><img src="${l}" alt=""><button class="chat-thumb__x" data-rm="${r}" aria-label="移除">×</button></div>`).join(""),I("[data-rm]",c).forEach(l=>l.addEventListener("click",()=>{V.splice(Number(l.dataset.rm||0),1),n()})))},i=async c=>{if(!c||!c.length)return;const l=qt-V.length;if(l<=0){D(`最多一次发 ${qt} 张图`);return}const r=Array.from(c).filter(d=>d.type.startsWith("image/")).slice(0,l);for(const d of r)try{V.push(await ka(d))}catch{D("这张图读不出来，换一张试试")}n();const o=u("#chatInput",t);o&&V.length&&(o.placeholder="加一句话说明，或者直接发送让我看图")};u("#chatPlus",t)?.addEventListener("click",()=>{le(`<div class="sheet__head"><div class="sheet__title">想让我做什么</div></div>
       <div class="sheet__body">
         <div class="sheet__list">
           <button class="sheet__opt" data-opt="photo">${f("camera",22)}<span><b>拍照</b><i>拍下这盘菜，我来估热量</i></span></button>
           <button class="sheet__opt" data-opt="album">${f("file",22)}<span><b>从相册选</b><i>一次最多 ${qt} 张</i></span></button>
           <button class="sheet__opt" data-opt="ask">${f("chat",22)}<span><b>直接提问</b><i>预算、外卖、平台期都能问</i></span></button>
           <button class="sheet__opt" data-opt="record">${f("drumstick",22)}<span><b>记一餐</b><i>手动记录，顺手算好热量</i></span></button>
         </div>
       </div>`,c=>{I("[data-opt]",c).forEach(l=>l.addEventListener("click",()=>{const r=l.dataset.opt;U(),r==="photo"?u("#pickCam",t)?.click():r==="album"?u("#pickAlbum",t)?.click():r==="ask"?setTimeout(()=>u("#chatInput",t)?.focus(),120):r==="record"&&$.openRecord()}))})}),u("#pickCam",t)?.addEventListener("change",c=>{const l=c.target;i(l.files),l.value=""}),u("#pickAlbum",t)?.addEventListener("change",c=>{const l=c.target;i(l.files),l.value=""}),n(),u("#clearChat",t)?.addEventListener("click",()=>{_t({title:"开启新会话？",body:"当前对话会清空，历史记录不受影响。",actions:[{label:"取消",value:"cancel"},{label:"新会话",value:"ok",primary:!0}]}).then(c=>{c.value==="ok"&&(qa(),V=[],$.render(),D("已开启新会话"))})})}let At="清淡",kt=2,ie=!1,$t=[1],Le="";function Ea(){const e=x().plan;e&&((e.flavor==="清淡"||e.flavor==="微辣"||e.flavor==="不忌辣")&&(At=e.flavor),(e.tier===1||e.tier===2||e.tier===3)&&(kt=e.tier),Le!==e.id&&(Le=e.id,$t=[e.days.find(s=>s.date===w())?.day||1]))}function jn(){ie||Ea();const t=x(),e=t.profile;if(!e)return`<div class="page page-enter"><div class="empty" style="margin-top:60px">
      <img class="empty__mascot mascot" src="./assets/mascot-plate.webp" alt="">
      <div class="empty__title">还没有档案</div>
      <div class="empty__desc">建档之后，计划会按你的预算和体质来排。</div>
    </div></div>`;const a=it(e),s=t.plan;if(ie)return`<div class="page page-enter">
      <div class="hdr"><div class="hdr__title">7 日食养计划</div></div>
      <div class="empty">
        <img class="empty__mascot mascot mascot--float" src="./assets/mascot-think.webp" alt="">
        <div class="empty__title">正在按你的预算排菜</div>
        <div class="empty__desc">每天三餐控制在 ${a.budget} kcal 上下，先按「${At} · ${kt===1?"10 元":kt===2?"30 元":"50 元"}档」排。</div>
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
            ${["清淡","微辣","不忌辣"].map(d=>`<div class="seg__item ${At===d?"seg__item--on":""}" data-flavor="${d}">${d}</div>`).join("")}
          </div>
        </div>
        <div class="card">
          <div class="h3" style="margin-bottom:10px">每餐预算档位</div>
          <div class="seg">
            ${[{v:1,label:"10 元"},{v:2,label:"30 元"},{v:3,label:"50 元"}].map(d=>`<div class="seg__item ${kt===d.v?"seg__item--on":""}" data-tier="${d.v}">${d.label}</div>`).join("")}
          </div>
          <div class="tiny" style="margin-top:8px">档位只影响食材选择，不影响热量目标。</div>
        </div>
        <div class="card card--soft">
          <div class="hrow"><span class="tiny">忌口</span><span class="spacer"></span><span class="tiny">${e.allergens.length?e.allergens.join("、"):"无"}</span></div>
          <div class="tiny" style="margin-top:6px">体质倾向：${e.constitution||"未测评"}${e.constitutionTags?.length>1?`（${e.constitutionTags.join(" / ")}）`:""}</div>
        </div>
        <button class="btn btn--primary btn--block" id="genPlan" style="height:48px">${f("sparkles",18)} 生成 7 天计划</button>
        <div class="tiny center">计划是食养参考，不替代医嘱</div>
      </div>
    </div>`;const n=cs(s),i=t.planRegen.date===w()?t.planRegen.count:0,c=w(),l=s.days[s.days.length-1]?.date||"",r=!!l&&l<c;s.days[0]?.date&&s.days[0].date<=c;const o=(e.allergens||[]).filter(d=>s.days.some(m=>m.meals.some(b=>b.items.some(p=>Dt(p.name,[d])))));return`<div class="page page-enter">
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

    ${r?`<div style="padding:12px 16px 0">
            <div class="card card--soft" style="display:flex;gap:10px;align-items:center;border-left:3px solid var(--c-yellow)">
              <div style="flex:1">
                <div class="h3" style="font-size:13px">这一期在 ${l.slice(5)} 结束了</div>
                <div class="tiny" style="margin-top:3px">按同样的偏好排新一期，从今天开始算 7 天</div>
              </div>
              <button class="btn btn--sm btn--line" id="renewPlan">排新一期</button>
            </div>
          </div>`:""}

    ${o.length?`<div style="padding:12px 16px 0">
            <div class="card card--soft" style="display:flex;gap:10px;align-items:center;border-left:3px solid var(--c-red)">
              <div style="flex:1">
                <div class="h3" style="font-size:13px">计划里含当前忌口：${L(o.join("、"))}</div>
                <div class="tiny" style="margin-top:3px">你在更新档案后新增了忌口，建议按新忌口重排 7 天计划，已记录的热量不会丢</div>
              </div>
              <button class="btn btn--sm btn--line" id="regenAllergen">重排计划</button>
            </div>
          </div>`:""}

    <div class="stack" style="padding:12px 16px 0">
      ${s.days.map(d=>{const m=$t.includes(d.day),b=Math.abs(d.total-a.budget)/a.budget<=.1;return`<div class="plan-day">
            <div class="plan-day__head" data-day="${d.day}">
              <div style="flex:1">
                <div class="plan-day__no">Day ${d.day} <span class="tiny" style="font-weight:400">${d.date===c?"今天":d.date.slice(5)}</span></div>
                <div class="plan-day__kcal mono">合计 ${d.total} kcal · 目标 ${a.budget}</div>
              </div>
              ${b?'<span class="tag">±10% 内</span>':`<span class="tag" style="background:rgba(255,138,101,.14);color:#b8562f">${d.total>a.budget?"偏高":"偏低"}</span>`}
              <span style="color:var(--c-text-2);display:flex">${f(m?"up":"down",18)}</span>
            </div>
            ${m?`<div class="plan-day__body">
                    ${d.meals.map(p=>`<div class="plan-meal">
                          <div class="plan-meal__head">
                            ${f(ft.find(v=>v.key===p.meal)?.icon||"sun",14)}
                            <span class="plan-meal__title">${ft.find(v=>v.key===p.meal)?.label||"餐"}</span>
                            <span class="spacer"></span>
                            <span class="tiny mono">${p.kcal} kcal</span>
                            <span class="check ${p.items.every(v=>v.done)?"check--on":""}" data-check="${d.day}-${p.meal}">${f("check",12)}</span>
                          </div>
                          ${p.items.map(v=>`<div class="plan-item">
                                <span style="flex:1">${L(v.name)}</span>
                                <span class="tiny">${L(v.portion)}</span>
                                <span class="mono tiny" style="color:var(--c-text);font-weight:700">${v.kcal}</span>
                              </div>`).join("")}
                        </div>`).join("")}
                  </div>`:""}
          </div>`}).join("")}

      <div class="card">
        <div class="card__head"><div class="h3">采购清单</div><span class="tiny">${s.shopping.reduce((d,m)=>d+m.items.length,0)} 项</span></div>
        ${s.shopping.map(d=>`<div style="margin-bottom:10px">
              <div class="tiny" style="font-weight:700;margin-bottom:4px">${d.cat}</div>
              <div style="display:flex;flex-wrap:wrap;gap:8px">
                ${d.items.map(m=>`<span class="chip ${m.done?"chip--on":""}" data-shop="${L(d.cat)}|${L(m.name)}" style="height:32px;font-size:12px;padding:0 10px">${L(m.name)} · ${L(m.qty)}</span>`).join("")}
              </div>
            </div>`).join("")}
        <button class="btn btn--ghost btn--block btn--sm" id="copyShop" style="margin-top:4px">${f("file",14)} 复制清单文本</button>
      </div>

      <div class="hrow" style="gap:8px">
        <button class="btn btn--ghost" id="regen" style="flex:1" ${i>=3?"disabled":""}>${f("refresh",16)} 换一版（今日 ${i}/3）</button>
        <button class="btn btn--line" id="resetPlan" style="flex:1">重新设置偏好</button>
      </div>
      <div class="tiny center" style="margin-bottom:8px">计划是食养参考，不替代医嘱</div>
    </div>
  </div>`}function Dn(t){Ea(),I("[data-flavor]",t).forEach(e=>e.addEventListener("click",()=>{At=e.dataset.flavor,$.render()})),I("[data-tier]",t).forEach(e=>e.addEventListener("click",()=>{kt=Number(e.dataset.tier),$.render()})),u("#genPlan",t)?.addEventListener("click",()=>Zt(0)),u("#regen",t)?.addEventListener("click",()=>Zt(1)),u("#renewPlan",t)?.addEventListener("click",()=>{const e=x().plan;e&&(At=e.flavor||"清淡",kt=e.tier||2),Zt(0)}),u("#regenAllergen",t)?.addEventListener("click",()=>Zt(0)),u("#resetPlan",t)?.addEventListener("click",()=>{T({plan:null}),$.render()}),I("[data-day]",t).forEach(e=>e.addEventListener("click",()=>{const a=Number(e.dataset.day);$t=$t.includes(a)?$t.filter(s=>s!==a):[...$t,a],$.render()})),I("[data-check]",t).forEach(e=>e.addEventListener("click",a=>{a.stopPropagation();const s=e.dataset.check||"",[n,i]=s.split("-"),c=x();if(!c.plan)return;const l=JSON.parse(JSON.stringify(c.plan)),r=l.days.find(m=>String(m.day)===n),o=r?.meals.find(m=>m.meal===i);if(!r||!o)return;const d=!o.items.every(m=>m.done);o.items.forEach(m=>m.done=d),T({plan:l}),Re(l,r.date,o.meal,d),$.render(),d&&D(r.date===w()?"这一餐打卡完成，已计入今日记录":"这一餐打卡完成")})),I("[data-shop]",t).forEach(e=>e.addEventListener("click",()=>{const[a,s]=(e.dataset.shop||"").split("|"),n=x();if(!n.plan)return;const i=JSON.parse(JSON.stringify(n.plan)),l=i.shopping.find(r=>r.cat===a)?.items.find(r=>r.name===s);l&&(l.done=!l.done,T({plan:i}),$.render())})),u("#copyShop",t)?.addEventListener("click",()=>{const e=x().plan;if(!e)return;const a=`食养记 · 采购清单
`+e.shopping.map(s=>`【${s.cat}】
`+s.items.map(n=>`· ${n.name} ${n.qty}`).join(`
`)).join(`
`);navigator.clipboard?.writeText(a).then(()=>D("采购清单已复制"),()=>D("复制失败，长按手动选择吧"))})}function Zt(t){const e=x();if(e.profile){if(t){const a=e.planRegen.date===w()?e.planRegen.count:0;if(a>=3){D("今天的换一版次数用完了，明天再来");return}T({planRegen:{date:w(),count:a+1}})}ie=!0,$.render(),setTimeout(()=>{const a=x().profile;if(!a)return;const s=oe(a,{flavor:At,tier:kt,allergens:a.allergens});ie=!1,Le=s.id,$t=[s.days.find(i=>i.date===w())?.day||1],T({plan:s}),$.render(),D("计划已生成，可以一条条打卡")},900)}}function Tn(){const t=x(),e=t.profile;if(!e)return`<div class="page page-enter"><div class="empty" style="margin-top:60px">
      <img class="empty__mascot mascot" src="./assets/mascot-hero.webp" alt="">
      <div class="empty__title">还没有档案</div>
      <div class="empty__desc">建档后就能看到体重趋势与目标线。</div>
    </div></div>`;const a=it(e),s=[...t.weights].sort((h,q)=>(h.date+h.time).localeCompare(q.date+q.time)),i=s.filter(h=>h.time==="morning").filter(h=>h.date>=w(new Date(Date.now()-29*864e5))),c=s[s.length-1],l=s[s.length-2],r=c&&l?+(c.value-l.value).toFixed(1):0,d=+((c?.value??e.weight)-e.targetWeight).toFixed(1),m=ma(t.records),b=re(t.weights),p=["日","一","二","三","四","五","六"],v=[...Array(7)].map((h,q)=>{const _=new Date;_.setDate(_.getDate()-(6-q));const M=w(_),O=t.records.filter(N=>N.date===M).reduce((N,z)=>N+z.totalKcal,0);return{ds:M,kcal:O,label:p[_.getDay()],isToday:q===6}}),g=Math.max(a.budget,...v.map(h=>h.kcal),1),y=v.reduce((h,q)=>h+q.kcal,0),j=Math.round(y/7),A=v.some(h=>h.kcal>0);return`<div class="page page-enter">
    <div class="hdr">
      <div style="flex:1"><div class="hdr__title">趋势</div><div class="hdr__sub">晨起空腹称重最稳定</div></div>
      <button class="btn btn--sm btn--line" id="openReport">${f("sparkles",14)} 本周报告</button>
      <button class="btn btn--sm btn--line" id="addWeight">${f("plus",14)} 记体重</button>
    </div>

    <div class="stack stagger" style="padding:0 16px">
      <div class="card card--v2">
        <div class="hrow" style="align-items:baseline;gap:8px">
          <span class="big-num mono" id="bigWeight">${c?c.value.toFixed(1):"—"}</span>
          <span class="tiny">kg</span>
          ${c&&l?`<span class="badge ${r>0?"":"badge--ok"}">${r>0?"+":""}${r} kg</span>`:""}
          <span class="spacer"></span>
          <span class="tiny">目标 ${e.targetWeight}kg</span>
        </div>
        <div class="tiny" style="margin-top:8px">${d>0?`距离目标还有 ${d} kg`:"已到达目标体重，接下来是维持"}${c?` · 最近记录 ${c.date.slice(5)}`:""}</div>
      </div>

      <div class="card">
        <div class="card__head"><div class="h3">体重曲线</div><span class="tiny">最近 30 天</span></div>
        ${i.length>=2?On(i,e.targetWeight):An()}
        <div class="hrow" style="gap:14px;margin-top:10px">
          <span class="tiny"><span style="display:inline-block;width:14px;height:2px;background:var(--c-primary);vertical-align:middle"></span> 晨起体重</span>
          <span class="tiny"><span style="display:inline-block;width:14px;height:2px;background:var(--c-wood);vertical-align:middle"></span> 目标线</span>
        </div>
      </div>

      <div class="card">
        <div class="card__head"><div class="h3">最近 7 天摄入</div><span class="tiny">预算 ${a.budget} kcal / 天</span></div>
        ${A?`<div class="bars">
          <div class="bars__line" style="bottom:${Math.round(18+a.budget/g*82)}px"></div>
          ${v.map(h=>`<div class="bars__col">
                <div class="bars__track">
                  <div class="bars__bar ${h.kcal>a.budget*1.05?"bars__bar--over":""} ${h.isToday?"bars__bar--today":""}" style="height:${h.kcal?Math.max(3,h.kcal/g*100):0}%"></div>
                </div>
                <div class="bars__lb ${h.isToday?"bars__lb--today":""}">${h.label}</div>
              </div>`).join("")}
        </div>`:`<div class="empty" style="padding:18px 6px 14px">
                <img class="empty__mascot mascot" src="./assets/mascot-think.webp" alt="" style="width:60px;height:60px">
                <div class="empty__title">这 7 天还没有记录</div>
                <div class="empty__desc">记一餐就能看到每天的热量分布。</div>
                <button class="btn btn--primary btn--sm" id="emptyRecord" style="margin-top:4px">记一餐</button>
              </div>`}
        <div class="hrow" style="margin-top:10px">
          <span class="tiny">7 天平均 <b class="mono" style="color:var(--c-text)">${j}</b> kcal</span>
          <span class="spacer"></span>
          <span class="tiny">${j>a.budget?"整体略高于预算":"整体在预算内"}</span>
        </div>
      </div>

      <div class="card">
        <div class="card__head"><div class="h3">本周记录坚持率</div><span class="mono" style="font-weight:700;color:var(--c-primary-deep)">${m.rate}%</span></div>
        <div class="days">
          ${m.list.map(h=>`<div class="days__cell ${h.on?"days__cell--on":""}">
                <span>${["一","二","三","四","五","六","日"][new Date(h.date).getDay()===0?6:new Date(h.date).getDay()-1]}</span>
                <span style="font-size:13px">${h.on?"✓":"·"}</span>
              </div>`).join("")}
        </div>
        <div class="tiny" style="margin-top:8px">记录天数 ${m.list.filter(h=>h.on).length}/7，只要每天记一次就算坚持。</div>
      </div>

      ${b?`<div class="card" style="border-left:3px solid var(--c-yellow)">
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
  </div>`}function An(){return`<div class="empty" style="padding:22px 8px">
    <img class="empty__mascot mascot" src="./assets/mascot-think.webp" alt="" style="width:66px;height:66px">
    <div class="empty__title">数据还不够画曲线</div>
    <div class="empty__desc">至少记两次晨起体重，曲线就会出来。</div>
    <button class="btn btn--primary btn--sm" id="addWeight2" style="margin-top:4px">记一次体重</button>
  </div>`}function On(t,e){const r=t.map(h=>h.value).concat([e]);let o=Math.min(...r),d=Math.max(...r);const m=Math.max(1.5,d-o);o-=m*.15,d+=m*.15;const b=h=>8+h*280/Math.max(1,t.length-1),p=h=>14+(d-h)/(d-o)*118,v=t.map((h,q)=>`${q===0?"M":"L"}${b(q).toFixed(1)},${p(h.value).toFixed(1)}`).join(" "),g=p(e),y=t[t.length-1],j=b(t.length-1),A=p(y.value);return`<svg class="trend-svg" viewBox="0 0 322 150" preserveAspectRatio="xMidYMid meet">
    <line x1="8" y1="${g}" x2="294" y2="${g}" stroke="var(--c-wood)" stroke-width="1.2" stroke-dasharray="4 4" opacity=".7"/>
    <path d="${v}" fill="none" stroke="var(--c-primary)" stroke-width="2.4" stroke-linecap="round"
      style="stroke-dasharray:1200;stroke-dashoffset:1200;animation:draw-path 1.4s cubic-bezier(.22,.8,.3,1) forwards"/>
    <circle cx="${j}" cy="${A}" r="4.5" fill="var(--c-primary)" stroke="#fff" stroke-width="2"/>
    <text x="${j-6}" y="${A-10}" text-anchor="end" font-size="10" fill="var(--c-text)" style="font-family:var(--font-num)">${y.value.toFixed(1)}</text>
    <text x="296" y="${g+3}" font-size="9" fill="var(--c-wood)" style="font-family:var(--font-num)">${e}</text>
  </svg>`}function In(t){u("#addWeight",t)?.addEventListener("click",ia),u("#addWeight2",t)?.addEventListener("click",ia),u("#emptyRecord",t)?.addEventListener("click",()=>$.openRecord()),u("#openReport",t)?.addEventListener("click",()=>{Z(()=>import("./report-evg8zpsC.js"),__vite__mapDeps([0,1]),import.meta.url).then(e=>e.openReport())}),u("#askPlateau",t)?.addEventListener("click",()=>{$.goTab("chat"),setTimeout(()=>{const e=u("#chatInput");e&&(e.value="平台期怎么办？",e.focus())},220)})}function ia(){const t=x().profile;t&&le(`<div class="sheet__head"><div class="h2">记录体重</div><div class="spacer"></div>
      <button class="btn btn--icon btn--ghost" data-close>${f("close",18)}</button></div>
    <div class="sheet__body">
      <div class="stack">
        <div class="card">
          <div class="field__label" style="margin-bottom:8px">体重（kg）</div>
          <input class="input mono" id="wVal" inputmode="decimal" value="${(x().weights.slice().sort((e,a)=>(e.date+e.time).localeCompare(a.date+a.time)).pop()?.value??t.weight).toFixed(1)}" style="font-size:24px;text-align:center">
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
    </div>`,e=>{let a="morning";u("[data-close]")?.addEventListener("click",U),I("[data-time]",e).forEach(s=>s.addEventListener("click",()=>{a=s.dataset.time,I("[data-time]",e).forEach(n=>n.classList.remove("seg__item--on")),s.classList.add("seg__item--on")})),u("#saveWeight",e)?.addEventListener("click",()=>{const s=Number(u("#wVal",e)?.value||0);if(!s||s<30||s>250){D("体重填 30-250kg 之间");return}const n=x(),i=w(),c=n.weights.find(m=>m.date===i&&m.time===a),l=c?n.weights.map(m=>m.id===c.id?{...m,value:s}:m):[...n.weights,{id:st("w"),date:i,value:s,time:a,createdAt:new Date().toISOString()}],r=n.profile,o=r?Math.abs(s-r.weight):0;U();const d=m=>{const b=x(),p={weights:l};m&&b.profile&&(p.profile={...b.profile,weight:s}),T(p),$.render(),D(m?"体重已更新，预算按新体重重算":"体重已记录")};r&&o>=.8?_t({title:"要按新体重重算预算吗？",body:`新体重 ${s}kg 与档案里的 ${r.weight}kg 相差 ${o.toFixed(1)}kg。重算后 TDEE、每日摄入与营养目标都会更新。`,actions:[{label:"只记体重",value:"only"},{label:"重算预算",value:"recalc",primary:!0}]}).then(m=>d(m.value==="recalc")):d(!1)})})}function Sa(){const t=x(),e=t.profile,a=e?it(e):null,s=t.settings.theme==="dark";return`<div class="page page-enter">
    <div class="hdr"><div class="hdr__title">我的</div><div class="spacer"></div>
      <button class="btn btn--icon btn--ghost" id="themeBtn">${f(s?"sun":"moon",18)}</button>
    </div>

    <div class="stack stagger" style="padding:0 16px">
      <div class="ip-card">
        <img src="./assets/mascot-hero.webp" class="mascot mascot--float" width="64" height="64" alt="" style="object-fit:contain">
        <div style="flex:1;min-width:0">
          <div class="h2">${t.account?.phone?Nn(t.account.phone):t.account?.email||"演示账号"}</div>
          <div class="tiny" style="margin-top:4px">${e?`${e.sex==="female"?"女":"男"} · ${Ft(e)}岁 · ${e.height}cm · ${e.weight}kg`:"未建档"}</div>
          <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">
            ${e?`<span class="badge badge--ok">${e.constitution||"未测评"}</span>`:""}
            ${a?`<span class="badge">预算 ${a.budget} kcal</span>`:""}
          </div>
        </div>
      </div>

      <div class="lgroup">
        <div class="lrow" data-go="profile">
          <div class="lrow__dot">${f("user",18)}</div>
          <div class="lrow__main"><div class="lrow__title">身体档案</div>
            <div class="lrow__desc">${e?`${e.sex==="female"?"女":"男"} ${Ft(e)}岁 ${e.height}cm ${e.weight}kg · ${Oe.find(n=>n.value===e.activity)?.label||""}活动量`:"去建档"}</div>
          </div>
          <span style="color:var(--c-text-2)">${f("back",16)}</span>
        </div>
        <div class="lrow" data-go="goal">
          <div class="lrow__dot">${f("plan",18)}</div>
          <div class="lrow__main"><div class="lrow__title">目标与周期</div>
            <div class="lrow__desc">${e?`目标 ${e.targetWeight}kg · ${e.targetWeeks||16} 周 · 预算 ${a?a.budget:0} kcal`:"去建档"}</div>
          </div>
          <span style="color:var(--c-text-2)">${f("back",16)}</span>
        </div>
        <div class="lrow" data-go="quiz">
          <div class="lrow__dot">${f("leaf",18)}</div>
          <div class="lrow__main"><div class="lrow__title">体质测评</div>
            <div class="lrow__desc">${t.quiz?`上次结果：${t.quiz.tags.join(" · ")}`:"10 题，约 1 分钟"}</div>
          </div>
          <span style="color:var(--c-text-2)">${f("back",16)}</span>
        </div>
        <div class="lrow" data-go="allergy">
          <div class="lrow__dot">${f("alert",18)}</div>
          <div class="lrow__main"><div class="lrow__title">忌口与过敏</div>
            <div class="lrow__desc">${e?.allergens.length?e.allergens.join("、"):"未设置"}</div>
          </div>
          <span style="color:var(--c-text-2)">${f("back",16)}</span>
        </div>
        <div class="lrow" data-go="restart">
          <div class="lrow__dot">${f("refresh",18)}</div>
          <div class="lrow__main"><div class="lrow__title">重新填写个人档案</div>
            <div class="lrow__desc">从头再填一遍：性别年龄、身高体重、活动量、目标、忌口</div></div>
          <span style="color:var(--c-text-2)">${f("back",16)}</span>
        </div>
      </div>

      <div class="lgroup">
        <div class="lrow" data-go="export">
          <div class="lrow__dot">${f("download",18)}</div>
          <div class="lrow__main"><div class="lrow__title">导出我的数据</div><div class="lrow__desc">饮食、体重、测评、计划，打包成 JSON</div></div>
          <span style="color:var(--c-text-2)">${f("back",16)}</span>
        </div>
        <div class="lrow" data-go="clear">
          <div class="lrow__dot">${f("trash",18)}</div>
          <div class="lrow__main"><div class="lrow__title">清除我的记录</div><div class="lrow__desc">保留账号与档案，只清空记录类数据</div></div>
          <span style="color:var(--c-text-2)">${f("back",16)}</span>
        </div>
        <div class="lrow" data-go="seed">
          <div class="lrow__dot">${f("sparkles",18)}</div>
          <div class="lrow__main"><div class="lrow__title">重置为演示数据（7 天）</div><div class="lrow__desc">覆盖现有记录，回到演示状态；档案与设置保留</div></div>
          <span style="color:var(--c-text-2)">${f("back",16)}</span>
        </div>
        <div class="lrow" data-go="delete">
          <div class="lrow__dot" style="color:var(--c-red)">${f("alert",18)}</div>
          <div class="lrow__main"><div class="lrow__title" style="color:var(--c-red)">注销账号</div><div class="lrow__desc">彻底删除全部数据，不可恢复</div></div>
          <span style="color:var(--c-text-2)">${f("back",16)}</span>
        </div>
      </div>

      <div class="lgroup">
        <div class="lrow" data-go="terms">
          <div class="lrow__dot">${f("file",18)}</div>
          <div class="lrow__main"><div class="lrow__title">用户协议</div></div>
          <span style="color:var(--c-text-2)">${f("back",16)}</span>
        </div>
        <div class="lrow" data-go="privacy">
          <div class="lrow__dot">${f("shield",18)}</div>
          <div class="lrow__main"><div class="lrow__title">隐私政策</div><div class="lrow__desc">含健康数据处理说明</div></div>
          <span style="color:var(--c-text-2)">${f("back",16)}</span>
        </div>
        <div class="lrow" data-go="help">
          <div class="lrow__dot">${f("help",18)}</div>
          <div class="lrow__main"><div class="lrow__title">帮助与反馈</div><div class="lrow__desc">估算不准、使用问题都可以提交</div></div>
          <span style="color:var(--c-text-2)">${f("back",16)}</span>
        </div>
        <div class="lrow" data-go="server">
          <div class="lrow__dot">${f("refresh",18)}</div>
          <div class="lrow__main"><div class="lrow__title">在线服务地址</div><div class="lrow__desc">${t.settings.apiBase?L(t.settings.apiBase):"默认（当前网站）"}</div></div>
          <span style="color:var(--c-text-2)">${f("back",16)}</span>
        </div>
        <div class="lrow" data-go="status">
          <div class="lrow__dot">${f("shield",18)}</div>
          <div class="lrow__main"><div class="lrow__title">运行状态自检</div><div class="lrow__desc">服务、AI 管家、公网访问三项检查</div></div>
          <span style="color:var(--c-text-2)">${f("back",16)}</span>
        </div>
      </div>

      <div class="disclaimer">
        养生参考，非医疗诊断；本 App 不提供医疗建议。孕产期、未成年及患有疾病者请咨询医生。
      </div>

      <div class="tiny center" style="margin:6px 0 10px;line-height:1.8">
        食养记 v0.7.1 · 协议版本 2026.11<br>
        ${t.settings.configured?'<span class="dot-live"></span>管家在线':"离线模式 · 内置营养库可用"}
      </div>
    </div>
  </div>`}function Nn(t){return t.length>=7?`${t.slice(0,3)}****${t.slice(-4)}`:t}function La(t){u("#themeBtn",t)?.addEventListener("click",()=>{const e=x(),a=e.settings.theme==="dark"?"light":"dark";T({settings:{...e.settings,theme:a}}),document.documentElement.dataset.theme=a,$.render()}),I("[data-go]",t).forEach(e=>e.addEventListener("click",()=>{const a=e.dataset.go;a==="profile"?(Wt(!1,{from:1,edit:!0}),$.render()):a==="goal"?(Wt(!1,{from:4,edit:!0}),$.render()):a==="allergy"?(Wt(!1,{from:5,edit:!0}),$.render()):a==="restart"?Rn():a==="quiz"?Ut():a==="terms"?se(Ae,"用户协议"):a==="privacy"?se(Te,"隐私政策"):a==="export"?qn():a==="seed"?Cn():a==="clear"?Hn():a==="delete"?Wn():a==="help"?Fn():a==="server"?zn():a==="status"&&window.open("./status.html","_blank")}))}function zn(){x().settings.apiBase,_t({title:"在线服务地址",body:'<div style="font-size:12.5px;line-height:1.8;color:var(--c-text-2)">默认使用当前网站自带的在线服务，一般不需要修改。<br>只有在你自建中转服务、或手机端连到独立服务地址时才需要填写；留空表示使用当前网站地址。</div>',input:{placeholder:"https://your-service.example.com",hint:"需支持 /api/config、/api/chat、/api/estimate 接口"},actions:[{label:"取消",value:"cancel"},{label:"保存",value:"ok",primary:!0}]}).then(async t=>{if(t.value!=="ok")return;const e=t.inputValue.trim().replace(/\/+$/,""),a=x();T({settings:{...a.settings,apiBase:e}});const s=await ba(),n=x();T({settings:{...n.settings,configured:s.configured,assistantName:s.assistantName||n.settings.assistantName}}),D(e?s.configured?"已连接，管家在线":"地址已保存，但还没连上":"已恢复默认地址"),$.render()})}function Rn(){_t({title:"重新填写个人档案",body:'<div style="font-size:12.5px;line-height:1.8;color:var(--c-text-2)">会从第一步开始重新填：性别与年龄、身高体重、活动量、目标与周期、忌口。<br>饮食记录、体重记录和测评结果都会保留；预算会按新档案重新计算。</div>',actions:[{label:"取消",value:"cancel"},{label:"开始重填",value:"ok",primary:!0}]}).then(t=>{t.value==="ok"&&(Wt(!0,{edit:!0}),$.render())})}function qn(){const t=x(),e={exportedAt:new Date().toISOString(),app:"食养记",version:"0.7.1",consent:t.consent,profile:t.profile,records:t.records,weights:t.weights,quiz:t.quiz,plan:t.plan,chat:{messages:t.chat.msgs}},a=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),s=URL.createObjectURL(a),n=document.createElement("a");n.href=s,n.download=`shiyangji-data-${w()}.json`,n.click(),setTimeout(()=>URL.revokeObjectURL(s),2e3),D("已导出 JSON，含全部记录与测评")}function ja(){x().profile||T({consent:{legal:!0,health:!0,at:new Date().toISOString(),version:"2026.11"},profile:{sex:"female",birthYear:1996,height:162,weight:62,activity:1.375,goal:"lose",targetWeight:56,targetWeeks:16,allergens:["香菜"],constitution:"平和",constitutionTags:["平和"]}});const e=x().profile;e&&!x().plan&&T({plan:oe(e,{flavor:"清淡",tier:2,allergens:e.allergens})}),Pn(!0)}const ca=[[{meal:"breakfast",name:"燕麦牛奶粥 + 水煮蛋",kcal:238,p:14,f:7,c:30,portion:"1 碗 + 1 个"},{meal:"lunch",name:"番茄牛腩 + 米饭 + 上汤娃娃菜",kcal:612,p:32,f:18,c:72,portion:"1 份"},{meal:"dinner",name:"香煎鸡胸 + 杂粮饭 + 清炒时蔬",kcal:520,p:42,f:14,c:48,portion:"1 份"},{meal:"snack",name:"希腊酸奶",kcal:90,p:9,f:3,c:6,portion:"150g"}],[{meal:"breakfast",name:"全麦吐司 + 无糖豆浆",kcal:210,p:11,f:4,c:32,portion:"2 片 + 250ml"},{meal:"lunch",name:"香菇滑鸡饭 + 西兰花",kcal:580,p:30,f:16,c:70,portion:"1 份"},{meal:"dinner",name:"清蒸鲈鱼 + 小米粥 + 木耳菜",kcal:540,p:38,f:15,c:52,portion:"1 份"}],[{meal:"breakfast",name:"鸡蛋蔬菜饼 + 牛奶",kcal:260,p:16,f:10,c:28,portion:"1 份"},{meal:"lunch",name:"虾仁滑蛋 + 糙米饭 + 菜心",kcal:640,p:36,f:19,c:74,portion:"1 份"},{meal:"dinner",name:"鸡丝荞麦面 + 凉拌黄瓜",kcal:560,p:34,f:13,c:66,portion:"1 碗"},{meal:"snack",name:"小番茄",kcal:80,p:1,f:0,c:18,portion:"1 盒 200g"}],[{meal:"breakfast",name:"杂粮粥 + 卤蛋",kcal:230,p:12,f:6,c:34,portion:"1 碗 + 1 个"},{meal:"lunch",name:"青椒牛肉 + 米饭 + 冬瓜汤",kcal:590,p:33,f:17,c:68,portion:"1 份"},{meal:"dinner",name:"豆腐煲 + 山药 + 青菜",kcal:500,p:26,f:16,c:48,portion:"1 份"},{meal:"snack",name:"坚果一小把",kcal:120,p:3,f:10,c:5,portion:"15g"}],[{meal:"breakfast",name:"牛油果鸡蛋吐司",kcal:250,p:12,f:12,c:24,portion:"1 份"},{meal:"lunch",name:"照烧鸡腿饭 + 西兰花",kcal:620,p:34,f:20,c:70,portion:"1 份"},{meal:"dinner",name:"番茄鱼片汤 + 杂粮饭",kcal:530,p:36,f:12,c:58,portion:"1 份"},{meal:"snack",name:"无糖酸奶",kcal:90,p:9,f:3,c:6,portion:"150g"}],[{meal:"breakfast",name:"小米粥 + 水煮蛋 + 凉拌菠菜",kcal:220,p:13,f:6,c:28,portion:"1 份"},{meal:"lunch",name:"咖喱鸡肉饭 + 生菜",kcal:560,p:30,f:16,c:68,portion:"1 份"},{meal:"dinner",name:"清炒虾仁 + 荞麦面 + 时蔬",kcal:480,p:34,f:10,c:56,portion:"1 份"},{meal:"snack",name:"苹果",kcal:100,p:0,f:0,c:26,portion:"1 个 200g"}]];function Pn(t=!1){const e=x(),a=new Date,s=r=>String(r).padStart(2,"0"),n=r=>`${r.getFullYear()}-${s(r.getMonth()+1)}-${s(r.getDate())}`,i=[],c=[],l=[62.4,62.2,62,61.9,61.7,61.5,61.4];for(let r=6;r>=(t?0:1);r--){const o=new Date(a);o.setDate(a.getDate()-r);const d=n(o);e.weights.some(p=>p.date===d)||i.push({id:st(),date:d,value:l[6-r],time:"morning",createdAt:o.toISOString()});const m=ca[(6-r)%ca.length],b=r===0?m.slice(0,2):m;if(!e.records.some(p=>p.date===d))for(const p of b){const v=[{name:p.name,kcal:p.kcal,kcalLow:Math.round(p.kcal*.84),kcalHigh:Math.round(p.kcal*1.16),protein:p.p,fat:p.f,carb:p.c,portion:p.portion,confidence:.86}];c.push({id:st(),date:d,meal:p.meal,source:"text",name:p.name,items:v,totalKcal:p.kcal,protein:p.p,fat:p.f,carb:p.c,createdAt:o.toISOString(),editableUntil:o.toISOString(),userConfirmed:!0})}}T({weights:[...e.weights,...i],records:[...e.records,...c]}),t||D(`已补入 ${i.length} 条体重、${c.length} 条记录（演示数据）`),$.render()}function Cn(){De("重置为演示数据","会用 7 天演示数据覆盖当前的饮食记录与体重记录，档案、忌口与设置保留。<br>适合演示前把状态恢复干净。","重置").then(t=>{t&&(T({records:[],weights:[]}),ja(),D("已重置为演示数据"))})}function Hn(){De("清除我的记录","会清空饮食记录、体重记录、测评结果、对话与计划；账号与身体档案会保留。<br>此操作不可撤销。","清除").then(t=>{t&&(T({records:[],weights:[],quiz:null,plan:null,chat:{date:w(),conversationId:"",msgs:[]}}),$.render(),D("记录已清空，档案还在"))})}function Wn(){De("注销账号","将<b>彻底删除</b>以下数据：账号、身体档案、全部饮食与体重记录、测评结果、对话与计划，以及同意记录之外的所有数据。<br>删除后不可恢复，也无法找回。","注销").then(t=>{if(!t){D("已取消");return}const e=document.createElement("div");e.style.cssText="position:absolute;inset:0;z-index:56;background:var(--c-bg);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px",e.innerHTML=`
      <img src="./assets/mascot-think.webp" class="mascot" width="86" height="86" alt="" style="object-fit:contain">
      <div class="h3">正在删除全部数据…</div>
      <div class="tiny">删除完成后会回到登录页</div>`,document.querySelector(".phone")?.append(e),setTimeout(()=>{Ia(),document.documentElement.dataset.theme="light",e.remove(),$.render(),D("账号已注销，数据已删除")},1600)})}function Fn(){_t({title:"帮助与反馈",body:`<div style="font-size:12.5px;line-height:1.8;color:var(--c-text-2)">
      <b>常见问题</b><br>
      · 估算不准：AI 估算有约 20% 误差，确认前可以自己改数字。<br>
      · 记录改不了：超过 24 小时的记录不可修改，可以删掉重记。<br>
      · 不想被记录：在隐私设置里撤回健康数据同意即可。<br><br>
      <b>提交反馈</b><br>把遇到的问题写在下面，会连同设备信息一起记录。</div>`,input:{placeholder:"例如：拍黄瓜的估算偏高了 100 千卡"},actions:[{label:"取消",value:"cancel"},{label:"提交",value:"ok",primary:!0}]}).then(t=>{if(t.value==="ok"){if(!t.inputValue.trim()){D("写两句再提交吧");return}D("已收到，会尽快处理")}})}const Da=Object.freeze(Object.defineProperty({__proto__:null,meHTML:Sa,meMount:La,seedAll:ja},Symbol.toStringTag,{value:"Module"})),Bn=[{key:"home",label:"今日",icon:"home"},{key:"chat",label:"管家",icon:"chat"},{key:"plan",label:"计划",icon:"plan"},{key:"trend",label:"趋势",icon:"trend"},{key:"me",label:"我的",icon:"user"}];function Yn(){const t=u("#app");t&&(u(".phone")||(t.innerHTML='<div class="phone"><div class="stage" style="flex:1;min-height:0;display:flex;flex-direction:column;overflow:hidden"></div></div>'))}function Ot(){const t=x();Yn();const e=u(".stage");if(!e)return;let a="",s=null,n=!1;if(t.stage==="auth")a=Wa(),s=Fa;else if(ua())a=ga(),s=va;else if(!t.profile)a=Ze(),s=ta,n=!0;else switch(n=!0,t.tab){case"chat":a=Sn(),s=Ln;break;case"plan":a=jn(),s=Dn;break;case"trend":a=Tn(),s=In;break;case"me":a=Sa(),s=La;break;default:a=Ze(),s=ta}e.innerHTML=a,s&&s(e),Jn(n,t.tab)}function Jn(t,e){const a=u(".phone");if(!a)return;let s=u(".tabbar",a);if(!t){s?.remove();return}s||(s=document.createElement("div"),s.className="tabbar",a.append(s));const n=Bn.map(c=>`<div class="tabbar__item ${c.key===e?"tabbar__item--on":""}" data-tab="${c.key}" id="tab-${c.key}">
      <div class="tabbar__icon">${f(c.icon,22)}</div><div>${c.label}</div></div>`),i=`<div class="tabbar__center"><div class="tabbar__fab" id="fabRecord" title="记一餐">${f("plus",24)}</div></div>`;s.innerHTML=n.slice(0,2).join("")+i+n.slice(2).join(""),s.querySelectorAll("[data-tab]").forEach(c=>c.addEventListener("click",()=>{const l=c.dataset.tab;T({tab:l}),Ot()})),u("#fabRecord",s)?.addEventListener("click",()=>Ne())}$.render=Ot;$.goTab=t=>{T({tab:t}),Ot()};$.openRecord=t=>Ne(t);document.documentElement.dataset.theme=x().settings.theme;Ot();const la=new URLSearchParams(location.search);if(la.get("demo")==="1"){const t=la.get("open");Z(()=>Promise.resolve().then(()=>Da),void 0,import.meta.url).then(async e=>{e.seedAll(),T({stage:"main",tab:"home"}),Ot(),t&&(t==="decider"&&(await Z(async()=>{const{openDecider:a}=await import("./decider-CBGg10YF.js");return{openDecider:a}},[],import.meta.url)).openDecider(),t==="report"&&(await Z(async()=>{const{openReport:a}=await import("./report-evg8zpsC.js");return{openReport:a}},__vite__mapDeps([0,1]),import.meta.url)).openReport(),t==="card"&&await(await Z(async()=>{const{openShareCard:a}=await import("./shareCard-DabmAIcP.js");return{openShareCard:a}},[],import.meta.url)).openShareCard())})}setTimeout(()=>{const t=u("#boot");t?.classList.add("boot--out"),setTimeout(()=>t?.remove(),520)},560);ba().then(t=>{if(!t.configured)return;const e=x();T({settings:{...e.settings,configured:!0,assistantName:t.assistantName||e.settings.assistantName}}),Ot()});export{Jt as D,ft as M,it as a,Kt as b,w as c,ce as d,$ as e,Dt as f,x as g,xt as h,f as i,Ie as j,u as q,Vt as r,D as t,st as u};
