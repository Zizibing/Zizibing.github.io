const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./report-OO-K2Mjl.js","./shareCard-DlxAdKZE.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const n of i)if(n.type==="childList")for(const c of n.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function a(i){const n={};return i.integrity&&(n.integrity=i.integrity),i.referrerPolicy&&(n.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?n.credentials="include":i.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function s(i){if(i.ep)return;i.ep=!0;const n=a(i);fetch(i.href,n)}})();const Je="modulepreload",Qe=function(t,e){return new URL(t,e).href},re={},F=function(e,a,s){let i=Promise.resolve();if(a&&a.length>0){const c=document.getElementsByTagName("link"),r=document.querySelector("meta[property=csp-nonce]"),l=r?.nonce||r?.getAttribute("nonce");i=Promise.allSettled(a.map(o=>{if(o=Qe(o,s),o in re)return;re[o]=!0;const p=o.endsWith(".css"),g=p?'[rel="stylesheet"]':"";if(!!s)for(let w=c.length-1;w>=0;w--){const b=c[w];if(b.href===o&&(!p||b.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${o}"]${g}`))return;const m=document.createElement("link");if(m.rel=p?"stylesheet":Je,p||(m.as="script"),m.crossOrigin="",m.href=o,l&&m.setAttribute("nonce",l),document.head.appendChild(m),p)return new Promise((w,b)=>{m.addEventListener("load",w),m.addEventListener("error",()=>b(new Error(`Unable to preload CSS for ${o}`)))})}))}function n(c){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=c,window.dispatchEvent(r),!r.defaultPrevented)throw c}return i.then(c=>{for(const r of c||[])r.status==="rejected"&&n(r.reason);return e().catch(n)})},Zt="syj.state.v1";function O(t=new Date){const e=t.getFullYear(),a=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0");return`${e}-${a}-${s}`}function st(t="id"){return`${t}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}const jt=()=>({stage:"auth",tab:"home",account:null,consent:{legal:!1,health:!1,at:null,version:"2026.11"},profile:null,records:[],weights:[],quiz:null,chat:{date:O(),conversationId:"",msgs:[]},plan:null,planRegen:{date:O(),count:0},settings:{theme:"light",assistantName:"苗苗管家",configured:!1,apiBase:"",tour:null,coachDone:!1}});let I=Ge();function Ge(){try{const t=localStorage.getItem(Zt);if(!t)return jt();const e=JSON.parse(t),a=jt(),s={...a,...e,settings:{...a.settings,...e.settings||{}}};return s.chat.date!==O()&&(s.chat={date:O(),conversationId:"",msgs:[]}),s}catch{return jt()}}function k(){return I}let Wt=null;function G(){Wt&&window.clearTimeout(Wt),Wt=window.setTimeout(()=>{try{localStorage.setItem(Zt,JSON.stringify(I))}catch{}},60)}function T(t){I={...I,...t},G()}function Xe(){I=jt(),localStorage.removeItem(Zt),G()}function Ze(){return I.profile}function ta(t){I.profile=t,G()}function It(t=O()){return I.records.filter(e=>e.date===t)}function Le(t){I.records=[...I.records,t],G()}function ea(t){I.records=I.records.filter(e=>e.id!==t),G()}function aa(t){I.records=I.records.map(e=>e.id===t.id?t:e),G()}function de(t){I.chat.msgs=[...I.chat.msgs,t],G()}function Ft(t,e){I.chat.msgs=I.chat.msgs.map(a=>a.id===t?{...a,...e}:a),G()}function sa(){I.chat={date:O(),conversationId:"",msgs:[]},G()}const M=(t,e="",a="none")=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="${a}" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${t}${e}</svg>`,pe={home:()=>M('<path d="M3.6 11.2 12 3.9l8.4 7.3"/><path d="M5.9 10.2V19a1 1 0 0 0 1 1h3.9v-5.3h2.4V20h3.9a1 1 0 0 0 1-1V10.2"/>'),chat:()=>M('<path d="M4.4 6.1a2 2 0 0 1 2-2h11.2a2 2 0 0 1 2 2v7.4a2 2 0 0 1-2 2H9.6L5 19.1v-3.6H6.4a2 2 0 0 1-2-2z"/>'),plan:()=>M('<path d="M6 5.2h12a1.4 1.4 0 0 1 1.4 1.4v13a1.4 1.4 0 0 1-1.4 1.4H6a1.4 1.4 0 0 1-1.4-1.4V6.6A1.4 1.4 0 0 1 6 5.2z"/><path d="M8.6 3.4h6.8a.8.8 0 0 1 .8.8v2.2H7.8V4.2a.8.8 0 0 1 .8-.8z"/><path d="M8.6 11.4h6.8M8.6 15.2h4.4"/>'),trend:()=>M('<path d="M3.4 17.6 9 11.9l4 3.3 7.6-7.9"/><path d="M15.8 7.3h4.8v4.8"/>'),user:()=>M('<circle cx="12" cy="8.2" r="4"/><path d="M4.6 20.2a7.6 7.6 0 0 1 14.8 0"/>'),plus:()=>M('<path d="M12 5.4v13.2M5.4 12h13.2" stroke-width="2"/>'),camera:()=>M('<path d="M4.4 8.6a1.6 1.6 0 0 1 1.6-1.6h1.9l1.3-2.1h5.6l1.3 2.1h1.9a1.6 1.6 0 0 1 1.6 1.6v9a1.6 1.6 0 0 1-1.6 1.6H6a1.6 1.6 0 0 1-1.6-1.6z"/><circle cx="12" cy="13" r="3.6"/>'),mic:()=>M('<rect x="9.1" y="3.2" width="5.8" height="10.6" rx="2.9"/><path d="M5.4 11.4a6.6 6.6 0 0 0 13.2 0"/><path d="M12 18v3"/>'),search:()=>M('<circle cx="10.8" cy="10.8" r="6.2"/><path d="M15.4 15.4 20.6 20.6"/>'),edit:()=>M('<path d="M4.6 19.4h3.9l9.5-9.5a2.3 2.3 0 0 0-3.3-3.3l-9.5 9.5z"/><path d="M14.1 6.9l3.3 3.3"/>'),trash:()=>M('<path d="M4.8 6.9h14.4"/><path d="M7.4 6.9 8 19.2a1.4 1.4 0 0 0 1.4 1.3h5.2a1.4 1.4 0 0 0 1.4-1.3l.6-12.3"/><path d="M9.4 6.9V4.6a1 1 0 0 1 1-1h3.2a1 1 0 0 1 1 1v2.3"/>'),check:()=>M('<path d="M4.8 12.6 9.4 17.2 19.2 7.4" stroke-width="2"/>'),close:()=>M('<path d="M6.2 6.2 17.8 17.8M17.8 6.2 6.2 17.8" stroke-width="2"/>'),back:()=>M('<path d="M14.6 5.6 8.2 12l6.4 6.4"/>'),down:()=>M('<path d="M5.6 9.4 12 15.8l6.4-6.4"/>'),up:()=>M('<path d="M5.6 15.2 12 8.8l6.4 6.4"/>'),fire:()=>M('<path d="M12 3.2c1 3 4.6 4.8 4.6 8.8a4.6 4.6 0 0 1-9.2 0c0-2.3 1.7-4 2.6-5.6.3 1.2.6 2.1 1.9 3.6z"/>'),drumstick:()=>M('<circle cx="8.4" cy="15.6" r="4.2"/><path d="M11.5 12.5 19.6 4.4"/><path d="M16.6 7.4 19.6 4.4"/>'),droplet:()=>M('<path d="M12 3.4c3.2 4.4 5.4 6.6 5.4 9.6a5.4 5.4 0 0 1-10.8 0c0-3 2.2-5.2 5.4-9.6z"/>'),wheat:()=>M('<path d="M12 20.4V8.6"/><path d="M12 11.4 8.6 8v-3l3.4 3.4"/><path d="M12 11.4 15.4 8v-3L12 8.4"/><path d="M12 15.6 8.6 12.2v-3L12 12.6"/><path d="M12 15.6 15.4 12.2v-3L12 12.6"/>'),leaf:()=>M('<path d="M19 4.4c-9.6-.6-14.6 4-14.6 9.6a5 5 0 0 0 9.8 1.6c2-4.4 4.4-6.6 4.8-11.2z"/><path d="M11.2 12.8 4.6 19.4"/>'),sunrise:()=>M('<path d="M3.4 19h17.2"/><path d="M6.4 15.6a5.6 5.6 0 0 1 11.2 0"/><path d="M12 3.4v2.2M5.2 6.6l1.6 1.6M18.8 6.6l-1.6 1.6"/>'),sun:()=>M('<circle cx="12" cy="12" r="4.4"/><path d="M12 3.4v2.4M12 18.2v2.4M3.4 12h2.4M18.2 12h2.4M5.9 5.9l1.7 1.7M16.4 16.4l1.7 1.7M18.1 5.9l-1.7 1.7M7.6 16.4l-1.7 1.7"/>'),sunset:()=>M('<path d="M3.4 19h17.2"/><path d="M6.4 15.6a5.6 5.6 0 0 1 11.2 0"/><path d="M12 8.2V3.4M9.2 6.2 12 3.4l2.8 2.8"/>'),cookie:()=>M('<circle cx="12" cy="12" r="8.2"/><circle cx="9.2" cy="10" r="1"/><circle cx="14.4" cy="10.6" r="1"/><circle cx="11" cy="14.8" r="1"/>'),bell:()=>M('<path d="M17.6 15.6V10a5.6 5.6 0 0 0-11.2 0v5.6L4.6 17.6h14.8z"/><path d="M9.8 17.6a2.2 2.2 0 0 0 4.4 0"/>'),shield:()=>M('<path d="M12 3.6 4.8 6.6v6.2c0 4.2 3.4 6.4 7.2 7.6 3.8-1.2 7.2-3.4 7.2-7.6V6.6z"/><path d="M8.8 12.2 11.4 15l4-5"/>'),download:()=>M('<path d="M12 4.2v10.8"/><path d="M8 11.6 12 15.6l4-4"/><path d="M4.8 18.6h14.4"/>'),refresh:()=>M('<path d="M20 8.4V4.6M20 4.6h-3.8"/><path d="M18.4 14.6a6.6 6.6 0 0 1-11.8 2.4"/><path d="M4 15.6v3.8M4 19.4h3.8"/><path d="M5.6 9.4a6.6 6.6 0 0 1 11.8-2.4"/>'),scale:()=>M('<rect x="3.6" y="4.6" width="16.8" height="14.8" rx="3"/><path d="M8 8.4h8"/><circle cx="12" cy="13.4" r="2.6"/>'),settings:()=>M('<circle cx="12" cy="12" r="3.2"/><path d="M12 3.4v2.2M12 18.4v2.2M3.4 12h2.2M18.4 12h2.2M6.3 6.3l1.6 1.6M16.1 16.1l1.6 1.6M17.7 6.3l-1.6 1.6M7.9 16.1l-1.6 1.6"/>'),help:()=>M('<circle cx="12" cy="12" r="8.4"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.2 2.4c-.8.3-.8 1-.8 1.8"/><circle cx="12" cy="16.8" r=".9"/>'),file:()=>M('<path d="M13.6 3.6H6.6a1.6 1.6 0 0 0-1.6 1.6v13.6a1.6 1.6 0 0 0 1.6 1.6h10.8a1.6 1.6 0 0 0 1.6-1.6V8.4z"/><path d="M13.6 3.6v4.8h4.8"/><path d="M8.4 13h7.2M8.4 16.4h4.8"/>'),moon:()=>M('<path d="M20 14.6a8.6 8.6 0 0 1-10.6-10.6 8.6 8.6 0 0 0 10.6 10.6z"/>'),info:()=>M('<circle cx="12" cy="12" r="8.4"/><path d="M12 11v5.6"/><circle cx="12" cy="7.7" r=".9"/>'),alert:()=>M('<path d="M12 3.6 20.4 19H3.6z"/><path d="M12 9.4v4.6"/><circle cx="12" cy="16.6" r=".9"/>'),send:()=>M('<path d="M20.4 3.8 3.6 10.4l6.6 2.8 2.8 6.6z"/><path d="M20.4 3.8 10.2 13.2"/>'),sparkles:()=>M('<path d="M12 3.4 13.6 8.4 18.6 10 13.6 11.6 12 16.6 10.4 11.6 5.4 10 10.4 8.4z"/><path d="M18.4 15.2l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8"/>'),calendar:()=>M('<rect x="3.8" y="5.4" width="16.4" height="14.8" rx="2.4"/><path d="M3.8 10h16.4M8 3.4v3.4M16 3.4v3.4"/>'),scaleDown:()=>M('<path d="M4.6 7.4h14.8M4.6 16.6h9.6"/><path d="M15.4 18.4 19.4 14l4 4.4" stroke-width="0"/>')};function v(t,e=24,a=""){return(pe[t]||pe.info)().replace("<svg ",`<svg class="ic ${a}" aria-hidden="true" width="${e}" height="${e}" `)}const d=(t,e)=>(e||document).querySelector(t),S=(t,e)=>Array.from((e||document).querySelectorAll(t));function E(t){return t.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function it(){return d(".phone")||document.body}function ia(t){const e=t.size??132,a=t.stroke??12,s=(e-a)/2,i=2*Math.PI*s,n=Math.max(0,Math.min(100,t.percent)),c=i*(1-n/100);return`<div class="ring-wrap" style="width:${e}px;height:${e}px">
    <svg class="ring-svg" width="${e}" height="${e}" viewBox="0 0 ${e} ${e}">
      <circle cx="${e/2}" cy="${e/2}" r="${s}" fill="none" stroke="${t.track||"var(--c-surface-2)"}" stroke-width="${a}"/>
      <circle class="ring-fg" cx="${e/2}" cy="${e/2}" r="${s}" fill="none" stroke="${t.color||"var(--c-primary)"}"
        stroke-width="${a}" stroke-linecap="round" stroke-dasharray="${i}" stroke-dashoffset="${c}"
        data-target="${c}" data-circ="${i}"/>
    </svg>
    <div class="ring-center">${t.center||""}${t.label?`<div class="ring-label">${t.label}</div>`:""}</div>
  </div>`}function Se(t=document){S(".ring-fg",t).forEach(e=>{const a=Number(e.dataset.target||0),s=Number(e.dataset.circ||0);e.style.strokeDashoffset=String(s),requestAnimationFrame(()=>{e.style.transition="stroke-dashoffset .7s cubic-bezier(.22,.8,.3,1)",e.style.strokeDashoffset=String(a)})})}function na(t,e,a,s=650,i=0){const n=performance.now(),c=r=>{const l=Math.min(1,(r-n)/s),o=1-Math.pow(1-l,3);t.textContent=(e+(a-e)*o).toFixed(i),l<1&&requestAnimationFrame(c)};requestAnimationFrame(c)}let V=null,at=null;function H(){if(!V)return;const t=V,e=at;t.classList.remove("sheet--in"),e?.classList.remove("mask--in"),setTimeout(()=>{t.remove(),e?.remove()},280),V=null,at=null}function At(t,e){H(),at=document.createElement("div"),at.className="mask",at.addEventListener("click",H),V=document.createElement("div"),V.className="sheet",V.innerHTML=`<div class="sheet__handle"></div>${t}`,it().append(at,V),V.offsetHeight,requestAnimationFrame(()=>{at?.classList.add("mask--in"),V?.classList.add("sheet--in")});const a=d(".sheet__body",V);a&&e&&e(a)}function nt(t){return new Promise(e=>{const a=document.createElement("div");a.className="mask";const s=document.createElement("div");s.className="dialog",s.innerHTML=`
      <div class="dialog__title">${E(t.title)}</div>
      <div class="dialog__body">${t.body}</div>
      ${t.input?`<div class="field" style="margin-bottom:14px">
               <input class="input dialog__input" placeholder="${E(t.input.placeholder)}" />
               ${t.input.hint?`<div class="tiny">${E(t.input.hint)}</div>`:""}
             </div>`:""}
      <div class="dialog__actions">
        ${t.actions.map(n=>`<button class="btn ${n.primary?"btn--primary":""} ${n.danger?"btn--danger":""}" data-v="${E(n.value)}">${E(n.label)}</button>`).join("")}
      </div>`,it().append(a,s),s.offsetHeight,requestAnimationFrame(()=>{a.classList.add("mask--in"),s.classList.add("dialog--in")});const i=(n,c)=>{s.classList.remove("dialog--in"),a.classList.remove("mask--in"),setTimeout(()=>{s.remove(),a.remove()},240),e({value:n,inputValue:c})};if(S("button[data-v]",s).forEach(n=>n.addEventListener("click",()=>{const c=d(".dialog__input",s);i(n.dataset.v||"",c?.value??"")})),a.addEventListener("click",()=>{const n=t.actions.find(c=>c.value==="cancel")||t.actions[t.actions.length-1];i(n.value,"")}),t.input?.requireExact){const n=d(".dialog__input",s),c=S("button[data-v]",s),r=c.find(o=>o.classList.contains("btn--danger"))||c[c.length-1],l=()=>{r.disabled=(n?.value.trim()??"")!==t.input.requireExact};l(),n?.addEventListener("input",l)}setTimeout(()=>d(".dialog__input",s)?.focus(),260)})}async function te(t,e,a){const s=await nt({title:t,body:e,input:{placeholder:`请输入「${a}」以确认`,hint:"此操作不可撤销，请谨慎确认",requireExact:a},actions:[{label:"取消",value:"cancel"},{label:"确认",value:"ok",danger:!0}]});return s.value==="ok"&&s.inputValue.trim()===a}let ft=null;function L(t,e={}){ft&&ft.remove();const a=document.createElement("div");a.className="toast",a.innerHTML=`<span>${E(t)}</span>${e.actionLabel?`<button class="toast__action">${E(e.actionLabel)}</button>`:""}`,it().append(a),a.offsetHeight,requestAnimationFrame(()=>a.classList.add("toast--in")),ft=a;const s=()=>{a.classList.remove("toast--in"),setTimeout(()=>a.remove(),260),ft===a&&(ft=null)};d(".toast__action",a)?.addEventListener("click",()=>{e.onAction?.(),s()}),setTimeout(s,e.duration??(e.actionLabel?5e3:2200))}function ca(t,e){let a=0;const s=document.createElement("div");s.className="coach",it().append(s);const i=()=>{const c=t[a];if(!c)return n();const l=d(c.selector)?.getBoundingClientRect(),o=it().getBoundingClientRect(),p=l?l.top-o.top:o.height/2,g=l?l.left-o.left:40,$=l?l.width:o.width-80,m=l?l.height:80,w=p+m+14>o.height-200?Math.max(16,p-190):p+m+14;s.innerHTML=`
      <div class="coach__hole" style="top:${p-6}px;left:${g-6}px;width:${$+12}px;height:${m+12}px"></div>
      <div class="coach__card" style="top:${w}px">
        <img src="${c.mascot||"./assets/mascot-hero.webp"}" width="46" height="46" style="object-fit:contain;mix-blend-mode:multiply" alt="">
        <div class="coach__text"><strong>${E(c.title)}</strong><br>${E(c.text)}</div>
        <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end">
          <div class="tiny">${a+1}/${t.length}</div>
          <button class="btn btn--primary btn--sm" data-next>${a===t.length-1?"开始使用":"下一步"}</button>
          <button class="btn btn--sm" data-skip style="min-height:28px;padding:4px 8px">跳过</button>
        </div>
      </div>`,d("[data-next]",s)?.addEventListener("click",()=>{a+=1,a>=t.length?n():i()}),d("[data-skip]",s)?.addEventListener("click",n)},n=()=>{s.remove(),e()};i()}function xt(){return`<span class="badge badge--aigc">${v("sparkles",11)} AI 生成</span>`}function Te(){return'<span class="badge badge--estimate">估算</span>'}const u={render:()=>{},goTab:t=>{},openRecord:t=>{},openPlanOptions:()=>{},selfCheck:()=>{}},yt="2026.11",ee=`
<h2>食养记隐私政策</h2>
<p class="tiny">版本 ${yt}｜生效日期 2026 年 11 月 21 日</p>

<h3>一、我们收集哪些信息</h3>
<p>1. 账号信息：你用于登录的手机号或邮箱。仅用于识别账号与找回。</p>
<p>2. 健康与身体数据：性别、出生年份、身高、体重、活动量、减脂目标、忌口与过敏、体质测评答案与结果。这类信息属于<b>敏感个人信息</b>，我们只在取得你的单独同意后收集。</p>
<p>3. 饮食与体重记录：你主动记录的饮食内容、估算热量、体重与称重时段。</p>
<p>4. 设备与日志：设备型号、系统版本、崩溃日志，用于排查故障与保障服务稳定。</p>
<p>5. AI 对话内容：你与智能体的对话文本与图片，用于生成回复与改进估算准确度。</p>

<h3>二、我们如何使用这些信息</h3>
<p>用于计算你的每日热量预算与营养目标、生成食养计划、回答你的饮食咨询、展示趋势统计；不会用于向你推送广告，也不会用于训练面向公众的模型。</p>

<h3>三、存储与保护</h3>
<p>你的数据存储在中华人民共和国境内的服务器。传输过程使用 HTTPS 加密；健康数据字段在数据库中以账号隔离，仅你本人的账号可读取。</p>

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
`,ae=`
<h2>食养记用户协议</h2>
<p class="tiny">版本 ${yt}｜生效日期 2026 年 11 月 21 日</p>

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
`;let tt="phone";function la(){return`<div class="page page-enter" style="display:flex;flex-direction:column;min-height:100%;justify-content:center;padding-bottom:60px">
    <div style="display:flex;flex-direction:column;align-items:center;gap:4px;margin-bottom:26px">
      <img src="./assets/mascot-hero.webp" class="mascot mascot--float" width="128" height="128" alt="苗苗" style="object-fit:contain">
      <div class="h1" style="letter-spacing:3px">食养记</div>
      <div class="tiny">会聊天的减脂食养管家</div>
    </div>

    <div class="card" style="padding:18px">
      <div class="seg" style="margin-bottom:16px">
        <div class="seg__item ${tt==="phone"?"seg__item--on":""}" data-mode="phone">手机号</div>
        <div class="seg__item ${tt==="email"?"seg__item--on":""}" data-mode="email">邮箱</div>
      </div>

      <div class="field" style="margin-bottom:12px">
        <div class="field__label">${tt==="phone"?"手机号":"邮箱"}</div>
        <input class="input" id="acct" type="text" inputmode="${tt==="phone"?"numeric":"email"}"
          placeholder="${tt==="phone"?"输入手机号":"输入邮箱地址"}">
      </div>

      <div class="field" style="margin-bottom:18px">
        <div class="field__label">验证码</div>
        <div class="hrow" style="gap:8px">
          <input class="input" id="code" inputmode="numeric" maxlength="6" placeholder="6 位验证码" style="flex:1">
          <button class="btn btn--line" id="sendCode" style="min-width:104px">获取验证码</button>
        </div>
        <div class="tiny" id="codeHint"></div>
      </div>

      <button class="btn btn--primary btn--block" id="doLogin" style="height:48px;font-size:16px">${v("check",18)} 登录 / 注册</button>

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
  </div>`}function oa(t){S("[data-mode]",t).forEach(s=>s.addEventListener("click",()=>{tt=s.dataset.mode,u.render()}));let e=0,a=0;d("#sendCode",t)?.addEventListener("click",()=>{const s=d("#sendCode",t);if(!s||e>0)return;if(!d("#acct",t)?.value.trim()){L(tt==="phone"?"先填一个手机号":"先填一个邮箱");return}e=60;const n=d("#codeHint",t);n&&(n.textContent='演示环境：验证码已"发送"，随便填 6 位数字即可'),s.disabled=!0;const c=()=>{s.textContent=`${e}s 后重发`,e-=1,e<0&&(window.clearInterval(a),s.disabled=!1,s.textContent="获取验证码")};c(),a=window.setInterval(c,1e3)}),d("#doLogin",t)?.addEventListener("click",()=>{const s=d("#acct",t)?.value.trim()||(tt==="phone"?"13800000000":"demo@shiyangji.app");if((d("#code",t)?.value.trim()||"123456").length!==6){L("验证码填 6 位数字");return}ra(s)}),d("#demoLogin",t)?.addEventListener("click",()=>{T({stage:"main",tab:"home",account:{email:"demo@shiyangji.app",phone:""}}),F(()=>Promise.resolve().then(()=>Ue),void 0,import.meta.url).then(s=>s.seedAll())}),S("[data-legal]",t).forEach(s=>s.addEventListener("click",i=>{i.preventDefault();const n=s.dataset.legal;F(()=>Promise.resolve().then(()=>ga),void 0,import.meta.url).then(c=>c.openLegal(n==="terms"?ae:ee,n==="terms"?"用户协议":"隐私政策"))}))}function ra(t){const e=/^\d/.test(t),a=k();if(T({stage:"main",account:a.account||{email:e?"":t,phone:e?t:""}}),!a.profile){F(()=>Promise.resolve().then(()=>qe),void 0,import.meta.url).then(s=>{s.onboardStart(!0),u.render()});return}L("欢迎回来"),u.render()}const De=[{value:1.2,label:"久坐",desc:"办公室为主，几乎不运动"},{value:1.375,label:"轻度",desc:"每周 1-3 次轻运动"},{value:1.55,label:"中等",desc:"每周 3-5 次运动"},{value:1.725,label:"高强度",desc:"每周 6-7 次训练"}],$t=[{key:"breakfast",label:"早餐",icon:"sunrise",ratio:.3},{key:"lunch",label:"午餐",icon:"sun",ratio:.4},{key:"dinner",label:"晚餐",icon:"sunset",ratio:.3},{key:"snack",label:"加餐",icon:"cookie",ratio:.1}];function Jt(t){return new Date().getFullYear()-t.birthYear}function je(t){const e=Jt(t),a=10*t.weight+6.25*t.height-5*e;return Math.round(t.sex==="male"?a+5:a-161)}function da(t){return Math.round(je(t)*t.activity)}function pa(t){return t.sex==="male"?1500:1200}function et(t){const e=je(t),a=da(t),s=pa(t),i=t.goal==="lose"?Math.min(500,Math.round(a*.2)):0,n=a-i,c=Math.max(n,s),r=a-c,l=Math.round(t.weight*1.2),o=Math.round(t.weight*1.6),p=Math.round(t.weight*1.4),g=Math.round(c*.25/9),$=Math.round(c*.2/9),m=Math.round(c*.3/9),w=Math.max(0,Math.round((c-p*4-g*9)/4)),b=Math.round(t.weight*35),f=+(t.weight/Math.pow(t.height/100,2)).toFixed(1),y=Math.max(0,t.weight-t.targetWeight),D=r>0&&y>0?Math.max(1,Math.round(y*7700/(r*7))):0;return{bmr:e,tdee:a,budget:Math.round(c),deficit:Math.round(r),protein:p,proteinLow:l,proteinHigh:o,fat:g,fatLow:$,fatHigh:m,carb:w,water:b,bmi:f,weeks:D,clamped:n<s}}function va(t){return t<18.5?{text:"偏瘦",tone:"warn"}:t<24?{text:"正常区间",tone:"ok"}:t<28?{text:"偏高",tone:"warn"}:{text:"较高",tone:"bad"}}function se(t){return t.reduce((e,a)=>({kcal:e.kcal+a.totalKcal,protein:e.protein+a.protein,fat:e.fat+a.fat,carb:e.carb+a.carb}),{kcal:0,protein:0,fat:0,carb:0})}function ma(t,e=7){const a=[],s=new Date;for(let n=e-1;n>=0;n--){const c=new Date(s);c.setDate(s.getDate()-n);const r=`${c.getFullYear()}-${String(c.getMonth()+1).padStart(2,"0")}-${String(c.getDate()).padStart(2,"0")}`;a.push({date:r,on:t.some(l=>l.date===r)})}const i=a.filter(n=>n.on).length;return{list:a,rate:Math.round(i/e*100)}}function ze(t){const e=t.filter(s=>s.time==="morning").slice(-14);if(e.length<8)return!1;const a=e.map(s=>s.value);return Math.max(...a)-Math.min(...a)<.3}function ve(t=new Date){const e=t.getHours();return e<5?"夜深了":e<11?"早上好":e<14?"中午好":e<18?"下午好":e<23?"晚上好":"夜深了"}function Ot(t,e){d(".legal-page")?.remove();const s=document.createElement("div");s.className="legal-page",s.style.cssText="position:absolute;inset:0;z-index:44;background:var(--c-bg);overflow-y:auto;animation:push-in .3s cubic-bezier(.22,.8,.3,1) both",s.innerHTML=`
    <div class="hdr" style="position:sticky;top:0;background:var(--c-bg);z-index:2;border-bottom:1px solid var(--c-border)">
      <button class="btn btn--icon btn--ghost" data-close>‹</button>
      <div class="hdr__title" style="font-size:16px">${e}</div>
      <div class="spacer"></div>
      <span class="tiny">版本 2026.11</span>
    </div>
    <div class="legal">${t}</div>`,it().append(s),d("[data-close]",s)?.addEventListener("click",()=>s.remove())}const ga=Object.freeze(Object.defineProperty({__proto__:null,openLegal:Ot},Symbol.toStringTag,{value:"Module"}));let q=0,_t=!1,J=!1,_={},Y="";function Ie(){return _t}const ha=["香菜","海鲜","花生","牛奶","鸡蛋","麸质","坚果","牛羊","辛辣","酒"];function kt(t,e={}){_t=!0,J=!!e.edit;const a=k();_=t?{sex:"female",birthYear:1998,height:162,weight:62,activity:1.375,goal:"lose",targetWeight:56,targetWeeks:16,allergens:[]}:{...a.profile,allergens:[...a.profile?.allergens||[]]},q=t&&!J?0:e.from??1,Y=""}const ua=6;function rt(t,e,a){return`<div style="padding:4px 16px 2px">
    <div class="progress"><div class="progress__fill" style="width:${a/ua*100}%"></div></div>
    <div class="h1" style="font-size:24px;margin-top:18px;line-height:1.3">${t}</div>
    <p class="p" style="margin-top:8px">${e}</p>
  </div>`}function dt(t,e=!1,a=""){return`<div style="padding:20px 16px calc(20px + env(safe-area-inset-bottom))">
    ${a}
    <button class="btn btn--primary btn--block" id="next" style="height:50px;font-size:16px" ${e?"disabled":""}>${t}</button>
    ${q>1?'<button class="btn btn--block" id="back" style="margin-top:10px">上一步</button>':""}
    ${J&&q===1?'<button class="btn btn--ghost btn--block" id="cancelOnboard" style="margin-top:10px">不改了，返回</button>':""}
  </div>`}function Oe(){const t=q;if(t===0)return fa();if(t===6){const s=et(_),i=va(s.bmi);return`<div class="page page-enter">
      ${rt(J?"这是更新后的每日预算":"这是你的每日预算","按 Mifflin-St Jeor 公式估算，后续体重变化可以重算。",6)}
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
          <div class="hrow"><span class="tiny">BMI</span><span class="mono" style="font-weight:700">${s.bmi}</span><span class="tiny">${i.text}</span></div>
          <div class="tiny" style="margin-top:6px">${s.weeks?`按你设定的目标与周期，预计 ${s.weeks} 周左右到达目标体重。`:"当前为维持模式，预算按日常消耗给出。"}</div>
        </div>

        ${s.clamped?'<div class="disclaimer" style="margin-top:12px">按公式算出的摄入低于安全下限（女 1200 / 男 1500 kcal），已自动抬到下限。低于这个值不建议长期执行。</div>':""}

        <p class="p" style="margin-top:14px;font-size:12px">所有数字均为估算，会随体重与活动量变化。孕产期、未满 18 周岁或有明确疾病者，请先咨询医生。</p>
      </div>
      ${dt(J?"保存修改":"开始使用",!1,J?"":'<button class="btn btn--ghost btn--block" id="toQuiz" style="margin-bottom:10px">顺手做个 10 题体质测评（约 1 分钟）</button>')}
    </div>`}if(t===1){const a=_.birthYear||1998,s=[2004,2e3,1996,1992,1988];return`<div class="page page-enter">
      ${rt("先认识一下你","性别与年龄会影响基础代谢的计算。",1)}
      <div style="padding:16px" class="stack">
        <div class="card">
          <div class="field__label" style="margin-bottom:10px">性别</div>
          <div class="seg">
            <div class="seg__item ${_.sex==="female"?"seg__item--on":""}" data-sex="female">女</div>
            <div class="seg__item ${_.sex==="male"?"seg__item--on":""}" data-sex="male">男</div>
          </div>
        </div>
        <div class="card">
          <div class="field__label" style="margin-bottom:10px">出生年份</div>
          <div class="hrow" style="gap:8px">
            <input class="input mono" id="birth" inputmode="numeric" value="${a}" style="flex:1;font-size:18px">
            <span class="tiny">年</span>
          </div>
          <div class="chips" style="margin-top:10px">
            ${s.map(i=>`<div class="chip ${a===i?"chip--on":""}" data-year="${i}">${i}</div>`).join("")}
          </div>
        </div>
      </div>
      ${dt("下一步")}
    </div>`}if(t===2)return`<div class="page page-enter">
      ${rt("身高与体重","体重是预算的基准，先填现在的，之后可以随时改。",2)}
      <div style="padding:16px" class="stack">
        <div class="card">
          <div class="field__label" style="margin-bottom:8px">身高（cm）</div>
          <input class="input mono" id="height" inputmode="decimal" value="${_.height}" style="font-size:22px;text-align:center">
        </div>
        <div class="card">
          <div class="field__label" style="margin-bottom:8px">体重（kg）</div>
          <input class="input mono" id="weight" inputmode="decimal" value="${_.weight}" style="font-size:22px;text-align:center">
        </div>
        ${Y?`<div class="disclaimer">${E(Y)}</div>`:""}
      </div>
      ${dt("下一步")}
    </div>`;if(t===3)return`<div class="page page-enter">
      ${rt("平时活动量","选最接近的一种就好，宁可保守一点。",3)}
      <div style="padding:16px" class="stack stack--sm">
        ${De.map(a=>`<div class="opt ${_.activity===a.value?"opt--on":""}" data-act="${a.value}">
            <div class="opt__main"><div class="opt__title">${a.label}</div><div class="opt__desc">${a.desc}</div></div>
            ${_.activity===a.value?`<span style="color:var(--c-primary)">${v("check",20)}</span>`:""}
          </div>`).join("")}
      </div>
      ${dt("下一步")}
    </div>`;if(t===4){const a=_.targetWeeks||16,s=Math.max(0,(_.weight||62)-(_.targetWeight||56)),i=a>0?s/a:0,n=i>1;return`<div class="page page-enter">
      ${rt("想减到多少","把目标设成能长期做到的速度，比设一个遥远的数字更有用。",4)}
      <div style="padding:16px" class="stack">
        <div class="card">
          <div class="field__label" style="margin-bottom:8px">目标体重（kg）</div>
          <input class="input mono" id="target" inputmode="decimal" value="${_.targetWeight}" style="font-size:22px;text-align:center">
        </div>
        <div class="card">
          <div class="hrow"><span class="field__label">期望周期</span><span class="spacer"></span><span class="mono" style="font-weight:700">${a} 周</span></div>
          <input type="range" id="weeks" min="4" max="52" step="1" value="${a}" style="width:100%;margin-top:12px;accent-color:var(--c-primary)">
          <div class="tiny" style="margin-top:6px">每周约 ${i.toFixed(2)} kg</div>
          ${n?`<div class="disclaimer" style="margin-top:10px">每周超过 1kg 偏快，容易掉肌肉也难坚持。建议把周期拉长到 ${Math.ceil(s/.8)} 周以上。</div>`:""}
        </div>
      </div>
      ${dt("下一步")}
    </div>`}const e=_.allergens||[];return`<div class="page page-enter">
    ${rt("有什么忌口或过敏","这一步比热量更重要，选过的食材会在计划里避开。",5)}
    <div style="padding:16px">
      <div style="display:flex;flex-wrap:wrap;gap:8px">
        ${ha.map(a=>`<div class="chip ${e.includes(a)?"chip--on":""}" data-all="${a}" style="height:40px">${a}</div>`).join("")}
      </div>
      <div class="field" style="margin-top:16px">
        <div class="field__label">其他（没有可以留空）</div>
        <input class="input" id="other" placeholder="例如：芒果、蘑菇">
      </div>
    </div>
    ${dt("下一步")}
  </div>`}function fa(){const t=k();return`<div class="page page-enter" style="padding-top:20px">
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
        <div>· 存储：保存在境内服务器，仅你本人账号可读取</div>
      </div>
      <div class="disclaimer" style="margin-top:12px">健康数据属于敏感个人信息，需要你单独同意。不同意也可以浏览内容，但记录与预算功能不可用。</div>
    </div>

    <div class="card" style="margin:12px 16px 0">
      <label class="hrow" style="align-items:flex-start;gap:10px;cursor:pointer" data-ck="legal">
        <span class="check ${t.consent.legal?"check--on":""}" style="margin-top:2px">${v("check",14)}</span>
        <span style="flex:1;font-size:13px;line-height:1.6">我已阅读并同意
          <a href="#" data-legal="terms" style="color:var(--c-primary-deep)">《用户协议》</a>与
          <a href="#" data-legal="privacy" style="color:var(--c-primary-deep)">《隐私政策》</a>
        </span>
      </label>
      <div style="height:1px;background:var(--c-border);margin:12px 0"></div>
      <label class="hrow" style="align-items:flex-start;gap:10px;cursor:pointer" data-ck="health">
        <span class="check ${t.consent.health?"check--on":""}" style="margin-top:2px">${v("check",14)}</span>
        <span style="flex:1;font-size:13px;line-height:1.6">我同意食养记处理我的<b>健康与身体数据</b>，用于热量预算、体质适配与食养建议</span>
      </label>
    </div>

    <div style="padding:18px 16px calc(20px + env(safe-area-inset-bottom))">
      <button class="btn btn--primary btn--block" id="agree" style="height:50px;font-size:16px" ${t.consent.legal&&t.consent.health?"":"disabled"}>同意并继续</button>
      <button class="btn btn--block" id="browseOnly" style="margin-top:10px">暂不同意，仅浏览</button>
      <div class="tiny center" style="margin-top:12px">之后可以在「我的 → 隐私设置」里随时撤回</div>
    </div>
  </div>`}function Re(t){const e=k();S("[data-ck]",t).forEach(s=>s.addEventListener("click",i=>{i.preventDefault();const n=s.dataset.ck;T({consent:{...e.consent,[n]:!e.consent[n],version:yt}}),u.render()})),S("[data-legal]",t).forEach(s=>s.addEventListener("click",i=>{i.preventDefault();const n=s.dataset.legal;Ot(n==="terms"?ae:ee,n==="terms"?"用户协议":"隐私政策")})),d("#agree",t)?.addEventListener("click",()=>{T({consent:{legal:!0,health:!0,at:new Date().toISOString(),version:yt}}),q=1,u.render()}),d("#browseOnly",t)?.addEventListener("click",()=>{_t=!1,T({consent:{...e.consent,legal:!0,health:!1,at:new Date().toISOString(),version:yt}}),T({stage:"main",tab:"home"}),L("已进入浏览模式，记录功能暂时不可用"),u.render()}),S("[data-sex]",t).forEach(s=>s.addEventListener("click",()=>{_.sex=s.dataset.sex,u.render()})),S("[data-year]",t).forEach(s=>s.addEventListener("click",()=>{_.birthYear=Number(s.dataset.year),u.render()})),S("[data-act]",t).forEach(s=>s.addEventListener("click",()=>{_.activity=Number(s.dataset.act),u.render()})),S("[data-all]",t).forEach(s=>s.addEventListener("click",()=>{const i=s.dataset.all,n=_.allergens||[];_.allergens=n.includes(i)?n.filter(c=>c!==i):[...n,i],u.render()}));const a=d("#weeks",t);if(a?.addEventListener("input",()=>{_.targetWeeks=Number(a.value);const s=a.parentElement?.querySelector(".mono");s&&(s.textContent=`${a.value} 周`)}),a?.addEventListener("change",()=>u.render()),d("#back",t)?.addEventListener("click",()=>{q>1&&(me(t),q-=1,u.render())}),d("#cancelOnboard",t)?.addEventListener("click",()=>{_t=!1,J=!1,T({stage:"main",tab:"me"}),u.render()}),d("#next",t)?.addEventListener("click",()=>{if(q===6){ge(!1);return}if(!me(t)){u.render();return}q+=1,u.render()}),d("#toQuiz",t)?.addEventListener("click",()=>ge(!0)),q===6){const s=d("#vBmr",t);s&&na(s,0,Number(s.textContent||0),700)}}function me(t){if(q===1){const e=d("#birth",t);if(e&&(_.birthYear=Number(e.value)),!_.birthYear||_.birthYear<1940||_.birthYear>2012)return Y="出生年份填 1940-2012 之间",!1}if(q===2){const e=d("#height",t),a=d("#weight",t);if(e&&(_.height=Number(e.value)),a&&(_.weight=Number(a.value)),!_.height||_.height<140||_.height>210)return Y="身高填 140-210cm 之间",!1;if(!_.weight||_.weight<35||_.weight>200)return Y="体重填 35-200kg 之间",!1;Y=""}if(q===4){const e=d("#target",t),a=d("#weeks",t);if(e&&(_.targetWeight=Number(e.value)),a&&(_.targetWeeks=Number(a.value)),!_.targetWeight||_.weight&&_.targetWeight>=_.weight)return Y="目标体重需要小于当前体重",!1;Y=""}if(q===5){const a=d("#other",t)?.value.trim();if(a){const s=_.allergens||[];s.includes(a)||(_.allergens=[...s,a])}}return!0}function ge(t){const e=_;e.constitutionTags=e.constitutionTags||[];const a=J;_t=!1,J=!1,ta(e);const s=k();T({stage:"main",tab:a?"me":"home",weights:s.weights.length?s.weights:[{id:`w_${Date.now()}`,date:O(),value:e.weight,time:"morning",createdAt:new Date().toISOString()}],settings:{...s.settings,tour:s.settings.coachDone?null:0}}),L(a?"档案已更新，预算按新数据重算":"建档完成，今天的预算已经算好"),t?F(()=>Promise.resolve().then(()=>Va),void 0,import.meta.url).then(i=>i.startQuiz()):u.render()}const qe=Object.freeze(Object.defineProperty({__proto__:null,onboardActive:Ie,onboardHTML:Oe,onboardMount:Re,onboardStart:kt},Symbol.toStringTag,{value:"Module"})),h=(t,e,a,s,i,n,c,r,l)=>({id:t,name:e,cat:a,portion:s,kcal:i,protein:n,fat:c,carb:r,tags:l}),Rt=[h("rice","米饭","主食","1 小碗 150g",174,3.9,.4,38.8,["平和"]),h("mixedrice","杂粮饭","主食","1 小碗 150g",168,5,1,34.5,["痰湿","平和"]),h("mantou","全麦馒头","主食","1 个 100g",223,7.5,1.6,46,["平和"]),h("congee","白粥","主食","1 碗 250g",115,3,.5,25,["气虚"]),h("oat","燕麦片（干）","主食","40g",156,5.6,2.8,26.8,["痰湿","平和"]),h("bread","全麦面包","主食","2 片 60g",152,5.4,1.8,28.6,["平和"]),h("corn","水煮玉米","主食","1 根 150g",168,3.9,1.2,34.5,["痰湿"]),h("sweetpotato","蒸红薯","主食","1 个 150g",149,2.4,.3,35.7,["气虚"]),h("potato","蒸土豆","主食","1 个 150g",116,3,.3,25.5,[]),h("soba","荞麦面（熟）","主食","1 碗 200g",198,6.4,.9,41,["湿热"]),h("ricenoodle","米粉（熟）","主食","1 碗 200g",218,3.4,.4,49,[]),h("yam","蒸山药","主食","100g",57,1.9,.2,12.4,["气虚","阴虚"]),h("quinoa","藜麦（熟）","主食","1 碗 150g",180,6.6,2.9,31.5,["平和"]),h("egg","水煮蛋","蛋白","1 个 50g",72,6.3,4.8,.6,["平和"]),h("eggwhite","鸡蛋白","蛋白","2 个 70g",36,7.4,.2,.5,[]),h("chicken","香煎鸡胸肉","蛋白","100g",133,24.6,2.6,1,["平和"]),h("chickenleg","去皮鸡腿肉","蛋白","100g",146,18.5,6.4,.6,[]),h("bass","清蒸鲈鱼","蛋白","100g",105,18.6,3.4,0,["气虚"]),h("salmon","三文鱼","蛋白","100g",142,17.4,8.1,0,["血瘀"]),h("shrimp","白灼虾仁","蛋白","100g",87,16.8,1.2,1.5,["阳虚"]),h("beef","瘦牛肉（炒）","蛋白","100g",155,20.2,6.2,1.2,["气虚"]),h("pork","猪里脊","蛋白","100g",155,20.3,6.2,.7,[]),h("tofufirm","北豆腐","蛋白","100g",116,12.2,6.6,1.5,["阴虚"]),h("tofusilk","嫩豆腐","蛋白","100g",57,5.7,2.2,2,["阴虚","湿热"]),h("soymilk","无糖豆浆","乳品饮品","250ml",62,6,2.5,3,["阴虚"]),h("greekyogurt","无糖希腊酸奶","乳品饮品","100g",59,10,.4,3.6,["平和"]),h("milklow","低脂牛奶","乳品饮品","250ml",108,8.5,3,12,[]),h("tuna","水浸金枪鱼","蛋白","100g",116,25.5,.8,0,[]),h("broccoli","白灼西兰花","蔬菜","150g",54,4.2,.6,9,["平和","痰湿"]),h("greens","清炒时蔬","蔬菜","150g",90,2.5,5.5,6,["平和"]),h("cucumber","凉拌黄瓜","蔬菜","150g",35,1,.3,5,["湿热"]),h("tomatoegg","番茄炒蛋","蔬菜","150g",118,6.5,7.2,5,[]),h("spinach","蒜蓉菠菜","蔬菜","150g",78,3.3,4.5,5,["血瘀"]),h("wintermelon","冬瓜汤","蔬菜","200g",40,1.2,.5,6,["痰湿","湿热"]),h("babycabbage","上汤娃娃菜","蔬菜","200g",62,2.6,2.8,6,[]),h("choy","白灼菜心","蔬菜","150g",45,2.2,.5,6.5,["湿热"]),h("fungus","木耳炒山药","蔬菜","150g",92,2.4,4.2,12,["血瘀","气虚"]),h("mushroom","香菇青菜","蔬菜","150g",68,2.8,3.6,6,["气虚"]),h("kelp","海带汤","蔬菜","200g",36,1.6,.3,5.6,["痰湿"]),h("tomato","小番茄（生）","蔬菜","150g",27,1.4,.3,5.4,[]),h("salad","绿叶沙拉（无酱）","蔬菜","120g",30,1.8,.4,4.2,["湿热"]),h("apple","苹果","水果","1 个 180g",94,.3,.3,24,["平和"]),h("banana","香蕉","水果","1 根 120g",112,1.6,.3,26,[]),h("blueberry","蓝莓","水果","100g",57,.7,.3,14.5,["血瘀"]),h("orange","橙子","水果","1 个 150g",71,1.4,.2,17,[]),h("cherrytomato","圣女果","水果","100g",25,.9,.2,5.8,[]),h("kiwi","猕猴桃","水果","1 个 100g",61,1.1,.5,14.5,[]),h("watermelon","西瓜","水果","200g",60,1.2,.2,15,["湿热"]),h("misosoup","味噌汤","乳品饮品","200ml",45,3,1.5,5,[]),h("coffee","无糖黑咖啡","乳品饮品","250ml",5,.3,0,.6,[]),h("tea","无糖茶","乳品饮品","250ml",2,0,0,.4,[]),h("gingertea","姜枣茶","乳品饮品","250ml",60,.5,.2,14,["阳虚"]),h("barley","薏米冬瓜汤","乳品饮品","250g",48,1.8,.4,9,["痰湿","湿热"]),h("mungbean","绿豆薏米汤","乳品饮品","250g",110,3.5,1,22,["湿热"]),h("nuts","原味混合坚果","加餐","15g",90,2.6,7.8,2.2,[]),h("yogurtberry","希腊酸奶配蓝莓","加餐","150g",110,10.5,1.5,9,[]),h("eggtomato","水煮蛋配小番茄","加餐","100g",100,7,5,3,[]),h("proteinbar","蛋白棒","加餐","1 根 40g",150,15,5,12,[]),h("darkchoco","85% 黑巧克力","加餐","10g",60,1,5,3,["血瘀"])];function Ae(t,e=30){const a=t.trim();return a?Rt.filter(s=>s.name.includes(a)||s.cat.includes(a)).slice(0,e):Rt.slice(0,e)}const ba=["清炒","香煎","白灼","清蒸","蒜蓉","凉拌","水煮","上汤","干锅","烤","炒","煮","煎","蒸"],ya=[[/青菜|绿叶菜|小青菜/g,"时蔬"],[/鸡胸肉|鸡胸/g,"鸡胸"],[/鸡蛋|水煮蛋|煎蛋/g,"蛋"],[/糙米饭|杂粮米饭/g,"杂粮饭"],[/白米饭|大米饭/g,"米饭"],[/牛奶|鲜奶/g,"牛奶"],[/酸奶/g,"酸奶"],[/豆花|豆腐脑/g,"豆腐"]];function ka(t){let e=t.replace(/（.*?）/g,"").replace(/\(.*?\)/g,"");return ba.forEach(a=>{e=e.split(a).join("")}),e.replace(/(肉|块|片)$/g,"")}function he(t){let e=t.replace(/（.*?）/g,"");return ya.forEach(([a,s])=>{e=e.replace(a,s)}),e}function xa(t){const e=he(t),a=[];for(const s of Rt){const i=s.name.replace(/（.*?）/g,""),n=he(ka(s.name));n&&(e.includes(i)?a.push({food:s,score:100+i.length}):e.includes(n)&&a.push({food:s,score:n.length}))}return a.sort((s,i)=>i.score-s.score).filter((s,i,n)=>n.findIndex(c=>c.food.id===s.food.id)===i).map(s=>s.food)}const Vt=[{name:"燕麦牛奶杯",kcal:260,protein:12,fat:6,carb:38,tags:["平和","痰湿"],tier:1,meal:"breakfast",portion:"1 杯 300ml"},{name:"水煮蛋 + 全麦面包",kcal:224,protein:12,fat:5,carb:29,tags:["平和"],tier:1,meal:"breakfast",portion:"1 蛋 2 片"},{name:"山药小米粥",kcal:230,protein:6,fat:2,carb:46,tags:["气虚","阳虚"],tier:1,meal:"breakfast",portion:"1 碗 350g"},{name:"无糖豆浆 + 蒸红薯",kcal:211,protein:8,fat:3,carb:39,tags:["气虚","阴虚"],tier:1,meal:"breakfast",portion:"250ml + 150g"},{name:"牛油果鸡蛋吐司",kcal:320,protein:13,fat:14,carb:30,tags:["平和"],tier:2,meal:"breakfast",portion:"1 份"},{name:"希腊酸奶坚果碗",kcal:280,protein:16,fat:11,carb:22,tags:["痰湿","平和"],tier:2,meal:"breakfast",portion:"1 碗"},{name:"糙米鸡肉便当",kcal:520,protein:36,fat:12,carb:55,tags:["平和"],tier:2,meal:"main",portion:"1 份"},{name:"清蒸鲈鱼 + 杂粮饭 + 西兰花",kcal:470,protein:33,fat:8,carb:52,tags:["气虚","平和"],tier:2,meal:"main",portion:"1 份"},{name:"番茄牛腩 + 米饭 + 上汤娃娃菜",kcal:540,protein:30,fat:14,carb:60,tags:["气虚"],tier:2,meal:"main",portion:"1 份"},{name:"麻婆豆腐（少油）+ 杂粮饭",kcal:480,protein:22,fat:16,carb:55,tags:["阴虚","湿热"],tier:1,meal:"main",portion:"1 份"},{name:"冬瓜汆丸子 + 小碗米饭",kcal:420,protein:24,fat:12,carb:48,tags:["痰湿","湿热"],tier:1,meal:"main",portion:"1 份"},{name:"白灼虾仁 + 荞麦面 + 菜心",kcal:430,protein:28,fat:5,carb:62,tags:["阳虚","湿热"],tier:2,meal:"main",portion:"1 份"},{name:"香菇滑鸡 + 米饭 + 青菜",kcal:500,protein:30,fat:10,carb:58,tags:["气虚"],tier:1,meal:"main",portion:"1 份"},{name:"蒜香烤鸡翅（去皮）+ 藜麦沙拉",kcal:490,protein:32,fat:15,carb:46,tags:["平和"],tier:3,meal:"main",portion:"1 份"},{name:"三文鱼 + 藜麦 + 菠菜",kcal:520,protein:30,fat:18,carb:44,tags:["血瘀"],tier:3,meal:"main",portion:"1 份"},{name:"瘦肉炒木耳山药 + 米饭",kcal:470,protein:26,fat:10,carb:56,tags:["血瘀","气虚"],tier:2,meal:"main",portion:"1 份"},{name:"虾仁滑蛋 + 小碗米饭 + 西兰花",kcal:455,protein:31,fat:12,carb:48,tags:["平和","阳虚"],tier:2,meal:"main",portion:"1 份"},{name:"低脂牛奶 + 全麦面包",kcal:180,protein:8,fat:3,carb:28,tags:[],tier:1,meal:"snack",portion:"1 份"},{name:"小番茄 + 水煮蛋",kcal:100,protein:7,fat:5,carb:3,tags:[],tier:1,meal:"snack",portion:"1 份"},{name:"原味坚果 + 无糖茶",kcal:92,protein:3,fat:8,carb:2,tags:[],tier:2,meal:"snack",portion:"15g"},{name:"希腊酸奶",kcal:90,protein:10,fat:1,carb:6,tags:[],tier:2,meal:"snack",portion:"150g"}],ue={燕麦:{cat:"主食",qty:"1 袋 500g"},牛奶:{cat:"乳品",qty:"1 箱 1L"},鸡蛋:{cat:"肉蛋",qty:"10 个"},全麦面包:{cat:"主食",qty:"1 袋"},山药:{cat:"蔬菜",qty:"500g"},小米:{cat:"主食",qty:"1 袋 500g"},红薯:{cat:"蔬菜",qty:"4 个"},豆浆:{cat:"乳品",qty:"1L"},吐司:{cat:"主食",qty:"1 袋"},牛油果:{cat:"水果",qty:"2 个"},酸奶:{cat:"乳品",qty:"4 杯"},坚果:{cat:"调料",qty:"1 袋 200g"},鸡胸肉:{cat:"肉蛋",qty:"700g"},糙米:{cat:"主食",qty:"500g"},鲈鱼:{cat:"肉蛋",qty:"2 条"},杂粮米:{cat:"主食",qty:"500g"},西兰花:{cat:"蔬菜",qty:"3 颗"},牛腩:{cat:"肉蛋",qty:"500g"},娃娃菜:{cat:"蔬菜",qty:"2 颗"},豆腐:{cat:"蔬菜",qty:"2 盒"},冬瓜:{cat:"蔬菜",qty:"1 个"},虾仁:{cat:"肉蛋",qty:"400g"},荞麦面:{cat:"主食",qty:"2 袋"},菜心:{cat:"蔬菜",qty:"2 把"},香菇:{cat:"蔬菜",qty:"300g"},鸡翅:{cat:"肉蛋",qty:"8 个"},三文鱼:{cat:"肉蛋",qty:"300g"},藜麦:{cat:"主食",qty:"300g"},菠菜:{cat:"蔬菜",qty:"2 把"},木耳:{cat:"蔬菜",qty:"1 袋"},里脊肉:{cat:"肉蛋",qty:"400g"},小番茄:{cat:"蔬菜",qty:"1 盒"},茶:{cat:"调料",qty:"1 盒"}},mt=t=>Math.round(t*10)/10;function $a(t,e=.86){return t.map(a=>Rt.find(s=>s.name.replace(/（.*?）/g,"")===a||s.name===a)).filter(Boolean).map(a=>{const s=a;return{name:s.name,kcal:s.kcal,kcalLow:Math.round(s.kcal*.8),kcalHigh:Math.round(s.kcal*1.2),protein:mt(s.protein),fat:mt(s.fat),carb:mt(s.carb),portion:s.portion,confidence:e}})}function _a(t){const e=xa(t).slice(0,4);if(e.length)return{items:e.map(s=>({name:s.name,kcal:s.kcal,kcalLow:Math.round(s.kcal*.8),kcalHigh:Math.round(s.kcal*1.2),protein:mt(s.protein),fat:mt(s.fat),carb:mt(s.carb),portion:s.portion,confidence:.88})),mode:"matched"};const a=480;return{items:[{name:"一份家常正餐（按常见份量估算）",kcal:a,kcalLow:Math.round(a*.65),kcalHigh:Math.round(a*1.35),protein:22,fat:18,carb:52,portion:"按「一荤一素 + 一小碗主食」的常见份量假设",confidence:.42}],mode:"guess"}}function wa(t="平和"){return{items:$a(t==="痰湿"||t==="湿热"?["杂粮饭","白灼西兰花","清蒸鲈鱼"]:t==="气虚"?["米饭","香菇青菜","去皮鸡腿肉"]:["米饭","白灼西兰花","香煎鸡胸肉"],.74),mode:"matched"}}const U=t=>`今天预算 ${t.budget??"—"} kcal，已记 ${t.used??0}，还剩 ${t.remaining??"—"} kcal`+(t.tag?`；体质倾向「${t.tag}」`:"")+(t.allergens&&t.allergens.length?`；忌口：${t.allergens.join("、")}`:"");function Ne(t,e={}){const a=t.trim();if(/外卖|点餐|外面吃|快餐/.test(a))return{text:`点外卖不用纠结，按这个顺序挑就够用了：
1. 先定蛋白质：清蒸鱼、白灼虾、鸡胸、豆腐类优先，避开糖醋和红烧的挂汁。
2. 再定主食：米饭半碗到一碗，或者换成杂粮饭、玉米。
3. 最后补蔬菜：一份清炒或白灼的绿叶菜，油多的过一下水。

按 ${U(e)}，这一餐控制在 ${Math.round((e.remaining??500)/2)} kcal 上下比较合适。订单页截个图发我，我帮你拆一下热量。`,actions:[{label:"记录这一餐",act:"record"},{label:"看看今日预算",act:"home"}]};if(/平台期|不掉|卡住|停住/.test(a))return{text:`平台期通常是三件事叠在一起：水分波动、记录偏差、活动量下降。
先做两个自查：
1. 连续 14 天晨起空腹称重，波动在 0.3kg 以内，才算真的停住（体重本身每天会浮动 0.5-1kg）。
2. 记录有没有「漏记」：饮料、酱料、坚果、同事的零食，这些加起来常有 200-300 kcal。

${U(e)}。如果两周确实没动，先把蛋白质提到每公斤体重 1.6g，再把每日步数加 1500 步，比继续压热量更稳。`,actions:[{label:"记录体重",act:"trend"},{label:"记一餐",act:"record"}]};if(/蛋白|肌肉|掉肌肉/.test(a))return{text:`减脂期蛋白质建议每公斤体重 1.2-1.6g。按你现在的体重，一天大约 ${e.weight?Math.round(e.weight*1.6):90}g 上下。
分摊到三餐更好吸收，比如早餐 20g、午餐 30g、晚餐 30g。
换算成食物：1 个鸡蛋约 6g、100g 鸡胸约 25g、100g 北豆腐约 12g、250ml 牛奶约 8g。

${U(e)}。`,actions:[{label:"记一餐",act:"record"}]};if(/碳水|主食|米饭|面条/.test(a))return{text:`碳水不是敌人，份量和时机更重要。
• 每餐一小碗（约 150g 熟重）是常见起点，训练日可以放到一碗半。
• 优先杂粮饭、玉米、红薯、荞麦面，饱腹感更久。
• 晚餐主食别全砍，容易半夜饿，第二天反而吃多。

${U(e)}。`,actions:[{label:"记一餐",act:"record"}]};if(/水|喝水|饮料/.test(a))return{text:`按 35ml/kg 算，你一天大约 ${e.weight?Math.round(e.weight*35):2100}ml 水，分 6-8 次喝比一次猛灌更好。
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

不评判，记下来就行。记录本身会让这件事变清楚：${U(e)}。`,actions:[{label:"记一餐",act:"record"},{label:"看看今日预算",act:"home"}]};if(/还能吃|剩多少|还剩|够不够|预算还/.test(a)){const s=e.remaining??500;return{text:`今天还剩 ${s} kcal。可以这样安排：
• 正餐一顿按 ${Math.min(700,Math.round(s*.6))} kcal 上下（一掌蛋白 + 一拳主食 + 两拳蔬菜）；
• 留 ${Math.round(s*.25)} kcal 给水果或一杯牛奶，避免晚上饿。

${U(e)}。报一下你打算吃的，我给你带区间的估算。`,actions:[{label:"记一餐",act:"record"},{label:"生成食养计划",act:"plan"}]}}if(/晚饭|晚餐|早餐|午餐|吃什么|怎么吃|搭配|一餐/.test(a)){const s=e.remaining??500,i=Math.min(650,Math.max(300,Math.round(s*.6)));return{text:`按「一掌蛋白 + 一拳主食 + 两拳蔬菜」搭一餐，热量好控也不容易饿：
• 蛋白：清蒸鱼 120g、白灼虾 10 只、鸡胸 100g 或北豆腐 150g（约 120-140 kcal）
• 主食：米饭一小碗 150g（174 kcal），或杂粮饭、玉米一根
• 蔬菜：清炒时蔬 150g（约 90 kcal），油多就过一下水
• 烹调油控制在 10g 以内（约 90 kcal）

这样一餐大约 ${Math.round(i)} kcal。${U(e)}。${s<400?"今天余额偏紧，主食减到半碗、蔬菜加倍更稳。":"余额还宽裕，可以按上面吃。"}`,actions:[{label:"记这一餐",act:"record"},{label:"看看今日预算",act:"home"}]}}return/多少|热量|卡路里|kcal|千卡/.test(a)?{text:`估算热量最稳的方式是拆成「主食 + 蛋白质 + 蔬菜」三块分别估，再加起来。
常见参考：1 小碗米饭 174 kcal、1 个水煮蛋 72 kcal、100g 鸡胸 133 kcal、150g 清炒时蔬约 90 kcal。
误差通常来自油和酱料，一份菜的烹调油常在 5-10g，就是 45-90 kcal。

${U(e)}。把这一餐说给我，我给你一个带区间的估算。`,actions:[{label:"记一餐",act:"record"}]}:{text:`收到。${U(e)}。
你可以直接告诉我「吃了什么」，我会给你一个带区间的估算；也可以问具体的搭配、外卖怎么选、平台期怎么办。
所有估算都是参考值，会有 20% 左右的误差，最终以你自己确认的份量为准。`,actions:[{label:"记一餐",act:"record"},{label:"看看今日预算",act:"home"}]}}const Ma=["今天还能吃多少？","外卖怎么点？","平台期怎么办？","蛋白质要吃多少？"],Ea={};function ie(){const t=k().settings;if(t.apiBase)return t.apiBase.replace(/\/$/,"");const e=Ea?.VITE_API_BASE;return e?String(e).replace(/\/$/,""):""}async function He(){try{const t=ie(),e=await fetch(`${t}/api/config`,{cache:"no-store"});if(!e.ok)throw new Error("bad status");const a=await e.json();return{configured:!!a.configured,assistantName:a.assistantName||""}}catch{return{configured:!1,assistantName:""}}}async function La(t){const{configured:e}=k().settings;if(!e)return Sa(t);const a=ie();try{const s=await fetch(`${a}/api/chat`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:t.message,conversation_id:t.conversationId||"",user_id:"syj-user",context:t.context,images:t.images||[]})});if(!s.ok||!s.body)throw new Error(`HTTP ${s.status}`);const i=s.body.getReader(),n=new TextDecoder;let c="",r="",l="",o=t.conversationId||"",p=!1;for(;;){const{value:g,done:$}=await i.read();if($)break;c+=n.decode(g,{stream:!0});const m=c.split(`

`);c=m.pop()||"";for(const w of m){const b=w.split(`
`).find(z=>z.startsWith("event:")),f=b?b.slice(6).trim():"",y=w.split(`
`).filter(z=>z.startsWith("data:"));if(!y.length)continue;const D=y.map(z=>z.slice(5).trim()).join(`
`);if(D==="[DONE]")continue;let x;try{x=JSON.parse(D)}catch{continue}if(x.conversation_id&&(o=x.conversation_id),x.status==="failed"&&x.last_error&&x.last_error.code){p||(p=!0,t.onError(String(x.last_error.msg||"智能体执行失败")));continue}if(f==="proxy.error"||f==="error"||x.event==="proxy.error"||typeof x.code=="number"&&x.code>0&&!x.type&&!x.content){p=!0,t.onError(x.msg||"智能体暂时不可用");continue}x.type==="answer"&&typeof x.content=="string"&&x.content&&(f.includes("completed")?l=x.content:(r+=x.content,t.onDelta(x.content)))}}if(!p){const g=l||r;g.trim()?t.onDone(g,o):t.onError("没有收到内容（上游未返回文本）")}}catch(s){t.onError(String(s?.message||s))}}function Sa(t){const e=Ne(t.message,Pe(t.context)),a=t.images?.length||0,s=a?`（演示模式：这 ${a} 张图我这边看不到，接入智能体后才能识图）

${e.text}`:e.text;return new Promise(i=>{let n=0;const c=window.setInterval(()=>{const r=3+Math.floor(Math.random()*4),l=s.slice(n,n+r);n+=r,l&&t.onDelta(l),n>=s.length&&(window.clearInterval(c),t.onDone(s,t.conversationId||"demo-conversation"),t.actions=e.actions,i())},26)})}function Ta(t,e){return Ne(t,Pe(e)).actions}function Pe(t){const e={},a=t.match(/今日预算\s*(\d+)/)||t.match(/预算\s*(\d+)/);a&&(e.budget=Number(a[1]));const s=t.match(/已记\s*(\d+)/);s&&(e.used=Number(s[1]));const i=t.match(/还剩\s*(\d+)/);i&&(e.remaining=Number(i[1]));const n=t.match(/体质倾向「(.+?)」/);n&&(e.tag=n[1]);const c=t.match(/体重\s*([\d.]+)kg/);return c&&(e.weight=Number(c[1])),e}async function Da(t){const e=k();try{if(e.settings.configured){const i=ie(),c=await(await fetch(`${i}/api/estimate`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)})).json();if(c?.ok&&Array.isArray(c.items)&&c.items.length)return{items:c.items};if(c?.raw)return{items:[],fallback:!0,raw:c.raw}}}catch{}await new Promise(i=>setTimeout(i,700+Math.random()*500));const a=e.profile?.constitution||"平和";return t.mode==="photo"?{items:wa(a).items}:{items:_a(t.text||"").items}}let B="text",Nt="lunch",qt=!1,P=null,wt="",Q="",N=[],W="",j=null;function ja(){const t=new Date().getHours();return t<10?"breakfast":t<15?"lunch":t<21?"dinner":"snack"}function za(){const t=k();return t.profile?t.consent.health?!0:(L("需要先同意健康数据处理，才能使用记录功能"),!1):(L("先完成建档，才能记录"),!1)}function ne(t){za()&&(B="text",Nt=t||ja(),qt=!1,P=null,wt="",Q="",N=[],W="",At(`<div class="sheet__head">
      <div class="h2">记一餐</div>
      <div class="spacer"></div>
      <span class="badge">${v("sparkles",11)} AI 估算</span>
      <button class="btn btn--icon btn--ghost" data-close>${v("close",18)}</button>
    </div>
    <div class="sheet__body" id="rsBody"></div>`,e=>{j=e,C()}),d("[data-close]")?.addEventListener("click",H))}function C(){j&&(j.innerHTML=qt?Aa():P?Na():Ia(),Se(j),Ha())}function Ia(){const t=[{k:"photo",label:"拍照",icon:"camera"},{k:"text",label:"说一句",icon:"mic"},{k:"search",label:"搜索",icon:"search"}];return`
    <div style="display:flex;flex-direction:column;gap:14px;padding-bottom:8px">
      <div class="chips" style="justify-content:center">
        ${$t.map(e=>`<div class="chip ${Nt===e.key?"chip--on":""}" data-meal="${e.key}">${e.label}</div>`).join("")}
      </div>

      <div class="seg">
        ${t.map(e=>`<div class="seg__item ${B===e.k?"seg__item--on":""}" data-mode="${e.k}" style="display:flex;align-items:center;justify-content:center;gap:5px">
              ${v(e.icon,16)} ${e.label}</div>`).join("")}
      </div>

      ${B==="photo"?Oa():""}
      ${B==="text"?Ra():""}
      ${B==="search"?qa():""}

      <div class="tiny" style="line-height:1.7">
        AI 估算会有约 20% 的误差，会给出热量区间与份量假设，最终以你确认的份量为准。
      </div>
    </div>`}function Oa(){return`
    <div style="text-align:center">
      ${Q?`<img src="${Q}" style="width:100%;max-height:190px;object-fit:cover;border-radius:14px;margin-bottom:10px" alt="">`:`<div style="border:1.5px dashed var(--c-border);border-radius:16px;padding:26px 16px;background:var(--c-surface)">
              <div style="display:flex;justify-content:center;color:var(--c-primary)">${v("camera",34)}</div>
              <div style="font-size:13.5px;font-weight:600;margin-top:8px">拍一张，或者从相册选</div>
              <div class="tiny" style="margin-top:4px">一份餐盘、一碗面都行</div>
            </div>`}
      <input type="file" accept="image/*" capture="environment" id="photoInput" style="display:none">
      <button class="btn btn--primary btn--block" id="pickPhoto" style="margin-top:12px;height:46px">${v("camera",18)} ${Q?"重新拍":"拍照识别"}</button>
      <div class="chips" style="margin-top:10px;justify-content:center">
        <div class="chip" data-sample="中式午餐">试试示例：中式午餐</div>
        <div class="chip" data-sample="面食">试试示例：一碗面</div>
      </div>
    </div>`}function Ra(){return`
    <div class="field">
      <div class="field__label">用一句话说说吃了什么</div>
      <textarea class="input" id="desc" rows="3" style="resize:none;line-height:1.6"
        placeholder="例如：米饭一碗，煎鸡胸一块，还有炒青菜">${E(W)}</textarea>
    </div>
    <div class="chips" style="margin-top:2px">
      ${["米饭一碗 煎鸡胸一块 炒青菜","一碗牛肉面","两个鸡蛋 一杯无糖豆浆","外卖：麻辣烫加鸡胸"].map(t=>`<div class="chip" data-fill="${E(t)}">${E(t)}</div>`).join("")}
    </div>
    <button class="btn btn--primary btn--block" id="doEstimate" style="height:46px;margin-top:4px">${v("sparkles",18)} 让 AI 估一下</button>`}function qa(){const t=Ae(W,40);return`
    <div class="field">
      <input class="input" id="searchInput" placeholder="搜食物，例如：米饭、鸡胸、西兰花" value="${E(W)}">
    </div>
    ${N.length?`<div class="card--soft" style="background:var(--c-primary-soft);border-radius:12px;padding:10px">
            <div class="tiny" style="margin-bottom:6px">已选 ${N.length} 项 · 合计 ${N.reduce((e,a)=>e+a.kcal,0)} kcal</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              ${N.map(e=>`<span class="badge badge--ok" data-del="${e.id}">${E(e.name)} ×${v("close",10)}</span>`).join("")}
            </div>
          </div>`:""}
    <div style="max-height:36vh;overflow-y:auto;border-radius:12px">
      ${t.map(e=>`<div class="rrow" data-add="${e.id}" style="cursor:pointer">
            <div class="rrow__icon" style="width:34px;height:34px">${v("leaf",16)}</div>
            <div class="rrow__main"><div class="rrow__name" style="font-size:13.5px">${E(e.name)}</div><div class="rrow__meta">${E(e.portion)}</div></div>
            <div class="rrow__kcal mono" style="font-size:13px">${e.kcal}</div>
          </div>`).join("")||'<div class="empty"><div class="empty__desc">没找到，换一个关键词试试</div></div>'}
    </div>
    <button class="btn btn--primary btn--block" id="confirmSearch" style="height:46px" ${N.length?"":"disabled"}>确认加入今日记录</button>`}function Aa(){return`<div style="padding:8px 0 18px;text-align:center">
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
  </div>`}function Na(){const t=P||[],e=t.reduce((n,c)=>n+c.kcal,0),a=t.reduce((n,c)=>n+c.kcalLow,0),s=t.reduce((n,c)=>n+c.kcalHigh,0),i=t.length?Math.round(t.reduce((n,c)=>n+c.confidence,0)/t.length*100):0;return wt?`<div class="stack">
      <div class="card" style="background:var(--c-surface-2)">
        <div class="hrow" style="margin-bottom:8px">${xt()}<span class="tiny">智能体返回的是文字，没能拆成结构</span></div>
        <div style="font-size:13px;line-height:1.7;white-space:pre-wrap">${E(wt)}</div>
      </div>
      <div class="field"><div class="field__label">手动填一个总热量，先记上</div>
        <input class="input mono" id="manualKcal" inputmode="numeric" value="500" style="font-size:20px;text-align:center">
      </div>
      <button class="btn btn--primary btn--block" id="confirmFallback" style="height:46px">确认此餐</button>
    </div>`:`<div class="stack">
    <div class="est-card">
      <div class="est-head">
        <span class="est-name">${E(t.map(n=>n.name.replace(/（.*?）/g,"")).join(" + "))}</span>
        ${Te()}${xt()}
      </div>
      <div class="hrow" style="align-items:baseline;gap:8px">
        <span class="est-kcal mono" id="estKcal">${e}</span>
        <span class="tiny">kcal · 区间 ${a}-${s}</span>
      </div>
      <div class="est-range" style="margin-top:2px">按「${E(t[0]?.portion||"常见份量")}」估算，误差约 ±20%</div>
      <div class="est-grid">
        <div><div class="v mono">${Math.round(t.reduce((n,c)=>n+c.protein,0))}g</div><div class="k">蛋白质</div></div>
        <div><div class="v mono">${Math.round(t.reduce((n,c)=>n+c.fat,0))}g</div><div class="k">脂肪</div></div>
        <div><div class="v mono">${Math.round(t.reduce((n,c)=>n+c.carb,0))}g</div><div class="k">碳水</div></div>
      </div>
      <div class="est-assume">份量假设：${t.map(n=>`${E(n.name)}·${E(n.portion)}`).join("；")}</div>
      <div class="hrow" style="gap:6px">
        <span class="tiny">置信度</span>
        <div style="flex:1;height:5px;border-radius:3px;background:var(--c-surface);overflow:hidden">
          <div style="height:100%;width:${i}%;background:${i>70?"var(--c-primary)":"var(--c-orange)"}"></div>
        </div>
        <span class="tiny mono">${i}%</span>
      </div>
    </div>

    <div class="field">
      <div class="field__label">总热量可以自己改</div>
      <input class="input mono" id="editKcal" inputmode="numeric" value="${e}" style="font-size:18px;text-align:center">
    </div>

    <div class="hrow" style="gap:8px">
      <button class="btn btn--ghost" id="reEstimate" style="flex:1">${v("refresh",16)} 重新估</button>
      <button class="btn btn--primary" id="confirmRecord" style="flex:2;height:46px">${v("check",18)} 确认加入记录</button>
    </div>
    <div class="tiny center">确认后会写入今日记录，24 小时内可以修改</div>
  </div>`}function Ha(){j&&(d("[data-close]")?.addEventListener("click",H),S("[data-meal]",j).forEach(t=>t.addEventListener("click",()=>{Nt=t.dataset.meal,C()})),S("[data-mode]",j).forEach(t=>t.addEventListener("click",()=>{B=t.dataset.mode,W="",C()})),d("#pickPhoto",j)?.addEventListener("click",()=>d("#photoInput",j)?.click()),d("#photoInput",j)?.addEventListener("change",t=>{const e=t.target.files?.[0];if(!e)return;const a=new FileReader;a.onload=()=>{Q=String(a.result||""),Bt("photo")},a.readAsDataURL(e)}),S("[data-sample]",j).forEach(t=>t.addEventListener("click",()=>{Q="./assets/sample-plate.svg",Bt("photo")})),S("[data-fill]",j).forEach(t=>t.addEventListener("click",()=>{W=t.dataset.fill||"",C()})),d("#desc",j)?.addEventListener("input",t=>{W=t.target.value}),d("#doEstimate",j)?.addEventListener("click",()=>{const t=d("#desc",j)?.value.trim()||W.trim();if(!t){L("先说说吃了什么");return}W=t,Bt("text")}),d("#searchInput",j)?.addEventListener("input",t=>{W=t.target.value;const e=t.target.selectionStart;C();const a=d("#searchInput",j);a&&(a.focus(),e!=null&&a.setSelectionRange(e,e))}),S("[data-add]",j).forEach(t=>t.addEventListener("click",()=>{const e=Ae("",99).find(a=>a.id===t.dataset.add);e&&!N.find(a=>a.id===e.id)&&(N.push(e),C())})),S("[data-del]",j).forEach(t=>t.addEventListener("click",()=>{N=N.filter(e=>e.id!==t.dataset.del),C()})),d("#confirmSearch",j)?.addEventListener("click",()=>{N.length&&(P=N.map(t=>({name:t.name,kcal:t.kcal,kcalLow:Math.round(t.kcal*.9),kcalHigh:Math.round(t.kcal*1.1),protein:t.protein,fat:t.fat,carb:t.carb,portion:t.portion,confidence:.98})),C())}),d("#reEstimate",j)?.addEventListener("click",()=>{P=null,B=B==="photo"?"photo":"text",C()}),d("#confirmRecord",j)?.addEventListener("click",()=>{const t=d("#editKcal",j),e=Number(t?.value||0);fe(e)}),d("#confirmFallback",j)?.addEventListener("click",()=>{const t=Number(d("#manualKcal",j)?.value||500);P=[{name:"手动确认的一餐",kcal:t,kcalLow:Math.round(t*.8),kcalHigh:Math.round(t*1.2),protein:Math.round(t*.2/4),fat:Math.round(t*.3/9),carb:Math.round(t*.5/4),portion:"按你填写的总热量",confidence:1}],wt="",fe(t)}))}async function Bt(t){qt=!0,C();const e=await Da({mode:t,text:t==="text"?W:void 0,imageData:t==="photo"?Q:void 0});qt=!1,e.fallback?(wt=e.raw||"",P=[]):P=e.items,Q=t==="photo"?Q:"",C()}function fe(t){if(!P||!P.length)return;const e=P;let a=e.reduce((l,o)=>l+o.kcal,0);const s=e.reduce((l,o)=>l+o.protein,0),i=e.reduce((l,o)=>l+o.fat,0),n=e.reduce((l,o)=>l+o.carb,0);t&&t>0&&(a=t);const c=a/(e.reduce((l,o)=>l+o.kcal,0)||a),r={id:st("rec"),date:O(),meal:Nt,source:B==="photo"?"photo":B==="search"?"quick":"text",name:e.map(l=>l.name.replace(/（.*?）/g,"")).join(" + "),items:e,totalKcal:Math.round(a),protein:Math.round(s*c*10)/10,fat:Math.round(i*c*10)/10,carb:Math.round(n*c*10)/10,createdAt:new Date().toISOString(),editableUntil:new Date(Date.now()+24*3600*1e3).toISOString(),userConfirmed:!0};Le(r),P=null,H(),u.render(),setTimeout(()=>{const l=d("#tour-budget");l?.classList.add("flash"),setTimeout(()=>l?.classList.remove("flash"),600)},120),L(`已记录 ${r.totalKcal} kcal，预算已更新`)}function Pa(t){const a=k().records.find(i=>i.id===t);if(!a)return;const s=new Date(a.editableUntil)>new Date;At(`<div class="sheet__head">
      <div class="h2">记录详情</div><div class="spacer"></div>
      <button class="btn btn--icon btn--ghost" data-close>${v("close",18)}</button>
    </div>
    <div class="sheet__body">
      <div class="stack">
        <div class="card">
          <div class="hrow"><div class="h3">${E(a.name)}</div><div class="spacer"></div>${Te()}</div>
          <div class="tiny" style="margin-top:4px">${a.date} · ${$t.find(i=>i.key===a.meal)?.label} · ${a.source==="photo"?"拍照":a.source==="text"?"文字描述":"食物搜索"}</div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:12px;text-align:center">
            <div><div class="mono" style="font-size:16px;font-weight:700">${a.totalKcal}</div><div class="tiny">kcal</div></div>
            <div><div class="mono" style="font-size:16px;font-weight:700">${Math.round(a.protein)}</div><div class="tiny">蛋白 g</div></div>
            <div><div class="mono" style="font-size:16px;font-weight:700">${Math.round(a.fat)}</div><div class="tiny">脂肪 g</div></div>
            <div><div class="mono" style="font-size:16px;font-weight:700">${Math.round(a.carb)}</div><div class="tiny">碳水 g</div></div>
          </div>
        </div>

        <div class="card">
          <div class="h3" style="margin-bottom:8px">明细与份量假设</div>
          ${a.items.map(i=>`<div class="rrow" style="padding:8px 0">
                <div class="rrow__main">
                  <div class="rrow__name" style="font-size:13.5px">${E(i.name)}</div>
                  <div class="rrow__meta">${E(i.portion)} · 置信度 ${Math.round(i.confidence*100)}%</div>
                </div>
                <div class="rrow__kcal mono" style="font-size:13px">${i.kcal}</div>
              </div>`).join("")}
        </div>

        ${s?`<div class="field"><div class="field__label">改成实际的热量</div>
                <input class="input mono" id="detailKcal" inputmode="numeric" value="${a.totalKcal}" style="font-size:18px;text-align:center">
                <div class="tiny">24 小时内可修改，剩余 ${Math.max(0,Math.round((new Date(a.editableUntil).getTime()-Date.now())/36e5))} 小时</div>
              </div>
              <button class="btn btn--primary btn--block" id="saveDetail" style="height:46px">保存修改</button>`:`<div class="disclaimer">这条记录已超过 24 小时，按规则不可再修改。如需更正，可以删掉后重新记录。</div>
              <button class="btn btn--block" id="addAgain" style="height:46px">重新记一条</button>`}

        <button class="btn btn--danger btn--block" id="delRecord">${v("trash",16)} 删除这条记录</button>
        <div class="tiny center">删除后预算会同步退回，5 秒内可撤销</div>
      </div>
    </div>`,i=>{d("[data-close]")?.addEventListener("click",H),d("#saveDetail",i)?.addEventListener("click",()=>{const n=Number(d("#detailKcal",i)?.value||0);if(n<=0){L("热量要大于 0");return}const c=n/(a.totalKcal||n);aa({...a,totalKcal:Math.round(n),protein:Math.round(a.protein*c*10)/10,fat:Math.round(a.fat*c*10)/10,carb:Math.round(a.carb*c*10)/10,aiOriginal:a.aiOriginal||a.totalKcal}),H(),u.render(),L("已更新，预算同步调整")}),d("#addAgain",i)?.addEventListener("click",()=>{H(),ne(a.meal)}),d("#delRecord",i)?.addEventListener("click",()=>{nt({title:"删除这条记录？",body:"删除后今日预算会同步退回，5 秒内可撤销。",actions:[{label:"取消",value:"cancel"},{label:"删除",value:"ok",danger:!0}]}).then(n=>{if(n.value!=="ok")return;const c={...a};ea(a.id),H(),u.render(),L(`已删除 ${a.totalKcal} kcal`,{actionLabel:"撤销",onAction:()=>{Le(c),u.render(),L("已恢复")}})})})})}const be=["平和","气虚","阳虚","阴虚","痰湿","湿热","血瘀","气郁","特禀"],pt=[{title:"一天的精力状态，更像哪一种？",options:[{text:"精力比较稳，白天不太困",score:{平和:2}},{text:"容易累，说话多一点就没劲",score:{气虚:2}},{text:"下午容易燥、手心脚心发热",score:{阴虚:2}},{text:"身体沉，懒得动，容易困重",score:{痰湿:2}}]},{title:"手脚的温度通常是？",options:[{text:"四季都温暖",score:{平和:2}},{text:"经常冰凉，冬天更难暖",score:{阳虚:2}},{text:"手心脚心偏热，喜欢贴凉的东西",score:{阴虚:2}},{text:"忽冷忽热，情绪一波动就变",score:{气郁:2}}]},{title:"面部和头皮出油情况？",options:[{text:"清爽，不太出油",score:{平和:1}},{text:"容易出油，舌苔偏厚",score:{痰湿:2}},{text:"油而且容易长痘、口苦",score:{湿热:2}},{text:"偏干，换季会脱屑",score:{阴虚:1,血瘀:1}}]},{title:"排便情况更接近？",options:[{text:"规律成形，每天差不多",score:{平和:2}},{text:"偏稀、次数多，吃完就想上厕所",score:{气虚:1,阳虚:1}},{text:"偏干，两三天一次",score:{阴虚:2}},{text:"黏马桶，冲不太干净",score:{痰湿:2}}]},{title:"情绪状态更像？",options:[{text:"比较平稳",score:{平和:2}},{text:"容易闷，胸口像堵着一口气",score:{气郁:2}},{text:"容易急躁上火",score:{湿热:1,气郁:1}},{text:"容易紧张、想得多",score:{气郁:1,气虚:1}}]},{title:"皮肤容易出现哪种状况？",options:[{text:"基本正常",score:{平和:1}},{text:"容易淤青，脸色偏暗",score:{血瘀:2}},{text:"容易起红疹、发痒",score:{特禀:2}},{text:"干燥，冬天会起皮",score:{阴虚:1,血瘀:1}}]},{title:"过敏相关的情况？",options:[{text:"基本没有",score:{平和:2}},{text:"花粉、尘螨过敏",score:{特禀:2}},{text:"有明确的食物过敏",score:{特禀:2}},{text:"换季容易鼻子或皮肤不舒服",score:{特禀:1,气虚:1}}]},{title:"出汗情况？",options:[{text:"运动后出汗，平时正常",score:{平和:2}},{text:"稍微动一下就大汗",score:{气虚:2}},{text:"夜里会盗汗",score:{阴虚:2}},{text:"很少出汗，夏天也不太出",score:{阳虚:1,痰湿:1}}]},{title:"口腔感觉更接近？",options:[{text:"正常，没什么特别",score:{平和:2}},{text:"嘴里黏，偏甜腻",score:{痰湿:2}},{text:"口苦口干，想喝凉的",score:{湿热:2}},{text:"口淡没味道，喜欢热饮",score:{阳虚:1,气虚:1}}]},{title:"身体整体感受？",options:[{text:"比较舒服，不怕冷也不怕热",score:{平和:2}},{text:"怕冷，喜欢热饮和暖气",score:{阳虚:2}},{text:"怕热，喜欢冷饮和空调",score:{阴虚:1,湿热:1}},{text:"容易肿、身体沉",score:{痰湿:2}}]}],Ca={平和:{name:"平和",summary:"各项表现比较均衡，属于好打理的一类，重点是别把节奏打乱。",diet:["三餐时间尽量固定，别长时间空着胃","主食粗细各半，蔬菜每天两大捧","吃到七八分饱，比刻意少吃更稳"]},气虚:{name:"气虚",summary:"容易累、稍动就出汗，吃饭要规律，别用「少吃」换疲惫。",diet:["早餐别省，山药、小米这类好消化的主食友好","蛋白质分开到三餐，比一顿吃很多更好吸收","少喝冰饮，饭后散步 10 分钟"]},阳虚:{name:"阳虚",summary:"手脚容易凉、喜欢热饮，饮食上更适合温热做法。",diet:["少生冷、少冰镇，汤和蒸菜更合适","姜枣茶、桂圆这类温性食材适量","早餐吃热的，别空腹喝冷饮"]},阴虚:{name:"阴虚",summary:"容易口干、手心热，补水比补热量更重要。",diet:["多喝温水，少熬夜","豆腐、豆浆、银耳这类润的食材友好","少辛辣、少酒，避免越吃越燥"]},痰湿:{name:"痰湿",summary:"容易困重、舌苔厚，甜腻和油炸是主要需要避开的方向。",diet:["少甜腻、少油炸，奶茶换成无糖茶","薏米、冬瓜、白萝卜这类利水的食材","主食控制份量，晚餐早一点吃"]},湿热:{name:"湿热",summary:"容易出油长痘、口苦，重口味会让状态更明显。",diet:["少辛辣油炸，少烧烤","绿豆、薏米、冬瓜这类清爽的食材","多喝水，少含糖饮料"]},血瘀:{name:"血瘀",summary:"容易淤青、脸色偏暗，久坐是主要需要打断的习惯。",diet:["每小时起来动 2 分钟","深色蔬果、三文鱼这类食材适量","少过咸，多喝水"]},气郁:{name:"气郁",summary:"容易闷、想得多，情绪和进食常常绑在一起，先照顾情绪再谈热量。",diet:["别靠吃东西缓解情绪，先喝口水走一走","规律三餐，别跳餐","柑橘类、萝卜这类清爽食材友好"]},特禀:{name:"特禀",summary:"有明确过敏或换季不适，忌口清单比热量预算更要紧。",diet:["建档里填的忌口，每餐都要先看一遍","新食材少量尝试，别一次吃一大份","外食时先问清配料"]}};function Wa(t){const e=Object.fromEntries(be.map(c=>[c,0]));t.forEach((c,r)=>{const l=pt[r]?.options[c];if(l)for(const[o,p]of Object.entries(l.score))e[o]+=p});const a=be.map(c=>({t:c,v:e[c]})).sort((c,r)=>r.v-c.v),s=a[0],i=a[1];if(s.t==="平和")return{tags:["平和"],detail:e};const n=[s.t];return i.v>0&&s.v-i.v<=1&&n.push(i.t),{tags:n,detail:e}}let zt=[],Z=0,R=null;function Et(){zt=[],Z=0,R=null,Qt()}function Fa(){Et()}function Qt(){d(".quiz-page")?.remove();const t=document.createElement("div");if(t.className="quiz-page",t.style.cssText="position:absolute;inset:0;z-index:44;background:var(--c-bg);display:flex;flex-direction:column;animation:push-in .3s cubic-bezier(.22,.8,.3,1) both",R){const e=R.tags[0],a=Ca[e];t.innerHTML=`
      <div class="hdr" style="border-bottom:1px solid var(--c-border)">
        <button class="btn btn--icon btn--ghost" data-close>${v("close",20)}</button>
        <div class="hdr__title" style="font-size:16px">测评结果</div>
        <div class="spacer"></div>
      </div>
      <div class="page" style="padding-bottom:30px">
        <div class="disclaimer" style="margin:6px 16px 0">养生参考，非医疗诊断；孕产期、未成年及患有疾病者请咨询医生。</div>

        <div class="page-enter" style="padding:16px">
          <div class="card" style="text-align:center;padding:22px 16px">
            <img src="./assets/mascot-plate.webp" class="mascot" width="96" height="96" alt="" style="object-fit:contain">
            <div class="tiny" style="margin-top:6px">你的体质倾向是</div>
            <div class="h1" style="font-size:28px;margin-top:6px;color:var(--c-primary-deep)">${R.tags.join(" · ")}</div>
            <p class="p" style="margin-top:10px">${a.summary}</p>
          </div>

          <div class="card" style="margin-top:12px">
            <div class="h3" style="margin-bottom:10px">这个体质，饮食上可以先做三件事</div>
            <div class="stack stack--sm">
              ${a.diet.map((s,i)=>`<div class="hrow" style="align-items:flex-start;gap:8px">
                    <span class="badge badge--ok" style="margin-top:1px">${i+1}</span>
                    <span style="font-size:13px;line-height:1.6">${s}</span>
                  </div>`).join("")}
            </div>
          </div>

          <div class="card card--soft" style="margin-top:12px">
            <div class="tiny">${R.tags.length>1?"两项分数接近，都列出来了。":"其余体质的分数较低，暂不单列。"}分数仅作饮食方向的参考。</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
              ${Object.entries(R.detail).sort((s,i)=>i[1]-s[1]).slice(0,5).map(([s,i])=>`<span class="badge">${s} ${i}</span>`).join("")}
            </div>
          </div>

          <div class="disclaimer" style="margin-top:14px">养生参考，非医疗诊断；孕产期、未成年及患有疾病者请咨询医生。</div>
        </div>
      </div>
      <div style="padding:12px 16px calc(16px + env(safe-area-inset-bottom))">
        <button class="btn btn--primary btn--block" id="saveResult" style="height:48px">保存结果，用于食养建议</button>
        <button class="btn btn--block" id="redo" style="margin-top:8px">重新测评</button>
      </div>`}else{const e=pt[Z];t.innerHTML=`
      <div class="hdr" style="border-bottom:1px solid var(--c-border)">
        <button class="btn btn--icon btn--ghost" data-close>${v("back",20)}</button>
        <div class="hdr__title" style="font-size:16px">体质测评</div>
        <div class="spacer"></div>
        <span class="tiny mono">${Z+1} / ${pt.length}</span>
      </div>
      <div style="padding:10px 16px 0">
        <div class="progress"><div class="progress__fill" style="width:${(Z+1)/pt.length*100}%"></div></div>
      </div>
      <div class="page" style="padding-bottom:40px">
        <div class="page-enter">
          <div class="h1" style="font-size:19px;margin-top:20px;line-height:1.45">${e.title}</div>
          <div class="stack stack--sm" style="margin-top:18px">
            ${e.options.map((a,s)=>`<div class="opt" data-opt="${s}">
                  <div class="opt__main"><div class="opt__title" style="font-weight:500;font-size:14px;line-height:1.55">${a.text}</div></div>
                  <span style="color:var(--c-text-2)">${v("check",18)}</span>
                </div>`).join("")}
          </div>
          ${Z===pt.length-1?'<div class="disclaimer" style="margin-top:20px">养生参考，非医疗诊断；孕产期、未成年及患有疾病者请咨询医生。</div>':""}
        </div>
      </div>`}it().append(t),d("[data-close]",t)?.addEventListener("click",()=>{t.remove(),R&&u.render()}),S("[data-opt]",t).forEach(e=>e.addEventListener("click",()=>{zt[Z]=Number(e.dataset.opt),Z<pt.length-1?(Z+=1,Qt()):(R=Wa(zt),Qt())})),d("#redo",t)?.addEventListener("click",()=>Et()),d("#saveResult",t)?.addEventListener("click",()=>{if(!R)return;const e=k(),a=R.detail;T({quiz:{answers:[...zt],tags:R.tags,detail:a,at:new Date().toISOString(),history:[...e.quiz?.history||[],{tags:R.tags,at:new Date().toISOString()}]}});const s=Ze();s&&T({profile:{...s,constitution:R.tags[0],constitutionTags:R.tags}}),L("已保存，之后的建议会参考这个体质"),t.remove(),u.render()})}const Va=Object.freeze(Object.defineProperty({__proto__:null,startQuiz:Et,startQuizFromMe:Fa},Symbol.toStringTag,{value:"Module"})),Kt=[["小寒",1,6],["大寒",1,20],["立春",2,4],["雨水",2,19],["惊蛰",3,6],["春分",3,21],["清明",4,5],["谷雨",4,20],["立夏",5,6],["小满",5,21],["芒种",6,6],["夏至",6,21],["小暑",7,7],["大暑",7,23],["立秋",8,8],["处暑",8,23],["白露",9,8],["秋分",9,23],["寒露",10,8],["霜降",10,23],["立冬",11,7],["小雪",11,22],["大雪",12,7],["冬至",12,22]],Ba={立春:"春天从一碗热汤开始",雨水:"湿气渐起，少甜腻",惊蛰:"笋和菌菇正当时",春分:"昼夜平分，三餐也平分",清明:"清淡一点，多绿叶菜",谷雨:"春末养胃，少生冷",立夏:"天热了，水里补回来",小满:"苦味蔬菜可以上桌",芒种:"主食换成杂粮更稳",夏至:"冬瓜薏米是老朋友",小暑:"少油炸，多蒸煮",大暑:"补水比补热量要紧",立秋:"秋天开始，慢慢加蛋白",处暑:"燥起来了，银耳汤安排",白露:"早晚凉，早餐吃热的",秋分:"梨和百合润一润",寒露:"山药莲藕都不错",霜降:"柿子好吃，别空腹吃",立冬:"进补先看脾胃受不受得住",小雪:"一碗萝卜汤，暖胃又清淡",大雪:"热汤热饭，少冰饮",冬至:"饺子可以吃，份量看预算",小寒:"早睡比少吃更管用",大寒:"一年里最冷，热食为主"};function Ka(t=new Date){const e=t.getMonth()+1,a=t.getDate();let s=Kt[Kt.length-1];for(const n of Kt)(e>n[1]||e===n[1]&&a>=n[2])&&(s=n);const i=s[0];return{name:i,text:Ba[i]||"按自己的节奏吃就好"}}function Ua(t=new Date){return["周日","周一","周二","周三","周四","周五","周六"][t.getDay()]}function ye(){const t=k(),e=new Set(t.records.map(i=>i.date));let a=0;const s=new Date;e.has(O(s))||s.setDate(s.getDate()-1);for(let i=0;i<400;i++){const n=O(s);if(!e.has(n))break;a++,s.setDate(s.getDate()-1)}return a}function Ya(t,e,a,s){return a===0?s<10?"今天还没记，先从早餐开始也行。":s<14?"还没记录，吃过的话随手记一句就好。":"今天还没记，现在补一条也不晚。":t>e?"今天稍微超了一点，明天接着记就好，不用往回找。":t<e*.5&&s>=16?"今天还很宽松，晚餐可以吃得踏实一点。":t<e*.3?"记下来了。接下来按自己的节奏走就好。":"节奏挺稳的，保持记录就够了。"}function ke(){const t=k(),e=t.profile,a=new Date;if(!e)return`<div class="page page-enter">
      <div class="hdr">
        <img src="./assets/mascot-hero.webp" class="mascot mascot--float" width="54" height="54" alt="" style="object-fit:contain">
        <div><div class="hdr__title">${ve(a)}</div><div class="hdr__sub">还没建档，预算还没算</div></div>
      </div>
      <div class="empty">
        <img class="empty__mascot mascot" src="./assets/mascot-think.webp" alt="">
        <div class="empty__title">先花一分钟建档</div>
        <div class="empty__desc">身高、体重、活动量和目标填一下，就能算出今天的热量预算。</div>
        <button class="btn btn--primary" id="toOnboard" style="margin-top:8px">去建档</button>
      </div>
    </div>`;const s=et(e),i=It(),n=se(i),c=Math.max(0,s.budget-n.kcal),r=n.kcal>s.budget,l=s.budget?n.kcal/s.budget*100:0,o=Ka(a),p=!!t.quiz,g=ze(t.weights),$=i.length===0,m=$t.map(w=>{const b=i.filter(f=>f.meal===w.key);return b.length?`<div style="margin-top:12px">
      <div class="hrow" style="margin-bottom:6px">
        <span style="color:var(--c-text-2);display:flex">${v(w.icon,15)}</span>
        <span class="tiny" style="font-weight:700">${w.label}</span>
        <span class="spacer"></span>
        <span class="tiny mono">${b.reduce((f,y)=>f+y.totalKcal,0)} kcal</span>
      </div>
      ${b.map(f=>`<div class="rrow" data-rec="${f.id}">
        <div class="rrow__icon">${v("leaf",18)}</div>
        <div class="rrow__main">
          <div class="rrow__name">${f.name}</div>
          <div class="rrow__meta">${f.source==="photo"?"拍照":f.source==="text"?"文字":"搜索"} · ${f.items.length} 项 · 蛋白 ${Math.round(f.protein)}g</div>
        </div>
        <div class="rrow__kcal mono">${f.totalKcal}</div>
      </div>`).join("")}
    </div>`:""}).join("");return`<div class="page page-enter">
    <div class="hdr">
      <img src="./assets/mascot-hero.webp" class="mascot mascot--float" width="54" height="54" alt="" style="object-fit:contain">
      <div style="flex:1;min-width:0">
        <div class="hdr__title">${ve(a)}</div>
        <div class="hdr__sub">${a.getMonth()+1}月${a.getDate()}日 ${Ua(a)} · 今日已记 ${i.length} 餐${ye()>1?` · 连续 ${ye()} 天`:""}</div>
      </div>
      <span class="badge">${o.name}</span>
    </div>

    <div class="stack stagger">
      <div class="card card--v2" id="tour-budget" style="padding:14px 16px 13px">
        <div class="hrow" style="align-items:center;gap:16px">
          ${ia({size:118,stroke:11,percent:l,color:r?"var(--c-orange)":"var(--c-primary)",center:`<div class="ring-kcal mono" id="ringRemain" data-to="${c}">${c}</div><div class="ring-label">kcal 可用</div>`})}
          <div style="flex:1;min-width:0">
            <div class="ledger">
              <div class="ledger__row">今日预算 <b class="mono">${s.budget}</b> kcal</div>
              <div class="ledger__row">已记录 <b class="mono">${n.kcal}</b> kcal</div>
              <div class="ledger__row ledger__row--hi">${r?"已超出":"还可安排"} <b class="mono">${r?n.kcal-s.budget:c}</b> kcal</div>
            </div>
            <div class="tiny" style="margin-top:9px;line-height:1.55">${$?"还没有记录，记一餐就实时更新":`已用掉今日预算的 ${Math.min(100,Math.round(l))}%`}</div>
          </div>
        </div>

        <div class="stack stack--sm" style="margin-top:12px">
          ${[{k:"蛋白质",v:n.protein,target:s.protein,color:"var(--c-blue)",unit:"g"},{k:"脂肪",v:n.fat,target:s.fat,color:"var(--c-yellow)",unit:"g"},{k:"碳水",v:n.carb,target:s.carb,color:"var(--c-primary)",unit:"g"}].map(w=>`<div class="nut">
                <div class="nut__head"><span>${w.k}</span><span><span class="nut__val mono">${Math.round(w.v)}</span><span class="mono"> / ${w.target}${w.unit}</span></span></div>
                <div class="nut__track"><div class="nut__fill" style="width:${Math.min(100,w.v/(w.target||1)*100)}%;background:${w.color}"></div></div>
              </div>`).join("")}
          ${n.kcal===0?'<div class="nut__empty" style="margin-top:2px">记一餐后，这里会显示三大营养素的完成进度</div>':""}
        </div>
      </div>

      <div class="card" style="display:flex;gap:10px;align-items:center">
        <img src="./assets/mascot-hero.webp" class="mascot" width="40" height="40" alt="" style="object-fit:contain">
        <div style="flex:1;min-width:0">
          <div class="h3" style="font-size:13.5px">${Ya(n.kcal,s.budget,i.length,a.getHours())}</div>
          <div class="tiny" style="margin-top:3px">${$?"记一餐就能看到预算变化":`还剩 ${c} kcal，想问问怎么安排？`}</div>
        </div>
        <button class="btn btn--sm btn--line" id="goChat">问管家</button>
      </div>

      <div class="hrow" style="margin:2px 2px 0">
        <span class="h2">今日记录</span>
        <span class="spacer"></span>
        ${i.length?`<span class="tiny">全部 ${i.length} 条</span>`:""}
      </div>

      <div class="card card--flat" style="padding:6px 16px 10px">
        ${i.length?m:`<div class="rrow" style="padding:14px 2px">
                <div class="rrow__icon" style="width:38px;height:38px">${v("plus",18)}</div>
                <div class="rrow__main">
                  <div class="rrow__name">今天还没有记录</div>
                  <div class="rrow__meta">拍张照，或者说一句「米饭一碗」</div>
                </div>
                <button class="btn btn--sm btn--line" id="emptyAdd">记一餐</button>
              </div>`}
      </div>

      <div class="card card--decider">
        <div class="cdr-ico">${v("sparkles",18)}</div>
        <div style="flex:1;min-width:0">
          <div class="h3" style="font-size:13.5px">今晚吃什么？</div>
          <div class="tiny" style="margin-top:2px">还剩 ${c} kcal${Math.round(s.protein-n.protein)>10?` · 蛋白差 ${Math.round(s.protein-n.protein)}g`:""}，3 秒帮你定</div>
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

      ${p?"":`<div class="card" style="display:flex;gap:12px;align-items:center">
              <div style="width:40px;height:40px;border-radius:12px;background:var(--c-primary-soft);display:flex;align-items:center;justify-content:center;color:var(--c-primary-deep)">${v("leaf",18)}</div>
              <div style="flex:1"><div class="h3" style="font-size:13.5px">还没做体质测评</div><div class="tiny" style="margin-top:2px">10 题，约 1 分钟，用来调整食养方向</div></div>
              <button class="btn btn--sm btn--line" id="toQuiz">去测评</button>
            </div>`}

      ${g?`<div class="card" style="display:flex;gap:12px;align-items:center;border-left:3px solid var(--c-yellow)">
              <div style="flex:1"><div class="h3" style="font-size:13.5px">体重最近两周比较平</div><div class="tiny" style="margin-top:2px">可能是水分波动或记录偏差，看看管家怎么说</div></div>
              <button class="btn btn--sm btn--line" id="plateauAsk">去看看</button>
            </div>`:""}

      <div class="tiny center" style="margin-top:6px;line-height:1.7">
        热量与营养均为估算值，误差约 20%${xt()?" · ":""}${xt()}<br>
        养生参考，非医疗诊断
      </div>
      <div style="height:6px"></div>
    </div>
  </div>`}function xe(t){Se(t),d("#toOnboard",t)?.addEventListener("click",()=>{F(()=>Promise.resolve().then(()=>qe),void 0,import.meta.url).then(a=>{a.onboardStart(!0),Ja()})}),d("#goChat",t)?.addEventListener("click",()=>u.goTab("chat")),d("#openDecider",t)?.addEventListener("click",()=>{F(()=>import("./decider-BEfcxSKw.js"),[],import.meta.url).then(a=>a.openDecider())}),d("#emptyAdd",t)?.addEventListener("click",()=>u.openRecord()),d("#toQuiz",t)?.addEventListener("click",()=>Et()),d("#plateauAsk",t)?.addEventListener("click",()=>{u.goTab("chat"),setTimeout(()=>{const a=d("#chatInput");a&&(a.value="平台期怎么办？",a.focus())},220)}),S("[data-rec]",t).forEach(a=>a.addEventListener("click",()=>Pa(a.dataset.rec||"")));const e=k();e.settings.tour!==null&&e.settings.tour===0&&e.profile&&setTimeout(()=>{ca([{selector:"#tour-budget",title:"今日热量钱包",text:"预算、已用、剩余都在这张卡上，记一餐就实时更新。"},{selector:".tabbar__fab",title:"10 秒记一餐",text:"拍照、说一句、搜食物都从这里进。",mascot:"./assets/mascot-plate.webp"},{selector:'[data-tab="chat"]',title:"随时问管家",text:"预算不够怎么吃、外卖怎么点，都可以直接问。",mascot:"./assets/mascot-think.webp"}],()=>{const a=k();T({settings:{...a.settings,tour:null,coachDone:!0}}),L("可以开始了，先记一餐试试")})},420)}function Ja(){u.render()}const Ce=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),Qa=[{re:/^(?:✅|✔️|✔)\s*/,name:"check",tone:"ok"},{re:/^(?:❌|✖️|✖|⛔)\s*/,name:"close",tone:"bad"},{re:/^(?:⚠️|⚠|❗|!)\s*/,name:"alert",tone:"warn"},{re:/^(?:💡|🔎|📌)\s*/,name:"sparkles",tone:"tip"},{re:/^(?:🔥|⚡)\s*/,name:"fire",tone:"hot"},{re:/^(?:🟢)\s*/,name:"",tone:"dot-ok"},{re:/^(?:🟡)\s*/,name:"",tone:"dot-warn"},{re:/^(?:🔴)\s*/,name:"",tone:"dot-bad"}];function ce(t,e=!1){for(const a of Qa){if(!a.re.test(t))continue;const s=t.replace(a.re,""),i=a.name?`<span class="md-pill__i">${v(a.name,13)}</span>`:'<span class="md-pill__dot"></span>';return e||s.length>16?`<span class="md-mark md-mark--${a.tone}">${i}</span>${K(s)}`:`<span class="md-pill md-pill--${a.tone}">${i}${K(s)}</span>`}return null}function K(t){let e=Ce(t);const a=[];return e=e.replace(/`([^`]+)`/g,(s,i)=>(a.push(i),`\0C${a.length-1}\0`)),e=e.replace(/\*\*\*([^*]+)\*\*\*/g,"<strong><em>$1</em></strong>").replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/(^|[\s（(，。、])\*([^*\n]+)\*(?=[\s）)，。、]|$)/g,"$1<em>$2</em>").replace(/~~([^~]+)~~/g,"<del>$1</del>").replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>').replace(/(^|[\s(（])(https?:\/\/[^\s<）)]+)/g,'$1<a href="$2" target="_blank" rel="noopener">$2</a>').replace(/(\d+(?:[.,]\d+)?)\s*(kcal|千卡|大卡|克|毫升|ml|g|%)/gi,(s,i,n)=>`<span class="md-num2">${i}<i class="md-u">${n}</i></span>`),e=e.replace(/\u0000C(\d+)\u0000/g,(s,i)=>`<code>${a[Number(i)]}</code>`),e}const Ga=t=>/^[\d.,+\-~%≈<>（）()\s]*(?:kcal|千卡|大卡|g|克|ml|毫升|份|个|次|天|小时)?[\d.,+\-~%≈<>（）()\s]*$/i.test(t.trim()),Xa=t=>/^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$/.test(t);function Gt(t){let e=t.trim();return e.startsWith("|")&&(e=e.slice(1)),e.endsWith("|")&&(e=e.slice(0,-1)),e.split("|").map(a=>a.trim())}const Za=t=>Gt(t).map(a=>{const s=a.startsWith(":"),i=a.endsWith(":");return s&&i?"center":i?"right":"left"}),ts=[{re:/早餐|午餐|晚餐|加餐|夜宵|餐次/,name:"calendar"},{re:/热量|能量|kcal|卡/,name:"fire"},{re:/蛋白|肉|蛋|鱼/,name:"drumstick"},{re:/主食|碳水|谷|米|面/,name:"wheat"},{re:/蔬菜|绿叶|青菜/,name:"leaf"},{re:/水|汤|饮/,name:"droplet"}];function es(t,e,a){const s=ce(t),i=["md-t-"+e];a&&i.push("md-first"),Ga(t)&&i.push("md-num");let n=s||K(t);if(a&&!s){const c=ts.find(r=>r.re.test(t));c&&(n=`<span class="md-cell__ico">${v(c.name,13)}</span>${n}`)}return`<td class="${i.join(" ")}">${n}</td>`}function as(t,e){const a=Za(e),s=Gt(t[0]),i=t.slice(1).map(Gt),n=s.map((r,l)=>`<th class="md-t-${a[l]||"left"}">${K(r)}</th>`).join(""),c=i.map(r=>`<tr>${r.map((l,o)=>es(l,a[o]||"left",o===0)).join("")}</tr>`).join("");return`<div class="md-table"><div class="md-table__inner"><table><thead><tr>${n}</tr></thead><tbody>${c}</tbody></table></div></div>`}const ss=[{re:/热量|能量|卡路里|kcal|油脂|脂肪|油炸/,name:"fire"},{re:/蛋白|肉|蛋|鱼|水产|豆/,name:"drumstick"},{re:/主食|碳水|谷|米|面|薯/,name:"wheat"},{re:/水|饮|盐|汤/,name:"droplet"},{re:/早餐/,name:"sunrise"},{re:/午餐|中餐/,name:"sun"},{re:/晚餐|夜宵|晚间/,name:"sunset"},{re:/加餐|零食|甜|水果/,name:"cookie"},{re:/份量|克数|总量|预算|估算/,name:"scale"},{re:/中医|体质|忌口|过敏/,name:"shield"},{re:/运动|跑步|走路|消耗/,name:"trend"},{re:/时间|几点|餐次|间隔/,name:"calendar"}];function is(t,e){const a=ss.find(o=>o.re.test(e))?.name||"leaf";if(t>=4)return`<h4 class="md-h md-h4">${K(e)}</h4>`;const s=e.match(/^(\d{1,2})\s*[·.、)]\s*(.*)$/),i=s?s[1]:"",n=s?s[2]:e,c=n.indexOf("·"),r=c>0?n.slice(0,c).trim():"",l=c>0?n.slice(c+1).trim():n;return`<h3 class="md-h md-h3 md-h3--rich">
    ${i?`<span class="md-h3__num">${i}</span>`:`<span class="md-h3__ico">${v(a,15)}</span>`}
    <span class="md-h3__body">${r?`<span class="md-h3__src">${K(r)}</span>`:""}<span class="md-h3__title">${K(l)}</span></span>
  </h3>`}function ns(t){let e="",a=-1,s="";for(const i of t){const n=Math.min(2,Math.floor(i.indent/2));if(n>a)for(let r=a;r<n;r++)s=i.ordered?"ol":"ul",e+=`<${s}>`,a++;else if(n<a)for(;a>n;)e+=`</${s}>`,a--;const c=ce(i.text,!0);e+=c?`<li class="md-li--marked">${c}</li>`:`<li>${K(i.text)}</li>`}for(;a>=0;)e+=`</${s}>`,a--;return`<div class="md-list">${e}</div>`}function We(t){const e=String(t||"").replace(/\r\n?/g,`
`).replace(/\u0000/g,"").split(`
`);let a="",s=0;const i=n=>{if(!n.length)return"";const c=n.join(`
`).trim();return c?`<p>${(c.includes(`
`)?null:ce(c))||K(c).replace(/\n/g,"<br>")}</p>`:""};for(;s<e.length;){const c=e[s].trim();if(!c){s++;continue}if(c.startsWith("```")){const o=c.slice(3).trim(),p=[];for(s++;s<e.length&&!e[s].trim().startsWith("```");)p.push(e[s]),s++;s++,a+=`<pre class="md-code${o?" md-code--"+o.replace(/[^a-z0-9]/gi,""):""}"><code>${Ce(p.join(`
`))}</code></pre>`;continue}const r=c.match(/^(#{1,6})\s+(.*)$/);if(r){const o=Math.min(4,r[1].length);a+=is(o,r[2]),s++;continue}if(/^(-{3,}|\*{3,}|_{3,})$/.test(c)){a+='<hr class="md-hr">',s++;continue}if(c.includes("|")&&s+1<e.length&&Xa(e[s+1])){const o=[c],p=e[s+1];for(s+=2;s<e.length&&e[s].trim().includes("|")&&e[s].trim();)o.push(e[s].trim()),s++;a+=as(o,p);continue}if(c.startsWith(">")){const o=[];for(;s<e.length&&e[s].trim().startsWith(">");)o.push(e[s].trim().replace(/^>\s?/,"")),s++;a+=`<blockquote class="md-quote">${o.map(p=>K(p)).join("<br>")}</blockquote>`;continue}if(/^([-*+]|\d+[.)])\s+/.test(c)){const o=[];for(;s<e.length;){const p=e[s],g=p.trim(),$=g.match(/^([-*+]|\d+[.)])\s+(.*)$/);if(!$){if(!g)break;o.length&&(o[o.length-1].text+=" "+g),s++;continue}const m=p.length-p.trimStart().length;o.push({indent:m,ordered:/\d/.test($[1]),text:$[2]}),s++}a+=ns(o);continue}const l=[];for(;s<e.length&&e[s].trim()&&!/^(#{1,6}\s|>|```|[-*+]\s|\d+[.)]\s)/.test(e[s].trim());)l.push(e[s]),s++;l.length||(l.push(e[s]||""),s++),a+=i(l)}return a}let A=[];const bt=3;function $e(){const e=k().profile;if(!e)return"<context>未建档</context>";const a=et(e),s=se(It()),i=new Date().getFullYear()-e.birthYear,n=It().map(c=>`${c.meal==="breakfast"?"早餐":c.meal==="lunch"?"午餐":c.meal==="dinner"?"晚餐":"加餐"}${c.totalKcal}kcal`).join("、");return`<context>用户档案：${e.sex==="female"?"女":"男"}/${i}岁/身高${e.height}cm/体重${e.weight}kg/活动系数${e.activity}/目标${e.goal==="lose"?`减到${e.targetWeight}kg`:"维持"}；今日已记录：${n||"暂无"}；今日预算${a.budget}kcal，已记${s.kcal}kcal，还剩${Math.max(0,a.budget-s.kcal)}kcal；体质倾向：${e.constitution||"未测"}；忌口：${e.allergens.length?e.allergens.join("、"):"无"}</context>`}function Ut(){document.querySelectorAll(".md-table").forEach(t=>{const e=t.querySelector(".md-table__inner");e&&t.classList.toggle("md-table--scroll",e.scrollWidth>e.clientWidth+6)})}function cs(){const t=k(),e=t.chat.msgs,a=t.profile,s=a?et(a):null,i=se(It()),n=s?Math.max(0,s.budget-i.kcal):0,c=!e.length,r=l=>{if(l.role==="user"){const o=l.images?.length?`<div class="msg__imgs">${l.images.map(p=>`<img class="msg__img" src="${p}" alt="">`).join("")}</div>`:"";return`<div class="msg msg--user" data-mid="${l.id}"><div class="msg__stack">${o}${l.text?`<div class="msg__bubble">${E(l.text)}</div>`:""}</div></div>`}return`<div class="msg msg--ai" data-mid="${l.id}">
      <img class="msg__avatar mascot" src="./assets/mascot-hero.webp" alt="">
      <div class="msg__col">
        <div class="msg__bubble md">${We(l.text)}${l.streaming?'<span class="typing"></span>':""}</div>
        <div class="msg__meta">
          ${xt()}
          <button class="msg__fb ${l.feedback==="up"?"msg__fb--on":""}" data-fb="up" data-mid="${l.id}">有用</button>
          <button class="msg__fb ${l.feedback==="down"?"msg__fb--on":""}" data-fb="down" data-mid="${l.id}">不准</button>
        </div>
        ${l.actions&&l.actions.length?`<div class="msg__actions">${l.actions.map(o=>`<button class="msg__action" data-act="${o.act}">${E(o.label)}</button>`).join("")}</div>`:""}
      </div>
    </div>`};return`<div class="chat-page">
    <div class="hdr" style="border-bottom:1px solid var(--c-border)">
      <img src="./assets/mascot-hero.webp" class="mascot" width="44" height="44" alt="" style="object-fit:contain">
      <div style="flex:1">
        <div class="hdr__title" style="font-size:17px">${E(t.settings.assistantName)}</div>
        <div class="hdr__sub"><span class="dot-live"></span>在线 · 今日还可安排 ${n} kcal</div>
      </div>
      <button class="btn btn--icon btn--ghost" id="clearChat" title="开启新会话">${v("refresh",18)}</button>
    </div>

    <div class="chat-scroll" id="chatScroll">
      ${c?`<div class="chat-welcome">
              <img class="chat-welcome__mascot" src="./assets/mascot-hero.webp" alt="">
              <div class="chat-welcome__title">我是${E(t.settings.assistantName)}</div>
              <div class="chat-welcome__desc">一句话、一张照片都能聊。回答会参考你的档案和今天的记录。</div>
              <div class="chat-caps">
                <button class="chat-cap" data-quick="今天还能吃多少？">
                  <span class="chat-cap__ico">${v("scale",18)}</span>
                  <b>今天怎么吃</b><i>按剩余预算排一天</i>
                </button>
                <button class="chat-cap" data-quick="外卖怎么点？">
                  <span class="chat-cap__ico">${v("drumstick",18)}</span>
                  <b>外卖怎么点</b><i>给出可落地的搭配</i>
                </button>
                <button class="chat-cap" data-quick="平台期怎么办？">
                  <span class="chat-cap__ico">${v("trend",18)}</span>
                  <b>平台期怎么办</b><i>先看数据再给判断</i>
                </button>
                <button class="chat-cap" data-cap="photo">
                  <span class="chat-cap__ico">${v("camera",18)}</span>
                  <b>拍一张估热量</b><i>拍下这盘菜就行</i>
                </button>
              </div>
            </div>`:e.map(r).join("")}
    </div>

    <div class="chat-chips" style="padding:0 12px 8px">
      <div class="chips">
        ${Ma.map(l=>`<div class="chip" data-quick="${E(l)}">${E(l)}</div>`).join("")}
      </div>
    </div>

    <div class="chat-tray" id="chatTray" ${A.length?"":"hidden"}>
      ${A.map((l,o)=>`<div class="chat-thumb"><img src="${l}" alt=""><button class="chat-thumb__x" data-rm="${o}" aria-label="移除">×</button></div>`).join("")}
    </div>

    <div class="chat-bar">
      <button class="chat-plus" id="chatPlus" title="拍照、发图或提问">${v("camera",20)}</button>
      <input class="chat-input" id="chatInput" placeholder="发消息，也可以发图让我看看">
      <button class="btn btn--icon btn--primary" id="chatSend" title="发送">${v("send",18)}</button>
    </div>
    <input type="file" id="pickCam" accept="image/*" capture="environment" hidden>
    <input type="file" id="pickAlbum" accept="image/*" multiple hidden>
  </div>`}function ls(t){const e=d("#chatScroll",t);e&&(e.scrollTop=k().chat.msgs.length?e.scrollHeight:0),requestAnimationFrame(Ut);const a=async(r,l=[])=>{const o=k(),p=r.trim();if(!p&&!l.length)return;if(!o.profile){L("先完成建档，我才能按你的数据回答");return}const g=st("msg");de({id:g,role:"user",text:p,images:l.length?l.slice(0,bt):void 0,at:new Date().toISOString()}),A=[];const $=st("msg");de({id:$,role:"ai",text:"",at:new Date().toISOString(),streaming:!0}),u.render();const m=d("#chatScroll");m&&(m.scrollTop=m.scrollHeight);const w=()=>d(`[data-mid="${$}"] .msg__bubble`);let b=0;await La({message:p,images:l.slice(0,bt),context:$e(),conversationId:o.chat.conversationId,onDelta:f=>{const y=w();if(!y)return;const D=(y.dataset.full||"")+f;y.dataset.full=D;const x=Date.now();if(x-b<50)return;b=x,y.innerHTML=We(D)+'<span class="typing"></span>';const z=d("#chatScroll");z&&(z.scrollTop=z.scrollHeight),Ut()},onDone:(f,y)=>{const D=o.settings.configured?[]:Ta(p,$e());Ft($,{text:f||"（没有收到回复）",streaming:!1,actions:D});const x=k();x.chat.conversationId=y,u.render();const z=d("#chatScroll");z&&(z.scrollTop=z.scrollHeight),Ut()},onError:f=>{const y=/扣子|4015|4002|令牌|发布/.test(f);Ft($,{text:y?`⚠️ ${f}`:`AI 有点忙（${f}）。你可以先用「记一餐」手动记，或者稍后再问一次。`,streaming:!1}),u.render()}})};d("#chatSend",t)?.addEventListener("click",()=>{const r=d("#chatInput",t),l=r?.value||"";r&&(r.value=""),a(l,A)}),d("#chatInput",t)?.addEventListener("keydown",r=>{if(r.key==="Enter"&&!r.shiftKey){r.preventDefault();const l=d("#chatInput",t),o=l?.value||"";l&&(l.value=""),a(o,A)}}),S("[data-quick]",t).forEach(r=>r.addEventListener("click",()=>a(r.dataset.quick||""))),S("[data-cap]",t).forEach(r=>r.addEventListener("click",()=>{r.dataset.cap==="photo"&&d("#pickCam",t)?.click()})),S("[data-fb]",t).forEach(r=>r.addEventListener("click",()=>{const l=r.dataset.mid||"",o=r.dataset.fb;Ft(l,{feedback:o}),L(o==="up"?"记下了，会往这个方向调":"收到，会记录这次偏差"),u.render()})),S("[data-act]",t).forEach(r=>r.addEventListener("click",()=>{const l=r.dataset.act;l==="record"?u.openRecord():l==="home"?u.goTab("home"):l==="plan"?u.goTab("plan"):l==="trend"&&u.goTab("trend")}));const s=()=>d("#chatTray",t),i=()=>{const r=s();r&&(r.hidden=!A.length,r.innerHTML=A.map((l,o)=>`<div class="chat-thumb"><img src="${l}" alt=""><button class="chat-thumb__x" data-rm="${o}" aria-label="移除">×</button></div>`).join(""),S("[data-rm]",r).forEach(l=>l.addEventListener("click",()=>{A.splice(Number(l.dataset.rm||0),1),i()})))},n=r=>new Promise((l,o)=>{const p=URL.createObjectURL(r),g=new Image;g.onload=()=>{const m=Math.min(1,1280/Math.max(g.width,g.height)),w=Math.max(1,Math.round(g.width*m)),b=Math.max(1,Math.round(g.height*m)),f=document.createElement("canvas");f.width=w,f.height=b;const y=f.getContext("2d");if(!y){URL.revokeObjectURL(p),o(new Error("canvas 不可用"));return}y.drawImage(g,0,0,w,b),URL.revokeObjectURL(p),l(f.toDataURL("image/jpeg",.82))},g.onerror=()=>{URL.revokeObjectURL(p),o(new Error("图片读取失败"))},g.src=p}),c=async r=>{if(!r||!r.length)return;const l=bt-A.length;if(l<=0){L(`最多一次发 ${bt} 张图`);return}const o=Array.from(r).filter(g=>g.type.startsWith("image/")).slice(0,l);for(const g of o)try{A.push(await n(g))}catch{L("这张图读不出来，换一张试试")}i();const p=d("#chatInput",t);p&&A.length&&(p.placeholder="加一句话说明，或者直接发送让我看图")};d("#chatPlus",t)?.addEventListener("click",()=>{At(`<div class="sheet__head"><div class="sheet__title">想让我做什么</div></div>
       <div class="sheet__body">
         <div class="sheet__list">
           <button class="sheet__opt" data-opt="photo">${v("camera",22)}<span><b>拍照</b><i>拍下这盘菜，我来估热量</i></span></button>
           <button class="sheet__opt" data-opt="album">${v("file",22)}<span><b>从相册选</b><i>一次最多 ${bt} 张</i></span></button>
           <button class="sheet__opt" data-opt="ask">${v("chat",22)}<span><b>直接提问</b><i>预算、外卖、平台期都能问</i></span></button>
           <button class="sheet__opt" data-opt="record">${v("drumstick",22)}<span><b>记一餐</b><i>手动记录，顺手算好热量</i></span></button>
         </div>
       </div>`,r=>{S("[data-opt]",r).forEach(l=>l.addEventListener("click",()=>{const o=l.dataset.opt;H(),o==="photo"?d("#pickCam",t)?.click():o==="album"?d("#pickAlbum",t)?.click():o==="ask"?setTimeout(()=>d("#chatInput",t)?.focus(),120):o==="record"&&u.openRecord()}))})}),d("#pickCam",t)?.addEventListener("change",r=>{const l=r.target;c(l.files),l.value=""}),d("#pickAlbum",t)?.addEventListener("change",r=>{const l=r.target;c(l.files),l.value=""}),i(),d("#clearChat",t)?.addEventListener("click",()=>{nt({title:"开启新会话？",body:"当前对话会清空，历史记录不受影响。",actions:[{label:"取消",value:"cancel"},{label:"新会话",value:"ok",primary:!0}]}).then(r=>{r.value==="ok"&&(sa(),A=[],u.render(),L("已开启新会话"))})})}function _e(t,e){return t[Math.floor(e()*t.length)%t.length]}function os(t){let e=t||1;return()=>(e=(e*9301+49297)%233280,e/233280)}function Fe(t,e){const a=et(t),s=t.constitutionTags?.length?t.constitutionTags:[t.constitution||"平和"],i=os(Date.now()%1e5),n=b=>b.tier<=e.tier&&!e.allergens.some(f=>f&&b.name.includes(f.replace(/过敏/g,""))),c=Vt.filter(b=>b.meal==="breakfast"&&n(b)),r=Vt.filter(b=>b.meal==="main"&&n(b)),l=Vt.filter(b=>b.meal==="snack"&&n(b)),o=b=>b.tags.filter(f=>s.includes(f)).length,p=[],g=new Date;for(let b=0;b<7;b++){const f=new Date(g);f.setDate(g.getDate()+b);const y=`${f.getFullYear()}-${String(f.getMonth()+1).padStart(2,"0")}-${String(f.getDate()).padStart(2,"0")}`;let D=[],x=1/0;for(let ct=0;ct<16;ct++){const X=new Set,lt=Dt=>{let ot=Dt.filter(Ct=>!X.has(Ct.name));ot.length||(ot=Dt);const le=ot.filter(Ct=>o(Ct)>0),oe=le.length&&i()>.35?_e(le,i):_e(ot,i);return X.add(oe.name),oe},Lt=lt(c),St=lt(r),Tt=lt(r),ut=a.budget*.1>60&&l.length?lt(l):null,Ht=[{meal:"breakfast",items:[{name:Lt.name,portion:Lt.portion,kcal:Lt.kcal}],kcal:Lt.kcal},{meal:"lunch",items:[{name:St.name,portion:St.portion,kcal:St.kcal}],kcal:St.kcal},{meal:"dinner",items:[{name:Tt.name,portion:Tt.portion,kcal:Tt.kcal}],kcal:Tt.kcal}];ut&&Ht.push({meal:"snack",items:[{name:ut.name,portion:ut.portion,kcal:ut.kcal}],kcal:ut.kcal});const Ye=Ht.reduce((Dt,ot)=>Dt+ot.kcal,0),Pt=Math.abs(Ye-a.budget);if(Pt<x&&(x=Pt,D=Ht),Pt/a.budget<.06)break}const z=D.reduce((ct,X)=>ct+X.kcal,0);p.push({day:b+1,date:y,meals:D,total:z})}const $=Object.keys(ue).map(b=>({kw:b,key:b})),m=new Set;p.forEach(b=>b.meals.forEach(f=>f.items.forEach(y=>{$.forEach(({kw:D,key:x})=>{y.name.includes(D)&&m.add(x)})})));const w=new Map;return m.forEach(b=>{const f=ue[b];f&&(w.has(f.cat)||w.set(f.cat,[]),w.get(f.cat).push({name:b,qty:f.qty,done:!1}))}),{id:st("plan"),createdAt:new Date().toISOString(),flavor:e.flavor,tier:e.tier,days:p,shopping:Array.from(w.entries()).map(([b,f])=>({cat:b,items:f}))}}function rs(t){let e=0,a=0;return t.days.forEach(s=>s.meals.forEach(i=>{a+=1,i.items.every(n=>n.done)&&(e+=1)})),{done:e,total:a,rate:a?Math.round(e/a*100):0}}let Mt="清淡",gt=2,Xt=!1,vt=[1];function ds(){const t=k(),e=t.profile;if(!e)return`<div class="page page-enter"><div class="empty" style="margin-top:60px">
      <img class="empty__mascot mascot" src="./assets/mascot-plate.webp" alt="">
      <div class="empty__title">还没有档案</div>
      <div class="empty__desc">建档之后，计划会按你的预算和体质来排。</div>
    </div></div>`;const a=et(e),s=t.plan;if(Xt)return`<div class="page page-enter">
      <div class="hdr"><div class="hdr__title">7 日食养计划</div></div>
      <div class="empty">
        <img class="empty__mascot mascot mascot--float" src="./assets/mascot-think.webp" alt="">
        <div class="empty__title">正在按你的预算排菜</div>
        <div class="empty__desc">每天三餐控制在 ${a.budget} kcal 上下，先按「${Mt} · ${gt===1?"10 元":gt===2?"30 元":"50 元"}档」排。</div>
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
            ${["清淡","微辣","不忌辣"].map(o=>`<div class="seg__item ${Mt===o?"seg__item--on":""}" data-flavor="${o}">${o}</div>`).join("")}
          </div>
        </div>
        <div class="card">
          <div class="h3" style="margin-bottom:10px">每餐预算档位</div>
          <div class="seg">
            ${[{v:1,label:"10 元"},{v:2,label:"30 元"},{v:3,label:"50 元"}].map(o=>`<div class="seg__item ${gt===o.v?"seg__item--on":""}" data-tier="${o.v}">${o.label}</div>`).join("")}
          </div>
          <div class="tiny" style="margin-top:8px">档位只影响食材选择，不影响热量目标。</div>
        </div>
        <div class="card card--soft">
          <div class="hrow"><span class="tiny">忌口</span><span class="spacer"></span><span class="tiny">${e.allergens.length?e.allergens.join("、"):"无"}</span></div>
          <div class="tiny" style="margin-top:6px">体质倾向：${e.constitution||"未测评"}${e.constitutionTags?.length>1?`（${e.constitutionTags.join(" / ")}）`:""}</div>
        </div>
        <button class="btn btn--primary btn--block" id="genPlan" style="height:48px">${v("sparkles",18)} 生成 7 天计划</button>
        <div class="tiny center">计划是食养参考，不替代医嘱</div>
      </div>
    </div>`;const i=rs(s),n=t.planRegen.date===O()?t.planRegen.count:0,c=O(),r=s.days[s.days.length-1]?.date||"",l=!!r&&r<c;return s.days[0]?.date&&s.days[0].date<=c,`<div class="page page-enter">
    <div class="hdr">
      <img src="./assets/mascot-plate.webp" class="mascot" width="44" height="44" alt="" style="object-fit:contain">
      <div style="flex:1"><div class="hdr__title" style="font-size:18px">7 日食养计划</div>
        <div class="hdr__sub">${s.flavor} · ${s.tier===1?"10 元":s.tier===2?"30 元":"50 元"}档 · 每天约 ${a.budget} kcal</div>
      </div>
      <span class="badge badge--ok">已完成 ${i.done}/${i.total}</span>
    </div>

    <div style="padding:0 16px">
      <div class="progress"><div class="progress__fill" style="width:${i.rate}%"></div></div>
    </div>

    ${l?`<div style="padding:12px 16px 0">
            <div class="card card--soft" style="display:flex;gap:10px;align-items:center;border-left:3px solid var(--c-yellow)">
              <div style="flex:1">
                <div class="h3" style="font-size:13px">这一期在 ${r.slice(5)} 结束了</div>
                <div class="tiny" style="margin-top:3px">按同样的偏好排新一期，从今天开始算 7 天</div>
              </div>
              <button class="btn btn--sm btn--line" id="renewPlan">排新一期</button>
            </div>
          </div>`:""}

    <div class="stack" style="padding:12px 16px 0">
      ${s.days.map(o=>{const p=vt.includes(o.day),g=Math.abs(o.total-a.budget)/a.budget<=.1;return`<div class="plan-day">
            <div class="plan-day__head" data-day="${o.day}">
              <div style="flex:1">
                <div class="plan-day__no">Day ${o.day} <span class="tiny" style="font-weight:400">${o.date===c?"今天":o.date.slice(5)}</span></div>
                <div class="plan-day__kcal mono">合计 ${o.total} kcal · 目标 ${a.budget}</div>
              </div>
              ${g?'<span class="tag">±10% 内</span>':'<span class="tag" style="background:rgba(255,138,101,.14);color:#b8562f">偏高</span>'}
              <span style="color:var(--c-text-2);display:flex">${v(p?"up":"down",18)}</span>
            </div>
            ${p?`<div class="plan-day__body">
                    ${o.meals.map($=>`<div class="plan-meal">
                          <div class="plan-meal__head">
                            ${v($t.find(m=>m.key===$.meal)?.icon||"sun",14)}
                            <span class="plan-meal__title">${$t.find(m=>m.key===$.meal)?.label||"餐"}</span>
                            <span class="spacer"></span>
                            <span class="tiny mono">${$.kcal} kcal</span>
                            <span class="check ${$.items.every(m=>m.done)?"check--on":""}" data-check="${o.day}-${$.meal}">${v("check",12)}</span>
                          </div>
                          ${$.items.map(m=>`<div class="plan-item">
                                <span style="flex:1">${E(m.name)}</span>
                                <span class="tiny">${E(m.portion)}</span>
                                <span class="mono tiny" style="color:var(--c-text);font-weight:700">${m.kcal}</span>
                              </div>`).join("")}
                        </div>`).join("")}
                  </div>`:""}
          </div>`}).join("")}

      <div class="card">
        <div class="card__head"><div class="h3">采购清单</div><span class="tiny">${s.shopping.reduce((o,p)=>o+p.items.length,0)} 项</span></div>
        ${s.shopping.map(o=>`<div style="margin-bottom:10px">
              <div class="tiny" style="font-weight:700;margin-bottom:4px">${o.cat}</div>
              <div style="display:flex;flex-wrap:wrap;gap:8px">
                ${o.items.map(p=>`<span class="chip ${p.done?"chip--on":""}" data-shop="${E(o.cat)}|${E(p.name)}" style="height:32px;font-size:12px;padding:0 10px">${E(p.name)} · ${E(p.qty)}</span>`).join("")}
              </div>
            </div>`).join("")}
        <button class="btn btn--ghost btn--block btn--sm" id="copyShop" style="margin-top:4px">${v("file",14)} 复制清单文本</button>
      </div>

      <div class="hrow" style="gap:8px">
        <button class="btn btn--ghost" id="regen" style="flex:1" ${n>=3?"disabled":""}>${v("refresh",16)} 换一版（今日 ${n}/3）</button>
        <button class="btn btn--line" id="resetPlan" style="flex:1">重新设置偏好</button>
      </div>
      <div class="tiny center" style="margin-bottom:8px">计划是食养参考，不替代医嘱</div>
    </div>
  </div>`}function ps(t){S("[data-flavor]",t).forEach(e=>e.addEventListener("click",()=>{Mt=e.dataset.flavor,u.render()})),S("[data-tier]",t).forEach(e=>e.addEventListener("click",()=>{gt=Number(e.dataset.tier),u.render()})),d("#genPlan",t)?.addEventListener("click",()=>Yt(0)),d("#regen",t)?.addEventListener("click",()=>Yt(1)),d("#renewPlan",t)?.addEventListener("click",()=>{const e=k().plan;e&&(Mt=e.flavor||"清淡",gt=e.tier||2),Yt(0)}),d("#resetPlan",t)?.addEventListener("click",()=>{T({plan:null}),u.render()}),S("[data-day]",t).forEach(e=>e.addEventListener("click",()=>{const a=Number(e.dataset.day);vt=vt.includes(a)?vt.filter(s=>s!==a):[...vt,a],u.render()})),S("[data-check]",t).forEach(e=>e.addEventListener("click",a=>{a.stopPropagation();const s=e.dataset.check||"",[i,n]=s.split("-"),c=k();if(!c.plan)return;const r=JSON.parse(JSON.stringify(c.plan)),o=r.days.find(g=>String(g.day)===i)?.meals.find(g=>g.meal===n);if(!o)return;const p=!o.items.every(g=>g.done);o.items.forEach(g=>g.done=p),T({plan:r}),u.render(),p&&L("这一餐打卡完成")})),S("[data-shop]",t).forEach(e=>e.addEventListener("click",()=>{const[a,s]=(e.dataset.shop||"").split("|"),i=k();if(!i.plan)return;const n=JSON.parse(JSON.stringify(i.plan)),r=n.shopping.find(l=>l.cat===a)?.items.find(l=>l.name===s);r&&(r.done=!r.done,T({plan:n}),u.render())})),d("#copyShop",t)?.addEventListener("click",()=>{const e=k().plan;if(!e)return;const a=`食养记 · 采购清单
`+e.shopping.map(s=>`【${s.cat}】
`+s.items.map(i=>`· ${i.name} ${i.qty}`).join(`
`)).join(`
`);navigator.clipboard?.writeText(a).then(()=>L("采购清单已复制"),()=>L("复制失败，长按手动选择吧"))})}function Yt(t){const e=k();if(e.profile){if(t){const a=e.planRegen.date===O()?e.planRegen.count:0;if(a>=3){L("今天的换一版次数用完了，明天再来");return}T({planRegen:{date:O(),count:a+1}})}Xt=!0,u.render(),setTimeout(()=>{const a=k().profile;if(!a)return;const s=Fe(a,{flavor:Mt,tier:gt,allergens:a.allergens});Xt=!1,vt=[1],T({plan:s}),u.render(),L("计划已生成，可以一条条打卡")},900)}}function vs(){const t=k(),e=t.profile;if(!e)return`<div class="page page-enter"><div class="empty" style="margin-top:60px">
      <img class="empty__mascot mascot" src="./assets/mascot-hero.webp" alt="">
      <div class="empty__title">还没有档案</div>
      <div class="empty__desc">建档后就能看到体重趋势与目标线。</div>
    </div></div>`;const a=et(e),s=[...t.weights].sort((y,D)=>(y.date+y.time).localeCompare(D.date+D.time)),i=s.filter(y=>y.time==="morning"),n=s[s.length-1],c=s[s.length-2],r=n&&c?+(n.value-c.value).toFixed(1):0,l=+(e.weight-e.targetWeight).toFixed(1),o=ma(t.records),p=ze(t.weights),g=["日","一","二","三","四","五","六"],$=[...Array(7)].map((y,D)=>{const x=new Date;x.setDate(x.getDate()-(6-D));const z=O(x),ct=t.records.filter(X=>X.date===z).reduce((X,lt)=>X+lt.totalKcal,0);return{ds:z,kcal:ct,label:g[x.getDay()],isToday:D===6}}),m=Math.max(a.budget,...$.map(y=>y.kcal),1),w=$.reduce((y,D)=>y+D.kcal,0),b=Math.round(w/7),f=$.some(y=>y.kcal>0);return`<div class="page page-enter">
    <div class="hdr">
      <div style="flex:1"><div class="hdr__title">趋势</div><div class="hdr__sub">晨起空腹称重最稳定</div></div>
      <button class="btn btn--sm btn--line" id="openReport">${v("sparkles",14)} 本周报告</button>
      <button class="btn btn--sm btn--line" id="addWeight">${v("plus",14)} 记体重</button>
    </div>

    <div class="stack stagger" style="padding:0 16px">
      <div class="card card--v2">
        <div class="hrow" style="align-items:baseline;gap:8px">
          <span class="big-num mono" id="bigWeight">${n?n.value.toFixed(1):"—"}</span>
          <span class="tiny">kg</span>
          ${n&&c?`<span class="badge ${r>0?"":"badge--ok"}">${r>0?"+":""}${r} kg</span>`:""}
          <span class="spacer"></span>
          <span class="tiny">目标 ${e.targetWeight}kg</span>
        </div>
        <div class="tiny" style="margin-top:8px">${l>0?`距离目标还有 ${l} kg`:"已到达目标体重，接下来是维持"}${n?` · 最近记录 ${n.date.slice(5)}`:""}</div>
      </div>

      <div class="card">
        <div class="card__head"><div class="h3">体重曲线</div><span class="tiny">最近 30 天</span></div>
        ${i.length>=2?gs(i,e.targetWeight):ms()}
        <div class="hrow" style="gap:14px;margin-top:10px">
          <span class="tiny"><span style="display:inline-block;width:14px;height:2px;background:var(--c-primary);vertical-align:middle"></span> 晨起体重</span>
          <span class="tiny"><span style="display:inline-block;width:14px;height:2px;background:var(--c-wood);vertical-align:middle"></span> 目标线</span>
        </div>
      </div>

      <div class="card">
        <div class="card__head"><div class="h3">最近 7 天摄入</div><span class="tiny">预算 ${a.budget} kcal / 天</span></div>
        ${f?`<div class="bars">
          <div class="bars__line" style="bottom:${Math.round(18+a.budget/m*82)}px"></div>
          ${$.map(y=>`<div class="bars__col">
                <div class="bars__track">
                  <div class="bars__bar ${y.kcal>a.budget*1.05?"bars__bar--over":""} ${y.isToday?"bars__bar--today":""}" style="height:${y.kcal?Math.max(3,y.kcal/m*100):0}%"></div>
                </div>
                <div class="bars__lb ${y.isToday?"bars__lb--today":""}">${y.label}</div>
              </div>`).join("")}
        </div>`:`<div class="empty" style="padding:18px 6px 14px">
                <img class="empty__mascot mascot" src="./assets/mascot-think.webp" alt="" style="width:60px;height:60px">
                <div class="empty__title">这 7 天还没有记录</div>
                <div class="empty__desc">记一餐就能看到每天的热量分布。</div>
                <button class="btn btn--primary btn--sm" id="emptyRecord" style="margin-top:4px">记一餐</button>
              </div>`}
        <div class="hrow" style="margin-top:10px">
          <span class="tiny">7 天平均 <b class="mono" style="color:var(--c-text)">${b}</b> kcal</span>
          <span class="spacer"></span>
          <span class="tiny">${b>a.budget?"整体略高于预算":"整体在预算内"}</span>
        </div>
      </div>

      <div class="card">
        <div class="card__head"><div class="h3">本周记录坚持率</div><span class="mono" style="font-weight:700;color:var(--c-primary-deep)">${o.rate}%</span></div>
        <div class="days">
          ${o.list.map(y=>`<div class="days__cell ${y.on?"days__cell--on":""}">
                <span>${["一","二","三","四","五","六","日"][new Date(y.date).getDay()===0?6:new Date(y.date).getDay()-1]}</span>
                <span style="font-size:13px">${y.on?"✓":"·"}</span>
              </div>`).join("")}
        </div>
        <div class="tiny" style="margin-top:8px">记录天数 ${o.list.filter(y=>y.on).length}/7，只要每天记一次就算坚持。</div>
      </div>

      ${p?`<div class="card" style="border-left:3px solid var(--c-yellow)">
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
  </div>`}function ms(){return`<div class="empty" style="padding:22px 8px">
    <img class="empty__mascot mascot" src="./assets/mascot-think.webp" alt="" style="width:66px;height:66px">
    <div class="empty__title">数据还不够画曲线</div>
    <div class="empty__desc">至少记两次晨起体重，曲线就会出来。</div>
    <button class="btn btn--primary btn--sm" id="addWeight2" style="margin-top:4px">记一次体重</button>
  </div>`}function gs(t,e){const l=t.map(x=>x.value).concat([e]);let o=Math.min(...l),p=Math.max(...l);const g=Math.max(1.5,p-o);o-=g*.15,p+=g*.15;const $=x=>8+x*280/Math.max(1,t.length-1),m=x=>14+(p-x)/(p-o)*118,w=t.map((x,z)=>`${z===0?"M":"L"}${$(z).toFixed(1)},${m(x.value).toFixed(1)}`).join(" "),b=m(e),f=t[t.length-1],y=$(t.length-1),D=m(f.value);return`<svg class="trend-svg" viewBox="0 0 322 150" preserveAspectRatio="xMidYMid meet">
    <line x1="8" y1="${b}" x2="294" y2="${b}" stroke="var(--c-wood)" stroke-width="1.2" stroke-dasharray="4 4" opacity=".7"/>
    <path d="${w}" fill="none" stroke="var(--c-primary)" stroke-width="2.4" stroke-linecap="round"
      style="stroke-dasharray:1200;stroke-dashoffset:1200;animation:draw-path 1.4s cubic-bezier(.22,.8,.3,1) forwards"/>
    <circle cx="${y}" cy="${D}" r="4.5" fill="var(--c-primary)" stroke="#fff" stroke-width="2"/>
    <text x="${y-6}" y="${D-10}" text-anchor="end" font-size="10" fill="var(--c-text)" style="font-family:var(--font-num)">${f.value.toFixed(1)}</text>
    <text x="296" y="${b+3}" font-size="9" fill="var(--c-wood)" style="font-family:var(--font-num)">${e}</text>
  </svg>`}function hs(t){d("#addWeight",t)?.addEventListener("click",we),d("#addWeight2",t)?.addEventListener("click",we),d("#emptyRecord",t)?.addEventListener("click",()=>u.openRecord()),d("#openReport",t)?.addEventListener("click",()=>{F(()=>import("./report-OO-K2Mjl.js"),__vite__mapDeps([0,1]),import.meta.url).then(e=>e.openReport())}),d("#askPlateau",t)?.addEventListener("click",()=>{u.goTab("chat"),setTimeout(()=>{const e=d("#chatInput");e&&(e.value="平台期怎么办？",e.focus())},220)})}function we(){const t=k().profile;t&&At(`<div class="sheet__head"><div class="h2">记录体重</div><div class="spacer"></div>
      <button class="btn btn--icon btn--ghost" data-close>${v("close",18)}</button></div>
    <div class="sheet__body">
      <div class="stack">
        <div class="card">
          <div class="field__label" style="margin-bottom:8px">体重（kg）</div>
          <input class="input mono" id="wVal" inputmode="decimal" value="${t.weight.toFixed(1)}" style="font-size:24px;text-align:center">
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
    </div>`,e=>{let a="morning";d("[data-close]")?.addEventListener("click",H),S("[data-time]",e).forEach(s=>s.addEventListener("click",()=>{a=s.dataset.time,S("[data-time]",e).forEach(i=>i.classList.remove("seg__item--on")),s.classList.add("seg__item--on")})),d("#saveWeight",e)?.addEventListener("click",()=>{const s=Number(d("#wVal",e)?.value||0);if(!s||s<30||s>250){L("体重填 30-250kg 之间");return}const i=k(),n=O(),c=i.weights.find(g=>g.date===n&&g.time===a),r=c?i.weights.map(g=>g.id===c.id?{...g,value:s}:g):[...i.weights,{id:st("w"),date:n,value:s,time:a,createdAt:new Date().toISOString()}],l=i.profile,o=l?Math.abs(s-l.weight):0;H();const p=g=>{const $=k(),m={weights:r};g&&$.profile&&(m.profile={...$.profile,weight:s}),T(m),u.render(),L(g?"体重已更新，预算按新体重重算":"体重已记录")};l&&o>=.8?nt({title:"要按新体重重算预算吗？",body:`新体重 ${s}kg 与档案里的 ${l.weight}kg 相差 ${o.toFixed(1)}kg。重算后 TDEE、每日摄入与营养目标都会更新。`,actions:[{label:"只记体重",value:"only"},{label:"重算预算",value:"recalc",primary:!0}]}).then(g=>p(g.value==="recalc")):p(!1)})})}function Ve(){const t=k(),e=t.profile,a=e?et(e):null,s=t.settings.theme==="dark";return`<div class="page page-enter">
    <div class="hdr"><div class="hdr__title">我的</div><div class="spacer"></div>
      <button class="btn btn--icon btn--ghost" id="themeBtn">${v(s?"sun":"moon",18)}</button>
    </div>

    <div class="stack stagger" style="padding:0 16px">
      <div class="ip-card">
        <img src="./assets/mascot-hero.webp" class="mascot mascot--float" width="64" height="64" alt="" style="object-fit:contain">
        <div style="flex:1;min-width:0">
          <div class="h2">${t.account?.phone?us(t.account.phone):t.account?.email||"演示账号"}</div>
          <div class="tiny" style="margin-top:4px">${e?`${e.sex==="female"?"女":"男"} · ${Jt(e)}岁 · ${e.height}cm · ${e.weight}kg`:"未建档"}</div>
          <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">
            ${e?`<span class="badge badge--ok">${e.constitution||"未测评"}</span>`:""}
            ${a?`<span class="badge">预算 ${a.budget} kcal</span>`:""}
          </div>
        </div>
      </div>

      <div class="lgroup">
        <div class="lrow" data-go="profile">
          <div class="lrow__dot">${v("user",18)}</div>
          <div class="lrow__main"><div class="lrow__title">身体档案</div>
            <div class="lrow__desc">${e?`${e.sex==="female"?"女":"男"} ${Jt(e)}岁 ${e.height}cm ${e.weight}kg · ${De.find(i=>i.value===e.activity)?.label||""}活动量`:"去建档"}</div>
          </div>
          <span style="color:var(--c-text-2)">${v("back",16)}</span>
        </div>
        <div class="lrow" data-go="goal">
          <div class="lrow__dot">${v("plan",18)}</div>
          <div class="lrow__main"><div class="lrow__title">目标与周期</div>
            <div class="lrow__desc">${e?`目标 ${e.targetWeight}kg · ${e.targetWeeks||16} 周 · 预算 ${a?a.budget:0} kcal`:"去建档"}</div>
          </div>
          <span style="color:var(--c-text-2)">${v("back",16)}</span>
        </div>
        <div class="lrow" data-go="quiz">
          <div class="lrow__dot">${v("leaf",18)}</div>
          <div class="lrow__main"><div class="lrow__title">体质测评</div>
            <div class="lrow__desc">${t.quiz?`上次结果：${t.quiz.tags.join(" · ")}`:"10 题，约 1 分钟"}</div>
          </div>
          <span style="color:var(--c-text-2)">${v("back",16)}</span>
        </div>
        <div class="lrow" data-go="allergy">
          <div class="lrow__dot">${v("alert",18)}</div>
          <div class="lrow__main"><div class="lrow__title">忌口与过敏</div>
            <div class="lrow__desc">${e?.allergens.length?e.allergens.join("、"):"未设置"}</div>
          </div>
          <span style="color:var(--c-text-2)">${v("back",16)}</span>
        </div>
        <div class="lrow" data-go="restart">
          <div class="lrow__dot">${v("refresh",18)}</div>
          <div class="lrow__main"><div class="lrow__title">重新填写个人档案</div>
            <div class="lrow__desc">从头再填一遍：性别年龄、身高体重、活动量、目标、忌口</div></div>
          <span style="color:var(--c-text-2)">${v("back",16)}</span>
        </div>
      </div>

      <div class="lgroup">
        <div class="lrow" data-go="export">
          <div class="lrow__dot">${v("download",18)}</div>
          <div class="lrow__main"><div class="lrow__title">导出我的数据</div><div class="lrow__desc">饮食、体重、测评、计划，打包成 JSON</div></div>
          <span style="color:var(--c-text-2)">${v("back",16)}</span>
        </div>
        <div class="lrow" data-go="clear">
          <div class="lrow__dot">${v("trash",18)}</div>
          <div class="lrow__main"><div class="lrow__title">清除我的记录</div><div class="lrow__desc">保留账号与档案，只清空记录类数据</div></div>
          <span style="color:var(--c-text-2)">${v("back",16)}</span>
        </div>
        <div class="lrow" data-go="seed">
          <div class="lrow__dot">${v("sparkles",18)}</div>
          <div class="lrow__main"><div class="lrow__title">重置为演示数据（7 天）</div><div class="lrow__desc">覆盖现有记录，回到演示状态；档案与设置保留</div></div>
          <span style="color:var(--c-text-2)">${v("back",16)}</span>
        </div>
        <div class="lrow" data-go="delete">
          <div class="lrow__dot" style="color:var(--c-red)">${v("alert",18)}</div>
          <div class="lrow__main"><div class="lrow__title" style="color:var(--c-red)">注销账号</div><div class="lrow__desc">彻底删除全部数据，不可恢复</div></div>
          <span style="color:var(--c-text-2)">${v("back",16)}</span>
        </div>
      </div>

      <div class="lgroup">
        <div class="lrow" data-go="terms">
          <div class="lrow__dot">${v("file",18)}</div>
          <div class="lrow__main"><div class="lrow__title">用户协议</div></div>
          <span style="color:var(--c-text-2)">${v("back",16)}</span>
        </div>
        <div class="lrow" data-go="privacy">
          <div class="lrow__dot">${v("shield",18)}</div>
          <div class="lrow__main"><div class="lrow__title">隐私政策</div><div class="lrow__desc">含健康数据处理说明</div></div>
          <span style="color:var(--c-text-2)">${v("back",16)}</span>
        </div>
        <div class="lrow" data-go="help">
          <div class="lrow__dot">${v("help",18)}</div>
          <div class="lrow__main"><div class="lrow__title">帮助与反馈</div><div class="lrow__desc">估算不准、使用问题都可以提交</div></div>
          <span style="color:var(--c-text-2)">${v("back",16)}</span>
        </div>
        <div class="lrow" data-go="server">
          <div class="lrow__dot">${v("refresh",18)}</div>
          <div class="lrow__main"><div class="lrow__title">在线服务地址</div><div class="lrow__desc">${t.settings.apiBase?E(t.settings.apiBase):"默认（当前网站）"}</div></div>
          <span style="color:var(--c-text-2)">${v("back",16)}</span>
        </div>
        <div class="lrow" data-go="status">
          <div class="lrow__dot">${v("shield",18)}</div>
          <div class="lrow__main"><div class="lrow__title">运行状态自检</div><div class="lrow__desc">服务、AI 管家、公网访问三项检查</div></div>
          <span style="color:var(--c-text-2)">${v("back",16)}</span>
        </div>
      </div>

      <div class="disclaimer">
        养生参考，非医疗诊断；本 App 不提供医疗建议。孕产期、未成年及患有疾病者请咨询医生。
      </div>

      <div class="tiny center" style="margin:6px 0 10px;line-height:1.8">
        食养记 v0.5.0 · 协议版本 2026.11<br>
        <span class="dot-live"></span>管家在线
      </div>
    </div>
  </div>`}function us(t){return t.length>=7?`${t.slice(0,3)}****${t.slice(-4)}`:t}function Be(t){d("#themeBtn",t)?.addEventListener("click",()=>{const e=k(),a=e.settings.theme==="dark"?"light":"dark";T({settings:{...e.settings,theme:a}}),document.documentElement.dataset.theme=a,u.render()}),S("[data-go]",t).forEach(e=>e.addEventListener("click",()=>{const a=e.dataset.go;a==="profile"?(kt(!1,{from:1,edit:!0}),u.render()):a==="goal"?(kt(!1,{from:4,edit:!0}),u.render()):a==="allergy"?(kt(!1,{from:5,edit:!0}),u.render()):a==="restart"?bs():a==="quiz"?Et():a==="terms"?Ot(ae,"用户协议"):a==="privacy"?Ot(ee,"隐私政策"):a==="export"?ys():a==="seed"?xs():a==="clear"?$s():a==="delete"?_s():a==="help"?ws():a==="server"?fs():a==="status"&&window.open("./status.html","_blank")}))}function fs(){k().settings.apiBase,nt({title:"在线服务地址",body:'<div style="font-size:12.5px;line-height:1.8;color:var(--c-text-2)">填电脑上运行的演示服务地址，手机和网页就连到同一个管家。<br>留空表示使用当前网站地址。</div>',input:{placeholder:"https://xxxx.trycloudflare.com",hint:"电脑上运行 scripts\\tunnel.ps1 会给出这个地址"},actions:[{label:"取消",value:"cancel"},{label:"保存",value:"ok",primary:!0}]}).then(async t=>{if(t.value!=="ok")return;const e=t.inputValue.trim().replace(/\/+$/,""),a=k();T({settings:{...a.settings,apiBase:e}});const s=await He(),i=k();T({settings:{...i.settings,configured:s.configured,assistantName:s.assistantName||i.settings.assistantName}}),L(e?s.configured?"已连接，管家在线":"地址已保存，但还没连上":"已恢复默认地址"),u.render()})}function bs(){nt({title:"重新填写个人档案",body:'<div style="font-size:12.5px;line-height:1.8;color:var(--c-text-2)">会从第一步开始重新填：性别与年龄、身高体重、活动量、目标与周期、忌口。<br>饮食记录、体重记录和测评结果都会保留；预算会按新档案重新计算。</div>',actions:[{label:"取消",value:"cancel"},{label:"开始重填",value:"ok",primary:!0}]}).then(t=>{t.value==="ok"&&(kt(!0,{edit:!0}),u.render())})}function ys(){const t=k(),e={exportedAt:new Date().toISOString(),app:"食养记",version:"0.1.0",consent:t.consent,profile:t.profile,records:t.records,weights:t.weights,quiz:t.quiz,plan:t.plan,chat:{messages:t.chat.msgs}},a=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),s=URL.createObjectURL(a),i=document.createElement("a");i.href=s,i.download=`shiyangji-data-${O()}.json`,i.click(),setTimeout(()=>URL.revokeObjectURL(s),2e3),L("已导出 JSON，含全部记录与测评")}function Ke(){k().profile||T({consent:{legal:!0,health:!0,at:new Date().toISOString(),version:"2026.11"},profile:{sex:"female",birthYear:1996,height:162,weight:62,activity:1.375,goal:"lose",targetWeight:56,targetWeeks:16,allergens:["香菜"],constitution:"平和",constitutionTags:["平和"]}});const e=k().profile;e&&!k().plan&&T({plan:Fe(e,{flavor:"清淡",tier:2,allergens:e.allergens})}),ks(!0)}const Me=[[{meal:"breakfast",name:"燕麦牛奶粥 + 水煮蛋",kcal:238,p:14,f:7,c:30,portion:"1 碗 + 1 个"},{meal:"lunch",name:"番茄牛腩 + 米饭 + 上汤娃娃菜",kcal:612,p:32,f:18,c:72,portion:"1 份"},{meal:"dinner",name:"香煎鸡胸 + 杂粮饭 + 清炒时蔬",kcal:520,p:42,f:14,c:48,portion:"1 份"},{meal:"snack",name:"希腊酸奶",kcal:90,p:9,f:3,c:6,portion:"150g"}],[{meal:"breakfast",name:"全麦吐司 + 无糖豆浆",kcal:210,p:11,f:4,c:32,portion:"2 片 + 250ml"},{meal:"lunch",name:"香菇滑鸡饭 + 西兰花",kcal:580,p:30,f:16,c:70,portion:"1 份"},{meal:"dinner",name:"清蒸鲈鱼 + 小米粥 + 木耳菜",kcal:540,p:38,f:15,c:52,portion:"1 份"}],[{meal:"breakfast",name:"鸡蛋蔬菜饼 + 牛奶",kcal:260,p:16,f:10,c:28,portion:"1 份"},{meal:"lunch",name:"虾仁滑蛋 + 糙米饭 + 菜心",kcal:640,p:36,f:19,c:74,portion:"1 份"},{meal:"dinner",name:"鸡丝荞麦面 + 凉拌黄瓜",kcal:560,p:34,f:13,c:66,portion:"1 碗"},{meal:"snack",name:"小番茄",kcal:80,p:1,f:0,c:18,portion:"1 盒 200g"}],[{meal:"breakfast",name:"杂粮粥 + 卤蛋",kcal:230,p:12,f:6,c:34,portion:"1 碗 + 1 个"},{meal:"lunch",name:"青椒牛肉 + 米饭 + 冬瓜汤",kcal:590,p:33,f:17,c:68,portion:"1 份"},{meal:"dinner",name:"豆腐煲 + 山药 + 青菜",kcal:500,p:26,f:16,c:48,portion:"1 份"},{meal:"snack",name:"坚果一小把",kcal:120,p:3,f:10,c:5,portion:"15g"}],[{meal:"breakfast",name:"牛油果鸡蛋吐司",kcal:250,p:12,f:12,c:24,portion:"1 份"},{meal:"lunch",name:"照烧鸡腿饭 + 西兰花",kcal:620,p:34,f:20,c:70,portion:"1 份"},{meal:"dinner",name:"番茄鱼片汤 + 杂粮饭",kcal:530,p:36,f:12,c:58,portion:"1 份"},{meal:"snack",name:"无糖酸奶",kcal:90,p:9,f:3,c:6,portion:"150g"}],[{meal:"breakfast",name:"小米粥 + 水煮蛋 + 凉拌菠菜",kcal:220,p:13,f:6,c:28,portion:"1 份"},{meal:"lunch",name:"咖喱鸡肉饭 + 生菜",kcal:560,p:30,f:16,c:68,portion:"1 份"},{meal:"dinner",name:"清炒虾仁 + 荞麦面 + 时蔬",kcal:480,p:34,f:10,c:56,portion:"1 份"},{meal:"snack",name:"苹果",kcal:100,p:0,f:0,c:26,portion:"1 个 200g"}]];function ks(t=!1){const e=k(),a=new Date,s=l=>String(l).padStart(2,"0"),i=l=>`${l.getFullYear()}-${s(l.getMonth()+1)}-${s(l.getDate())}`,n=[],c=[],r=[62.4,62.2,62,61.9,61.7,61.5,61.4];for(let l=6;l>=(t?0:1);l--){const o=new Date(a);o.setDate(a.getDate()-l);const p=i(o);e.weights.some(m=>m.date===p)||n.push({id:st(),date:p,value:r[6-l],time:"morning",createdAt:o.toISOString()});const g=Me[(6-l)%Me.length],$=l===0?g.slice(0,2):g;if(!e.records.some(m=>m.date===p))for(const m of $){const w=[{name:m.name,kcal:m.kcal,kcalLow:Math.round(m.kcal*.84),kcalHigh:Math.round(m.kcal*1.16),protein:m.p,fat:m.f,carb:m.c,portion:m.portion,confidence:.86}];c.push({id:st(),date:p,meal:m.meal,source:"text",name:m.name,items:w,totalKcal:m.kcal,protein:m.p,fat:m.f,carb:m.c,createdAt:o.toISOString(),editableUntil:o.toISOString(),userConfirmed:!0})}}T({weights:[...e.weights,...n],records:[...e.records,...c]}),t||L(`已补入 ${n.length} 条体重、${c.length} 条记录（演示数据）`),u.render()}function xs(){te("重置为演示数据","会用 7 天演示数据覆盖当前的饮食记录与体重记录，档案、忌口与设置保留。<br>适合演示前把状态恢复干净。","重置").then(t=>{t&&(T({records:[],weights:[]}),Ke(),L("已重置为演示数据"))})}function $s(){te("清除我的记录","会清空饮食记录、体重记录、测评结果、对话与计划；账号与身体档案会保留。<br>此操作不可撤销。","清除").then(t=>{t&&(T({records:[],weights:[],quiz:null,plan:null,chat:{date:O(),conversationId:"",msgs:[]}}),u.render(),L("记录已清空，档案还在"))})}function _s(){te("注销账号","将<b>彻底删除</b>以下数据：账号、身体档案、全部饮食与体重记录、测评结果、对话与计划，以及同意记录之外的所有数据。<br>删除后不可恢复，也无法找回。","注销").then(t=>{if(!t){L("已取消");return}const e=document.createElement("div");e.style.cssText="position:absolute;inset:0;z-index:56;background:var(--c-bg);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px",e.innerHTML=`
      <img src="./assets/mascot-think.webp" class="mascot" width="86" height="86" alt="" style="object-fit:contain">
      <div class="h3">正在删除全部数据…</div>
      <div class="tiny">删除完成后会回到登录页</div>`,document.querySelector(".phone")?.append(e),setTimeout(()=>{Xe(),document.documentElement.dataset.theme="light",e.remove(),u.render(),L("账号已注销，数据已删除")},1600)})}function ws(){nt({title:"帮助与反馈",body:`<div style="font-size:12.5px;line-height:1.8;color:var(--c-text-2)">
      <b>常见问题</b><br>
      · 估算不准：AI 估算有约 20% 误差，确认前可以自己改数字。<br>
      · 记录改不了：超过 24 小时的记录不可修改，可以删掉重记。<br>
      · 不想被记录：在隐私设置里撤回健康数据同意即可。<br><br>
      <b>提交反馈</b><br>把遇到的问题写在下面，会连同设备信息一起记录。</div>`,input:{placeholder:"例如：拍黄瓜的估算偏高了 100 千卡"},actions:[{label:"取消",value:"cancel"},{label:"提交",value:"ok",primary:!0}]}).then(t=>{if(t.value==="ok"){if(!t.inputValue.trim()){L("写两句再提交吧");return}L("已收到，会尽快处理")}})}const Ue=Object.freeze(Object.defineProperty({__proto__:null,meHTML:Ve,meMount:Be,seedAll:Ke},Symbol.toStringTag,{value:"Module"})),Ms=[{key:"home",label:"今日",icon:"home"},{key:"chat",label:"管家",icon:"chat"},{key:"plan",label:"计划",icon:"plan"},{key:"trend",label:"趋势",icon:"trend"},{key:"me",label:"我的",icon:"user"}];function Es(){const t=d("#app");t&&(d(".phone")||(t.innerHTML='<div class="phone"><div class="stage" style="flex:1;min-height:0;display:flex;flex-direction:column;overflow:hidden"></div></div>'))}function ht(){const t=k();Es();const e=d(".stage");if(!e)return;let a="",s=null,i=!1;if(t.stage==="auth")a=la(),s=oa;else if(Ie())a=Oe(),s=Re;else if(!t.profile)a=ke(),s=xe,i=!0;else switch(i=!0,t.tab){case"chat":a=cs(),s=ls;break;case"plan":a=ds(),s=ps;break;case"trend":a=vs(),s=hs;break;case"me":a=Ve(),s=Be;break;default:a=ke(),s=xe}e.innerHTML=a,s&&s(e),Ls(i,t.tab)}function Ls(t,e){const a=d(".phone");if(!a)return;let s=d(".tabbar",a);if(!t){s?.remove();return}s||(s=document.createElement("div"),s.className="tabbar",a.append(s));const i=Ms.map(c=>`<div class="tabbar__item ${c.key===e?"tabbar__item--on":""}" data-tab="${c.key}" id="tab-${c.key}">
      <div class="tabbar__icon">${v(c.icon,22)}</div><div>${c.label}</div></div>`),n=`<div class="tabbar__center"><div class="tabbar__fab" id="fabRecord" title="记一餐">${v("plus",24)}</div></div>`;s.innerHTML=i.slice(0,2).join("")+n+i.slice(2).join(""),s.querySelectorAll("[data-tab]").forEach(c=>c.addEventListener("click",()=>{const r=c.dataset.tab;T({tab:r}),ht()})),d("#fabRecord",s)?.addEventListener("click",()=>ne())}u.render=ht;u.goTab=t=>{T({tab:t}),ht()};u.openRecord=t=>ne(t);document.documentElement.dataset.theme=k().settings.theme;ht();const Ee=new URLSearchParams(location.search);if(Ee.get("demo")==="1"){const t=Ee.get("open");F(()=>Promise.resolve().then(()=>Ue),void 0,import.meta.url).then(async e=>{e.seedAll(),T({stage:"main",tab:"home"}),ht(),t&&(t==="decider"&&(await F(async()=>{const{openDecider:a}=await import("./decider-BEfcxSKw.js");return{openDecider:a}},[],import.meta.url)).openDecider(),t==="report"&&(await F(async()=>{const{openReport:a}=await import("./report-OO-K2Mjl.js");return{openReport:a}},__vite__mapDeps([0,1]),import.meta.url)).openReport(),t==="card"&&await(await F(async()=>{const{openShareCard:a}=await import("./shareCard-DlxAdKZE.js");return{openShareCard:a}},[],import.meta.url)).openShareCard())})}setTimeout(()=>{const t=d("#boot");t?.classList.add("boot--out"),setTimeout(()=>t?.remove(),520)},560);He().then(t=>{if(!t.configured)return;const e=k();T({settings:{...e.settings,configured:!0,assistantName:t.assistantName||e.settings.assistantName}}),ht()});export{Vt as D,$t as M,et as a,se as b,O as c,Le as d,u as e,ie as f,k as g,it as h,v as i,d as q,It as r,L as t,st as u};
