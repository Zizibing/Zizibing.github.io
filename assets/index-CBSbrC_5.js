const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./report-CjBB1aPY.js","./shareCard-CrfHLMaa.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const c of i)if(c.type==="childList")for(const n of c.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function a(i){const c={};return i.integrity&&(c.integrity=i.integrity),i.referrerPolicy&&(c.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?c.credentials="include":i.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(i){if(i.ep)return;i.ep=!0;const c=a(i);fetch(i.href,c)}})();const ma="modulepreload",ua=function(t,e){return new URL(t,e).href},_e={},G=function(e,a,s){let i=Promise.resolve();if(a&&a.length>0){const n=document.getElementsByTagName("link"),r=document.querySelector("meta[property=csp-nonce]"),o=r?.nonce||r?.getAttribute("nonce");i=Promise.allSettled(a.map(l=>{if(l=ua(l,s),l in _e)return;_e[l]=!0;const p=l.endsWith(".css"),b=p?'[rel="stylesheet"]':"";if(!!s)for(let E=n.length-1;E>=0;E--){const j=n[E];if(j.href===l&&(!p||j.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${b}`))return;const v=document.createElement("link");if(v.rel=p?"stylesheet":ma,p||(v.as="script"),v.crossOrigin="",v.href=l,o&&v.setAttribute("nonce",o),document.head.appendChild(v),p)return new Promise((E,j)=>{v.addEventListener("load",E),v.addEventListener("error",()=>j(new Error(`Unable to preload CSS for ${l}`)))})}))}function c(n){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=n,window.dispatchEvent(r),!r.defaultPrevented)throw n}return i.then(n=>{for(const r of n||[])r.status==="rejected"&&c(r.reason);return e().catch(c)})},de="syj.state.v1";function O(t=new Date){const e=t.getFullYear(),a=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0");return`${e}-${a}-${s}`}function ut(t="id"){return`${t}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}const Wt=()=>({stage:"auth",tab:"home",account:null,consent:{legal:!1,health:!1,at:null,version:"2026.11"},profile:null,records:[],weights:[],quiz:null,chat:{date:O(),conversationId:"",msgs:[]},plan:null,planRegen:{date:O(),count:0},settings:{theme:"light",assistantName:"苗苗管家",configured:!1,apiBase:"",tour:null,coachDone:!1}});let q=ga();function ga(){try{const t=localStorage.getItem(de);if(!t)return Wt();const e=JSON.parse(t),a=Wt(),s={...a,...e,settings:{...a.settings,...e.settings||{}}};s.chat.date!==O()&&(s.chat={date:O(),conversationId:"",msgs:[]});try{localStorage.getItem("syj.chatRev")!=="0.6.3"&&(s.chat={date:O(),conversationId:"",msgs:[]},localStorage.setItem("syj.chatRev","0.6.3"))}catch{}return s}catch{return Wt()}}function x(){return q}let Zt=null;function rt(){Zt&&window.clearTimeout(Zt),Zt=window.setTimeout(()=>{try{localStorage.setItem(de,JSON.stringify(q))}catch{}},60)}function z(t){q={...q,...t},rt()}function ha(){q=Wt(),localStorage.removeItem(de),rt()}function fa(){return q.profile}function ba(t){q.profile=t,rt()}function Yt(t=O()){return q.records.filter(e=>e.date===t)}function pe(t){q.records=[...q.records,t],rt()}function ve(t){q.records=q.records.filter(e=>e.id!==t),rt()}function ya(t){q.records=q.records.map(e=>e.id===t.id?t:e),rt()}function te(t){q.chat.msgs=[...q.chat.msgs,t],rt()}function ee(t,e){q.chat.msgs=q.chat.msgs.map(a=>a.id===t?{...a,...e}:a),rt()}function $a(){q.chat={date:O(),conversationId:"",msgs:[]},rt()}const w=(t,e="",a="none")=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="${a}" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${t}${e}</svg>`,we={home:()=>w('<path d="M3.6 11.2 12 3.9l8.4 7.3"/><path d="M5.9 10.2V19a1 1 0 0 0 1 1h3.9v-5.3h2.4V20h3.9a1 1 0 0 0 1-1V10.2"/>'),chat:()=>w('<path d="M4.4 6.1a2 2 0 0 1 2-2h11.2a2 2 0 0 1 2 2v7.4a2 2 0 0 1-2 2H9.6L5 19.1v-3.6H6.4a2 2 0 0 1-2-2z"/>'),plan:()=>w('<path d="M6 5.2h12a1.4 1.4 0 0 1 1.4 1.4v13a1.4 1.4 0 0 1-1.4 1.4H6a1.4 1.4 0 0 1-1.4-1.4V6.6A1.4 1.4 0 0 1 6 5.2z"/><path d="M8.6 3.4h6.8a.8.8 0 0 1 .8.8v2.2H7.8V4.2a.8.8 0 0 1 .8-.8z"/><path d="M8.6 11.4h6.8M8.6 15.2h4.4"/>'),trend:()=>w('<path d="M3.4 17.6 9 11.9l4 3.3 7.6-7.9"/><path d="M15.8 7.3h4.8v4.8"/>'),user:()=>w('<circle cx="12" cy="8.2" r="4"/><path d="M4.6 20.2a7.6 7.6 0 0 1 14.8 0"/>'),plus:()=>w('<path d="M12 5.4v13.2M5.4 12h13.2" stroke-width="2"/>'),camera:()=>w('<path d="M4.4 8.6a1.6 1.6 0 0 1 1.6-1.6h1.9l1.3-2.1h5.6l1.3 2.1h1.9a1.6 1.6 0 0 1 1.6 1.6v9a1.6 1.6 0 0 1-1.6 1.6H6a1.6 1.6 0 0 1-1.6-1.6z"/><circle cx="12" cy="13" r="3.6"/>'),mic:()=>w('<rect x="9.1" y="3.2" width="5.8" height="10.6" rx="2.9"/><path d="M5.4 11.4a6.6 6.6 0 0 0 13.2 0"/><path d="M12 18v3"/>'),search:()=>w('<circle cx="10.8" cy="10.8" r="6.2"/><path d="M15.4 15.4 20.6 20.6"/>'),edit:()=>w('<path d="M4.6 19.4h3.9l9.5-9.5a2.3 2.3 0 0 0-3.3-3.3l-9.5 9.5z"/><path d="M14.1 6.9l3.3 3.3"/>'),trash:()=>w('<path d="M4.8 6.9h14.4"/><path d="M7.4 6.9 8 19.2a1.4 1.4 0 0 0 1.4 1.3h5.2a1.4 1.4 0 0 0 1.4-1.3l.6-12.3"/><path d="M9.4 6.9V4.6a1 1 0 0 1 1-1h3.2a1 1 0 0 1 1 1v2.3"/>'),check:()=>w('<path d="M4.8 12.6 9.4 17.2 19.2 7.4" stroke-width="2"/>'),close:()=>w('<path d="M6.2 6.2 17.8 17.8M17.8 6.2 6.2 17.8" stroke-width="2"/>'),back:()=>w('<path d="M14.6 5.6 8.2 12l6.4 6.4"/>'),down:()=>w('<path d="M5.6 9.4 12 15.8l6.4-6.4"/>'),up:()=>w('<path d="M5.6 15.2 12 8.8l6.4 6.4"/>'),fire:()=>w('<path d="M12 3.2c1 3 4.6 4.8 4.6 8.8a4.6 4.6 0 0 1-9.2 0c0-2.3 1.7-4 2.6-5.6.3 1.2.6 2.1 1.9 3.6z"/>'),drumstick:()=>w('<circle cx="8.4" cy="15.6" r="4.2"/><path d="M11.5 12.5 19.6 4.4"/><path d="M16.6 7.4 19.6 4.4"/>'),droplet:()=>w('<path d="M12 3.4c3.2 4.4 5.4 6.6 5.4 9.6a5.4 5.4 0 0 1-10.8 0c0-3 2.2-5.2 5.4-9.6z"/>'),wheat:()=>w('<path d="M12 20.4V8.6"/><path d="M12 11.4 8.6 8v-3l3.4 3.4"/><path d="M12 11.4 15.4 8v-3L12 8.4"/><path d="M12 15.6 8.6 12.2v-3L12 12.6"/><path d="M12 15.6 15.4 12.2v-3L12 12.6"/>'),leaf:()=>w('<path d="M19 4.4c-9.6-.6-14.6 4-14.6 9.6a5 5 0 0 0 9.8 1.6c2-4.4 4.4-6.6 4.8-11.2z"/><path d="M11.2 12.8 4.6 19.4"/>'),sunrise:()=>w('<path d="M3.4 19h17.2"/><path d="M6.4 15.6a5.6 5.6 0 0 1 11.2 0"/><path d="M12 3.4v2.2M5.2 6.6l1.6 1.6M18.8 6.6l-1.6 1.6"/>'),sun:()=>w('<circle cx="12" cy="12" r="4.4"/><path d="M12 3.4v2.4M12 18.2v2.4M3.4 12h2.4M18.2 12h2.4M5.9 5.9l1.7 1.7M16.4 16.4l1.7 1.7M18.1 5.9l-1.7 1.7M7.6 16.4l-1.7 1.7"/>'),sunset:()=>w('<path d="M3.4 19h17.2"/><path d="M6.4 15.6a5.6 5.6 0 0 1 11.2 0"/><path d="M12 8.2V3.4M9.2 6.2 12 3.4l2.8 2.8"/>'),cookie:()=>w('<circle cx="12" cy="12" r="8.2"/><circle cx="9.2" cy="10" r="1"/><circle cx="14.4" cy="10.6" r="1"/><circle cx="11" cy="14.8" r="1"/>'),bell:()=>w('<path d="M17.6 15.6V10a5.6 5.6 0 0 0-11.2 0v5.6L4.6 17.6h14.8z"/><path d="M9.8 17.6a2.2 2.2 0 0 0 4.4 0"/>'),shield:()=>w('<path d="M12 3.6 4.8 6.6v6.2c0 4.2 3.4 6.4 7.2 7.6 3.8-1.2 7.2-3.4 7.2-7.6V6.6z"/><path d="M8.8 12.2 11.4 15l4-5"/>'),download:()=>w('<path d="M12 4.2v10.8"/><path d="M8 11.6 12 15.6l4-4"/><path d="M4.8 18.6h14.4"/>'),refresh:()=>w('<path d="M20 8.4V4.6M20 4.6h-3.8"/><path d="M18.4 14.6a6.6 6.6 0 0 1-11.8 2.4"/><path d="M4 15.6v3.8M4 19.4h3.8"/><path d="M5.6 9.4a6.6 6.6 0 0 1 11.8-2.4"/>'),scale:()=>w('<rect x="3.6" y="4.6" width="16.8" height="14.8" rx="3"/><path d="M8 8.4h8"/><circle cx="12" cy="13.4" r="2.6"/>'),settings:()=>w('<circle cx="12" cy="12" r="3.2"/><path d="M12 3.4v2.2M12 18.4v2.2M3.4 12h2.2M18.4 12h2.2M6.3 6.3l1.6 1.6M16.1 16.1l1.6 1.6M17.7 6.3l-1.6 1.6M7.9 16.1l-1.6 1.6"/>'),help:()=>w('<circle cx="12" cy="12" r="8.4"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.2 2.4c-.8.3-.8 1-.8 1.8"/><circle cx="12" cy="16.8" r=".9"/>'),file:()=>w('<path d="M13.6 3.6H6.6a1.6 1.6 0 0 0-1.6 1.6v13.6a1.6 1.6 0 0 0 1.6 1.6h10.8a1.6 1.6 0 0 0 1.6-1.6V8.4z"/><path d="M13.6 3.6v4.8h4.8"/><path d="M8.4 13h7.2M8.4 16.4h4.8"/>'),moon:()=>w('<path d="M20 14.6a8.6 8.6 0 0 1-10.6-10.6 8.6 8.6 0 0 0 10.6 10.6z"/>'),info:()=>w('<circle cx="12" cy="12" r="8.4"/><path d="M12 11v5.6"/><circle cx="12" cy="7.7" r=".9"/>'),alert:()=>w('<path d="M12 3.6 20.4 19H3.6z"/><path d="M12 9.4v4.6"/><circle cx="12" cy="16.6" r=".9"/>'),send:()=>w('<path d="M20.4 3.8 3.6 10.4l6.6 2.8 2.8 6.6z"/><path d="M20.4 3.8 10.2 13.2"/>'),sparkles:()=>w('<path d="M12 3.4 13.6 8.4 18.6 10 13.6 11.6 12 16.6 10.4 11.6 5.4 10 10.4 8.4z"/><path d="M18.4 15.2l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8"/>'),calendar:()=>w('<rect x="3.8" y="5.4" width="16.4" height="14.8" rx="2.4"/><path d="M3.8 10h16.4M8 3.4v3.4M16 3.4v3.4"/>'),scaleDown:()=>w('<path d="M4.6 7.4h14.8M4.6 16.6h9.6"/><path d="M15.4 18.4 19.4 14l4 4.4" stroke-width="0"/>')};function m(t,e=24,a=""){return(we[t]||we.info)().replace("<svg ",`<svg class="ic ${a}" aria-hidden="true" width="${e}" height="${e}" `)}const d=(t,e)=>(e||document).querySelector(t),T=(t,e)=>Array.from((e||document).querySelectorAll(t));function M(t){return t.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function ft(){return d(".phone")||document.body}function ka(t){const e=t.size??132,a=t.stroke??12,s=(e-a)/2,i=2*Math.PI*s,c=Math.max(0,Math.min(100,t.percent)),n=i*(1-c/100);return`<div class="ring-wrap" style="width:${e}px;height:${e}px">
    <svg class="ring-svg" width="${e}" height="${e}" viewBox="0 0 ${e} ${e}">
      <circle cx="${e/2}" cy="${e/2}" r="${s}" fill="none" stroke="${t.track||"var(--c-surface-2)"}" stroke-width="${a}"/>
      <circle class="ring-fg" cx="${e/2}" cy="${e/2}" r="${s}" fill="none" stroke="${t.color||"var(--c-primary)"}"
        stroke-width="${a}" stroke-linecap="round" stroke-dasharray="${i}" stroke-dashoffset="${n}"
        data-target="${n}" data-circ="${i}"/>
    </svg>
    <div class="ring-center">${t.center||""}${t.label?`<div class="ring-label">${t.label}</div>`:""}</div>
  </div>`}function We(t=document){T(".ring-fg",t).forEach(e=>{const a=Number(e.dataset.target||0),s=Number(e.dataset.circ||0);e.style.strokeDashoffset=String(s),requestAnimationFrame(()=>{e.style.transition="stroke-dashoffset .7s cubic-bezier(.22,.8,.3,1)",e.style.strokeDashoffset=String(a)})})}function xa(t,e,a,s=650,i=0){const c=performance.now(),n=r=>{const o=Math.min(1,(r-c)/s),l=1-Math.pow(1-o,3);t.textContent=(e+(a-e)*l).toFixed(i),o<1&&requestAnimationFrame(n)};requestAnimationFrame(n)}let Z=null,ht=null;function U(){if(!Z)return;const t=Z,e=ht;t.classList.remove("sheet--in"),e?.classList.remove("mask--in"),setTimeout(()=>{t.remove(),e?.remove()},280),Z=null,ht=null}function Jt(t,e){U(),ht=document.createElement("div"),ht.className="mask",ht.addEventListener("click",U),Z=document.createElement("div"),Z.className="sheet",Z.innerHTML=`<div class="sheet__handle"></div>${t}`,ft().append(ht,Z),Z.offsetHeight,requestAnimationFrame(()=>{ht?.classList.add("mask--in"),Z?.classList.add("sheet--in")});const a=d(".sheet__body",Z);a&&e&&e(a)}function bt(t){return new Promise(e=>{const a=document.createElement("div");a.className="mask";const s=document.createElement("div");s.className="dialog",s.innerHTML=`
      <div class="dialog__title">${M(t.title)}</div>
      <div class="dialog__body">${t.body}</div>
      ${t.input?`<div class="field" style="margin-bottom:14px">
               <input class="input dialog__input" placeholder="${M(t.input.placeholder)}" />
               ${t.input.hint?`<div class="tiny">${M(t.input.hint)}</div>`:""}
             </div>`:""}
      <div class="dialog__actions">
        ${t.actions.map(c=>`<button class="btn ${c.primary?"btn--primary":""} ${c.danger?"btn--danger":""}" data-v="${M(c.value)}">${M(c.label)}</button>`).join("")}
      </div>`,ft().append(a,s),s.offsetHeight,requestAnimationFrame(()=>{a.classList.add("mask--in"),s.classList.add("dialog--in")});const i=(c,n)=>{s.classList.remove("dialog--in"),a.classList.remove("mask--in"),setTimeout(()=>{s.remove(),a.remove()},240),e({value:c,inputValue:n})};if(T("button[data-v]",s).forEach(c=>c.addEventListener("click",()=>{const n=d(".dialog__input",s);i(c.dataset.v||"",n?.value??"")})),a.addEventListener("click",()=>{const c=t.actions.find(n=>n.value==="cancel")||t.actions[t.actions.length-1];i(c.value,"")}),t.input?.requireExact){const c=d(".dialog__input",s),n=T("button[data-v]",s),r=n.find(l=>l.classList.contains("btn--danger"))||n[n.length-1],o=()=>{r.disabled=(c?.value.trim()??"")!==t.input.requireExact};o(),c?.addEventListener("input",o)}setTimeout(()=>d(".dialog__input",s)?.focus(),260)})}async function me(t,e,a){const s=await bt({title:t,body:e,input:{placeholder:`请输入「${a}」以确认`,hint:"此操作不可撤销，请谨慎确认",requireExact:a},actions:[{label:"取消",value:"cancel"},{label:"确认",value:"ok",danger:!0}]});return s.value==="ok"&&s.inputValue.trim()===a}let St=null;function L(t,e={}){St&&St.remove();const a=document.createElement("div");a.className="toast",a.innerHTML=`<span>${M(t)}</span>${e.actionLabel?`<button class="toast__action">${M(e.actionLabel)}</button>`:""}`,ft().append(a),a.offsetHeight,requestAnimationFrame(()=>a.classList.add("toast--in")),St=a;const s=()=>{a.classList.remove("toast--in"),setTimeout(()=>a.remove(),260),St===a&&(St=null)};d(".toast__action",a)?.addEventListener("click",()=>{e.onAction?.(),s()}),setTimeout(s,e.duration??(e.actionLabel?5e3:2200))}function _a(t,e){let a=0;const s=document.createElement("div");s.className="coach",ft().append(s);const i=()=>{const n=t[a];if(!n)return c();const o=d(n.selector)?.getBoundingClientRect(),l=ft().getBoundingClientRect(),p=o?o.top-l.top:l.height/2,b=o?o.left-l.left:40,h=o?o.width:l.width-80,v=o?o.height:80,E=p+v+14>l.height-200?Math.max(16,p-190):p+v+14;s.innerHTML=`
      <div class="coach__hole" style="top:${p-6}px;left:${b-6}px;width:${h+12}px;height:${v+12}px"></div>
      <div class="coach__card" style="top:${E}px">
        <img src="${n.mascot||"./assets/mascot-hero.webp"}" width="46" height="46" style="object-fit:contain;mix-blend-mode:multiply" alt="">
        <div class="coach__text"><strong>${M(n.title)}</strong><br>${M(n.text)}</div>
        <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end">
          <div class="tiny">${a+1}/${t.length}</div>
          <button class="btn btn--primary btn--sm" data-next>${a===t.length-1?"开始使用":"下一步"}</button>
          <button class="btn btn--sm" data-skip style="min-height:28px;padding:4px 8px">跳过</button>
        </div>
      </div>`,d("[data-next]",s)?.addEventListener("click",()=>{a+=1,a>=t.length?c():i()}),d("[data-skip]",s)?.addEventListener("click",c)},c=()=>{s.remove(),e()};i()}function zt(){return`<span class="badge badge--aigc">${m("sparkles",11)} AI 生成</span>`}function Fe(){return'<span class="badge badge--estimate">估算</span>'}const f={render:()=>{},goTab:t=>{},openRecord:t=>{},openPlanOptions:()=>{},selfCheck:()=>{}},Dt="2026.11",ue=`
<h2>食养记隐私政策</h2>
<p class="tiny">版本 ${Dt}｜生效日期 2026 年 11 月 21 日</p>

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
`,ge=`
<h2>食养记用户协议</h2>
<p class="tiny">版本 ${Dt}｜生效日期 2026 年 11 月 21 日</p>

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
`;let mt="phone";function wa(){return`<div class="page page-enter" style="display:flex;flex-direction:column;min-height:100%;justify-content:center;padding-bottom:60px">
    <div style="display:flex;flex-direction:column;align-items:center;gap:4px;margin-bottom:26px">
      <img src="./assets/mascot-hero.webp" class="mascot mascot--float" width="128" height="128" alt="苗苗" style="object-fit:contain">
      <div class="h1" style="letter-spacing:3px">食养记</div>
      <div class="tiny">会聊天的减脂食养管家</div>
    </div>

    <div class="card" style="padding:18px">
      <div class="seg" style="margin-bottom:16px">
        <div class="seg__item ${mt==="phone"?"seg__item--on":""}" data-mode="phone">手机号</div>
        <div class="seg__item ${mt==="email"?"seg__item--on":""}" data-mode="email">邮箱</div>
      </div>

      <div class="field" style="margin-bottom:12px">
        <div class="field__label">${mt==="phone"?"手机号":"邮箱"}</div>
        <input class="input" id="acct" type="text" inputmode="${mt==="phone"?"numeric":"email"}"
          placeholder="${mt==="phone"?"输入手机号":"输入邮箱地址"}">
      </div>

      <div class="field" style="margin-bottom:18px">
        <div class="field__label">验证码</div>
        <div class="hrow" style="gap:8px">
          <input class="input" id="code" inputmode="numeric" maxlength="6" placeholder="6 位验证码" style="flex:1">
          <button class="btn btn--line" id="sendCode" style="min-width:104px">获取验证码</button>
        </div>
        <div class="tiny" id="codeHint"></div>
      </div>

      <button class="btn btn--primary btn--block" id="doLogin" style="height:48px;font-size:16px">${m("check",18)} 登录 / 注册</button>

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
  </div>`}function Ma(t){T("[data-mode]",t).forEach(s=>s.addEventListener("click",()=>{mt=s.dataset.mode,f.render()}));let e=0,a=0;d("#sendCode",t)?.addEventListener("click",()=>{const s=d("#sendCode",t);if(!s||e>0)return;if(!d("#acct",t)?.value.trim()){L(mt==="phone"?"先填一个手机号":"先填一个邮箱");return}e=60;const c=d("#codeHint",t);c&&(c.textContent='演示环境：验证码已"发送"，随便填 6 位数字即可'),s.disabled=!0;const n=()=>{s.textContent=`${e}s 后重发`,e-=1,e<0&&(window.clearInterval(a),s.disabled=!1,s.textContent="获取验证码")};n(),a=window.setInterval(n,1e3)}),d("#doLogin",t)?.addEventListener("click",()=>{const s=d("#acct",t)?.value.trim()||(mt==="phone"?"13800000000":"demo@shiyangji.app");if((d("#code",t)?.value.trim()||"123456").length!==6){L("验证码填 6 位数字");return}Ea(s)}),d("#demoLogin",t)?.addEventListener("click",()=>{z({stage:"main",tab:"home",account:{email:"demo@shiyangji.app",phone:""}}),G(()=>Promise.resolve().then(()=>va),void 0,import.meta.url).then(s=>s.seedAll())}),T("[data-legal]",t).forEach(s=>s.addEventListener("click",i=>{i.preventDefault();const c=s.dataset.legal;G(()=>Promise.resolve().then(()=>ja),void 0,import.meta.url).then(n=>n.openLegal(c==="terms"?ge:ue,c==="terms"?"用户协议":"隐私政策"))}))}function Ea(t){const e=/^\d/.test(t),a=x();if(z({stage:"main",account:a.account||{email:e?"":t,phone:e?t:""}}),!a.profile){G(()=>Promise.resolve().then(()=>Je),void 0,import.meta.url).then(s=>{s.onboardStart(!0),f.render()});return}L("欢迎回来"),f.render()}const he=[{value:1.2,label:"久坐",desc:"办公室为主，几乎不运动"},{value:1.375,label:"轻度",desc:"每周 1-3 次轻运动"},{value:1.55,label:"中等",desc:"每周 3-5 次运动"},{value:1.725,label:"高强度",desc:"每周 6-7 次训练"}],gt=[{key:"breakfast",label:"早餐",icon:"sunrise",ratio:.3},{key:"lunch",label:"午餐",icon:"sun",ratio:.4},{key:"dinner",label:"晚餐",icon:"sunset",ratio:.3},{key:"snack",label:"加餐",icon:"cookie",ratio:.1}];function Ot(t){return new Date().getFullYear()-t.birthYear}function Be(t){const e=Ot(t),a=10*t.weight+6.25*t.height-5*e;return Math.round(t.sex==="male"?a+5:a-161)}function La(t){return Math.round(Be(t)*t.activity)}function Sa(t){return t.sex==="male"?1500:1200}function dt(t){const e=Be(t),a=La(t),s=Sa(t),i=t.goal==="lose"?Math.min(500,Math.round(a*.2)):0,c=a-i,n=Math.max(c,s),r=a-n,o=Math.round(t.weight*1.2),l=Math.round(t.weight*1.6),p=Math.round(t.weight*1.4),b=Math.round(n*.25/9),h=Math.round(n*.2/9),v=Math.round(n*.3/9),E=Math.max(0,Math.round((n-p*4-b*9)/4)),j=Math.round(t.weight*35),k=+(t.weight/Math.pow(t.height/100,2)).toFixed(1),u=Math.max(0,t.weight-t.targetWeight),$=r>0&&u>0?Math.max(1,Math.round(u*7700/(r*7))):0;return{bmr:e,tdee:a,budget:Math.round(n),deficit:Math.round(r),protein:p,proteinLow:o,proteinHigh:l,fat:b,fatLow:h,fatHigh:v,carb:E,water:j,bmi:k,weeks:$,clamped:c<s}}function Ta(t){return t<18.5?{text:"偏瘦",tone:"warn"}:t<24?{text:"正常区间",tone:"ok"}:t<28?{text:"偏高",tone:"warn"}:{text:"较高",tone:"bad"}}function Qt(t){return t.reduce((e,a)=>({kcal:e.kcal+a.totalKcal,protein:e.protein+a.protein,fat:e.fat+a.fat,carb:e.carb+a.carb}),{kcal:0,protein:0,fat:0,carb:0})}function Ve(t,e=7){const a=[],s=new Date;for(let c=e-1;c>=0;c--){const n=new Date(s);n.setDate(s.getDate()-c);const r=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`;a.push({date:r,on:t.some(o=>o.date===r)})}const i=a.filter(c=>c.on).length;return{list:a,rate:Math.round(i/e*100)}}function fe(t){const e=t.filter(s=>s.time==="morning").slice(-14);if(e.length<8)return!1;const a=e.map(s=>s.value);return Math.max(...a)-Math.min(...a)<.3}function Me(t=new Date){const e=t.getHours();return e<5?"夜深了":e<11?"早上好":e<14?"中午好":e<18?"下午好":e<23?"晚上好":"夜深了"}function Vt(t,e){d(".legal-page")?.remove();const s=document.createElement("div");s.className="legal-page",s.style.cssText="position:absolute;inset:0;z-index:44;background:var(--c-bg);overflow-y:auto;animation:push-in .3s cubic-bezier(.22,.8,.3,1) both",s.innerHTML=`
    <div class="hdr" style="position:sticky;top:0;background:var(--c-bg);z-index:2;border-bottom:1px solid var(--c-border)">
      <button class="btn btn--icon btn--ghost" data-close>‹</button>
      <div class="hdr__title" style="font-size:16px">${e}</div>
      <div class="spacer"></div>
      <span class="tiny">版本 2026.11</span>
    </div>
    <div class="legal">${t}</div>`,ft().append(s),d("[data-close]",s)?.addEventListener("click",()=>s.remove())}const ja=Object.freeze(Object.defineProperty({__proto__:null,openLegal:Vt},Symbol.toStringTag,{value:"Module"}));let F=0,At=!1,ot=!1,_={},ct="";function Ke(){return At}const Da=["香菜","海鲜","花生","牛奶","鸡蛋","麸质","坚果","牛羊","辛辣","酒"];function It(t,e={}){At=!0,ot=!!e.edit;const a=x();_=t?{sex:"female",birthYear:1998,height:162,weight:62,activity:1.375,goal:"lose",targetWeight:56,targetWeeks:16,allergens:[]}:{...a.profile,allergens:[...a.profile?.allergens||[]]},F=t&&!ot?0:e.from??1,ct=""}const Ia=6;function yt(t,e,a){return`<div style="padding:4px 16px 2px">
    <div class="progress"><div class="progress__fill" style="width:${a/Ia*100}%"></div></div>
    <div class="h1" style="font-size:24px;margin-top:18px;line-height:1.3">${t}</div>
    <p class="p" style="margin-top:8px">${e}</p>
  </div>`}function $t(t,e=!1,a=""){return`<div style="padding:20px 16px calc(20px + env(safe-area-inset-bottom))">
    ${a}
    <button class="btn btn--primary btn--block" id="next" style="height:50px;font-size:16px" ${e?"disabled":""}>${t}</button>
    ${F>1?'<button class="btn btn--block" id="back" style="margin-top:10px">上一步</button>':""}
    ${ot&&F===1?'<button class="btn btn--ghost btn--block" id="cancelOnboard" style="margin-top:10px">不改了，返回</button>':""}
  </div>`}function Ue(){const t=F;if(t===0)return za();if(t===6){const s=dt(_),i=Ta(s.bmi);return`<div class="page page-enter">
      ${yt(ot?"这是更新后的每日预算":"这是你的每日预算","按 Mifflin-St Jeor 公式估算，后续体重变化可以重算。",6)}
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
      ${$t(ot?"保存修改":"开始使用",!1,ot?"":'<button class="btn btn--ghost btn--block" id="toQuiz" style="margin-bottom:10px">顺手做个 10 题体质测评（约 1 分钟）</button>')}
    </div>`}if(t===1){const a=_.birthYear||1998,s=[2004,2e3,1996,1992,1988];return`<div class="page page-enter">
      ${yt("先认识一下你","性别与年龄会影响基础代谢的计算。",1)}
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
      ${$t("下一步")}
    </div>`}if(t===2)return`<div class="page page-enter">
      ${yt("身高与体重","体重是预算的基准，先填现在的，之后可以随时改。",2)}
      <div style="padding:16px" class="stack">
        <div class="card">
          <div class="field__label" style="margin-bottom:8px">身高（cm）</div>
          <input class="input mono" id="height" inputmode="decimal" value="${_.height}" style="font-size:22px;text-align:center">
        </div>
        <div class="card">
          <div class="field__label" style="margin-bottom:8px">体重（kg）</div>
          <input class="input mono" id="weight" inputmode="decimal" value="${_.weight}" style="font-size:22px;text-align:center">
        </div>
        ${ct?`<div class="disclaimer">${M(ct)}</div>`:""}
      </div>
      ${$t("下一步")}
    </div>`;if(t===3)return`<div class="page page-enter">
      ${yt("平时活动量","选最接近的一种就好，宁可保守一点。",3)}
      <div style="padding:16px" class="stack stack--sm">
        ${he.map(a=>`<div class="opt ${_.activity===a.value?"opt--on":""}" data-act="${a.value}">
            <div class="opt__main"><div class="opt__title">${a.label}</div><div class="opt__desc">${a.desc}</div></div>
            ${_.activity===a.value?`<span style="color:var(--c-primary)">${m("check",20)}</span>`:""}
          </div>`).join("")}
      </div>
      ${$t("下一步")}
    </div>`;if(t===4){const a=_.targetWeeks||16,s=Math.max(0,(_.weight||62)-(_.targetWeight||56)),i=a>0?s/a:0,c=i>1;return`<div class="page page-enter">
      ${yt("想减到多少","把目标设成能长期做到的速度，比设一个遥远的数字更有用。",4)}
      <div style="padding:16px" class="stack">
        <div class="card">
          <div class="field__label" style="margin-bottom:8px">目标体重（kg）</div>
          <input class="input mono" id="target" inputmode="decimal" value="${_.targetWeight}" style="font-size:22px;text-align:center">
        </div>
        <div class="card">
          <div class="hrow"><span class="field__label">期望周期</span><span class="spacer"></span><span class="mono" style="font-weight:700">${a} 周</span></div>
          <input type="range" id="weeks" min="4" max="52" step="1" value="${a}" style="width:100%;margin-top:12px;accent-color:var(--c-primary)">
          <div class="tiny" style="margin-top:6px">每周约 ${i.toFixed(2)} kg</div>
          ${c?`<div class="disclaimer" style="margin-top:10px">每周超过 1kg 偏快，容易掉肌肉也难坚持。建议把周期拉长到 ${Math.ceil(s/.8)} 周以上。</div>`:""}
        </div>
      </div>
      ${$t("下一步")}
    </div>`}const e=_.allergens||[];return`<div class="page page-enter">
    ${yt("有什么忌口或过敏","这一步比热量更重要，选过的食材会在计划里避开。",5)}
    <div style="padding:16px">
      <div style="display:flex;flex-wrap:wrap;gap:8px">
        ${Da.map(a=>`<div class="chip ${e.includes(a)?"chip--on":""}" data-all="${a}" style="height:40px">${a}</div>`).join("")}
      </div>
      <div class="field" style="margin-top:16px">
        <div class="field__label">其他（没有可以留空）</div>
        <input class="input" id="other" placeholder="例如：芒果、蘑菇">
      </div>
    </div>
    ${$t("下一步")}
  </div>`}function za(){const t=x();return`<div class="page page-enter" style="padding-top:20px">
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
        <span class="check ${t.consent.legal?"check--on":""}" style="margin-top:2px">${m("check",14)}</span>
        <span style="flex:1;font-size:13px;line-height:1.6">我已阅读并同意
          <a href="#" data-legal="terms" style="color:var(--c-primary-deep)">《用户协议》</a>与
          <a href="#" data-legal="privacy" style="color:var(--c-primary-deep)">《隐私政策》</a>
        </span>
      </label>
      <div style="height:1px;background:var(--c-border);margin:12px 0"></div>
      <label class="hrow" style="align-items:flex-start;gap:10px;cursor:pointer" data-ck="health">
        <span class="check ${t.consent.health?"check--on":""}" style="margin-top:2px">${m("check",14)}</span>
        <span style="flex:1;font-size:13px;line-height:1.6">我同意食养记处理我的<b>健康与身体数据</b>，用于热量预算、体质适配与食养建议</span>
      </label>
    </div>

    <div style="padding:18px 16px calc(20px + env(safe-area-inset-bottom))">
      <button class="btn btn--primary btn--block" id="agree" style="height:50px;font-size:16px" ${t.consent.legal&&t.consent.health?"":"disabled"}>同意并继续</button>
      <button class="btn btn--block" id="browseOnly" style="margin-top:10px">暂不同意，仅浏览</button>
      <div class="tiny center" style="margin-top:12px">之后可以在「我的 → 隐私设置」里随时撤回</div>
    </div>
  </div>`}function Ye(t){const e=x();T("[data-ck]",t).forEach(s=>s.addEventListener("click",i=>{i.preventDefault();const c=s.dataset.ck;z({consent:{...e.consent,[c]:!e.consent[c],version:Dt}}),f.render()})),T("[data-legal]",t).forEach(s=>s.addEventListener("click",i=>{i.preventDefault();const c=s.dataset.legal;Vt(c==="terms"?ge:ue,c==="terms"?"用户协议":"隐私政策")})),d("#agree",t)?.addEventListener("click",()=>{z({consent:{legal:!0,health:!0,at:new Date().toISOString(),version:Dt}}),F=1,f.render()}),d("#browseOnly",t)?.addEventListener("click",()=>{At=!1,z({consent:{...e.consent,legal:!0,health:!1,at:new Date().toISOString(),version:Dt}}),z({stage:"main",tab:"home"}),L("已进入浏览模式，记录功能暂时不可用"),f.render()}),T("[data-sex]",t).forEach(s=>s.addEventListener("click",()=>{_.sex=s.dataset.sex,f.render()})),T("[data-year]",t).forEach(s=>s.addEventListener("click",()=>{_.birthYear=Number(s.dataset.year),f.render()})),T("[data-act]",t).forEach(s=>s.addEventListener("click",()=>{_.activity=Number(s.dataset.act),f.render()})),T("[data-all]",t).forEach(s=>s.addEventListener("click",()=>{const i=s.dataset.all,c=_.allergens||[];_.allergens=c.includes(i)?c.filter(n=>n!==i):[...c,i],f.render()}));const a=d("#weeks",t);if(a?.addEventListener("input",()=>{_.targetWeeks=Number(a.value);const s=a.parentElement?.querySelector(".mono");s&&(s.textContent=`${a.value} 周`)}),a?.addEventListener("change",()=>f.render()),d("#back",t)?.addEventListener("click",()=>{F>1&&(Ee(t),F-=1,f.render())}),d("#cancelOnboard",t)?.addEventListener("click",()=>{At=!1,ot=!1,z({stage:"main",tab:"me"}),f.render()}),d("#next",t)?.addEventListener("click",()=>{if(F===6){Le(!1);return}if(!Ee(t)){f.render();return}F+=1,f.render()}),d("#toQuiz",t)?.addEventListener("click",()=>Le(!0)),F===6){const s=d("#vBmr",t);s&&xa(s,0,Number(s.textContent||0),700)}}function Ee(t){if(F===1){const e=d("#birth",t);if(e&&(_.birthYear=Number(e.value)),!_.birthYear||_.birthYear<1940||_.birthYear>2012)return ct="出生年份填 1940-2012 之间",!1}if(F===2){const e=d("#height",t),a=d("#weight",t);if(e&&(_.height=Number(e.value)),a&&(_.weight=Number(a.value)),!_.height||_.height<140||_.height>210)return ct="身高填 140-210cm 之间",!1;if(!_.weight||_.weight<35||_.weight>200)return ct="体重填 35-200kg 之间",!1;ct=""}if(F===4){const e=d("#target",t),a=d("#weeks",t);if(e&&(_.targetWeight=Number(e.value)),a&&(_.targetWeeks=Number(a.value)),!_.targetWeight||_.weight&&_.targetWeight>=_.weight)return ct="目标体重需要小于当前体重",!1;ct=""}if(F===5){const a=d("#other",t)?.value.trim();if(a){const s=_.allergens||[];s.includes(a)||(_.allergens=[...s,a])}}return!0}function Le(t){const e=_;e.constitutionTags=e.constitutionTags||[];const a=ot;At=!1,ot=!1,ba(e);const s=x();z({stage:"main",tab:a?"me":"home",weights:s.weights.length?s.weights:[{id:`w_${Date.now()}`,date:O(),value:e.weight,time:"morning",createdAt:new Date().toISOString()}],settings:{...s.settings,tour:s.settings.coachDone?null:0}}),L(a?"档案已更新，预算按新数据重算":"建档完成，今天的预算已经算好"),t?G(()=>Promise.resolve().then(()=>ps),void 0,import.meta.url).then(i=>i.startQuiz()):f.render()}const Je=Object.freeze(Object.defineProperty({__proto__:null,onboardActive:Ke,onboardHTML:Ue,onboardMount:Ye,onboardStart:It},Symbol.toStringTag,{value:"Module"})),y=(t,e,a,s,i,c,n,r,o)=>({id:t,name:e,cat:a,portion:s,kcal:i,protein:c,fat:n,carb:r,tags:o}),Kt=[y("rice","米饭","主食","1 小碗 150g",174,3.9,.4,38.8,["平和"]),y("mixedrice","杂粮饭","主食","1 小碗 150g",168,5,1,34.5,["痰湿","平和"]),y("mantou","全麦馒头","主食","1 个 100g",223,7.5,1.6,46,["平和"]),y("congee","白粥","主食","1 碗 250g",115,3,.5,25,["气虚"]),y("oat","燕麦片（干）","主食","40g",156,5.6,2.8,26.8,["痰湿","平和"]),y("bread","全麦面包","主食","2 片 60g",152,5.4,1.8,28.6,["平和"]),y("corn","水煮玉米","主食","1 根 150g",168,3.9,1.2,34.5,["痰湿"]),y("sweetpotato","蒸红薯","主食","1 个 150g",149,2.4,.3,35.7,["气虚"]),y("potato","蒸土豆","主食","1 个 150g",116,3,.3,25.5,[]),y("soba","荞麦面（熟）","主食","1 碗 200g",198,6.4,.9,41,["湿热"]),y("ricenoodle","米粉（熟）","主食","1 碗 200g",218,3.4,.4,49,[]),y("yam","蒸山药","主食","100g",57,1.9,.2,12.4,["气虚","阴虚"]),y("quinoa","藜麦（熟）","主食","1 碗 150g",180,6.6,2.9,31.5,["平和"]),y("egg","水煮蛋","蛋白","1 个 50g",72,6.3,4.8,.6,["平和"]),y("eggwhite","鸡蛋白","蛋白","2 个 70g",36,7.4,.2,.5,[]),y("chicken","香煎鸡胸肉","蛋白","100g",133,24.6,2.6,1,["平和"]),y("chickenleg","去皮鸡腿肉","蛋白","100g",146,18.5,6.4,.6,[]),y("bass","清蒸鲈鱼","蛋白","100g",105,18.6,3.4,0,["气虚"]),y("salmon","三文鱼","蛋白","100g",142,17.4,8.1,0,["血瘀"]),y("shrimp","白灼虾仁","蛋白","100g",87,16.8,1.2,1.5,["阳虚"]),y("beef","瘦牛肉（炒）","蛋白","100g",155,20.2,6.2,1.2,["气虚"]),y("pork","猪里脊","蛋白","100g",155,20.3,6.2,.7,[]),y("tofufirm","北豆腐","蛋白","100g",116,12.2,6.6,1.5,["阴虚"]),y("tofusilk","嫩豆腐","蛋白","100g",57,5.7,2.2,2,["阴虚","湿热"]),y("soymilk","无糖豆浆","乳品饮品","250ml",62,6,2.5,3,["阴虚"]),y("greekyogurt","无糖希腊酸奶","乳品饮品","100g",59,10,.4,3.6,["平和"]),y("milklow","低脂牛奶","乳品饮品","250ml",108,8.5,3,12,[]),y("tuna","水浸金枪鱼","蛋白","100g",116,25.5,.8,0,[]),y("broccoli","白灼西兰花","蔬菜","150g",54,4.2,.6,9,["平和","痰湿"]),y("greens","清炒时蔬","蔬菜","150g",90,2.5,5.5,6,["平和"]),y("cucumber","凉拌黄瓜","蔬菜","150g",35,1,.3,5,["湿热"]),y("tomatoegg","番茄炒蛋","蔬菜","150g",118,6.5,7.2,5,[]),y("spinach","蒜蓉菠菜","蔬菜","150g",78,3.3,4.5,5,["血瘀"]),y("wintermelon","冬瓜汤","蔬菜","200g",40,1.2,.5,6,["痰湿","湿热"]),y("babycabbage","上汤娃娃菜","蔬菜","200g",62,2.6,2.8,6,[]),y("choy","白灼菜心","蔬菜","150g",45,2.2,.5,6.5,["湿热"]),y("fungus","木耳炒山药","蔬菜","150g",92,2.4,4.2,12,["血瘀","气虚"]),y("mushroom","香菇青菜","蔬菜","150g",68,2.8,3.6,6,["气虚"]),y("kelp","海带汤","蔬菜","200g",36,1.6,.3,5.6,["痰湿"]),y("tomato","小番茄（生）","蔬菜","150g",27,1.4,.3,5.4,[]),y("salad","绿叶沙拉（无酱）","蔬菜","120g",30,1.8,.4,4.2,["湿热"]),y("apple","苹果","水果","1 个 180g",94,.3,.3,24,["平和"]),y("banana","香蕉","水果","1 根 120g",112,1.6,.3,26,[]),y("blueberry","蓝莓","水果","100g",57,.7,.3,14.5,["血瘀"]),y("orange","橙子","水果","1 个 150g",71,1.4,.2,17,[]),y("cherrytomato","圣女果","水果","100g",25,.9,.2,5.8,[]),y("kiwi","猕猴桃","水果","1 个 100g",61,1.1,.5,14.5,[]),y("watermelon","西瓜","水果","200g",60,1.2,.2,15,["湿热"]),y("misosoup","味噌汤","乳品饮品","200ml",45,3,1.5,5,[]),y("coffee","无糖黑咖啡","乳品饮品","250ml",5,.3,0,.6,[]),y("tea","无糖茶","乳品饮品","250ml",2,0,0,.4,[]),y("gingertea","姜枣茶","乳品饮品","250ml",60,.5,.2,14,["阳虚"]),y("barley","薏米冬瓜汤","乳品饮品","250g",48,1.8,.4,9,["痰湿","湿热"]),y("mungbean","绿豆薏米汤","乳品饮品","250g",110,3.5,1,22,["湿热"]),y("nuts","原味混合坚果","加餐","15g",90,2.6,7.8,2.2,[]),y("yogurtberry","希腊酸奶配蓝莓","加餐","150g",110,10.5,1.5,9,[]),y("eggtomato","水煮蛋配小番茄","加餐","100g",100,7,5,3,[]),y("proteinbar","蛋白棒","加餐","1 根 40g",150,15,5,12,[]),y("darkchoco","85% 黑巧克力","加餐","10g",60,1,5,3,["血瘀"])];function Qe(t,e=30){const a=t.trim();return a?Kt.filter(s=>s.name.includes(a)||s.cat.includes(a)).slice(0,e):Kt.slice(0,e)}const Oa=["清炒","香煎","白灼","清蒸","蒜蓉","凉拌","水煮","上汤","干锅","烤","炒","煮","煎","蒸"],Aa=[[/青菜|绿叶菜|小青菜/g,"时蔬"],[/鸡胸肉|鸡胸/g,"鸡胸"],[/鸡蛋|水煮蛋|煎蛋/g,"蛋"],[/糙米饭|杂粮米饭/g,"杂粮饭"],[/白米饭|大米饭/g,"米饭"],[/牛奶|鲜奶/g,"牛奶"],[/酸奶/g,"酸奶"],[/豆花|豆腐脑/g,"豆腐"]];function Ra(t){let e=t.replace(/（.*?）/g,"").replace(/\(.*?\)/g,"");return Oa.forEach(a=>{e=e.split(a).join("")}),e.replace(/(肉|块|片)$/g,"")}function Se(t){let e=t.replace(/（.*?）/g,"");return Aa.forEach(([a,s])=>{e=e.replace(a,s)}),e}function qa(t){const e=Se(t),a=[];for(const s of Kt){const i=s.name.replace(/（.*?）/g,""),c=Se(Ra(s.name));c&&(e.includes(i)?a.push({food:s,score:100+i.length}):e.includes(c)&&a.push({food:s,score:c.length}))}return a.sort((s,i)=>i.score-s.score).filter((s,i,c)=>c.findIndex(n=>n.food.id===s.food.id)===i).map(s=>s.food)}const Ft=[{name:"燕麦牛奶杯",kcal:260,protein:12,fat:6,carb:38,tags:["平和","痰湿"],tier:1,meal:"breakfast",portion:"1 杯 300ml"},{name:"水煮蛋 + 全麦面包",kcal:224,protein:12,fat:5,carb:29,tags:["平和"],tier:1,meal:"breakfast",portion:"1 蛋 2 片"},{name:"山药小米粥",kcal:230,protein:6,fat:2,carb:46,tags:["气虚","阳虚"],tier:1,meal:"breakfast",portion:"1 碗 350g"},{name:"无糖豆浆 + 蒸红薯",kcal:211,protein:8,fat:3,carb:39,tags:["气虚","阴虚"],tier:1,meal:"breakfast",portion:"250ml + 150g"},{name:"牛油果鸡蛋吐司",kcal:320,protein:13,fat:14,carb:30,tags:["平和"],tier:2,meal:"breakfast",portion:"1 份"},{name:"希腊酸奶坚果碗",kcal:280,protein:16,fat:11,carb:22,tags:["痰湿","平和"],tier:2,meal:"breakfast",portion:"1 碗"},{name:"糙米鸡肉便当",kcal:520,protein:36,fat:12,carb:55,tags:["平和"],tier:2,meal:"main",portion:"1 份"},{name:"清蒸鲈鱼 + 杂粮饭 + 西兰花",kcal:470,protein:33,fat:8,carb:52,tags:["气虚","平和"],tier:2,meal:"main",portion:"1 份"},{name:"番茄牛腩 + 米饭 + 上汤娃娃菜",kcal:540,protein:30,fat:14,carb:60,tags:["气虚"],tier:2,meal:"main",portion:"1 份"},{name:"麻婆豆腐（少油）+ 杂粮饭",kcal:480,protein:22,fat:16,carb:55,tags:["阴虚","湿热"],tier:1,meal:"main",portion:"1 份"},{name:"冬瓜汆丸子 + 小碗米饭",kcal:420,protein:24,fat:12,carb:48,tags:["痰湿","湿热"],tier:1,meal:"main",portion:"1 份"},{name:"白灼虾仁 + 荞麦面 + 菜心",kcal:430,protein:28,fat:5,carb:62,tags:["阳虚","湿热"],tier:2,meal:"main",portion:"1 份"},{name:"香菇滑鸡 + 米饭 + 青菜",kcal:500,protein:30,fat:10,carb:58,tags:["气虚"],tier:1,meal:"main",portion:"1 份"},{name:"蒜香烤鸡翅（去皮）+ 藜麦沙拉",kcal:490,protein:32,fat:15,carb:46,tags:["平和"],tier:3,meal:"main",portion:"1 份"},{name:"三文鱼 + 藜麦 + 菠菜",kcal:520,protein:30,fat:18,carb:44,tags:["血瘀"],tier:3,meal:"main",portion:"1 份"},{name:"瘦肉炒木耳山药 + 米饭",kcal:470,protein:26,fat:10,carb:56,tags:["血瘀","气虚"],tier:2,meal:"main",portion:"1 份"},{name:"虾仁滑蛋 + 小碗米饭 + 西兰花",kcal:455,protein:31,fat:12,carb:48,tags:["平和","阳虚"],tier:2,meal:"main",portion:"1 份"},{name:"低脂牛奶 + 全麦面包",kcal:180,protein:8,fat:3,carb:28,tags:[],tier:1,meal:"snack",portion:"1 份"},{name:"小番茄 + 水煮蛋",kcal:100,protein:7,fat:5,carb:3,tags:[],tier:1,meal:"snack",portion:"1 份"},{name:"原味坚果 + 无糖茶",kcal:92,protein:3,fat:8,carb:2,tags:[],tier:2,meal:"snack",portion:"15g"},{name:"希腊酸奶",kcal:90,protein:10,fat:1,carb:6,tags:[],tier:2,meal:"snack",portion:"150g"}],Te={燕麦:{cat:"主食",qty:"1 袋 500g"},牛奶:{cat:"乳品",qty:"1 箱 1L"},鸡蛋:{cat:"肉蛋",qty:"10 个"},全麦面包:{cat:"主食",qty:"1 袋"},山药:{cat:"蔬菜",qty:"500g"},小米:{cat:"主食",qty:"1 袋 500g"},红薯:{cat:"蔬菜",qty:"4 个"},豆浆:{cat:"乳品",qty:"1L"},吐司:{cat:"主食",qty:"1 袋"},牛油果:{cat:"水果",qty:"2 个"},酸奶:{cat:"乳品",qty:"4 杯"},坚果:{cat:"调料",qty:"1 袋 200g"},鸡胸肉:{cat:"肉蛋",qty:"700g"},糙米:{cat:"主食",qty:"500g"},鲈鱼:{cat:"肉蛋",qty:"2 条"},杂粮米:{cat:"主食",qty:"500g"},西兰花:{cat:"蔬菜",qty:"3 颗"},牛腩:{cat:"肉蛋",qty:"500g"},娃娃菜:{cat:"蔬菜",qty:"2 颗"},豆腐:{cat:"蔬菜",qty:"2 盒"},冬瓜:{cat:"蔬菜",qty:"1 个"},虾仁:{cat:"肉蛋",qty:"400g"},荞麦面:{cat:"主食",qty:"2 袋"},菜心:{cat:"蔬菜",qty:"2 把"},香菇:{cat:"蔬菜",qty:"300g"},鸡翅:{cat:"肉蛋",qty:"8 个"},三文鱼:{cat:"肉蛋",qty:"300g"},藜麦:{cat:"主食",qty:"300g"},菠菜:{cat:"蔬菜",qty:"2 把"},木耳:{cat:"蔬菜",qty:"1 袋"},里脊肉:{cat:"肉蛋",qty:"400g"},小番茄:{cat:"蔬菜",qty:"1 盒"},茶:{cat:"调料",qty:"1 盒"}};function je(t,e){return t[Math.floor(e()*t.length)%t.length]}function Na(t){let e=t||1;return()=>(e=(e*9301+49297)%233280,e/233280)}const Pa={香菜:["香菜"],海鲜:["虾","鱼","鲈","蟹","贝","海带","海鲜"],花生:["花生"],牛奶:["牛奶","酸奶","奶酪","拿铁"],鸡蛋:["蛋"],麸质:["面包","吐司","馒头","面","饺","饼"],坚果:["坚果","花生","核桃","杏仁"],牛羊:["牛","羊"],辛辣:["辣","麻婆","麻辣"],酒:["酒","醉"]};function De(t,e){return e.some(a=>{if(!a)return!1;const s=a.replace(/过敏/g,"");return(Pa[s]||[s]).some(c=>c&&t.includes(c))})}function Ge(t,e){const a=dt(t),s=t.constitutionTags?.length?t.constitutionTags:[t.constitution||"平和"],i=Na(Date.now()%1e5),c=k=>k.tier<=e.tier&&!De(k.name,e.allergens),n=(k,u)=>{const $=Ft.filter(D=>D.meal===k&&u(D));if($.length)return $;const g=Ft.filter(D=>D.meal===k&&!De(D.name,e.allergens));return g.length?g:Ft.filter(D=>D.meal===k)},r=n("breakfast",c),o=n("main",c),l=n("snack",c),p=k=>k.tags.filter(u=>s.includes(u)).length,b=[],h=new Date;for(let k=0;k<7;k++){const u=new Date(h);u.setDate(h.getDate()+k);const $=`${u.getFullYear()}-${String(u.getMonth()+1).padStart(2,"0")}-${String(u.getDate()).padStart(2,"0")}`;let g=[],D=1/0;for(let S=0;S<16;S++){const P=new Set,H=J=>{let nt=J.filter(Xt=>!P.has(Xt.name));nt.length||(nt=J);const Ht=nt.filter(Xt=>p(Xt)>0),pt=Ht.length&&i()>.35?je(Ht,i):je(nt,i);return P.add(pt.name),pt},A=H(r),N=H(o),st=H(o),X=a.budget*.1>60&&l.length?H(l):null,Lt=[{meal:"breakfast",items:[{name:A.name,portion:A.portion,kcal:A.kcal,protein:A.protein,fat:A.fat,carb:A.carb}],kcal:A.kcal},{meal:"lunch",items:[{name:N.name,portion:N.portion,kcal:N.kcal,protein:N.protein,fat:N.fat,carb:N.carb}],kcal:N.kcal},{meal:"dinner",items:[{name:st.name,portion:st.portion,kcal:st.kcal,protein:st.protein,fat:st.fat,carb:st.carb}],kcal:st.kcal}];X&&Lt.push({meal:"snack",items:[{name:X.name,portion:X.portion,kcal:X.kcal,protein:X.protein,fat:X.fat,carb:X.carb}],kcal:X.kcal});const Pt=Lt.reduce((J,nt)=>J+nt.kcal,0),C=Math.abs(Pt-a.budget);if(C<D&&(D=C,g=Lt),C/a.budget<.06)break}const I=g.reduce((S,P)=>S+P.kcal,0);b.push({day:k+1,date:$,meals:g,total:I})}const v=Object.keys(Te).map(k=>({kw:k,key:k})),E=new Set;b.forEach(k=>k.meals.forEach(u=>u.items.forEach($=>{v.forEach(({kw:g,key:D})=>{$.name.includes(g)&&E.add(D)})})));const j=new Map;return E.forEach(k=>{const u=Te[k];u&&(j.has(u.cat)||j.set(u.cat,[]),j.get(u.cat).push({name:k,qty:u.qty,done:!1}))}),{id:ut("plan"),createdAt:new Date().toISOString(),flavor:e.flavor,tier:e.tier,days:b,shopping:Array.from(j.entries()).map(([k,u])=>({cat:k,items:u}))}}function Ha(t){let e=0,a=0;return t.days.forEach(s=>s.meals.forEach(i=>{a+=1,i.items.every(c=>c.done)&&(e+=1)})),{done:e,total:a,rate:a?Math.round(e/a*100):0}}function Ca(t){return t.days.find(e=>e.date===O())||null}const _t=t=>Math.round(t*10)/10;function Wa(t,e=.86){return t.map(a=>Kt.find(s=>s.name.replace(/（.*?）/g,"")===a||s.name===a)).filter(Boolean).map(a=>{const s=a;return{name:s.name,kcal:s.kcal,kcalLow:Math.round(s.kcal*.8),kcalHigh:Math.round(s.kcal*1.2),protein:_t(s.protein),fat:_t(s.fat),carb:_t(s.carb),portion:s.portion,confidence:e}})}function Fa(t){const e=qa(t).slice(0,4);if(e.length)return{items:e.map(s=>({name:s.name,kcal:s.kcal,kcalLow:Math.round(s.kcal*.8),kcalHigh:Math.round(s.kcal*1.2),protein:_t(s.protein),fat:_t(s.fat),carb:_t(s.carb),portion:s.portion,confidence:.88})),mode:"matched"};const a=480;return{items:[{name:"一份家常正餐（按常见份量估算）",kcal:a,kcalLow:Math.round(a*.65),kcalHigh:Math.round(a*1.35),protein:22,fat:18,carb:52,portion:"按「一荤一素 + 一小碗主食」的常见份量假设",confidence:.42}],mode:"guess"}}function Ba(t="平和"){return{items:Wa(t==="痰湿"||t==="湿热"?["杂粮饭","白灼西兰花","清蒸鲈鱼"]:t==="气虚"?["米饭","香菇青菜","去皮鸡腿肉"]:["米饭","白灼西兰花","香煎鸡胸肉"],.74),mode:"matched"}}const it=t=>`今天预算 ${t.budget??"—"} kcal，已记 ${t.used??0}，还剩 ${t.remaining??"—"} kcal`+(t.tag?`；体质倾向「${t.tag}」`:"")+(t.allergens&&t.allergens.length?`；忌口：${t.allergens.join("、")}`:"");function Xe(t,e={}){const a=t.trim();if(/外卖|点餐|外面吃|快餐/.test(a))return{text:`点外卖不用纠结，按这个顺序挑就够用了：
1. 先定蛋白质：清蒸鱼、白灼虾、鸡胸、豆腐类优先，避开糖醋和红烧的挂汁。
2. 再定主食：米饭半碗到一碗，或者换成杂粮饭、玉米。
3. 最后补蔬菜：一份清炒或白灼的绿叶菜，油多的过一下水。

按 ${it(e)}，这一餐控制在 ${Math.round((e.remaining??500)/2)} kcal 上下比较合适。订单页截个图发我，我帮你拆一下热量。`,actions:[{label:"记录这一餐",act:"record"},{label:"看看今日预算",act:"home"}]};if(/平台期|不掉|卡住|停住/.test(a))return{text:`平台期通常是三件事叠在一起：水分波动、记录偏差、活动量下降。
先做两个自查：
1. 连续 14 天晨起空腹称重，波动在 0.3kg 以内，才算真的停住（体重本身每天会浮动 0.5-1kg）。
2. 记录有没有「漏记」：饮料、酱料、坚果、同事的零食，这些加起来常有 200-300 kcal。

${it(e)}。如果两周确实没动，先把蛋白质提到每公斤体重 1.6g，再把每日步数加 1500 步，比继续压热量更稳。`,actions:[{label:"记录体重",act:"trend"},{label:"记一餐",act:"record"}]};if(/蛋白|肌肉|掉肌肉/.test(a))return{text:`减脂期蛋白质建议每公斤体重 1.2-1.6g。按你现在的体重，一天大约 ${e.weight?Math.round(e.weight*1.6):90}g 上下。
分摊到三餐更好吸收，比如早餐 20g、午餐 30g、晚餐 30g。
换算成食物：1 个鸡蛋约 6g、100g 鸡胸约 25g、100g 北豆腐约 12g、250ml 牛奶约 8g。

${it(e)}。`,actions:[{label:"记一餐",act:"record"}]};if(/碳水|主食|米饭|面条/.test(a))return{text:`碳水不是敌人，份量和时机更重要。
• 每餐一小碗（约 150g 熟重）是常见起点，训练日可以放到一碗半。
• 优先杂粮饭、玉米、红薯、荞麦面，饱腹感更久。
• 晚餐主食别全砍，容易半夜饿，第二天反而吃多。

${it(e)}。`,actions:[{label:"记一餐",act:"record"}]};if(/水|喝水|饮料/.test(a))return{text:`按 35ml/kg 算，你一天大约 ${e.weight?Math.round(e.weight*35):2100}ml 水，分 6-8 次喝比一次猛灌更好。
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

不评判，记下来就行。记录本身会让这件事变清楚：${it(e)}。`,actions:[{label:"记一餐",act:"record"},{label:"看看今日预算",act:"home"}]};if(/还能吃|剩多少|还剩|够不够|预算还/.test(a)){const s=e.remaining??500;return{text:`今天还剩 ${s} kcal。可以这样安排：
• 正餐一顿按 ${Math.min(700,Math.round(s*.6))} kcal 上下（一掌蛋白 + 一拳主食 + 两拳蔬菜）；
• 留 ${Math.round(s*.25)} kcal 给水果或一杯牛奶，避免晚上饿。

${it(e)}。报一下你打算吃的，我给你带区间的估算。`,actions:[{label:"记一餐",act:"record"},{label:"生成食养计划",act:"plan"}]}}if(/晚饭|晚餐|早餐|午餐|吃什么|怎么吃|搭配|一餐/.test(a)){const s=e.remaining??500,i=Math.min(650,Math.max(300,Math.round(s*.6)));return{text:`按「一掌蛋白 + 一拳主食 + 两拳蔬菜」搭一餐，热量好控也不容易饿：
• 蛋白：清蒸鱼 120g、白灼虾 10 只、鸡胸 100g 或北豆腐 150g（约 120-140 kcal）
• 主食：米饭一小碗 150g（174 kcal），或杂粮饭、玉米一根
• 蔬菜：清炒时蔬 150g（约 90 kcal），油多就过一下水
• 烹调油控制在 10g 以内（约 90 kcal）

这样一餐大约 ${Math.round(i)} kcal。${it(e)}。${s<400?"今天余额偏紧，主食减到半碗、蔬菜加倍更稳。":"余额还宽裕，可以按上面吃。"}`,actions:[{label:"记这一餐",act:"record"},{label:"看看今日预算",act:"home"}]}}return/多少|热量|卡路里|kcal|千卡/.test(a)?{text:`估算热量最稳的方式是拆成「主食 + 蛋白质 + 蔬菜」三块分别估，再加起来。
常见参考：1 小碗米饭 174 kcal、1 个水煮蛋 72 kcal、100g 鸡胸 133 kcal、150g 清炒时蔬约 90 kcal。
误差通常来自油和酱料，一份菜的烹调油常在 5-10g，就是 45-90 kcal。

${it(e)}。把这一餐说给我，我给你一个带区间的估算。`,actions:[{label:"记一餐",act:"record"}]}:{text:`收到。${it(e)}。
你可以直接告诉我「吃了什么」，我会给你一个带区间的估算；也可以问具体的搭配、外卖怎么选、平台期怎么办。
所有估算都是参考值，会有 20% 左右的误差，最终以你自己确认的份量为准。`,actions:[{label:"记一餐",act:"record"},{label:"看看今日预算",act:"home"}]}}const Va=["今天还能吃多少？","外卖怎么点？","平台期怎么办？","蛋白质要吃多少？"],Ka={};function be(){const t=x().settings;if(t.apiBase)return t.apiBase.replace(/\/$/,"");const e=Ka?.VITE_API_BASE;return e?String(e).replace(/\/$/,""):""}async function Ze(){try{const t=be(),e=await fetch(`${t}/api/config`,{cache:"no-store"});if(!e.ok)throw new Error("bad status");const a=await e.json();return{configured:!!a.configured,assistantName:a.assistantName||""}}catch{return{configured:!1,assistantName:""}}}async function Ua(t){const{configured:e}=x().settings;if(!e)return Ya(t);const a=be();try{const s=await fetch(`${a}/api/chat`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:t.message,conversation_id:t.conversationId||"",user_id:"syj-user",context:t.context,images:t.images||[]})});if(!s.ok||!s.body)throw new Error(`HTTP ${s.status}`);const i=s.body.getReader(),c=new TextDecoder;let n="",r="",o="",l=t.conversationId||"",p=!1;for(;;){const{value:b,done:h}=await i.read();if(h)break;n+=c.decode(b,{stream:!0});const v=n.split(`

`);n=v.pop()||"";for(const E of v){const j=E.split(`
`).find(D=>D.startsWith("event:")),k=j?j.slice(6).trim():"",u=E.split(`
`).filter(D=>D.startsWith("data:"));if(!u.length)continue;const $=u.map(D=>D.slice(5).trim()).join(`
`);if($==="[DONE]")continue;let g;try{g=JSON.parse($)}catch{continue}if(g.conversation_id&&(l=g.conversation_id),g.status==="failed"&&g.last_error&&g.last_error.code){p||(p=!0,t.onError(String(g.last_error.msg||"智能体执行失败")));continue}if(k==="proxy.error"||k==="error"||g.event==="proxy.error"||typeof g.code=="number"&&g.code>0&&!g.type&&!g.content){p=!0,t.onError(g.msg||"智能体暂时不可用");continue}g.type==="answer"&&typeof g.content=="string"&&g.content&&(k.includes("completed")?o=g.content:(r+=g.content,t.onDelta(g.content)))}}if(!p){const b=o||r;b.trim()?t.onDone(b,l):t.onError("没有收到内容（上游未返回文本）")}}catch(s){t.onError(String(s?.message||s))}}function Ya(t){const e=Xe(t.message,ta(t.context)),a=t.images?.length||0,s=a?`（演示模式：这 ${a} 张图我这边看不到，接入智能体后才能识图）

${e.text}`:e.text;return new Promise(i=>{let c=0;const n=window.setInterval(()=>{const r=3+Math.floor(Math.random()*4),o=s.slice(c,c+r);c+=r,o&&t.onDelta(o),c>=s.length&&(window.clearInterval(n),t.onDone(s,t.conversationId||"demo-conversation"),t.actions=e.actions,i())},26)})}function Ja(t,e){return Xe(t,ta(e)).actions}function ta(t){const e={},a=t.match(/今日预算\s*(\d+)/)||t.match(/预算\s*(\d+)/);a&&(e.budget=Number(a[1]));const s=t.match(/已记\s*(\d+)/);s&&(e.used=Number(s[1]));const i=t.match(/还剩\s*(\d+)/);i&&(e.remaining=Number(i[1]));const c=t.match(/体质倾向「(.+?)」/);c&&(e.tag=c[1]);const n=t.match(/体重\s*([\d.]+)kg/);return n&&(e.weight=Number(n[1])),e}async function Qa(t){const e=x();if(e.settings.configured)try{const i=be(),n=await(await fetch(`${i}/api/estimate`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)})).json();return n?.ok&&Array.isArray(n.items)&&n.items.length?{items:n.items}:{items:[],fallback:!0,raw:n?.raw||n?.msg||"AI 这次没有返回可用的估算结果，可以重试一次，或者手动填写这一餐的热量。"}}catch{return{items:[],fallback:!0,raw:"网络开小差了，没能连上智能体。可以检查网络后重试，或先手动填写这一餐的热量。"}}await new Promise(i=>setTimeout(i,700+Math.random()*500));const a=e.profile?.constitution||"平和";return t.mode==="photo"?{items:Ba(a).items}:{items:Fa(t.text||"").items}}function ea(t){return gt.find(e=>e.key===t)?.label||"餐"}function Ie(t){const e=new Date;return e.setDate(e.getDate()+t),O(e)}function ze(t){const e=x(),a=e.profile;if(!a)return"<context>未建档</context>";const s=dt(a),i=Yt(),c=Qt(i),n=Ot(a),r=he.find(I=>I.value===a.activity)?.label||String(a.activity),o=gt.map(I=>{const S=i.filter(A=>A.meal===I.key);if(!S.length)return"";const P=S.map(A=>A.items&&A.items.length?A.items.map(N=>`${N.name}${N.portion?`（${N.portion}）`:""}`).join("、"):A.name).join("、"),H=S.reduce((A,N)=>A+N.totalKcal,0);return`${I.label}：${P}，共${H}kcal`}).filter(Boolean).join("；"),l=[...e.weights].sort((I,S)=>(I.date+I.time).localeCompare(S.date+S.time)),p=Ie(-29),b=l.filter(I=>I.date>=p),h=l[l.length-1];let v="暂无体重记录";if(h){const I=b[0]||l[0],S=+(h.value-I.value).toFixed(1),P=+(h.value-a.targetWeight).toFixed(1),H=l.slice(-7);v=[`共${l.length}条体重记录，档案体重${a.weight}kg`,`最新${h.value}kg（${h.date}${h.time==="morning"?"晨起空腹":"其他时间"}）`,`较近30天最早记录 ${I.date} 的${I.value}kg ${S===0?"持平":S>0?`上升${S}kg`:`下降${Math.abs(S)}kg`}`,P>0?`距目标${a.targetWeight}kg还差${P}kg`:`已达到目标${a.targetWeight}kg`,`近7次记录：${H.map(A=>`${A.date.slice(5)} ${A.value}kg${A.time==="morning"?"":"(其他时间)"}`).join("、")}`,fe(l)?"存在平台期特征（近两周晨起体重波动<0.3kg）":"暂无平台期提示"].join("；")}const E=Ve(e.records),j=[...Array(7)].map((I,S)=>{const P=Ie(-(6-S));return e.records.filter(H=>H.date===P).reduce((H,A)=>H+A.totalKcal,0)}),k=Math.round(j.reduce((I,S)=>I+S,0)/7),u=`近7天有记录${E.list.filter(I=>I.on).length}天（坚持率${E.rate}%），日均摄入${k}kcal（预算${s.budget}kcal/天）`;let $="尚未生成 7 日食养计划";const g=e.plan;if(g&&g.days.length){const I=g.tier===1?"10元档":g.tier===2?"30元档":"50元档",S=O(),P=g.days[0].date,H=g.days[g.days.length-1].date;let A=0,N=0;const st=g.days.map(C=>{const J=C.meals.map(nt=>{const Ht=nt.items.map(pt=>(N+=1,pt.done&&(A+=1),`${pt.name}${pt.portion?`（${pt.portion}）`:""}${pt.done?"✓已打卡":""}`)).join("、");return`${ea(nt.meal)}：${Ht}`}).join("；");return`${C.date===S?"【今天】":""}第${C.day}天 ${C.date.slice(5)}：${J}（合计${C.total}kcal）`}),Nt=g.days.find(C=>C.date===S),X=Nt?`今天为第${Nt.day}天，计划合计${Nt.total}kcal`:`今天（${S}）不在本计划日期范围内`,Lt=`已完成${A}/${N}项`,Pt=g.shopping?.length?`采购清单：${g.shopping.map(C=>`${C.cat}：${C.items.map(J=>`${J.name}${J.qty?` ${J.qty}`:""}${J.done?"（已买）":""}`).join("、")}`).join("；")}`:"";$=`7日食养计划（${g.flavor}·${I}，${P}至${H}，${Lt}；${X}）：
${st.join(`
`)}${Pt?`
${Pt}`:""}`}const D=Math.max(0,s.budget-c.kcal);return`<context>用户档案：${a.sex==="female"?"女":"男"}/${n}岁/身高${a.height}cm/体重${a.weight}kg/活动${r}/目标${a.goal==="lose"?`减到${a.targetWeight}kg`:"维持"}${a.targetWeeks?`（计划周期${a.targetWeeks}周）`:""}；BMI ${s.bmi}，BMR ${s.bmr}kcal，TDEE ${s.tdee}kcal；今日预算${s.budget}kcal，已记${c.kcal}kcal，还剩${D}kcal；营养素目标：蛋白质${s.protein}g、脂肪${s.fat}g、碳水${s.carb}g，饮水目标${s.water}ml，今日已摄入蛋白质${Math.round(c.protein)}g、脂肪${Math.round(c.fat)}g、碳水${Math.round(c.carb)}g；体质倾向「${a.constitution||"未测"}」${a.constitutionTags?.length?`（${a.constitutionTags.join(" / ")}）`:""}；忌口：${a.allergens.length?a.allergens.join("、"):"无"}；今日已记录：${o||"暂无"}；减重趋势：${v}；${u}；当前日期：${O()}。</context>

【食养计划】${$}

【回答要求】1) 回答必须优先参考上面的档案、今日记录、减重趋势和完整7日食谱计划，数字与上面保持一致，不要重新推算预算、剩余、体重变化或计划内容；2) 严禁推荐用户忌口/过敏的食材，提到食谱时也要避开；3) 若用户问今天/明天/这周吃什么、计划怎么吃或采购，优先结合完整7日计划、今日打卡和剩余预算给出具体建议；4) 若计划与记录有出入，以实际已记录为准并提醒用户；5) 用户问体重变化、减重趋势或平台期时，必须基于上面的体重记录、近7天摄入与坚持率回答，不得编造未记录的体重；6) 用户问具体食物热量或营养成分时：若下方已附【官方离线营养库检索结果】，必须直接采用其中的数值和官方链接，不要改动数字、不要另给一套估算；回答由你组织，保持你的语气和完整回答。若未附该结果，则按你自身的知识和工具尽力查证，不得凭印象编造精确营养数值，也不得把估算值写成确定值；确实查不到权威数据时，明确说明“未查到权威数据”，最多给出参考范围并标注为“估算值，仅供参考”，并附官方查询入口 https://nlc.chinanutri.cn/fq/；不要只反问“是不是有其他叫法”，也不要要求用户确认后再查；7) 回答简洁，营养数据优先用表格展示，不要输出思考过程或工具调用过程。${t?`

【官方离线营养库检索结果（来自中国疾控中心营养与健康所「食物营养成分查询平台」，与本次问题直接相关时请采用其数值与链接，用你自己的话完整回答用户）】
${t}`:""}`}function Ga(){const t=x(),e=t.profile;if(!e)return"";const a=dt(e),s=Qt(Yt()),i=t.plan?.days.find(n=>n.date===O()),c=i?`今日食谱计划：${i.meals.map(n=>`${ea(n.meal)}：${n.items.map(r=>`${r.name}${r.portion?`（${r.portion}）`:""}`).join("、")}`).join("；")}；`:"";return`<context>用户档案：${e.sex==="female"?"女":"男"}/${Ot(e)}岁/身高${e.height}cm/体重${e.weight}kg/目标${e.goal==="lose"?`减到${e.targetWeight}kg`:"维持"}；今日预算${a.budget}kcal，已记${s.kcal}kcal，还剩${Math.max(0,a.budget-s.kcal)}kcal；${c}体质倾向「${e.constitution||"未测"}」；忌口：${e.allergens.length?e.allergens.join("、"):"无"}。</context>

【估算要求】识别图片/描述里的食物并按常见份量估算；如果食物里含有用户忌口成分，必须在菜品名或份量假设中提醒，不要隐瞒；如果与今日计划重复或明显超出剩余预算，可简短提醒。</context>`}function aa(t,e=1280,a=.82){return new Promise((s,i)=>{const c=URL.createObjectURL(t),n=new Image;n.onload=()=>{try{const r=Math.min(1,e/Math.max(n.width,n.height)),o=Math.max(1,Math.round(n.width*r)),l=Math.max(1,Math.round(n.height*r)),p=document.createElement("canvas");p.width=o,p.height=l;const b=p.getContext("2d");if(!b){URL.revokeObjectURL(c),i(new Error("canvas 不可用"));return}b.drawImage(n,0,0,o,l),URL.revokeObjectURL(c),s(p.toDataURL("image/jpeg",a))}catch(r){URL.revokeObjectURL(c),i(r)}},n.onerror=()=>{URL.revokeObjectURL(c),i(new Error("图片读取失败"))},n.src=c})}let tt="text",Gt="lunch",Ut=!1,Y=null,Mt="",et="",K=[],B="",R=null;function Xa(){const t=new Date().getHours();return t<10?"breakfast":t<15?"lunch":t<21?"dinner":"snack"}function Za(){const t=x();return t.profile?t.consent.health?!0:(L("需要先同意健康数据处理，才能使用记录功能"),!1):(L("先完成建档，才能记录"),!1)}function ye(t){Za()&&(tt="text",Gt=t||Xa(),Ut=!1,Y=null,Mt="",et="",K=[],B="",Jt(`<div class="sheet__head">
      <div class="h2">记一餐</div>
      <div class="spacer"></div>
      <span class="badge">${m("sparkles",11)} AI 估算</span>
      <button class="btn btn--icon btn--ghost" data-close>${m("close",18)}</button>
    </div>
    <div class="sheet__body" id="rsBody"></div>`,e=>{R=e,Q()}),d("[data-close]")?.addEventListener("click",U))}function Q(){R&&(R.innerHTML=Ut?ns():Y?is():ts(),We(R),cs())}function ts(){const t=[{k:"photo",label:"拍照",icon:"camera"},{k:"text",label:"说一句",icon:"mic"},{k:"search",label:"搜索",icon:"search"}];return`
    <div style="display:flex;flex-direction:column;gap:14px;padding-bottom:8px">
      <div class="chips" style="justify-content:center">
        ${gt.map(e=>`<div class="chip ${Gt===e.key?"chip--on":""}" data-meal="${e.key}">${e.label}</div>`).join("")}
      </div>

      <div class="seg">
        ${t.map(e=>`<div class="seg__item ${tt===e.k?"seg__item--on":""}" data-mode="${e.k}" style="display:flex;align-items:center;justify-content:center;gap:5px">
              ${m(e.icon,16)} ${e.label}</div>`).join("")}
      </div>

      ${tt==="photo"?es():""}
      ${tt==="text"?as():""}
      ${tt==="search"?ss():""}

      <div class="tiny" style="line-height:1.7">
        AI 估算会有约 20% 的误差，会给出热量区间与份量假设，最终以你确认的份量为准。
      </div>
    </div>`}function es(){return`
    <div style="text-align:center">
      ${et?`<img src="${et}" style="width:100%;max-height:190px;object-fit:cover;border-radius:14px;margin-bottom:10px" alt="">`:`<div style="border:1.5px dashed var(--c-border);border-radius:16px;padding:26px 16px;background:var(--c-surface)">
              <div style="display:flex;justify-content:center;color:var(--c-primary)">${m("camera",34)}</div>
              <div style="font-size:13.5px;font-weight:600;margin-top:8px">拍一张，或者从相册选</div>
              <div class="tiny" style="margin-top:4px">一份餐盘、一碗面都行</div>
            </div>`}
      <input type="file" accept="image/*" capture="environment" id="photoInput" style="display:none">
      <button class="btn btn--primary btn--block" id="pickPhoto" style="margin-top:12px;height:46px">${m("camera",18)} ${et?"重新拍":"拍照识别"}</button>
      <div class="chips" style="margin-top:10px;justify-content:center">
        <div class="chip" data-sample="中式午餐">试试示例：中式午餐</div>
        <div class="chip" data-sample="面食">试试示例：一碗面</div>
      </div>
    </div>`}function as(){return`
    <div class="field">
      <div class="field__label">用一句话说说吃了什么</div>
      <textarea class="input" id="desc" rows="3" style="resize:none;line-height:1.6"
        placeholder="例如：米饭一碗，煎鸡胸一块，还有炒青菜">${M(B)}</textarea>
    </div>
    <div class="chips" style="margin-top:2px">
      ${["米饭一碗 煎鸡胸一块 炒青菜","一碗牛肉面","两个鸡蛋 一杯无糖豆浆","外卖：麻辣烫加鸡胸"].map(t=>`<div class="chip" data-fill="${M(t)}">${M(t)}</div>`).join("")}
    </div>
    <button class="btn btn--primary btn--block" id="doEstimate" style="height:46px;margin-top:4px">${m("sparkles",18)} 让 AI 估一下</button>`}function ss(){const t=Qe(B,40);return`
    <div class="field">
      <input class="input" id="searchInput" placeholder="搜食物，例如：米饭、鸡胸、西兰花" value="${M(B)}">
    </div>
    ${K.length?`<div class="card--soft" style="background:var(--c-primary-soft);border-radius:12px;padding:10px">
            <div class="tiny" style="margin-bottom:6px">已选 ${K.length} 项 · 合计 ${K.reduce((e,a)=>e+a.kcal,0)} kcal</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              ${K.map(e=>`<span class="badge badge--ok" data-del="${e.id}">${M(e.name)} ×${m("close",10)}</span>`).join("")}
            </div>
          </div>`:""}
    <div style="max-height:36vh;overflow-y:auto;border-radius:12px">
      ${t.map(e=>`<div class="rrow" data-add="${e.id}" style="cursor:pointer">
            <div class="rrow__icon" style="width:34px;height:34px">${m("leaf",16)}</div>
            <div class="rrow__main"><div class="rrow__name" style="font-size:13.5px">${M(e.name)}</div><div class="rrow__meta">${M(e.portion)}</div></div>
            <div class="rrow__kcal mono" style="font-size:13px">${e.kcal}</div>
          </div>`).join("")||'<div class="empty"><div class="empty__desc">没找到，换一个关键词试试</div></div>'}
    </div>
    <button class="btn btn--primary btn--block" id="confirmSearch" style="height:46px" ${K.length?"":"disabled"}>确认加入今日记录</button>`}function ns(){return`<div style="padding:8px 0 18px;text-align:center">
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
  </div>`}function is(){const t=Y||[],e=t.reduce((c,n)=>c+n.kcal,0),a=t.reduce((c,n)=>c+n.kcalLow,0),s=t.reduce((c,n)=>c+n.kcalHigh,0),i=t.length?Math.round(t.reduce((c,n)=>c+n.confidence,0)/t.length*100):0;return Mt?`<div class="stack">
      <div class="card" style="background:var(--c-surface-2)">
        <div class="hrow" style="margin-bottom:8px">${zt()}<span class="tiny">智能体这次没有返回可用的估算结果</span></div>
        <div style="font-size:13px;line-height:1.7;white-space:pre-wrap">${M(Mt)}</div>
      </div>
      <div class="field"><div class="field__label">手动填一个总热量，先记上</div>
        <input class="input mono" id="manualKcal" inputmode="numeric" value="500" style="font-size:20px;text-align:center">
      </div>
      <button class="btn btn--primary btn--block" id="confirmFallback" style="height:46px">确认此餐</button>
    </div>`:`<div class="stack">
    <div class="est-card">
      <div class="est-head">
        <span class="est-name">${M(t.map(c=>c.name.replace(/（.*?）/g,"")).join(" + "))}</span>
        ${Fe()}${zt()}
      </div>
      <div class="hrow" style="align-items:baseline;gap:8px">
        <span class="est-kcal mono" id="estKcal">${e}</span>
        <span class="tiny">kcal · 区间 ${a}-${s}</span>
      </div>
      <div class="est-range" style="margin-top:2px">按「${M(t[0]?.portion||"常见份量")}」估算，误差约 ±20%</div>
      <div class="est-grid">
        <div><div class="v mono">${Math.round(t.reduce((c,n)=>c+n.protein,0))}g</div><div class="k">蛋白质</div></div>
        <div><div class="v mono">${Math.round(t.reduce((c,n)=>c+n.fat,0))}g</div><div class="k">脂肪</div></div>
        <div><div class="v mono">${Math.round(t.reduce((c,n)=>c+n.carb,0))}g</div><div class="k">碳水</div></div>
      </div>
      <div class="est-assume">份量假设：${t.map(c=>`${M(c.name)}·${M(c.portion)}`).join("；")}</div>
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
      <button class="btn btn--ghost" id="reEstimate" style="flex:1">${m("refresh",16)} 重新估</button>
      <button class="btn btn--primary" id="confirmRecord" style="flex:2;height:46px">${m("check",18)} 确认加入记录</button>
    </div>
    <div class="tiny center">确认后会写入今日记录，24 小时内可以修改</div>
  </div>`}function cs(){R&&(d("[data-close]")?.addEventListener("click",U),T("[data-meal]",R).forEach(t=>t.addEventListener("click",()=>{Gt=t.dataset.meal,Q()})),T("[data-mode]",R).forEach(t=>t.addEventListener("click",()=>{tt=t.dataset.mode,B="",Q()})),d("#pickPhoto",R)?.addEventListener("click",()=>d("#photoInput",R)?.click()),d("#photoInput",R)?.addEventListener("change",async t=>{const e=t.target,a=e.files?.[0];if(e.value="",!!a)try{et=await aa(a),ae("photo")}catch{L("这张图读不出来，换一张试试")}}),T("[data-sample]",R).forEach(t=>t.addEventListener("click",()=>{et="./assets/sample-plate.svg",B="一份中式午餐：米饭一碗、煎鸡胸肉一块、炒青菜一份",ae("photo")})),T("[data-fill]",R).forEach(t=>t.addEventListener("click",()=>{B=t.dataset.fill||"",Q()})),d("#desc",R)?.addEventListener("input",t=>{B=t.target.value}),d("#doEstimate",R)?.addEventListener("click",()=>{const t=d("#desc",R)?.value.trim()||B.trim();if(!t){L("先说说吃了什么");return}B=t,ae("text")}),d("#searchInput",R)?.addEventListener("input",t=>{B=t.target.value;const e=t.target.selectionStart;Q();const a=d("#searchInput",R);a&&(a.focus(),e!=null&&a.setSelectionRange(e,e))}),T("[data-add]",R).forEach(t=>t.addEventListener("click",()=>{const e=Qe("",99).find(a=>a.id===t.dataset.add);e&&!K.find(a=>a.id===e.id)&&(K.push(e),Q())})),T("[data-del]",R).forEach(t=>t.addEventListener("click",()=>{K=K.filter(e=>e.id!==t.dataset.del),Q()})),d("#confirmSearch",R)?.addEventListener("click",()=>{K.length&&(Y=K.map(t=>({name:t.name,kcal:t.kcal,kcalLow:Math.round(t.kcal*.9),kcalHigh:Math.round(t.kcal*1.1),protein:t.protein,fat:t.fat,carb:t.carb,portion:t.portion,confidence:.98})),Q())}),d("#reEstimate",R)?.addEventListener("click",()=>{Y=null,tt=tt==="photo"?"photo":"text",Q()}),d("#confirmRecord",R)?.addEventListener("click",()=>{const t=d("#editKcal",R),e=Number(t?.value||0);Oe(e)}),d("#confirmFallback",R)?.addEventListener("click",()=>{const t=Number(d("#manualKcal",R)?.value||500);Y=[{name:"手动确认的一餐",kcal:t,kcalLow:Math.round(t*.8),kcalHigh:Math.round(t*1.2),protein:Math.round(t*.2/4),fat:Math.round(t*.3/9),carb:Math.round(t*.5/4),portion:"按你填写的总热量",confidence:1}],Mt="",Oe(t)}))}async function ae(t){Ut=!0,Q();const e=t==="photo"&&et.startsWith("data:image/"),a=await Qa({mode:t,text:t==="text"||t==="photo"&&!e?B:void 0,imageData:e?et:void 0,context:Ga()});Ut=!1,a.fallback?(Mt=a.raw||"",Y=[]):(Y=a.items,Mt=""),et=t==="photo"?et:"",Q()}function Oe(t){if(!Y||!Y.length)return;const e=Y;let a=e.reduce((o,l)=>o+l.kcal,0);const s=e.reduce((o,l)=>o+l.protein,0),i=e.reduce((o,l)=>o+l.fat,0),c=e.reduce((o,l)=>o+l.carb,0);t&&t>0&&(a=t);const n=a/(e.reduce((o,l)=>o+l.kcal,0)||a),r={id:ut("rec"),date:O(),meal:Gt,source:tt==="photo"?"photo":tt==="search"?"quick":"text",name:e.map(o=>o.name.replace(/（.*?）/g,"")).join(" + "),items:e,totalKcal:Math.round(a),protein:Math.round(s*n*10)/10,fat:Math.round(i*n*10)/10,carb:Math.round(c*n*10)/10,createdAt:new Date().toISOString(),editableUntil:new Date(Date.now()+24*3600*1e3).toISOString(),userConfirmed:!0};pe(r),Y=null,U(),f.render(),setTimeout(()=>{const o=d("#tour-budget");o?.classList.add("flash"),setTimeout(()=>o?.classList.remove("flash"),600)},120),L(`已记录 ${r.totalKcal} kcal，预算已更新`)}function ls(t){const a=x().records.find(i=>i.id===t);if(!a)return;const s=new Date(a.editableUntil)>new Date;Jt(`<div class="sheet__head">
      <div class="h2">记录详情</div><div class="spacer"></div>
      <button class="btn btn--icon btn--ghost" data-close>${m("close",18)}</button>
    </div>
    <div class="sheet__body">
      <div class="stack">
        <div class="card">
          <div class="hrow"><div class="h3">${M(a.name)}</div><div class="spacer"></div>${Fe()}</div>
          <div class="tiny" style="margin-top:4px">${a.date} · ${gt.find(i=>i.key===a.meal)?.label} · ${a.source==="photo"?"拍照":a.source==="text"?"文字描述":a.source==="plan"?"食谱打卡":"食物搜索"}</div>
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
                  <div class="rrow__name" style="font-size:13.5px">${M(i.name)}</div>
                  <div class="rrow__meta">${M(i.portion)} · 置信度 ${Math.round(i.confidence*100)}%</div>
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

        <button class="btn btn--danger btn--block" id="delRecord">${m("trash",16)} 删除这条记录</button>
        <div class="tiny center">删除后预算会同步退回，5 秒内可撤销</div>
      </div>
    </div>`,i=>{d("[data-close]")?.addEventListener("click",U),d("#saveDetail",i)?.addEventListener("click",()=>{const c=Number(d("#detailKcal",i)?.value||0);if(c<=0){L("热量要大于 0");return}const n=c/(a.totalKcal||c);ya({...a,totalKcal:Math.round(c),protein:Math.round(a.protein*n*10)/10,fat:Math.round(a.fat*n*10)/10,carb:Math.round(a.carb*n*10)/10,aiOriginal:a.aiOriginal||a.totalKcal}),U(),f.render(),L("已更新，预算同步调整")}),d("#addAgain",i)?.addEventListener("click",()=>{U(),ye(a.meal)}),d("#delRecord",i)?.addEventListener("click",()=>{bt({title:"删除这条记录？",body:"删除后今日预算会同步退回，5 秒内可撤销。",actions:[{label:"取消",value:"cancel"},{label:"删除",value:"ok",danger:!0}]}).then(c=>{if(c.value!=="ok")return;const n={...a};ve(a.id),U(),f.render(),L(`已删除 ${a.totalKcal} kcal`,{actionLabel:"撤销",onAction:()=>{pe(n),f.render(),L("已恢复")}})})})})}const Ae=["平和","气虚","阳虚","阴虚","痰湿","湿热","血瘀","气郁","特禀"],kt=[{title:"一天的精力状态，更像哪一种？",options:[{text:"精力比较稳，白天不太困",score:{平和:2}},{text:"容易累，说话多一点就没劲",score:{气虚:2}},{text:"下午容易燥、手心脚心发热",score:{阴虚:2}},{text:"身体沉，懒得动，容易困重",score:{痰湿:2}}]},{title:"手脚的温度通常是？",options:[{text:"四季都温暖",score:{平和:2}},{text:"经常冰凉，冬天更难暖",score:{阳虚:2}},{text:"手心脚心偏热，喜欢贴凉的东西",score:{阴虚:2}},{text:"忽冷忽热，情绪一波动就变",score:{气郁:2}}]},{title:"面部和头皮出油情况？",options:[{text:"清爽，不太出油",score:{平和:1}},{text:"容易出油，舌苔偏厚",score:{痰湿:2}},{text:"油而且容易长痘、口苦",score:{湿热:2}},{text:"偏干，换季会脱屑",score:{阴虚:1,血瘀:1}}]},{title:"排便情况更接近？",options:[{text:"规律成形，每天差不多",score:{平和:2}},{text:"偏稀、次数多，吃完就想上厕所",score:{气虚:1,阳虚:1}},{text:"偏干，两三天一次",score:{阴虚:2}},{text:"黏马桶，冲不太干净",score:{痰湿:2}}]},{title:"情绪状态更像？",options:[{text:"比较平稳",score:{平和:2}},{text:"容易闷，胸口像堵着一口气",score:{气郁:2}},{text:"容易急躁上火",score:{湿热:1,气郁:1}},{text:"容易紧张、想得多",score:{气郁:1,气虚:1}}]},{title:"皮肤容易出现哪种状况？",options:[{text:"基本正常",score:{平和:1}},{text:"容易淤青，脸色偏暗",score:{血瘀:2}},{text:"容易起红疹、发痒",score:{特禀:2}},{text:"干燥，冬天会起皮",score:{阴虚:1,血瘀:1}}]},{title:"过敏相关的情况？",options:[{text:"基本没有",score:{平和:2}},{text:"花粉、尘螨过敏",score:{特禀:2}},{text:"有明确的食物过敏",score:{特禀:2}},{text:"换季容易鼻子或皮肤不舒服",score:{特禀:1,气虚:1}}]},{title:"出汗情况？",options:[{text:"运动后出汗，平时正常",score:{平和:2}},{text:"稍微动一下就大汗",score:{气虚:2}},{text:"夜里会盗汗",score:{阴虚:2}},{text:"很少出汗，夏天也不太出",score:{阳虚:1,痰湿:1}}]},{title:"口腔感觉更接近？",options:[{text:"正常，没什么特别",score:{平和:2}},{text:"嘴里黏，偏甜腻",score:{痰湿:2}},{text:"口苦口干，想喝凉的",score:{湿热:2}},{text:"口淡没味道，喜欢热饮",score:{阳虚:1,气虚:1}}]},{title:"身体整体感受？",options:[{text:"比较舒服，不怕冷也不怕热",score:{平和:2}},{text:"怕冷，喜欢热饮和暖气",score:{阳虚:2}},{text:"怕热，喜欢冷饮和空调",score:{阴虚:1,湿热:1}},{text:"容易肿、身体沉",score:{痰湿:2}}]}],os={平和:{name:"平和",summary:"各项表现比较均衡，属于好打理的一类，重点是别把节奏打乱。",diet:["三餐时间尽量固定，别长时间空着胃","主食粗细各半，蔬菜每天两大捧","吃到七八分饱，比刻意少吃更稳"]},气虚:{name:"气虚",summary:"容易累、稍动就出汗，吃饭要规律，别用「少吃」换疲惫。",diet:["早餐别省，山药、小米这类好消化的主食友好","蛋白质分开到三餐，比一顿吃很多更好吸收","少喝冰饮，饭后散步 10 分钟"]},阳虚:{name:"阳虚",summary:"手脚容易凉、喜欢热饮，饮食上更适合温热做法。",diet:["少生冷、少冰镇，汤和蒸菜更合适","姜枣茶、桂圆这类温性食材适量","早餐吃热的，别空腹喝冷饮"]},阴虚:{name:"阴虚",summary:"容易口干、手心热，补水比补热量更重要。",diet:["多喝温水，少熬夜","豆腐、豆浆、银耳这类润的食材友好","少辛辣、少酒，避免越吃越燥"]},痰湿:{name:"痰湿",summary:"容易困重、舌苔厚，甜腻和油炸是主要需要避开的方向。",diet:["少甜腻、少油炸，奶茶换成无糖茶","薏米、冬瓜、白萝卜这类利水的食材","主食控制份量，晚餐早一点吃"]},湿热:{name:"湿热",summary:"容易出油长痘、口苦，重口味会让状态更明显。",diet:["少辛辣油炸，少烧烤","绿豆、薏米、冬瓜这类清爽的食材","多喝水，少含糖饮料"]},血瘀:{name:"血瘀",summary:"容易淤青、脸色偏暗，久坐是主要需要打断的习惯。",diet:["每小时起来动 2 分钟","深色蔬果、三文鱼这类食材适量","少过咸，多喝水"]},气郁:{name:"气郁",summary:"容易闷、想得多，情绪和进食常常绑在一起，先照顾情绪再谈热量。",diet:["别靠吃东西缓解情绪，先喝口水走一走","规律三餐，别跳餐","柑橘类、萝卜这类清爽食材友好"]},特禀:{name:"特禀",summary:"有明确过敏或换季不适，忌口清单比热量预算更要紧。",diet:["建档里填的忌口，每餐都要先看一遍","新食材少量尝试，别一次吃一大份","外食时先问清配料"]}};function rs(t){const e=Object.fromEntries(Ae.map(n=>[n,0]));t.forEach((n,r)=>{const o=kt[r]?.options[n];if(o)for(const[l,p]of Object.entries(o.score))e[l]+=p});const a=Ae.map(n=>({t:n,v:e[n]})).sort((n,r)=>r.v-n.v),s=a[0],i=a[1];if(s.t==="平和")return{tags:["平和"],detail:e};const c=[s.t];return i.v>0&&s.v-i.v<=1&&c.push(i.t),{tags:c,detail:e}}let Bt=[],vt=0,W=null;function qt(){Bt=[],vt=0,W=null,ie()}function ds(){qt()}function ie(){d(".quiz-page")?.remove();const t=document.createElement("div");if(t.className="quiz-page",t.style.cssText="position:absolute;inset:0;z-index:44;background:var(--c-bg);display:flex;flex-direction:column;animation:push-in .3s cubic-bezier(.22,.8,.3,1) both",W){const e=W.tags[0],a=os[e];t.innerHTML=`
      <div class="hdr" style="border-bottom:1px solid var(--c-border)">
        <button class="btn btn--icon btn--ghost" data-close>${m("close",20)}</button>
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
              ${a.diet.map((s,i)=>`<div class="hrow" style="align-items:flex-start;gap:8px">
                    <span class="badge badge--ok" style="margin-top:1px">${i+1}</span>
                    <span style="font-size:13px;line-height:1.6">${s}</span>
                  </div>`).join("")}
            </div>
          </div>

          <div class="card card--soft" style="margin-top:12px">
            <div class="tiny">${W.tags.length>1?"两项分数接近，都列出来了。":"其余体质的分数较低，暂不单列。"}分数仅作饮食方向的参考。</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
              ${Object.entries(W.detail).sort((s,i)=>i[1]-s[1]).slice(0,5).map(([s,i])=>`<span class="badge">${s} ${i}</span>`).join("")}
            </div>
          </div>

          <div class="disclaimer" style="margin-top:14px">养生参考，非医疗诊断；孕产期、未成年及患有疾病者请咨询医生。</div>
        </div>
      </div>
      <div style="padding:12px 16px calc(16px + env(safe-area-inset-bottom))">
        <button class="btn btn--primary btn--block" id="saveResult" style="height:48px">保存结果，用于食养建议</button>
        <button class="btn btn--block" id="redo" style="margin-top:8px">重新测评</button>
      </div>`}else{const e=kt[vt];t.innerHTML=`
      <div class="hdr" style="border-bottom:1px solid var(--c-border)">
        <button class="btn btn--icon btn--ghost" data-close>${m("back",20)}</button>
        <div class="hdr__title" style="font-size:16px">体质测评</div>
        <div class="spacer"></div>
        <span class="tiny mono">${vt+1} / ${kt.length}</span>
      </div>
      <div style="padding:10px 16px 0">
        <div class="progress"><div class="progress__fill" style="width:${(vt+1)/kt.length*100}%"></div></div>
      </div>
      <div class="page" style="padding-bottom:40px">
        <div class="page-enter">
          <div class="h1" style="font-size:19px;margin-top:20px;line-height:1.45">${e.title}</div>
          <div class="stack stack--sm" style="margin-top:18px">
            ${e.options.map((a,s)=>`<div class="opt" data-opt="${s}">
                  <div class="opt__main"><div class="opt__title" style="font-weight:500;font-size:14px;line-height:1.55">${a.text}</div></div>
                  <span style="color:var(--c-text-2)">${m("check",18)}</span>
                </div>`).join("")}
          </div>
          ${vt===kt.length-1?'<div class="disclaimer" style="margin-top:20px">养生参考，非医疗诊断；孕产期、未成年及患有疾病者请咨询医生。</div>':""}
        </div>
      </div>`}ft().append(t),d("[data-close]",t)?.addEventListener("click",()=>{t.remove(),W&&f.render()}),T("[data-opt]",t).forEach(e=>e.addEventListener("click",()=>{Bt[vt]=Number(e.dataset.opt),vt<kt.length-1?(vt+=1,ie()):(W=rs(Bt),ie())})),d("#redo",t)?.addEventListener("click",()=>qt()),d("#saveResult",t)?.addEventListener("click",()=>{if(!W)return;const e=x(),a=W.detail;z({quiz:{answers:[...Bt],tags:W.tags,detail:a,at:new Date().toISOString(),history:[...e.quiz?.history||[],{tags:W.tags,at:new Date().toISOString()}]}});const s=fa();s&&z({profile:{...s,constitution:W.tags[0],constitutionTags:W.tags}}),L("已保存，之后的建议会参考这个体质"),t.remove(),f.render()})}const ps=Object.freeze(Object.defineProperty({__proto__:null,startQuiz:qt,startQuizFromMe:ds},Symbol.toStringTag,{value:"Module"})),se=[["小寒",1,6],["大寒",1,20],["立春",2,4],["雨水",2,19],["惊蛰",3,6],["春分",3,21],["清明",4,5],["谷雨",4,20],["立夏",5,6],["小满",5,21],["芒种",6,6],["夏至",6,21],["小暑",7,7],["大暑",7,23],["立秋",8,8],["处暑",8,23],["白露",9,8],["秋分",9,23],["寒露",10,8],["霜降",10,23],["立冬",11,7],["小雪",11,22],["大雪",12,7],["冬至",12,22]],vs={立春:"春天从一碗热汤开始",雨水:"湿气渐起，少甜腻",惊蛰:"笋和菌菇正当时",春分:"昼夜平分，三餐也平分",清明:"清淡一点，多绿叶菜",谷雨:"春末养胃，少生冷",立夏:"天热了，水里补回来",小满:"苦味蔬菜可以上桌",芒种:"主食换成杂粮更稳",夏至:"冬瓜薏米是老朋友",小暑:"少油炸，多蒸煮",大暑:"补水比补热量要紧",立秋:"秋天开始，慢慢加蛋白",处暑:"燥起来了，银耳汤安排",白露:"早晚凉，早餐吃热的",秋分:"梨和百合润一润",寒露:"山药莲藕都不错",霜降:"柿子好吃，别空腹吃",立冬:"进补先看脾胃受不受得住",小雪:"一碗萝卜汤，暖胃又清淡",大雪:"热汤热饭，少冰饮",冬至:"饺子可以吃，份量看预算",小寒:"早睡比少吃更管用",大寒:"一年里最冷，热食为主"};function ms(t=new Date){const e=t.getMonth()+1,a=t.getDate();let s=se[se.length-1];for(const c of se)(e>c[1]||e===c[1]&&a>=c[2])&&(s=c);const i=s[0];return{name:i,text:vs[i]||"按自己的节奏吃就好"}}function us(t=new Date){return["周日","周一","周二","周三","周四","周五","周六"][t.getDay()]}function Re(){const t=x(),e=new Set(t.records.map(i=>i.date));let a=0;const s=new Date;e.has(O(s))||s.setDate(s.getDate()-1);for(let i=0;i<400;i++){const c=O(s);if(!e.has(c))break;a++,s.setDate(s.getDate()-1)}return a}function gs(t,e,a,s){return a===0?s<10?"今天还没记，先从早餐开始也行。":s<14?"还没记录，吃过的话随手记一句就好。":"今天还没记，现在补一条也不晚。":t>e?"今天稍微超了一点，明天接着记就好，不用往回找。":t<e*.5&&s>=16?"今天还很宽松，晚餐可以吃得踏实一点。":t<e*.3?"记下来了。接下来按自己的节奏走就好。":"节奏挺稳的，保持记录就够了。"}function qe(){const t=x(),e=t.profile,a=new Date;if(!e)return`<div class="page page-enter">
      <div class="hdr">
        <img src="./assets/mascot-hero.webp" class="mascot mascot--float" width="54" height="54" alt="" style="object-fit:contain">
        <div><div class="hdr__title">${Me(a)}</div><div class="hdr__sub">还没建档，预算还没算</div></div>
      </div>
      <div class="empty">
        <img class="empty__mascot mascot" src="./assets/mascot-think.webp" alt="">
        <div class="empty__title">先花一分钟建档</div>
        <div class="empty__desc">身高、体重、活动量和目标填一下，就能算出今天的热量预算。</div>
        <button class="btn btn--primary" id="toOnboard" style="margin-top:8px">去建档</button>
      </div>
    </div>`;const s=dt(e),i=Yt(),c=Qt(i),n=Math.max(0,s.budget-c.kcal),r=c.kcal>s.budget,o=s.budget?c.kcal/s.budget*100:0,l=ms(a),p=!!t.quiz,b=fe(t.weights),h=i.length===0,v=t.plan?Ca(t.plan):null,E=v?v.meals.map(k=>`${gt.find(u=>u.key===k.meal)?.label||"餐"} ${k.items.map(u=>u.name).join("、")}`).join(" · "):"",j=gt.map(k=>{const u=i.filter($=>$.meal===k.key);return u.length?`<div style="margin-top:12px">
      <div class="hrow" style="margin-bottom:6px">
        <span style="color:var(--c-text-2);display:flex">${m(k.icon,15)}</span>
        <span class="tiny" style="font-weight:700">${k.label}</span>
        <span class="spacer"></span>
        <span class="tiny mono">${u.reduce(($,g)=>$+g.totalKcal,0)} kcal</span>
      </div>
      ${u.map($=>`<div class="rrow" data-rec="${$.id}">
        <div class="rrow__icon">${m($.source==="plan"?"plan":"leaf",18)}</div>
        <div class="rrow__main">
          <div class="rrow__name">${$.name}</div>
          <div class="rrow__meta">${$.source==="photo"?"拍照":$.source==="text"?"文字":$.source==="plan"?"食谱打卡":"搜索"} · ${$.items.length} 项 · 蛋白 ${Math.round($.protein)}g</div>
        </div>
        <div class="rrow__kcal mono">${$.totalKcal}</div>
      </div>`).join("")}
    </div>`:""}).join("");return`<div class="page page-enter">
    <div class="hdr">
      <img src="./assets/mascot-hero.webp" class="mascot mascot--float" width="54" height="54" alt="" style="object-fit:contain">
      <div style="flex:1;min-width:0">
        <div class="hdr__title">${Me(a)}</div>
        <div class="hdr__sub">${a.getMonth()+1}月${a.getDate()}日 ${us(a)} · 今日已记 ${i.length} 餐${Re()>1?` · 连续 ${Re()} 天`:""}</div>
      </div>
      <span class="badge">${l.name}</span>
    </div>

    <div class="stack stagger">
      <div class="card card--v2" id="tour-budget" style="padding:14px 16px 13px">
        <div class="hrow" style="align-items:center;gap:16px">
          ${ka({size:118,stroke:11,percent:o,color:r?"var(--c-orange)":"var(--c-primary)",center:`<div class="ring-kcal mono" id="ringRemain" data-to="${n}">${n}</div><div class="ring-label">kcal 可用</div>`})}
          <div style="flex:1;min-width:0">
            <div class="ledger">
              <div class="ledger__row">今日预算 <b class="mono">${s.budget}</b> kcal</div>
              <div class="ledger__row">已记录 <b class="mono">${c.kcal}</b> kcal</div>
              <div class="ledger__row ledger__row--hi">${r?"已超出":"还可安排"} <b class="mono">${r?c.kcal-s.budget:n}</b> kcal</div>
            </div>
            <div class="tiny" style="margin-top:9px;line-height:1.55">${h?"还没有记录，记一餐就实时更新":`已用掉今日预算的 ${Math.min(100,Math.round(o))}%`}</div>
          </div>
        </div>

        <div class="stack stack--sm" style="margin-top:12px">
          ${[{k:"蛋白质",v:c.protein,target:s.protein,color:"var(--c-blue)",unit:"g"},{k:"脂肪",v:c.fat,target:s.fat,color:"var(--c-yellow)",unit:"g"},{k:"碳水",v:c.carb,target:s.carb,color:"var(--c-primary)",unit:"g"}].map(k=>`<div class="nut">
                <div class="nut__head"><span>${k.k}</span><span><span class="nut__val mono">${Math.round(k.v)}</span><span class="mono"> / ${k.target}${k.unit}</span></span></div>
                <div class="nut__track"><div class="nut__fill" style="width:${Math.min(100,k.v/(k.target||1)*100)}%;background:${k.color}"></div></div>
              </div>`).join("")}
          ${c.kcal===0?'<div class="nut__empty" style="margin-top:2px">记一餐后，这里会显示三大营养素的完成进度</div>':""}
        </div>
      </div>

      <div class="card" style="display:flex;gap:10px;align-items:center">
        <img src="./assets/mascot-hero.webp" class="mascot" width="40" height="40" alt="" style="object-fit:contain">
        <div style="flex:1;min-width:0">
          <div class="h3" style="font-size:13.5px">${gs(c.kcal,s.budget,i.length,a.getHours())}</div>
          <div class="tiny" style="margin-top:3px">${h?"记一餐就能看到预算变化":`还剩 ${n} kcal，想问问怎么安排？`}</div>
        </div>
        <button class="btn btn--sm btn--line" id="goChat">问管家</button>
      </div>

      ${v?`<div class="card" style="display:flex;gap:10px;align-items:center">
              <div style="width:40px;height:40px;border-radius:12px;background:var(--c-primary-soft);display:flex;align-items:center;justify-content:center;color:var(--c-primary-deep);flex-shrink:0">${m("plan",18)}</div>
              <div style="flex:1;min-width:0">
                <div class="h3" style="font-size:13px">今日食谱已排好</div>
                <div class="tiny" style="margin-top:2px;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical">${E}</div>
              </div>
              <button class="btn btn--sm btn--line" id="goPlan">看计划</button>
            </div>`:""}

      <div class="hrow" style="margin:2px 2px 0">
        <span class="h2">今日记录</span>
        <span class="spacer"></span>
        ${i.length?`<span class="tiny">全部 ${i.length} 条</span>`:""}
      </div>

      <div class="card card--flat" style="padding:6px 16px 10px">
        ${i.length?j:`<div class="rrow" style="padding:14px 2px">
                <div class="rrow__icon" style="width:38px;height:38px">${m("plus",18)}</div>
                <div class="rrow__main">
                  <div class="rrow__name">今天还没有记录</div>
                  <div class="rrow__meta">拍张照，或者说一句「米饭一碗」</div>
                </div>
                <button class="btn btn--sm btn--line" id="emptyAdd">记一餐</button>
              </div>`}
      </div>

      <div class="card card--decider">
        <div class="cdr-ico">${m("sparkles",18)}</div>
        <div style="flex:1;min-width:0">
          <div class="h3" style="font-size:13.5px">今晚吃什么？</div>
          <div class="tiny" style="margin-top:2px">还剩 ${n} kcal${Math.round(s.protein-c.protein)>10?` · 蛋白差 ${Math.round(s.protein-c.protein)}g`:""}，3 秒帮你定</div>
        </div>
        <button class="btn btn--sm btn--primary" id="openDecider">帮我定</button>
      </div>

      <div class="card card--soft" style="display:flex;gap:12px;align-items:center">
        <img src="./assets/mascot-plate.webp" class="mascot" width="52" height="52" alt="" style="object-fit:contain">
        <div style="flex:1">
          <div class="h3" style="font-size:13px">${l.name} · ${l.text}</div>
          <div class="tiny" style="margin-top:3px">节气食养只是参考，按你的预算来就好</div>
        </div>
      </div>

      ${p?"":`<div class="card" style="display:flex;gap:12px;align-items:center">
              <div style="width:40px;height:40px;border-radius:12px;background:var(--c-primary-soft);display:flex;align-items:center;justify-content:center;color:var(--c-primary-deep)">${m("leaf",18)}</div>
              <div style="flex:1"><div class="h3" style="font-size:13.5px">还没做体质测评</div><div class="tiny" style="margin-top:2px">10 题，约 1 分钟，用来调整食养方向</div></div>
              <button class="btn btn--sm btn--line" id="toQuiz">去测评</button>
            </div>`}

      ${b?`<div class="card" style="display:flex;gap:12px;align-items:center;border-left:3px solid var(--c-yellow)">
              <div style="flex:1"><div class="h3" style="font-size:13.5px">体重最近两周比较平</div><div class="tiny" style="margin-top:2px">可能是水分波动或记录偏差，看看管家怎么说</div></div>
              <button class="btn btn--sm btn--line" id="plateauAsk">去看看</button>
            </div>`:""}

      <div class="tiny center" style="margin-top:6px;line-height:1.7">
        热量与营养均为估算值，误差约 20%${zt()?" · ":""}${zt()}<br>
        养生参考，非医疗诊断
      </div>
      <div style="height:6px"></div>
    </div>
  </div>`}function Ne(t){We(t),d("#toOnboard",t)?.addEventListener("click",()=>{G(()=>Promise.resolve().then(()=>Je),void 0,import.meta.url).then(a=>{a.onboardStart(!0),hs()})}),d("#goChat",t)?.addEventListener("click",()=>f.goTab("chat")),d("#goPlan",t)?.addEventListener("click",()=>f.goTab("plan")),d("#openDecider",t)?.addEventListener("click",()=>{G(()=>import("./decider-C0JH8OQq.js"),[],import.meta.url).then(a=>a.openDecider())}),d("#emptyAdd",t)?.addEventListener("click",()=>f.openRecord()),d("#toQuiz",t)?.addEventListener("click",()=>qt()),d("#plateauAsk",t)?.addEventListener("click",()=>{f.goTab("chat"),setTimeout(()=>{const a=d("#chatInput");a&&(a.value="平台期怎么办？",a.focus())},220)}),T("[data-rec]",t).forEach(a=>a.addEventListener("click",()=>ls(a.dataset.rec||"")));const e=x();e.settings.tour!==null&&e.settings.tour===0&&e.profile&&setTimeout(()=>{_a([{selector:"#tour-budget",title:"今日热量钱包",text:"预算、已用、剩余都在这张卡上，记一餐就实时更新。"},{selector:".tabbar__fab",title:"10 秒记一餐",text:"拍照、说一句、搜食物都从这里进。",mascot:"./assets/mascot-plate.webp"},{selector:'[data-tab="chat"]',title:"随时问管家",text:"预算不够怎么吃、外卖怎么点，都可以直接问。",mascot:"./assets/mascot-think.webp"}],()=>{const a=x();z({settings:{...a.settings,tour:null,coachDone:!0}}),L("可以开始了，先记一餐试试")})},420)}function hs(){f.render()}const ce="https://nlc.chinanutri.cn/fq/foodinfo/",le={牛奶:916,纯牛奶:916,鲜牛奶:916,牛乳:916,酸奶:958,无糖酸奶:958,鸡胸肉:880,鸡胸:880,鸡脯肉:880,鸡蛋:978,水煮蛋:978,煮鸡蛋:978,米饭:287,白米饭:287,蒸米饭:287,大米饭:287,苹果:613,红富士:615,红富士苹果:615,国光苹果:614,香蕉:726,土豆:313,马铃薯:313,红薯:316,地瓜:316,山芋:316,番茄:405,西红柿:405,西兰花:465,绿菜花:465,燕麦:1274,燕麦片:1274,豆浆:338,豆腐:333,鲈鱼:1050,鸡肉:876,鸡腿:882,鸡翅:881,白菜:450,大白菜:450,小白菜:452,橙子:704,橙:704,橘子:705,桔子:705,柑橘:705,大米:280,稻米:280,三文鱼:1052,鲑鱼:1052,基围虾:1093,牛油果:652,鳄梨:652,黄鳝:1008,鳝鱼:1008,银鱼:1016};let Ct=null;function fs(t){return t.replace(/[（(【\[].*?[）)】\]]/g,"")}function $e(t){return fs(t).replace(/[\s·・]/g,"").replace(/[，,、]/g,"").toLowerCase()}async function ke(){return Ct||(Ct=(async()=>{try{const t=await fetch("./assets/food-nutrition.json",{cache:"force-cache"});if(!t.ok)return null;const e=await t.json();if(!Array.isArray(e)||!e.length)return null;const a=new Map,s=new Map;for(const i of e){a.set(i.id,i);const c=$e(i.n);if(!c)continue;const n=s.get(c);(!n||i.n.includes("均值")&&!n.n.includes("均值"))&&s.set(c,i)}return{rows:e,byId:a,byKey:s}}catch{return null}})(),Ct)}function sa(t,e){const a=$e(e).replace(/^(我|今天|刚才)?(吃了|喝了|吃|喝)/,"").replace(/(吃了|喝了)$/,"");if(!a||a==="鱼"||a==="鱼肉")return null;const s=n=>{const r=le[n];return r&&t.byId.has(r)?t.byId.get(r):t.byKey.get(n)||null},i=s(a);if(i)return i;const c=a.replace(/^[一二两三四五六七八九十百半\d]+(?:个|碗|杯|颗|份|根|袋|瓶|盒|块|片|只|串|把|勺)?/,"");return c&&c!==a?s(c):null}function bs(t){let e=t.trim().replace(/\s+/g,"");e=e.replace(/^(请问|想问一下|我想知道|我想问|帮我查一下|帮我查|查一下|问一下|请告诉我)/,"");const a=/(?:每?100(?:g|克|ml|毫升)|每百克)?([\u4e00-\u9fa5A-Za-z]{1,12}?)(?:每?100(?:g|克|ml|毫升)|每百克)?(?:的)?(?:含|有)?(?:多少|几)?(?:大卡|千卡|卡路里|热量|kcal|卡|能量|营养成分|营养|蛋白质|碳水化合物|碳水|脂肪|是多少|有多少|高吗|高不高|怎么样|含量)/i,s=e.match(a);return s?(s[1]||"").replace(/^(的|请问)+|的+$/g,""):""}function lt(t,e=""){if(t==null||!Number.isFinite(Number(t)))return"—";const a=Number(t),s=Math.abs(a-Math.round(a))<.05?String(Math.round(a)):a.toFixed(1);return e?`${s} ${e}`:s}function na(t){const e=`${ce}${t.id}.html`;return[`**${t.n}** 每 100g 可食部营养数据：`,"","| 项目 | 每 100g |","| --- | ---: |",`| 能量 | ${lt(t.e,"kcal")} |`,`| 蛋白质 | ${lt(t.p,"g")} |`,`| 脂肪 | ${lt(t.f,"g")} |`,`| 碳水化合物 | ${lt(t.c,"g")} |`,`| 膳食纤维 | ${lt(t.fib,"g")} |`,`| 钠 | ${lt(t.na,"mg")} |`,"","数据来源：中国疾控中心营养与健康所「食物营养成分查询平台」",`官方核对：${e}`].join(`
`)}function ia(t){return/热量|卡路里|大卡|千卡|kcal|卡|能量|营养|蛋白质|碳水|脂肪/i.test(t)}async function ys(t){if(!ia(t))return null;const e=bs(t);if(!e)return null;const a=await ke();if(!a)return null;const s=sa(a,e);return s?na(s):null}async function $s(t){if(!/热量|大卡|千卡|卡路里|能量|kcal|卡/i.test(t)||!/哪个|谁|对比|比起来|vs/i.test(t)&&!/还是/.test(t))return null;const e=await ke();if(!e)return null;const a=$e(t),s=[];for(const[h,v]of e.byKey)h.length>=2&&s.push({key:h,row:v});for(const h of Object.keys(le)){if(h.length<2)continue;const v=e.byId.get(le[h]);v&&s.push({key:h,row:v})}s.sort((h,v)=>v.key.length-h.key.length);const i=[],c=[],n=new Set;for(const{key:h,row:v}of s){const E=a.indexOf(h);if(E<0||n.has(v.id))continue;const j=E+h.length;if(!i.some(([k,u])=>E<u&&j>k)&&(i.push([E,j]),n.add(v.id),c.push({pos:E,row:v}),c.length>=2))break}if(c.length<2)return null;const[r,o]=c.sort((h,v)=>h.pos-v.pos).map(h=>h.row),l=r.e-o.e,p=l>=0?r:o,b=l>=0?o:r;return[`每 100g 可食部热量：**${r.n}** ${lt(r.e,"kcal")}，**${o.n}** ${lt(o.e,"kcal")}。`,"",`**${p.n}** 热量更高，每 100g 比 ${b.n} 高 ${lt(Math.abs(l),"kcal")}。`,"","数据来源：中国疾控中心营养与健康所「食物营养成分查询平台」",`官方核对：${ce}${r.id}.html`,`官方核对：${ce}${o.id}.html`].join(`
`)}async function ks(t,e=!1){let a=await $s(t);return a||(a=await ys(t)),!a&&e&&(a=await xs(t)),a}async function xs(t){let e=t.trim().replace(/[\s，,。！!？?]+/g,"");if(e=e.replace(/^(那如果|那要是|如果是|要是|那么|换成|换|还有|再问|那|如果)+/,"").replace(/(呢|呀|啊|吧)$/,""),!e||e.length>8)return null;const a=await ke();if(!a)return null;const s=sa(a,e);return s?na(s):null}const ca=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),_s=[{re:/^(?:✅|✔️|✔)\s*/,name:"check",tone:"ok"},{re:/^(?:❌|✖️|✖|⛔)\s*/,name:"close",tone:"bad"},{re:/^(?:⚠️|⚠|❗|!)\s*/,name:"alert",tone:"warn"},{re:/^(?:💡|🔎|📌)\s*/,name:"sparkles",tone:"tip"},{re:/^(?:🔥|⚡)\s*/,name:"fire",tone:"hot"},{re:/^(?:🟢)\s*/,name:"",tone:"dot-ok"},{re:/^(?:🟡)\s*/,name:"",tone:"dot-warn"},{re:/^(?:🔴)\s*/,name:"",tone:"dot-bad"}];function xe(t,e=!1){for(const a of _s){if(!a.re.test(t))continue;const s=t.replace(a.re,""),i=a.name?`<span class="md-pill__i">${m(a.name,13)}</span>`:'<span class="md-pill__dot"></span>';return e||s.length>16?`<span class="md-mark md-mark--${a.tone}">${i}</span>${at(s)}`:`<span class="md-pill md-pill--${a.tone}">${i}${at(s)}</span>`}return null}function at(t){let e=ca(t);const a=[];return e=e.replace(/`([^`]+)`/g,(s,i)=>(a.push(i),`\0C${a.length-1}\0`)),e=e.replace(/\*\*\*([^*]+)\*\*\*/g,"<strong><em>$1</em></strong>").replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/(^|[\s（(，。、])\*([^*\n]+)\*(?=[\s）)，。、]|$)/g,"$1<em>$2</em>").replace(/~~([^~]+)~~/g,"<del>$1</del>").replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>').replace(/(^|[\s(（])(https?:\/\/[^\s<）)]+)/g,'$1<a href="$2" target="_blank" rel="noopener">$2</a>').replace(/(\d+(?:[.,]\d+)?)\s*(kcal|千卡|大卡|克|毫升|ml|g|%)/gi,(s,i,c)=>`<span class="md-num2">${i}<i class="md-u">${c}</i></span>`),e=e.replace(/\u0000C(\d+)\u0000/g,(s,i)=>`<code>${a[Number(i)]}</code>`),e}const ws=t=>/^[\d.,+\-~%≈<>（）()\s]*(?:kcal|千卡|大卡|g|克|ml|毫升|份|个|次|天|小时)?[\d.,+\-~%≈<>（）()\s]*$/i.test(t.trim()),Ms=t=>/^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$/.test(t);function oe(t){let e=t.trim();return e.startsWith("|")&&(e=e.slice(1)),e.endsWith("|")&&(e=e.slice(0,-1)),e.split("|").map(a=>a.trim())}const Es=t=>oe(t).map(a=>{const s=a.startsWith(":"),i=a.endsWith(":");return s&&i?"center":i?"right":"left"}),Ls=[{re:/早餐|午餐|晚餐|加餐|夜宵|餐次/,name:"calendar"},{re:/热量|能量|kcal|卡/,name:"fire"},{re:/蛋白|肉|蛋|鱼/,name:"drumstick"},{re:/主食|碳水|谷|米|面/,name:"wheat"},{re:/蔬菜|绿叶|青菜/,name:"leaf"},{re:/水|汤|饮/,name:"droplet"}];function Ss(t,e,a){const s=xe(t),i=["md-t-"+e];a&&i.push("md-first"),ws(t)&&i.push("md-num");let c=s||at(t);if(a&&!s){const n=Ls.find(r=>r.re.test(t));n&&(c=`<span class="md-cell__ico">${m(n.name,13)}</span>${c}`)}return`<td class="${i.join(" ")}">${c}</td>`}function Ts(t,e){const a=Es(e),s=oe(t[0]),i=t.slice(1).map(oe),c=s.map((r,o)=>`<th class="md-t-${a[o]||"left"}">${at(r)}</th>`).join(""),n=i.map(r=>`<tr>${r.map((o,l)=>Ss(o,a[l]||"left",l===0)).join("")}</tr>`).join("");return`<div class="md-table"><div class="md-table__inner"><table><thead><tr>${c}</tr></thead><tbody>${n}</tbody></table></div></div>`}const js=[{re:/热量|能量|卡路里|kcal|油脂|脂肪|油炸/,name:"fire"},{re:/蛋白|肉|蛋|鱼|水产|豆/,name:"drumstick"},{re:/主食|碳水|谷|米|面|薯/,name:"wheat"},{re:/水|饮|盐|汤/,name:"droplet"},{re:/早餐/,name:"sunrise"},{re:/午餐|中餐/,name:"sun"},{re:/晚餐|夜宵|晚间/,name:"sunset"},{re:/加餐|零食|甜|水果/,name:"cookie"},{re:/份量|克数|总量|预算|估算/,name:"scale"},{re:/中医|体质|忌口|过敏/,name:"shield"},{re:/运动|跑步|走路|消耗/,name:"trend"},{re:/时间|几点|餐次|间隔/,name:"calendar"}];function Ds(t,e){const a=js.find(l=>l.re.test(e))?.name||"leaf";if(t>=4)return`<h4 class="md-h md-h4">${at(e)}</h4>`;const s=e.match(/^(\d{1,2})\s*[·.、)]\s*(.*)$/),i=s?s[1]:"",c=s?s[2]:e,n=c.indexOf("·"),r=n>0?c.slice(0,n).trim():"",o=n>0?c.slice(n+1).trim():c;return`<h3 class="md-h md-h3 md-h3--rich">
    ${i?`<span class="md-h3__num">${i}</span>`:`<span class="md-h3__ico">${m(a,15)}</span>`}
    <span class="md-h3__body">${r?`<span class="md-h3__src">${at(r)}</span>`:""}<span class="md-h3__title">${at(o)}</span></span>
  </h3>`}function Is(t){let e="",a=-1,s="";for(const i of t){const c=Math.min(2,Math.floor(i.indent/2));if(c>a)for(let r=a;r<c;r++)s=i.ordered?"ol":"ul",e+=`<${s}>`,a++;else if(c<a)for(;a>c;)e+=`</${s}>`,a--;const n=xe(i.text,!0);e+=n?`<li class="md-li--marked">${n}</li>`:`<li>${at(i.text)}</li>`}for(;a>=0;)e+=`</${s}>`,a--;return`<div class="md-list">${e}</div>`}function la(t){const e=String(t||"").replace(/\r\n?/g,`
`).replace(/\u0000/g,"").split(`
`);let a="",s=0;const i=c=>{if(!c.length)return"";const n=c.join(`
`).trim();return n?`<p>${(n.includes(`
`)?null:xe(n))||at(n).replace(/\n/g,"<br>")}</p>`:""};for(;s<e.length;){const n=e[s].trim();if(!n){s++;continue}if(n.startsWith("```")){const l=n.slice(3).trim(),p=[];for(s++;s<e.length&&!e[s].trim().startsWith("```");)p.push(e[s]),s++;s++,a+=`<pre class="md-code${l?" md-code--"+l.replace(/[^a-z0-9]/gi,""):""}"><code>${ca(p.join(`
`))}</code></pre>`;continue}const r=n.match(/^(#{1,6})\s+(.*)$/);if(r){const l=Math.min(4,r[1].length);a+=Ds(l,r[2]),s++;continue}if(/^(-{3,}|\*{3,}|_{3,})$/.test(n)){a+='<hr class="md-hr">',s++;continue}if(n.includes("|")&&s+1<e.length&&Ms(e[s+1])){const l=[n],p=e[s+1];for(s+=2;s<e.length&&e[s].trim().includes("|")&&e[s].trim();)l.push(e[s].trim()),s++;a+=Ts(l,p);continue}if(n.startsWith(">")){const l=[];for(;s<e.length&&e[s].trim().startsWith(">");)l.push(e[s].trim().replace(/^>\s?/,"")),s++;a+=`<blockquote class="md-quote">${l.map(p=>at(p)).join("<br>")}</blockquote>`;continue}if(/^([-*+]|\d+[.)])\s+/.test(n)){const l=[];for(;s<e.length;){const p=e[s],b=p.trim(),h=b.match(/^([-*+]|\d+[.)])\s+(.*)$/);if(!h){if(!b)break;l.length&&(l[l.length-1].text+=" "+b),s++;continue}const v=p.length-p.trimStart().length;l.push({indent:v,ordered:/\d/.test(h[1]),text:h[2]}),s++}a+=Is(l);continue}const o=[];for(;s<e.length&&e[s].trim()&&!/^(#{1,6}\s|>|```|[-*+]\s|\d+[.)]\s)/.test(e[s].trim());)o.push(e[s]),s++;o.length||(o.push(e[s]||""),s++),a+=i(o)}return a}let V=[];const Tt=3;function jt(){document.querySelectorAll(".md-table").forEach(t=>{const e=t.querySelector(".md-table__inner");e&&t.classList.toggle("md-table--scroll",e.scrollWidth>e.clientWidth+6)})}function zs(){const t=x(),e=t.chat.msgs,a=t.profile,s=a?dt(a):null,i=Qt(Yt()),c=s?Math.max(0,s.budget-i.kcal):0,n=!e.length,r=o=>{if(o.role==="user"){const l=o.images?.length?`<div class="msg__imgs">${o.images.map(p=>`<img class="msg__img" src="${p}" alt="">`).join("")}</div>`:"";return`<div class="msg msg--user" data-mid="${o.id}"><div class="msg__stack">${l}${o.text?`<div class="msg__bubble">${M(o.text)}</div>`:""}</div></div>`}return`<div class="msg msg--ai" data-mid="${o.id}">
      <img class="msg__avatar mascot" src="./assets/mascot-hero.webp" alt="">
      <div class="msg__col">
        <div class="msg__bubble md">${la(o.text)}${o.streaming?`${o.text?"":'<span class="msg__thinking">正在查资料，稍等一下…</span>'}<span class="typing"></span>`:""}</div>
        <div class="msg__meta">
          ${zt()}
          <button class="msg__fb ${o.feedback==="up"?"msg__fb--on":""}" data-fb="up" data-mid="${o.id}">有用</button>
          <button class="msg__fb ${o.feedback==="down"?"msg__fb--on":""}" data-fb="down" data-mid="${o.id}">不准</button>
        </div>
        ${o.actions&&o.actions.length?`<div class="msg__actions">${o.actions.map(l=>`<button class="msg__action" data-act="${l.act}">${M(l.label)}</button>`).join("")}</div>`:""}
      </div>
    </div>`};return`<div class="chat-page">
    <div class="hdr" style="border-bottom:1px solid var(--c-border)">
      <img src="./assets/mascot-hero.webp" class="mascot" width="44" height="44" alt="" style="object-fit:contain">
      <div style="flex:1">
        <div class="hdr__title" style="font-size:17px">${M(t.settings.assistantName)}</div>
        <div class="hdr__sub"><span class="dot-live"></span>在线 · 今日还可安排 ${c} kcal</div>
      </div>
      <button class="btn btn--icon btn--ghost" id="clearChat" title="开启新会话">${m("refresh",18)}</button>
    </div>

    <div class="chat-scroll" id="chatScroll">
      ${n?`<div class="chat-welcome">
              <img class="chat-welcome__mascot" src="./assets/mascot-hero.webp" alt="">
              <div class="chat-welcome__title">我是${M(t.settings.assistantName)}</div>
              <div class="chat-welcome__desc">一句话、一张照片都能聊。回答会参考你的档案和今天的记录。</div>
              <div class="chat-caps">
                <button class="chat-cap" data-quick="今天还能吃多少？">
                  <span class="chat-cap__ico">${m("scale",18)}</span>
                  <b>今天怎么吃</b><i>按剩余预算排一天</i>
                </button>
                <button class="chat-cap" data-quick="外卖怎么点？">
                  <span class="chat-cap__ico">${m("drumstick",18)}</span>
                  <b>外卖怎么点</b><i>给出可落地的搭配</i>
                </button>
                <button class="chat-cap" data-quick="平台期怎么办？">
                  <span class="chat-cap__ico">${m("trend",18)}</span>
                  <b>平台期怎么办</b><i>先看数据再给判断</i>
                </button>
                <button class="chat-cap" data-cap="photo">
                  <span class="chat-cap__ico">${m("camera",18)}</span>
                  <b>拍一张估热量</b><i>拍下这盘菜就行</i>
                </button>
              </div>
            </div>`:e.map(r).join("")}
    </div>

    <div class="chat-chips" style="padding:0 12px 8px">
      <div class="chips">
        ${Va.map(o=>`<div class="chip" data-quick="${M(o)}">${M(o)}</div>`).join("")}
      </div>
    </div>

    <div class="chat-tray" id="chatTray" ${V.length?"":"hidden"}>
      ${V.map((o,l)=>`<div class="chat-thumb"><img src="${o}" alt=""><button class="chat-thumb__x" data-rm="${l}" aria-label="移除">×</button></div>`).join("")}
    </div>

    <div class="chat-bar">
      <button class="chat-plus" id="chatPlus" title="拍照、发图或提问">${m("camera",20)}</button>
      <input class="chat-input" id="chatInput" placeholder="发消息，也可以发图让我看看">
      <button class="btn btn--icon btn--primary" id="chatSend" title="发送">${m("send",18)}</button>
    </div>
    <input type="file" id="pickCam" accept="image/*" capture="environment" hidden>
    <input type="file" id="pickAlbum" accept="image/*" multiple hidden>
  </div>`}function Os(t){const e=d("#chatScroll",t);e&&(e.scrollTop=x().chat.msgs.length?e.scrollHeight:0),requestAnimationFrame(jt);const a=async(n,r=[])=>{const o=x(),l=n.trim();if(!l&&!r.length)return;if(!o.profile){L("先完成建档，我才能按你的数据回答");return}const p=[...o.chat.msgs].reverse().find($=>$.role==="user"&&!($.images&&$.images.length)),b=!!p&&ia(p.text),h=ut("msg");te({id:h,role:"user",text:l,images:r.length?r.slice(0,Tt):void 0,at:new Date().toISOString()}),V=[];let v=null;if(r.length||(v=await ks(l,b)),!o.settings.configured&&v){te({id:ut("msg"),role:"ai",text:`（离线模式：以下来自内置官方食物营养库）

${v}`,at:new Date().toISOString(),streaming:!1}),f.render();const $=d("#chatScroll");$&&($.scrollTop=$.scrollHeight),jt();return}const E=ut("msg");te({id:E,role:"ai",text:"",at:new Date().toISOString(),streaming:!0}),f.render();const j=d("#chatScroll");j&&(j.scrollTop=j.scrollHeight);const k=()=>d(`[data-mid="${E}"] .msg__bubble`);let u=0;await Ua({message:l,images:r.slice(0,Tt),context:ze(v),conversationId:o.chat.conversationId,onDelta:$=>{const g=k();if(!g)return;const D=(g.dataset.full||"")+$;g.dataset.full=D;const I=Date.now();if(I-u<50)return;u=I,g.innerHTML=la(D)+'<span class="typing"></span>';const S=d("#chatScroll");S&&(S.scrollTop=S.scrollHeight),jt()},onDone:($,g)=>{const D=o.settings.configured?[]:Ja(l,ze());ee(E,{text:$||"（没有收到回复）",streaming:!1,actions:D});const I=x();I.chat.conversationId=g,f.render();const S=d("#chatScroll");S&&(S.scrollTop=S.scrollHeight),jt()},onError:$=>{const g=/扣子|4015|4002|令牌|发布/.test($);ee(E,{text:v?`⚠️ 在线智能体暂时没有返回（${$}）。以下为内置官方食物营养库的离线查询结果：

${v}`:g?`⚠️ ${$}`:`AI 有点忙（${$}）。你可以先用「记一餐」手动记，或者稍后再问一次。`,streaming:!1}),f.render(),jt()}})};d("#chatSend",t)?.addEventListener("click",()=>{const n=d("#chatInput",t),r=n?.value||"";n&&(n.value=""),a(r,V)}),d("#chatInput",t)?.addEventListener("keydown",n=>{if(n.key==="Enter"&&!n.shiftKey){n.preventDefault();const r=d("#chatInput",t),o=r?.value||"";r&&(r.value=""),a(o,V)}}),T("[data-quick]",t).forEach(n=>n.addEventListener("click",()=>a(n.dataset.quick||""))),T("[data-cap]",t).forEach(n=>n.addEventListener("click",()=>{n.dataset.cap==="photo"&&d("#pickCam",t)?.click()})),T("[data-fb]",t).forEach(n=>n.addEventListener("click",()=>{const r=n.dataset.mid||"",o=n.dataset.fb;ee(r,{feedback:o}),L(o==="up"?"记下了，会往这个方向调":"收到，会记录这次偏差"),f.render()})),T("[data-act]",t).forEach(n=>n.addEventListener("click",()=>{const r=n.dataset.act;r==="record"?f.openRecord():r==="home"?f.goTab("home"):r==="plan"?f.goTab("plan"):r==="trend"&&f.goTab("trend")}));const s=()=>d("#chatTray",t),i=()=>{const n=s();n&&(n.hidden=!V.length,n.innerHTML=V.map((r,o)=>`<div class="chat-thumb"><img src="${r}" alt=""><button class="chat-thumb__x" data-rm="${o}" aria-label="移除">×</button></div>`).join(""),T("[data-rm]",n).forEach(r=>r.addEventListener("click",()=>{V.splice(Number(r.dataset.rm||0),1),i()})))},c=async n=>{if(!n||!n.length)return;const r=Tt-V.length;if(r<=0){L(`最多一次发 ${Tt} 张图`);return}const o=Array.from(n).filter(p=>p.type.startsWith("image/")).slice(0,r);for(const p of o)try{V.push(await aa(p))}catch{L("这张图读不出来，换一张试试")}i();const l=d("#chatInput",t);l&&V.length&&(l.placeholder="加一句话说明，或者直接发送让我看图")};d("#chatPlus",t)?.addEventListener("click",()=>{Jt(`<div class="sheet__head"><div class="sheet__title">想让我做什么</div></div>
       <div class="sheet__body">
         <div class="sheet__list">
           <button class="sheet__opt" data-opt="photo">${m("camera",22)}<span><b>拍照</b><i>拍下这盘菜，我来估热量</i></span></button>
           <button class="sheet__opt" data-opt="album">${m("file",22)}<span><b>从相册选</b><i>一次最多 ${Tt} 张</i></span></button>
           <button class="sheet__opt" data-opt="ask">${m("chat",22)}<span><b>直接提问</b><i>预算、外卖、平台期都能问</i></span></button>
           <button class="sheet__opt" data-opt="record">${m("drumstick",22)}<span><b>记一餐</b><i>手动记录，顺手算好热量</i></span></button>
         </div>
       </div>`,n=>{T("[data-opt]",n).forEach(r=>r.addEventListener("click",()=>{const o=r.dataset.opt;U(),o==="photo"?d("#pickCam",t)?.click():o==="album"?d("#pickAlbum",t)?.click():o==="ask"?setTimeout(()=>d("#chatInput",t)?.focus(),120):o==="record"&&f.openRecord()}))})}),d("#pickCam",t)?.addEventListener("change",n=>{const r=n.target;c(r.files),r.value=""}),d("#pickAlbum",t)?.addEventListener("change",n=>{const r=n.target;c(r.files),r.value=""}),i(),d("#clearChat",t)?.addEventListener("click",()=>{bt({title:"开启新会话？",body:"当前对话会清空，历史记录不受影响。",actions:[{label:"取消",value:"cancel"},{label:"新会话",value:"ok",primary:!0}]}).then(n=>{n.value==="ok"&&($a(),V=[],f.render(),L("已开启新会话"))})})}let Rt="清淡",wt=2,re=!1,xt=[1];function As(){const t=x(),e=t.profile;if(!e)return`<div class="page page-enter"><div class="empty" style="margin-top:60px">
      <img class="empty__mascot mascot" src="./assets/mascot-plate.webp" alt="">
      <div class="empty__title">还没有档案</div>
      <div class="empty__desc">建档之后，计划会按你的预算和体质来排。</div>
    </div></div>`;const a=dt(e),s=t.plan;if(re)return`<div class="page page-enter">
      <div class="hdr"><div class="hdr__title">7 日食养计划</div></div>
      <div class="empty">
        <img class="empty__mascot mascot mascot--float" src="./assets/mascot-think.webp" alt="">
        <div class="empty__title">正在按你的预算排菜</div>
        <div class="empty__desc">每天三餐控制在 ${a.budget} kcal 上下，先按「${Rt} · ${wt===1?"10 元":wt===2?"30 元":"50 元"}档」排。</div>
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
            ${["清淡","微辣","不忌辣"].map(l=>`<div class="seg__item ${Rt===l?"seg__item--on":""}" data-flavor="${l}">${l}</div>`).join("")}
          </div>
        </div>
        <div class="card">
          <div class="h3" style="margin-bottom:10px">每餐预算档位</div>
          <div class="seg">
            ${[{v:1,label:"10 元"},{v:2,label:"30 元"},{v:3,label:"50 元"}].map(l=>`<div class="seg__item ${wt===l.v?"seg__item--on":""}" data-tier="${l.v}">${l.label}</div>`).join("")}
          </div>
          <div class="tiny" style="margin-top:8px">档位只影响食材选择，不影响热量目标。</div>
        </div>
        <div class="card card--soft">
          <div class="hrow"><span class="tiny">忌口</span><span class="spacer"></span><span class="tiny">${e.allergens.length?e.allergens.join("、"):"无"}</span></div>
          <div class="tiny" style="margin-top:6px">体质倾向：${e.constitution||"未测评"}${e.constitutionTags?.length>1?`（${e.constitutionTags.join(" / ")}）`:""}</div>
        </div>
        <button class="btn btn--primary btn--block" id="genPlan" style="height:48px">${m("sparkles",18)} 生成 7 天计划</button>
        <div class="tiny center">计划是食养参考，不替代医嘱</div>
      </div>
    </div>`;const i=Ha(s),c=t.planRegen.date===O()?t.planRegen.count:0,n=O(),r=s.days[s.days.length-1]?.date||"",o=!!r&&r<n;return s.days[0]?.date&&s.days[0].date<=n,`<div class="page page-enter">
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

    ${o?`<div style="padding:12px 16px 0">
            <div class="card card--soft" style="display:flex;gap:10px;align-items:center;border-left:3px solid var(--c-yellow)">
              <div style="flex:1">
                <div class="h3" style="font-size:13px">这一期在 ${r.slice(5)} 结束了</div>
                <div class="tiny" style="margin-top:3px">按同样的偏好排新一期，从今天开始算 7 天</div>
              </div>
              <button class="btn btn--sm btn--line" id="renewPlan">排新一期</button>
            </div>
          </div>`:""}

    <div class="stack" style="padding:12px 16px 0">
      ${s.days.map(l=>{const p=xt.includes(l.day),b=Math.abs(l.total-a.budget)/a.budget<=.1;return`<div class="plan-day">
            <div class="plan-day__head" data-day="${l.day}">
              <div style="flex:1">
                <div class="plan-day__no">Day ${l.day} <span class="tiny" style="font-weight:400">${l.date===n?"今天":l.date.slice(5)}</span></div>
                <div class="plan-day__kcal mono">合计 ${l.total} kcal · 目标 ${a.budget}</div>
              </div>
              ${b?'<span class="tag">±10% 内</span>':'<span class="tag" style="background:rgba(255,138,101,.14);color:#b8562f">偏高</span>'}
              <span style="color:var(--c-text-2);display:flex">${m(p?"up":"down",18)}</span>
            </div>
            ${p?`<div class="plan-day__body">
                    ${l.meals.map(h=>`<div class="plan-meal">
                          <div class="plan-meal__head">
                            ${m(gt.find(v=>v.key===h.meal)?.icon||"sun",14)}
                            <span class="plan-meal__title">${gt.find(v=>v.key===h.meal)?.label||"餐"}</span>
                            <span class="spacer"></span>
                            <span class="tiny mono">${h.kcal} kcal</span>
                            <span class="check ${h.items.every(v=>v.done)?"check--on":""}" data-check="${l.day}-${h.meal}">${m("check",12)}</span>
                          </div>
                          ${h.items.map(v=>`<div class="plan-item">
                                <span style="flex:1">${M(v.name)}</span>
                                <span class="tiny">${M(v.portion)}</span>
                                <span class="mono tiny" style="color:var(--c-text);font-weight:700">${v.kcal}</span>
                              </div>`).join("")}
                        </div>`).join("")}
                  </div>`:""}
          </div>`}).join("")}

      <div class="card">
        <div class="card__head"><div class="h3">采购清单</div><span class="tiny">${s.shopping.reduce((l,p)=>l+p.items.length,0)} 项</span></div>
        ${s.shopping.map(l=>`<div style="margin-bottom:10px">
              <div class="tiny" style="font-weight:700;margin-bottom:4px">${l.cat}</div>
              <div style="display:flex;flex-wrap:wrap;gap:8px">
                ${l.items.map(p=>`<span class="chip ${p.done?"chip--on":""}" data-shop="${M(l.cat)}|${M(p.name)}" style="height:32px;font-size:12px;padding:0 10px">${M(p.name)} · ${M(p.qty)}</span>`).join("")}
              </div>
            </div>`).join("")}
        <button class="btn btn--ghost btn--block btn--sm" id="copyShop" style="margin-top:4px">${m("file",14)} 复制清单文本</button>
      </div>

      <div class="hrow" style="gap:8px">
        <button class="btn btn--ghost" id="regen" style="flex:1" ${c>=3?"disabled":""}>${m("refresh",16)} 换一版（今日 ${c}/3）</button>
        <button class="btn btn--line" id="resetPlan" style="flex:1">重新设置偏好</button>
      </div>
      <div class="tiny center" style="margin-bottom:8px">计划是食养参考，不替代医嘱</div>
    </div>
  </div>`}function Rs(t){T("[data-flavor]",t).forEach(e=>e.addEventListener("click",()=>{Rt=e.dataset.flavor,f.render()})),T("[data-tier]",t).forEach(e=>e.addEventListener("click",()=>{wt=Number(e.dataset.tier),f.render()})),d("#genPlan",t)?.addEventListener("click",()=>ne(0)),d("#regen",t)?.addEventListener("click",()=>ne(1)),d("#renewPlan",t)?.addEventListener("click",()=>{const e=x().plan;e&&(Rt=e.flavor||"清淡",wt=e.tier||2),ne(0)}),d("#resetPlan",t)?.addEventListener("click",()=>{const e=x().plan;e&&oa(e.id),z({plan:null}),f.render()}),T("[data-day]",t).forEach(e=>e.addEventListener("click",()=>{const a=Number(e.dataset.day);xt=xt.includes(a)?xt.filter(s=>s!==a):[...xt,a],f.render()})),T("[data-check]",t).forEach(e=>e.addEventListener("click",a=>{a.stopPropagation();const s=e.dataset.check||"",[i,c]=s.split("-"),n=x();if(!n.plan)return;const r=JSON.parse(JSON.stringify(n.plan)),o=r.days.find(b=>String(b.day)===i),l=o?.meals.find(b=>b.meal===c);if(!o||!l)return;const p=!l.items.every(b=>b.done);l.items.forEach(b=>b.done=p),z({plan:r}),Ps(r,o.date,l.meal,p),f.render(),p&&L(o.date===O()?"这一餐打卡完成，已计入今日记录":"这一餐打卡完成")})),T("[data-shop]",t).forEach(e=>e.addEventListener("click",()=>{const[a,s]=(e.dataset.shop||"").split("|"),i=x();if(!i.plan)return;const c=JSON.parse(JSON.stringify(i.plan)),r=c.shopping.find(o=>o.cat===a)?.items.find(o=>o.name===s);r&&(r.done=!r.done,z({plan:c}),f.render())})),d("#copyShop",t)?.addEventListener("click",()=>{const e=x().plan;if(!e)return;const a=`食养记 · 采购清单
`+e.shopping.map(s=>`【${s.cat}】
`+s.items.map(i=>`· ${i.name} ${i.qty}`).join(`
`)).join(`
`);navigator.clipboard?.writeText(a).then(()=>L("采购清单已复制"),()=>L("复制失败，长按手动选择吧"))})}function qs(t,e,a){return`rec_plan_${t}_${e}_${a}`}function Ns(t,e){const a=Ft.find(s=>s.name===t);return{protein:e?.protein??a?.protein??0,fat:e?.fat??a?.fat??0,carb:e?.carb??a?.carb??0}}function Ps(t,e,a,s){const i=t.days.find(l=>l.date===e),c=i?.meals.find(l=>l.meal===a);if(!i||!c)return;const n=qs(t.id,e,a);if(ve(n),!s||e!==O())return;const r=c.items.map(l=>{const p=Ns(l.name,l);return{name:l.name,kcal:l.kcal,kcalLow:Math.round(l.kcal*.9),kcalHigh:Math.round(l.kcal*1.1),protein:p.protein,fat:p.fat,carb:p.carb,portion:l.portion||"1 份",confidence:.85}}),o=r.reduce((l,p)=>l+p.kcal,0);pe({id:n,date:e,meal:c.meal,source:"plan",name:c.items.map(l=>l.name).join(" + "),items:r,totalKcal:o,protein:Math.round(r.reduce((l,p)=>l+p.protein,0)*10)/10,fat:Math.round(r.reduce((l,p)=>l+p.fat,0)*10)/10,carb:Math.round(r.reduce((l,p)=>l+p.carb,0)*10)/10,createdAt:new Date().toISOString(),editableUntil:new Date(Date.now()+24*3600*1e3).toISOString(),userConfirmed:!0})}function oa(t){const e=`rec_plan_${t}_`,a=O();x().records.filter(s=>s.id.startsWith(e)&&s.date===a).forEach(s=>ve(s.id))}function ne(t){const e=x();if(e.profile){if(t){const a=e.planRegen.date===O()?e.planRegen.count:0;if(a>=3){L("今天的换一版次数用完了，明天再来");return}z({planRegen:{date:O(),count:a+1}})}re=!0,f.render(),setTimeout(()=>{const a=x().profile;if(!a)return;const s=x().plan;s&&oa(s.id);const i=Ge(a,{flavor:Rt,tier:wt,allergens:a.allergens});re=!1,xt=[1],z({plan:i}),f.render(),L("计划已生成，可以一条条打卡")},900)}}function Hs(){const t=x(),e=t.profile;if(!e)return`<div class="page page-enter"><div class="empty" style="margin-top:60px">
      <img class="empty__mascot mascot" src="./assets/mascot-hero.webp" alt="">
      <div class="empty__title">还没有档案</div>
      <div class="empty__desc">建档后就能看到体重趋势与目标线。</div>
    </div></div>`;const a=dt(e),s=[...t.weights].sort((u,$)=>(u.date+u.time).localeCompare($.date+$.time)),i=s.filter(u=>u.time==="morning"),c=s[s.length-1],n=s[s.length-2],r=c&&n?+(c.value-n.value).toFixed(1):0,o=+(e.weight-e.targetWeight).toFixed(1),l=Ve(t.records),p=fe(t.weights),b=["日","一","二","三","四","五","六"],h=[...Array(7)].map((u,$)=>{const g=new Date;g.setDate(g.getDate()-(6-$));const D=O(g),I=t.records.filter(S=>S.date===D).reduce((S,P)=>S+P.totalKcal,0);return{ds:D,kcal:I,label:b[g.getDay()],isToday:$===6}}),v=Math.max(a.budget,...h.map(u=>u.kcal),1),E=h.reduce((u,$)=>u+$.kcal,0),j=Math.round(E/7),k=h.some(u=>u.kcal>0);return`<div class="page page-enter">
    <div class="hdr">
      <div style="flex:1"><div class="hdr__title">趋势</div><div class="hdr__sub">晨起空腹称重最稳定</div></div>
      <button class="btn btn--sm btn--line" id="openReport">${m("sparkles",14)} 本周报告</button>
      <button class="btn btn--sm btn--line" id="addWeight">${m("plus",14)} 记体重</button>
    </div>

    <div class="stack stagger" style="padding:0 16px">
      <div class="card card--v2">
        <div class="hrow" style="align-items:baseline;gap:8px">
          <span class="big-num mono" id="bigWeight">${c?c.value.toFixed(1):"—"}</span>
          <span class="tiny">kg</span>
          ${c&&n?`<span class="badge ${r>0?"":"badge--ok"}">${r>0?"+":""}${r} kg</span>`:""}
          <span class="spacer"></span>
          <span class="tiny">目标 ${e.targetWeight}kg</span>
        </div>
        <div class="tiny" style="margin-top:8px">${o>0?`距离目标还有 ${o} kg`:"已到达目标体重，接下来是维持"}${c?` · 最近记录 ${c.date.slice(5)}`:""}</div>
      </div>

      <div class="card">
        <div class="card__head"><div class="h3">体重曲线</div><span class="tiny">最近 30 天</span></div>
        ${i.length>=2?Ws(i,e.targetWeight):Cs()}
        <div class="hrow" style="gap:14px;margin-top:10px">
          <span class="tiny"><span style="display:inline-block;width:14px;height:2px;background:var(--c-primary);vertical-align:middle"></span> 晨起体重</span>
          <span class="tiny"><span style="display:inline-block;width:14px;height:2px;background:var(--c-wood);vertical-align:middle"></span> 目标线</span>
        </div>
      </div>

      <div class="card">
        <div class="card__head"><div class="h3">最近 7 天摄入</div><span class="tiny">预算 ${a.budget} kcal / 天</span></div>
        ${k?`<div class="bars">
          <div class="bars__line" style="bottom:${Math.round(18+a.budget/v*82)}px"></div>
          ${h.map(u=>`<div class="bars__col">
                <div class="bars__track">
                  <div class="bars__bar ${u.kcal>a.budget*1.05?"bars__bar--over":""} ${u.isToday?"bars__bar--today":""}" style="height:${u.kcal?Math.max(3,u.kcal/v*100):0}%"></div>
                </div>
                <div class="bars__lb ${u.isToday?"bars__lb--today":""}">${u.label}</div>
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
        <div class="card__head"><div class="h3">本周记录坚持率</div><span class="mono" style="font-weight:700;color:var(--c-primary-deep)">${l.rate}%</span></div>
        <div class="days">
          ${l.list.map(u=>`<div class="days__cell ${u.on?"days__cell--on":""}">
                <span>${["一","二","三","四","五","六","日"][new Date(u.date).getDay()===0?6:new Date(u.date).getDay()-1]}</span>
                <span style="font-size:13px">${u.on?"✓":"·"}</span>
              </div>`).join("")}
        </div>
        <div class="tiny" style="margin-top:8px">记录天数 ${l.list.filter(u=>u.on).length}/7，只要每天记一次就算坚持。</div>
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
  </div>`}function Cs(){return`<div class="empty" style="padding:22px 8px">
    <img class="empty__mascot mascot" src="./assets/mascot-think.webp" alt="" style="width:66px;height:66px">
    <div class="empty__title">数据还不够画曲线</div>
    <div class="empty__desc">至少记两次晨起体重，曲线就会出来。</div>
    <button class="btn btn--primary btn--sm" id="addWeight2" style="margin-top:4px">记一次体重</button>
  </div>`}function Ws(t,e){const o=t.map(g=>g.value).concat([e]);let l=Math.min(...o),p=Math.max(...o);const b=Math.max(1.5,p-l);l-=b*.15,p+=b*.15;const h=g=>8+g*280/Math.max(1,t.length-1),v=g=>14+(p-g)/(p-l)*118,E=t.map((g,D)=>`${D===0?"M":"L"}${h(D).toFixed(1)},${v(g.value).toFixed(1)}`).join(" "),j=v(e),k=t[t.length-1],u=h(t.length-1),$=v(k.value);return`<svg class="trend-svg" viewBox="0 0 322 150" preserveAspectRatio="xMidYMid meet">
    <line x1="8" y1="${j}" x2="294" y2="${j}" stroke="var(--c-wood)" stroke-width="1.2" stroke-dasharray="4 4" opacity=".7"/>
    <path d="${E}" fill="none" stroke="var(--c-primary)" stroke-width="2.4" stroke-linecap="round"
      style="stroke-dasharray:1200;stroke-dashoffset:1200;animation:draw-path 1.4s cubic-bezier(.22,.8,.3,1) forwards"/>
    <circle cx="${u}" cy="${$}" r="4.5" fill="var(--c-primary)" stroke="#fff" stroke-width="2"/>
    <text x="${u-6}" y="${$-10}" text-anchor="end" font-size="10" fill="var(--c-text)" style="font-family:var(--font-num)">${k.value.toFixed(1)}</text>
    <text x="296" y="${j+3}" font-size="9" fill="var(--c-wood)" style="font-family:var(--font-num)">${e}</text>
  </svg>`}function Fs(t){d("#addWeight",t)?.addEventListener("click",Pe),d("#addWeight2",t)?.addEventListener("click",Pe),d("#emptyRecord",t)?.addEventListener("click",()=>f.openRecord()),d("#openReport",t)?.addEventListener("click",()=>{G(()=>import("./report-CjBB1aPY.js"),__vite__mapDeps([0,1]),import.meta.url).then(e=>e.openReport())}),d("#askPlateau",t)?.addEventListener("click",()=>{f.goTab("chat"),setTimeout(()=>{const e=d("#chatInput");e&&(e.value="平台期怎么办？",e.focus())},220)})}function Pe(){const t=x().profile;t&&Jt(`<div class="sheet__head"><div class="h2">记录体重</div><div class="spacer"></div>
      <button class="btn btn--icon btn--ghost" data-close>${m("close",18)}</button></div>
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
    </div>`,e=>{let a="morning";d("[data-close]")?.addEventListener("click",U),T("[data-time]",e).forEach(s=>s.addEventListener("click",()=>{a=s.dataset.time,T("[data-time]",e).forEach(i=>i.classList.remove("seg__item--on")),s.classList.add("seg__item--on")})),d("#saveWeight",e)?.addEventListener("click",()=>{const s=Number(d("#wVal",e)?.value||0);if(!s||s<30||s>250){L("体重填 30-250kg 之间");return}const i=x(),c=O(),n=i.weights.find(b=>b.date===c&&b.time===a),r=n?i.weights.map(b=>b.id===n.id?{...b,value:s}:b):[...i.weights,{id:ut("w"),date:c,value:s,time:a,createdAt:new Date().toISOString()}],o=i.profile,l=o?Math.abs(s-o.weight):0;U();const p=b=>{const h=x(),v={weights:r};b&&h.profile&&(v.profile={...h.profile,weight:s}),z(v),f.render(),L(b?"体重已更新，预算按新体重重算":"体重已记录")};o&&l>=.8?bt({title:"要按新体重重算预算吗？",body:`新体重 ${s}kg 与档案里的 ${o.weight}kg 相差 ${l.toFixed(1)}kg。重算后 TDEE、每日摄入与营养目标都会更新。`,actions:[{label:"只记体重",value:"only"},{label:"重算预算",value:"recalc",primary:!0}]}).then(b=>p(b.value==="recalc")):p(!1)})})}function ra(){const t=x(),e=t.profile,a=e?dt(e):null,s=t.settings.theme==="dark";return`<div class="page page-enter">
    <div class="hdr"><div class="hdr__title">我的</div><div class="spacer"></div>
      <button class="btn btn--icon btn--ghost" id="themeBtn">${m(s?"sun":"moon",18)}</button>
    </div>

    <div class="stack stagger" style="padding:0 16px">
      <div class="ip-card">
        <img src="./assets/mascot-hero.webp" class="mascot mascot--float" width="64" height="64" alt="" style="object-fit:contain">
        <div style="flex:1;min-width:0">
          <div class="h2">${t.account?.phone?Bs(t.account.phone):t.account?.email||"演示账号"}</div>
          <div class="tiny" style="margin-top:4px">${e?`${e.sex==="female"?"女":"男"} · ${Ot(e)}岁 · ${e.height}cm · ${e.weight}kg`:"未建档"}</div>
          <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">
            ${e?`<span class="badge badge--ok">${e.constitution||"未测评"}</span>`:""}
            ${a?`<span class="badge">预算 ${a.budget} kcal</span>`:""}
          </div>
        </div>
      </div>

      <div class="lgroup">
        <div class="lrow" data-go="profile">
          <div class="lrow__dot">${m("user",18)}</div>
          <div class="lrow__main"><div class="lrow__title">身体档案</div>
            <div class="lrow__desc">${e?`${e.sex==="female"?"女":"男"} ${Ot(e)}岁 ${e.height}cm ${e.weight}kg · ${he.find(i=>i.value===e.activity)?.label||""}活动量`:"去建档"}</div>
          </div>
          <span style="color:var(--c-text-2)">${m("back",16)}</span>
        </div>
        <div class="lrow" data-go="goal">
          <div class="lrow__dot">${m("plan",18)}</div>
          <div class="lrow__main"><div class="lrow__title">目标与周期</div>
            <div class="lrow__desc">${e?`目标 ${e.targetWeight}kg · ${e.targetWeeks||16} 周 · 预算 ${a?a.budget:0} kcal`:"去建档"}</div>
          </div>
          <span style="color:var(--c-text-2)">${m("back",16)}</span>
        </div>
        <div class="lrow" data-go="quiz">
          <div class="lrow__dot">${m("leaf",18)}</div>
          <div class="lrow__main"><div class="lrow__title">体质测评</div>
            <div class="lrow__desc">${t.quiz?`上次结果：${t.quiz.tags.join(" · ")}`:"10 题，约 1 分钟"}</div>
          </div>
          <span style="color:var(--c-text-2)">${m("back",16)}</span>
        </div>
        <div class="lrow" data-go="allergy">
          <div class="lrow__dot">${m("alert",18)}</div>
          <div class="lrow__main"><div class="lrow__title">忌口与过敏</div>
            <div class="lrow__desc">${e?.allergens.length?e.allergens.join("、"):"未设置"}</div>
          </div>
          <span style="color:var(--c-text-2)">${m("back",16)}</span>
        </div>
        <div class="lrow" data-go="restart">
          <div class="lrow__dot">${m("refresh",18)}</div>
          <div class="lrow__main"><div class="lrow__title">重新填写个人档案</div>
            <div class="lrow__desc">从头再填一遍：性别年龄、身高体重、活动量、目标、忌口</div></div>
          <span style="color:var(--c-text-2)">${m("back",16)}</span>
        </div>
      </div>

      <div class="lgroup">
        <div class="lrow" data-go="export">
          <div class="lrow__dot">${m("download",18)}</div>
          <div class="lrow__main"><div class="lrow__title">导出我的数据</div><div class="lrow__desc">饮食、体重、测评、计划，打包成 JSON</div></div>
          <span style="color:var(--c-text-2)">${m("back",16)}</span>
        </div>
        <div class="lrow" data-go="clear">
          <div class="lrow__dot">${m("trash",18)}</div>
          <div class="lrow__main"><div class="lrow__title">清除我的记录</div><div class="lrow__desc">保留账号与档案，只清空记录类数据</div></div>
          <span style="color:var(--c-text-2)">${m("back",16)}</span>
        </div>
        <div class="lrow" data-go="seed">
          <div class="lrow__dot">${m("sparkles",18)}</div>
          <div class="lrow__main"><div class="lrow__title">重置为演示数据（7 天）</div><div class="lrow__desc">覆盖现有记录，回到演示状态；档案与设置保留</div></div>
          <span style="color:var(--c-text-2)">${m("back",16)}</span>
        </div>
        <div class="lrow" data-go="delete">
          <div class="lrow__dot" style="color:var(--c-red)">${m("alert",18)}</div>
          <div class="lrow__main"><div class="lrow__title" style="color:var(--c-red)">注销账号</div><div class="lrow__desc">彻底删除全部数据，不可恢复</div></div>
          <span style="color:var(--c-text-2)">${m("back",16)}</span>
        </div>
      </div>

      <div class="lgroup">
        <div class="lrow" data-go="terms">
          <div class="lrow__dot">${m("file",18)}</div>
          <div class="lrow__main"><div class="lrow__title">用户协议</div></div>
          <span style="color:var(--c-text-2)">${m("back",16)}</span>
        </div>
        <div class="lrow" data-go="privacy">
          <div class="lrow__dot">${m("shield",18)}</div>
          <div class="lrow__main"><div class="lrow__title">隐私政策</div><div class="lrow__desc">含健康数据处理说明</div></div>
          <span style="color:var(--c-text-2)">${m("back",16)}</span>
        </div>
        <div class="lrow" data-go="help">
          <div class="lrow__dot">${m("help",18)}</div>
          <div class="lrow__main"><div class="lrow__title">帮助与反馈</div><div class="lrow__desc">估算不准、使用问题都可以提交</div></div>
          <span style="color:var(--c-text-2)">${m("back",16)}</span>
        </div>
        <div class="lrow" data-go="server">
          <div class="lrow__dot">${m("refresh",18)}</div>
          <div class="lrow__main"><div class="lrow__title">在线服务地址</div><div class="lrow__desc">${t.settings.apiBase?M(t.settings.apiBase):"默认（当前网站）"}</div></div>
          <span style="color:var(--c-text-2)">${m("back",16)}</span>
        </div>
        <div class="lrow" data-go="status">
          <div class="lrow__dot">${m("shield",18)}</div>
          <div class="lrow__main"><div class="lrow__title">运行状态自检</div><div class="lrow__desc">服务、AI 管家、公网访问三项检查</div></div>
          <span style="color:var(--c-text-2)">${m("back",16)}</span>
        </div>
      </div>

      <div class="disclaimer">
        养生参考，非医疗诊断；本 App 不提供医疗建议。孕产期、未成年及患有疾病者请咨询医生。
      </div>

      <div class="tiny center" style="margin:6px 0 10px;line-height:1.8">
        食养记 v0.6.7 · 协议版本 2026.11<br>
        <span class="dot-live"></span>管家在线
      </div>
    </div>
  </div>`}function Bs(t){return t.length>=7?`${t.slice(0,3)}****${t.slice(-4)}`:t}function da(t){d("#themeBtn",t)?.addEventListener("click",()=>{const e=x(),a=e.settings.theme==="dark"?"light":"dark";z({settings:{...e.settings,theme:a}}),document.documentElement.dataset.theme=a,f.render()}),T("[data-go]",t).forEach(e=>e.addEventListener("click",()=>{const a=e.dataset.go;a==="profile"?(It(!1,{from:1,edit:!0}),f.render()):a==="goal"?(It(!1,{from:4,edit:!0}),f.render()):a==="allergy"?(It(!1,{from:5,edit:!0}),f.render()):a==="restart"?Ks():a==="quiz"?qt():a==="terms"?Vt(ge,"用户协议"):a==="privacy"?Vt(ue,"隐私政策"):a==="export"?Us():a==="seed"?Js():a==="clear"?Qs():a==="delete"?Gs():a==="help"?Xs():a==="server"?Vs():a==="status"&&window.open("./status.html","_blank")}))}function Vs(){x().settings.apiBase,bt({title:"在线服务地址",body:'<div style="font-size:12.5px;line-height:1.8;color:var(--c-text-2)">填电脑上运行的演示服务地址，手机和网页就连到同一个管家。<br>留空表示使用当前网站地址。</div>',input:{placeholder:"https://xxxx.trycloudflare.com",hint:"电脑上运行 scripts\\tunnel.ps1 会给出这个地址"},actions:[{label:"取消",value:"cancel"},{label:"保存",value:"ok",primary:!0}]}).then(async t=>{if(t.value!=="ok")return;const e=t.inputValue.trim().replace(/\/+$/,""),a=x();z({settings:{...a.settings,apiBase:e}});const s=await Ze(),i=x();z({settings:{...i.settings,configured:s.configured,assistantName:s.assistantName||i.settings.assistantName}}),L(e?s.configured?"已连接，管家在线":"地址已保存，但还没连上":"已恢复默认地址"),f.render()})}function Ks(){bt({title:"重新填写个人档案",body:'<div style="font-size:12.5px;line-height:1.8;color:var(--c-text-2)">会从第一步开始重新填：性别与年龄、身高体重、活动量、目标与周期、忌口。<br>饮食记录、体重记录和测评结果都会保留；预算会按新档案重新计算。</div>',actions:[{label:"取消",value:"cancel"},{label:"开始重填",value:"ok",primary:!0}]}).then(t=>{t.value==="ok"&&(It(!0,{edit:!0}),f.render())})}function Us(){const t=x(),e={exportedAt:new Date().toISOString(),app:"食养记",version:"0.1.0",consent:t.consent,profile:t.profile,records:t.records,weights:t.weights,quiz:t.quiz,plan:t.plan,chat:{messages:t.chat.msgs}},a=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),s=URL.createObjectURL(a),i=document.createElement("a");i.href=s,i.download=`shiyangji-data-${O()}.json`,i.click(),setTimeout(()=>URL.revokeObjectURL(s),2e3),L("已导出 JSON，含全部记录与测评")}function pa(){x().profile||z({consent:{legal:!0,health:!0,at:new Date().toISOString(),version:"2026.11"},profile:{sex:"female",birthYear:1996,height:162,weight:62,activity:1.375,goal:"lose",targetWeight:56,targetWeeks:16,allergens:["香菜"],constitution:"平和",constitutionTags:["平和"]}});const e=x().profile;e&&!x().plan&&z({plan:Ge(e,{flavor:"清淡",tier:2,allergens:e.allergens})}),Ys(!0)}const He=[[{meal:"breakfast",name:"燕麦牛奶粥 + 水煮蛋",kcal:238,p:14,f:7,c:30,portion:"1 碗 + 1 个"},{meal:"lunch",name:"番茄牛腩 + 米饭 + 上汤娃娃菜",kcal:612,p:32,f:18,c:72,portion:"1 份"},{meal:"dinner",name:"香煎鸡胸 + 杂粮饭 + 清炒时蔬",kcal:520,p:42,f:14,c:48,portion:"1 份"},{meal:"snack",name:"希腊酸奶",kcal:90,p:9,f:3,c:6,portion:"150g"}],[{meal:"breakfast",name:"全麦吐司 + 无糖豆浆",kcal:210,p:11,f:4,c:32,portion:"2 片 + 250ml"},{meal:"lunch",name:"香菇滑鸡饭 + 西兰花",kcal:580,p:30,f:16,c:70,portion:"1 份"},{meal:"dinner",name:"清蒸鲈鱼 + 小米粥 + 木耳菜",kcal:540,p:38,f:15,c:52,portion:"1 份"}],[{meal:"breakfast",name:"鸡蛋蔬菜饼 + 牛奶",kcal:260,p:16,f:10,c:28,portion:"1 份"},{meal:"lunch",name:"虾仁滑蛋 + 糙米饭 + 菜心",kcal:640,p:36,f:19,c:74,portion:"1 份"},{meal:"dinner",name:"鸡丝荞麦面 + 凉拌黄瓜",kcal:560,p:34,f:13,c:66,portion:"1 碗"},{meal:"snack",name:"小番茄",kcal:80,p:1,f:0,c:18,portion:"1 盒 200g"}],[{meal:"breakfast",name:"杂粮粥 + 卤蛋",kcal:230,p:12,f:6,c:34,portion:"1 碗 + 1 个"},{meal:"lunch",name:"青椒牛肉 + 米饭 + 冬瓜汤",kcal:590,p:33,f:17,c:68,portion:"1 份"},{meal:"dinner",name:"豆腐煲 + 山药 + 青菜",kcal:500,p:26,f:16,c:48,portion:"1 份"},{meal:"snack",name:"坚果一小把",kcal:120,p:3,f:10,c:5,portion:"15g"}],[{meal:"breakfast",name:"牛油果鸡蛋吐司",kcal:250,p:12,f:12,c:24,portion:"1 份"},{meal:"lunch",name:"照烧鸡腿饭 + 西兰花",kcal:620,p:34,f:20,c:70,portion:"1 份"},{meal:"dinner",name:"番茄鱼片汤 + 杂粮饭",kcal:530,p:36,f:12,c:58,portion:"1 份"},{meal:"snack",name:"无糖酸奶",kcal:90,p:9,f:3,c:6,portion:"150g"}],[{meal:"breakfast",name:"小米粥 + 水煮蛋 + 凉拌菠菜",kcal:220,p:13,f:6,c:28,portion:"1 份"},{meal:"lunch",name:"咖喱鸡肉饭 + 生菜",kcal:560,p:30,f:16,c:68,portion:"1 份"},{meal:"dinner",name:"清炒虾仁 + 荞麦面 + 时蔬",kcal:480,p:34,f:10,c:56,portion:"1 份"},{meal:"snack",name:"苹果",kcal:100,p:0,f:0,c:26,portion:"1 个 200g"}]];function Ys(t=!1){const e=x(),a=new Date,s=o=>String(o).padStart(2,"0"),i=o=>`${o.getFullYear()}-${s(o.getMonth()+1)}-${s(o.getDate())}`,c=[],n=[],r=[62.4,62.2,62,61.9,61.7,61.5,61.4];for(let o=6;o>=(t?0:1);o--){const l=new Date(a);l.setDate(a.getDate()-o);const p=i(l);e.weights.some(v=>v.date===p)||c.push({id:ut(),date:p,value:r[6-o],time:"morning",createdAt:l.toISOString()});const b=He[(6-o)%He.length],h=o===0?b.slice(0,2):b;if(!e.records.some(v=>v.date===p))for(const v of h){const E=[{name:v.name,kcal:v.kcal,kcalLow:Math.round(v.kcal*.84),kcalHigh:Math.round(v.kcal*1.16),protein:v.p,fat:v.f,carb:v.c,portion:v.portion,confidence:.86}];n.push({id:ut(),date:p,meal:v.meal,source:"text",name:v.name,items:E,totalKcal:v.kcal,protein:v.p,fat:v.f,carb:v.c,createdAt:l.toISOString(),editableUntil:l.toISOString(),userConfirmed:!0})}}z({weights:[...e.weights,...c],records:[...e.records,...n]}),t||L(`已补入 ${c.length} 条体重、${n.length} 条记录（演示数据）`),f.render()}function Js(){me("重置为演示数据","会用 7 天演示数据覆盖当前的饮食记录与体重记录，档案、忌口与设置保留。<br>适合演示前把状态恢复干净。","重置").then(t=>{t&&(z({records:[],weights:[]}),pa(),L("已重置为演示数据"))})}function Qs(){me("清除我的记录","会清空饮食记录、体重记录、测评结果、对话与计划；账号与身体档案会保留。<br>此操作不可撤销。","清除").then(t=>{t&&(z({records:[],weights:[],quiz:null,plan:null,chat:{date:O(),conversationId:"",msgs:[]}}),f.render(),L("记录已清空，档案还在"))})}function Gs(){me("注销账号","将<b>彻底删除</b>以下数据：账号、身体档案、全部饮食与体重记录、测评结果、对话与计划，以及同意记录之外的所有数据。<br>删除后不可恢复，也无法找回。","注销").then(t=>{if(!t){L("已取消");return}const e=document.createElement("div");e.style.cssText="position:absolute;inset:0;z-index:56;background:var(--c-bg);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px",e.innerHTML=`
      <img src="./assets/mascot-think.webp" class="mascot" width="86" height="86" alt="" style="object-fit:contain">
      <div class="h3">正在删除全部数据…</div>
      <div class="tiny">删除完成后会回到登录页</div>`,document.querySelector(".phone")?.append(e),setTimeout(()=>{ha(),document.documentElement.dataset.theme="light",e.remove(),f.render(),L("账号已注销，数据已删除")},1600)})}function Xs(){bt({title:"帮助与反馈",body:`<div style="font-size:12.5px;line-height:1.8;color:var(--c-text-2)">
      <b>常见问题</b><br>
      · 估算不准：AI 估算有约 20% 误差，确认前可以自己改数字。<br>
      · 记录改不了：超过 24 小时的记录不可修改，可以删掉重记。<br>
      · 不想被记录：在隐私设置里撤回健康数据同意即可。<br><br>
      <b>提交反馈</b><br>把遇到的问题写在下面，会连同设备信息一起记录。</div>`,input:{placeholder:"例如：拍黄瓜的估算偏高了 100 千卡"},actions:[{label:"取消",value:"cancel"},{label:"提交",value:"ok",primary:!0}]}).then(t=>{if(t.value==="ok"){if(!t.inputValue.trim()){L("写两句再提交吧");return}L("已收到，会尽快处理")}})}const va=Object.freeze(Object.defineProperty({__proto__:null,meHTML:ra,meMount:da,seedAll:pa},Symbol.toStringTag,{value:"Module"})),Zs=[{key:"home",label:"今日",icon:"home"},{key:"chat",label:"管家",icon:"chat"},{key:"plan",label:"计划",icon:"plan"},{key:"trend",label:"趋势",icon:"trend"},{key:"me",label:"我的",icon:"user"}];function tn(){const t=d("#app");t&&(d(".phone")||(t.innerHTML='<div class="phone"><div class="stage" style="flex:1;min-height:0;display:flex;flex-direction:column;overflow:hidden"></div></div>'))}function Et(){const t=x();tn();const e=d(".stage");if(!e)return;let a="",s=null,i=!1;if(t.stage==="auth")a=wa(),s=Ma;else if(Ke())a=Ue(),s=Ye;else if(!t.profile)a=qe(),s=Ne,i=!0;else switch(i=!0,t.tab){case"chat":a=zs(),s=Os;break;case"plan":a=As(),s=Rs;break;case"trend":a=Hs(),s=Fs;break;case"me":a=ra(),s=da;break;default:a=qe(),s=Ne}e.innerHTML=a,s&&s(e),en(i,t.tab)}function en(t,e){const a=d(".phone");if(!a)return;let s=d(".tabbar",a);if(!t){s?.remove();return}s||(s=document.createElement("div"),s.className="tabbar",a.append(s));const i=Zs.map(n=>`<div class="tabbar__item ${n.key===e?"tabbar__item--on":""}" data-tab="${n.key}" id="tab-${n.key}">
      <div class="tabbar__icon">${m(n.icon,22)}</div><div>${n.label}</div></div>`),c=`<div class="tabbar__center"><div class="tabbar__fab" id="fabRecord" title="记一餐">${m("plus",24)}</div></div>`;s.innerHTML=i.slice(0,2).join("")+c+i.slice(2).join(""),s.querySelectorAll("[data-tab]").forEach(n=>n.addEventListener("click",()=>{const r=n.dataset.tab;z({tab:r}),Et()})),d("#fabRecord",s)?.addEventListener("click",()=>ye())}f.render=Et;f.goTab=t=>{z({tab:t}),Et()};f.openRecord=t=>ye(t);document.documentElement.dataset.theme=x().settings.theme;Et();const Ce=new URLSearchParams(location.search);if(Ce.get("demo")==="1"){const t=Ce.get("open");G(()=>Promise.resolve().then(()=>va),void 0,import.meta.url).then(async e=>{e.seedAll(),z({stage:"main",tab:"home"}),Et(),t&&(t==="decider"&&(await G(async()=>{const{openDecider:a}=await import("./decider-C0JH8OQq.js");return{openDecider:a}},[],import.meta.url)).openDecider(),t==="report"&&(await G(async()=>{const{openReport:a}=await import("./report-CjBB1aPY.js");return{openReport:a}},__vite__mapDeps([0,1]),import.meta.url)).openReport(),t==="card"&&await(await G(async()=>{const{openShareCard:a}=await import("./shareCard-CrfHLMaa.js");return{openShareCard:a}},[],import.meta.url)).openShareCard())})}setTimeout(()=>{const t=d("#boot");t?.classList.add("boot--out"),setTimeout(()=>t?.remove(),520)},560);Ze().then(t=>{if(!t.configured)return;const e=x();z({settings:{...e.settings,configured:!0,assistantName:t.assistantName||e.settings.assistantName}}),Et()});export{Ft as D,gt as M,dt as a,Qt as b,O as c,pe as d,f as e,be as f,x as g,ft as h,m as i,d as q,Yt as r,L as t,ut as u};
