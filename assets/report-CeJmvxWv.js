import{t as T,q as P,i as h,h as j,e as H,a as L,g as q}from"./index-CnzTyVVp.js";import{openShareCard as I}from"./shareCard-CR9RQ4I4.js";function z(t){return String(t).padStart(2,"0")}function Y(){const t=q(),e=t.profile,y=e?L(e).budget:1400,r=[],v=[];let p=0,i=0,a=0,g=0,s=0,u=0;const b=e?L(e).protein:80;for(let d=6;d>=0;d--){const n=new Date;n.setDate(n.getDate()-d);const R=`${n.getFullYear()}-${z(n.getMonth()+1)}-${z(n.getDate())}`;r.push(R);const l=t.records.filter(c=>c.date===R),S=l.reduce((c,o)=>c+o.totalKcal,0),C=l.reduce((c,o)=>c+o.protein,0);v.push(S),l.length&&(s++,p+=S,i+=C,a+=l.reduce((c,o)=>c+o.fat,0),g+=l.reduce((c,o)=>c+o.carb,0),C>=b*.9&&u++)}const E=s?Math.round(p/s):0,$=s?Math.round(i/s):0,x=s?Math.round(a/s):0,k=s?Math.round(g/s):0,_=$*4,w=x*9,K=k*4,f=Math.max(1,_+w+K),m=[...t.weights].sort((d,n)=>(d.date+d.time).localeCompare(n.date+n.time)),D=m[0],M=m[m.length-1],F=D&&M?+(M.value-D.value).toFixed(1):0;return{avgKcal:E,days:s,proteinDays:u,weightDelta:F,proteinRatio:Math.round(_/f*100),fatRatio:Math.round(w/f*100),carbRatio:Math.round(K/f*100),avgProtein:$,avgFat:x,avgCarb:k,budget:y,kcalList:v,dates:r}}function A(t){const e=[];return t.days===0?(e.push({icon:"calendar",title:"先记起来",text:"这周还没有饮食记录。每天记一餐就够，记录本身就是最有用的开始。",tone:"info"}),e):(t.days<5?e.push({icon:"calendar",title:`这周记了 ${t.days} 天`,text:"少于 5 天的数据只能看趋势方向。先把记录补到 5 天以上，判断才靠谱。",tone:"warn"}):e.push({icon:"check",title:`坚持 ${t.days} 天`,text:"记录够完整，能看出真实的饮食节奏，继续保持。",tone:"ok"}),t.avgKcal>t.budget*1.05?e.push({icon:"fire",title:`日均超出 ${t.avgKcal-t.budget} kcal`,text:"优先动晚餐的主食和含糖饮料，比少吃一顿更容易坚持。",tone:"warn"}):t.avgKcal&&t.avgKcal<t.budget*.8?e.push({icon:"fire",title:`日均比预算低 ${t.budget-t.avgKcal} kcal`,text:"吃太少容易掉肌肉、也更容易反弹。可以把缺口收紧到 200–300 kcal。",tone:"warn"}):t.avgKcal&&e.push({icon:"fire",title:"热量落在预算内",text:"日均与目标基本吻合，这个节奏可以继续。",tone:"ok"}),t.avgProtein&&t.avgProtein<t.budget*.05?e.push({icon:"drumstick",title:"蛋白质偏低",text:`日均 ${t.avgProtein}g 偏少，早餐加一个鸡蛋或一杯无糖豆浆最省事。`,tone:"info"}):t.proteinDays>=4&&e.push({icon:"drumstick",title:`${t.proteinDays} 天蛋白达标`,text:"蛋白质够，减脂时更不容易掉肌肉。",tone:"ok"}),t.fatRatio>35&&e.push({icon:"droplet",title:`脂肪占 ${t.fatRatio}%`,text:"高于 30% 的舒适区间，留意烹调油、坚果和外卖的隐藏油。",tone:"info"}),t.carbRatio<40&&t.avgKcal&&e.push({icon:"wheat",title:`碳水占 ${t.carbRatio}%`,text:"碳水偏低容易乏力，主食换成杂粮饭或燕麦会更稳。",tone:"info"}),e.slice(0,4))}function J(){const t=Y();if(!q().profile){T("先完成建档，才有可分析的数据");return}const r=A(t),v=`${t.dates[0].slice(5)} – ${t.dates[6].slice(5)}`,p=Math.max(t.budget,...t.kcalList,1);P("#reportPage")?.remove();const i=document.createElement("div");i.id="reportPage",i.style.cssText="position:absolute;inset:0;z-index:46;background:var(--c-bg);display:flex;flex-direction:column;animation:push-in .3s cubic-bezier(.22,.8,.3,1) both",i.innerHTML=`
    <div class="hdr" style="border-bottom:1px solid var(--c-border)">
      <button class="btn btn--icon btn--ghost" data-close>${h("back",20)}</button>
      <div style="flex:1">
        <div class="hdr__title" style="font-size:16px">本周食养报告</div>
        <div class="hdr__sub">${v} · 近 7 天</div>
      </div>
      <span class="badge badge--ok">${t.days}/7 天有记录</span>
    </div>

    <div class="page" style="padding-bottom:90px">
      <div class="page-enter">
        <div class="card card--v2" style="padding:16px">
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;text-align:center">
            <div>
              <div class="mono" style="font-size:22px;font-weight:800;letter-spacing:-.5px">${t.avgKcal||"—"}</div>
              <div class="tiny">日均热量 kcal</div>
            </div>
            <div>
              <div class="mono" style="font-size:22px;font-weight:800;letter-spacing:-.5px">${t.days}</div>
              <div class="tiny">记录天数</div>
            </div>
            <div>
              <div class="mono" style="font-size:22px;font-weight:800;letter-spacing:-.5px;color:${t.weightDelta<0?"var(--c-primary-deep)":"var(--c-text)"}">${t.weightDelta>0?"+":""}${t.weightDelta}</div>
              <div class="tiny">体重变化 kg</div>
            </div>
          </div>
          <div class="tiny" style="margin-top:12px;line-height:1.6">目标预算 ${t.budget} kcal · 日均${t.avgKcal>t.budget?`高出 ${t.avgKcal-t.budget}`:`低 ${Math.max(0,t.budget-t.avgKcal)}`} kcal</div>
        </div>

        <div class="card">
          <div class="card__head"><div class="h3">这一周的摄入</div><span class="tiny">虚线为预算</span></div>
          <div class="rbar">
            ${t.kcalList.map((a,g)=>{const s=new Date(t.dates[g]),u=["日","一","二","三","四","五","六"][s.getDay()],b=a?Math.max(6,a/p*100):3;return`<div class="rbar__col">
                  <div class="rbar__bar ${a>t.budget*1.05?"rbar__bar--over":""}" style="height:${b}%"></div>
                  <div class="rbar__lb">${u}</div>
                </div>`}).join("")}
          </div>
        </div>

        <div class="card">
          <div class="card__head"><div class="h3">营养结构</div><span class="tiny">按热量占比</span></div>
          <div class="stack stack--sm" style="margin-top:6px">
            ${[{k:"蛋白质",v:t.proteinRatio,g:t.avgProtein,c:"var(--c-blue)"},{k:"脂肪",v:t.fatRatio,g:t.avgFat,c:"var(--c-yellow)"},{k:"碳水",v:t.carbRatio,g:t.avgCarb,c:"var(--c-primary)"}].map(a=>`<div class="nut">
                  <div class="nut__head"><span>${a.k}</span><span><span class="nut__val mono">${a.v}%</span><span class="mono"> · 日均 ${a.g}g</span></span></div>
                  <div class="nut__track"><div class="nut__fill" style="width:${Math.min(100,a.v)}%;background:${a.c}"></div></div>
                </div>`).join("")}
          </div>
        </div>

        <div class="stack stack--sm">
          ${r.map(a=>`<div class="advice advice--${a.tone}">
                <div class="advice__ico">${h(a.icon,17)}</div>
                <div style="flex:1;min-width:0">
                  <div class="advice__title">${a.title}</div>
                  <div class="advice__text">${a.text}</div>
                </div>
              </div>`).join("")}
        </div>

        <div class="tiny center" style="margin-top:10px;line-height:1.7">
          报告基于你记录的数据生成，估算误差约 20%<br>养生参考，非医疗诊断
        </div>
      </div>
    </div>

    <div class="report-bar">
      <button class="btn btn--ghost" id="askReport" style="flex:1">${h("chat",16)} 让管家细说</button>
      <button class="btn btn--primary" id="makeCard" style="flex:1">${h("sparkles",16)} 生成食养卡</button>
    </div>
  `,j().append(i),i.querySelector("[data-close]")?.addEventListener("click",()=>i.remove()),i.querySelector("#makeCard")?.addEventListener("click",()=>I()),i.querySelector("#askReport")?.addEventListener("click",()=>{i.remove(),H.goTab("chat"),setTimeout(()=>{const a=P("#chatInput");a&&(a.value=`帮我看下这周的数据：日均 ${t.avgKcal} kcal、记录 ${t.days} 天、蛋白日均 ${t.avgProtein}g、体重变化 ${t.weightDelta}kg，下一步该怎么调？`,a.focus())},220)})}export{J as openReport,Y as weekStat};
