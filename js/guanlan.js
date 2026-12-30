(()=>{
const $=id=>document.getElementById(id), en=()=>document.documentElement.lang==="en", L=lang481;
$("panel-mine").querySelector(".card").prepend($("palette"));

$("sky").append($("account"));
$("account").hidden=true;
$("fortune").prepend(Object.assign(document.createElement("div"),{id:"luck"}));
$("todayGlass").insertAdjacentHTML("beforeend",'<div id="blessing"></div>');
function home(){
 const d=new Date(),y=d.getFullYear(),m=d.getMonth()+1,n=d.getDate(),h=d.getHours(),l=Solar.fromYmdHms(y,m,n,h,0,0).getLunar();
 const phase=h<5?"夜阑":h<9?"晨光":h<12?"晴昼":h<17?"午后":h<20?"薄暮":"入夜";
 const stamp=l.getMonthInGanZhiExact()+"月 "+l.getDayInGanZhi()+"日";
 $("clockRow").innerHTML=L("<b>"+l.getYearInGanZhi()+"年 ﹀</b>"+y+"年"+m+"月"+n+"日 星期"+"日一二三四五六"[d.getDay()]+"<br>"+l.getMonthInChinese()+"月"+l.getDayInChinese()+" · "+phase,d.toLocaleDateString("en",{dateStyle:"full"}));
 $("sky").querySelector("h1").textContent=L("观澜阁 · 观天时 · 知人事","Guanlan Pavilion");
 /* 真数据：Day44.readDay 按今日干支与档案喜用神计分（无档案时按日干取喜用） */
 const chart=typeof computeUserChart==="function"?computeUserChart():null;
 const a=window.Day44?Day44.readDay(d,chart):null;
 const score=a?a.score:null;
 const grade=score==null?"":score>=75?"吉":score>=60?"平":"慎";
 const xy=chart&&chart.xy;
 const dir={木:"东",火:"南",土:"中",金:"西",水:"北"};
 const sub=a?(a.c?a.main:"日干"+a.s+TG_WX[a.s]+" · 填生辰后按喜用神"):"";
 $("luck").innerHTML='<em>'+(score==null?"--":score)+'</em>'+L("综合运势<span>"+grade+"</span>","Daily luck")+"<small>"+L(sub,"Today · "+l.getDayInGanZhi())+"</small>";
 $("blessing").innerHTML="<b>"+L("“ "+(a&&a.idea?a.idea:score>=75?"水到渠成，顺势而为。":score>=60?"稳住节奏，步步为营。":"放缓脚步，先守后攻。"),"Go with the flow.")+"</b><span>"+L("今日物候 · "+l.getTimeZhi()+"时 "+((h+23+h%2)%24)+"–"+((h+1+h%2)%24)+"点",phase==="晨光"?"Morning":"Today")+"</span>";
 const yi=a?a.yi.slice(0,3).join("　"):"",ji=a?a.ji.slice(0,3).join("　"):"";
 const lucky=xy?("<span>喜用神 "+xy.xiShen+"·"+xy.yongShen+"</span> <span>幸运色 "+(WX_LUCKY_COLOR[xy.yongShen]||"").split("、")[0]+"</span> <span>方位 "+dir[xy.yongShen]+"</span>"):"<span>填生辰后显示喜用神与幸运色</span>";
 $("fortune").querySelector(".adviceRows").innerHTML=L("<p><i>宜</i>"+(yi||"诸事不宜")+"</p><p><i>忌</i>"+(ji||"无")+"</p><p><i>幸运</i>"+lucky+"</p>","<p>Plan · Connect · Reflect</p><p>Avoid rushed decisions</p><p>Score "+(score==null?"--":score)+" · "+l.getDayInGanZhi()+"</p>");
 $("todayTitle").innerHTML=L("今日运势 <small>◇──</small>","Daily outlook")+"<span>"+L(y+"年"+m+"月"+n+"日 · "+stamp+"<br>日干"+l.getDayGan()+TG_WX[l.getDayGan()]+" · "+l.getWuHou(),d.toDateString())+"</span>";
}
const hidden=document.createElement("div");hidden.hidden=true;
hidden.append(...document.querySelectorAll(".stamp,.advice"));$("todayGlass").append(hidden);
home();new MutationObserver(home).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
/* 填/改档案后回到首页时重算真分 */
new MutationObserver(()=>{if($("panel-home").classList.contains("active"))home()}).observe($("panel-home"),{attributes:true,attributeFilter:["class"]});
window.refreshHomeLuck=home;
})();

// The headline and the three short readings retain the four original Zi Wei axes in the report.
window.decoratePair = (view, b, z) => {
  const cards = view.querySelector(".hp-charts"),
    plot = view.querySelector(".comparison"),
    ring = plot.firstElementChild;
  const people = b.people;
  const paper = document.body.dataset.theme === "parchment";
  cards.querySelectorAll(".box26").forEach((card, i) => {
    const p = people[i],
      c = p.core,
      day = c.dayPillar,
      year = c.yearPillar;
    const sex =
      p.gender === "male" ? "乾造 · 男方" : p.gender === "female" ? "坤造 · 女方" : i ? "第二人" : "第一人";
    const sol = Solar.fromYmd(...p.date.split("-").map(Number));
    const title = card.querySelector("b");
    title.textContent = sex;
    title.insertAdjacentHTML(
      "afterend",
      "<strong></strong><div>" +
        p.date +
        "　" +
        year.gan +
        year.zhi +
        '年</div><span class="animal">属' +
        SHENG_XIAO[DI_ZHI.indexOf(year.zhi)] +
        " · " +
        sol.getXingZuo() +
        "座</span>",
    );
    if (paper) {
      const date = card.querySelector("strong+div"),
        time = card.querySelector("small");
      date.textContent = p.date.slice(0, 4) + "年　" + year.gan + year.zhi + "年";
      time.title = time.textContent;
      time.textContent =
        p.date.slice(5).replace("-", "月") +
        "日　" +
        time.title.replace("钟表时间 ", "").replace("真太阳时 ", "真时");
      date.after(time);
      title.insertAdjacentHTML(
        "beforeend",
        '<button type="button" class="hp-edit" aria-label="修改资料">✎</button>',
      );
      title.querySelector("button").onclick = () => document.querySelector("#panel-hepan .editChart").click();
    }
    card.querySelector("strong").textContent = p.name || ["第一人", "第二人"][i];
    card.insertAdjacentHTML(
      "beforeend",
      "<div>日主 " + day.gan + TG_WX[day.gan] + " · " + detectGeju(day, c.monthPillar, c.xy).name + "</div>",
    );
  });
  cards.firstElementChild.after(ring);
  ring.querySelector("small").textContent = "缘分评分";
  ring.lastElementChild.textContent =
    z.score >= 90 ? "天作之合" : z.score >= 75 ? "相映成趣" : z.score >= 60 ? "求同存异" : "多听多问";
  ring.insertAdjacentHTML("beforeend", "<span>紫微合参</span>");
  ring.querySelector("strong").insertAdjacentHTML("afterend", '<i aria-hidden="true">♥</i>');
  const radar = plot.firstElementChild;
  const count = b.use.person1CoveredByPerson2Count + b.use.person2CoveredByPerson1Count;
  const total = people.reduce((s, p) => s + 2 * Object.keys(p.pillars).length, 0);
  const a = people.map((p) => p.pillars.day.stemElement);
  const relation =
    a[0] === a[1] ? "同气" : wxSheng(a[0]) === a[1] || wxSheng(a[1]) === a[0] ? "相生" : "相克";
  radar.insertAdjacentHTML("afterbegin", "<h3>五行互补</h3>");
  radar.insertAdjacentHTML(
    "beforeend",
    "<aside>互补指数<b>" +
      Math.round((count / total) * 100) +
      "%</b>喜用覆盖<br>" +
      count +
      "/" +
      total +
      '<progress max="' +
      total +
      '" value="' +
      count +
      '"></progress></aside><small>日主 ' +
      a.join(" · ") +
      " " +
      relation +
      "</small>",
  );
  const icons = [
    "M12 20C9 17 2 13 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 2-1 4-3 6M5 16l7-7c4-4 9 1 5 5l-5 5M9 16l3-3 7 7 3-3",
    "M1 19Q6 15 10 5l5 9 3-5 5 10M4 19l6-11-2 8m2-6 2 6m-1 3 4-5 4 5M17 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0",
    "M11 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M20 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M1 19q0-6 6.5-6T14 20M13 14q9-4 10 5",
  ];
  const readings = ["性格契合度", "互补性", "长期发展"];
  plot.insertAdjacentHTML(
    "beforeend",
    "<div><h3>合盘解读</h3>" +
      readings
        .map(
          (x, i) =>
            '<section><svg aria-hidden="true" viewBox="0 0 24 24"><path d="' +
            icons[i] +
            '"/></svg><b>' +
            x +
            "</b><em>" +
            z.scores[i] +
            "</em><small>" +
            ["命宫星性 · 了解彼此", "双向映照 · 交换视角", "双宫联参 · 共同规划"][i] +
            '</small><progress max="100" value="' +
            z.scores[i] +
            '"></progress></section>',
        )
        .join("") +
      "</div>",
  );
  plot.insertAdjacentHTML(
    "afterend",
    '<section class="tips"><h3>相处建议</h3><div>' +
      ["多沟通 少猜忌", "共同成长", "珍惜缘分"]
        .map(
          (x, i) =>
            '<article><img alt="" src="assets/advice' +
            i +
            '.webp"><b>' +
            x +
            "</b><small>" +
            [
              "坦诚表达内心所想，倾听彼此的声音。",
              "一起设定目标，在岁月里相互成就。",
              "小事多包容，大事共商量。",
            ][i] +
            "</small></article>",
        )
        .join("") +
      '</div><footer><img src="assets/' + (paper ? "hepan2/banner.webp" : "vow.webp") + '" alt="愿得一人心，白首不相离"><div>合盘仅供参考，<br>缘分贵在珍惜与经营。<button type="button">生成完整报告 〉</button></div></footer></section>',
  );
  if (paper) {
    for (const line of view.querySelectorAll(".tips article small")) {
      line.innerHTML = line.innerHTML.replace("，", "，<br>");
    }
    view.insertAdjacentHTML(
      "afterbegin",
      '<div class="hp-tools"><button type="button" aria-label="分享海报"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 16V2m-5 5 5-5 5 5M5 12H3v9h18v-9h-2"/></svg></button><button type="button" aria-label="更多操作">•••</button></div>',
    );
    const tools = view.querySelector(".hp-tools");
    tools.firstChild.onclick = () => document.querySelector("#syn26 .p30-btn")?.click();
    tools.lastChild.onclick = () => view.querySelector(".pair-export").scrollIntoView({ block: "center" });
    radar.querySelector("h3").insertAdjacentHTML("beforeend", '<button type="button">查看详情 〉</button>');
    view.querySelector(".tips h3").insertAdjacentHTML("beforeend", '<button type="button">更多 〉</button>');
    for (const btn of view.querySelectorAll("h3 button"))
      btn.onclick = () => view.querySelector(".tips footer button").click();
    const legend = radar.querySelector(".legend");
    const labels = people.map((p) =>
      Array.from(p.name || "")
        .slice(0, 4)
        .join(""),
    );
    const distinct = labels[0] !== labels[1];
    legend.firstChild.textContent = (distinct && labels[0]) || "第一人";
    legend.lastChild.textContent = (distinct && labels[1]) || "第二人";
  }
  view.querySelector(".tips footer button").onclick = () => {
    view.querySelectorAll(".hp-report details").forEach((d) => (d.open = true));
    view.querySelector(".hp-report").scrollIntoView({ behavior: "smooth" });
  };
};



(()=>{
const $=id=>document.getElementById(id),L=lang481;
window.guanlanPayment=Object.freeze({channel:null,price:null,verifyUrl:null});
document.body.insertAdjacentHTML("beforeend",'<dialog id="deepPanel"></dialog>');
const panel=$("deepPanel");
let context="",history="",task;
window.openDepth=source=>{
 const key=_getActiveTabName(),cfg=EXPORT_MAP[key],root=$(cfg?.id)||$("panel-"+key);
 const row=root.querySelector(".copy27");
 const text=source||row?.getReadingPrompt?.()||(hasResult(cfg)?root.innerText:"");
 const a=Day44.readDay(new Date(),computeUserChart());
 const fallback=L("今日节奏 · ","Today · ")+a.idea;
 const plain=key==="bazi"&&text?$("plainText")?.textContent:key==="hepan"&&text?root.querySelector(".tips")?.innerText:key==="huangli"?$("cal-day-detail").innerText:null;
 const local=plain||text.split(/【关键结论】|【解读请求】/)[1]?.trim()||text.slice(0,420)||fallback;
 const prompt=text||L("请从民俗文化角度解读下列内容并给出可行建议。","Suggest practical steps for this cultural reading.")+"\n"+fallback;
 if(context!==prompt){context=prompt;history=""}
 panel.innerHTML='<button class="close" aria-label="Close">×</button><h2>'+L("AI 深度解读","AI reading")+'</h2><h3>'+L("本地基础解读","Local reading")+'</h3><p></p><label>'+L("发送前预览 · 仅下方文字","Preview · Only the text below")+'<textarea rows="6"></textarea></label><div><button id="copyDeep">'+L("复制提示词","Copy prompt")+'</button><button id="setDeep">'+L("自备 Key 设置","API key settings")+'</button></div><output></output><button class="send"></button><details><summary>'+L("付费解锁","Paid access")+'</summary>'+L("暂未开放 · 暂无已购记录","Unavailable · No purchases")+'</details>';
 panel.querySelector("p").textContent=local;
 const area=panel.querySelector("textarea"),send=panel.querySelector(".send"),out=panel.querySelector("output");
 area.value=history||prompt;
 function ready(){const c=_aiDefaults();send.textContent=L("确认发送","Confirm send")+(ready481(c)?" · "+new URL(c.baseUrl).hostname:"");send.disabled=false}
 ready();
 panel.querySelector(".close").onclick=()=>panel.close();
 $("setDeep").onclick=()=>{panel.close();openAISettings()};
 $("copyDeep").onclick=async()=>{try{await navigator.clipboard.writeText(area.value);out.textContent=L("已复制","Copied")}catch{area.select();out.textContent=L("请手动复制已选文字","Copy selected text")}};
 send.onclick=async()=>{
 const c=_aiDefaults(),input=area.value.trim();
 if(!ready481(c)||!input){out.textContent=L("请先设置 Key 并检查预览文字。","Check your key and preview.");return}
 const controller=task=new AbortController(),timer=setTimeout(()=>controller.abort(),45000);
 send.disabled=true;out.textContent=L("正在解读…","Reading…");
 try{
 const res=await openAICompletion(c,"",input,controller.signal);
 if(!res.ok)throw Error();
 const answer=(await res.json()).choices[0].message.content;
 if(!answer||controller!==task)throw Error();
 out.textContent=answer;
 area.value=history=input+"\n\n"+answer+"\n\n"+L("追问：","Follow-up: ");
 area.scrollTop=area.scrollHeight
 }catch{out.textContent=L("未取得解读，请检查连接或设置后重试。","Check connection and settings.")}
 finally{clearTimeout(timer);ready()}
 };
 panel.showModal();
};
panel.onclose=()=>{task?.abort();task=null};
})();


(()=>{
 const $=id=>document.getElementById(id),L=lang481;
 const terms={
 正财:"稳定积累和日常资源管理。",偏财:"灵活使用资源和把握机会，不代表必然获利。",比肩:"同类力量，常用来观察独立与合作。",劫财:"同伴间的竞争与分享。",正官:"面对秩序、责任和规则的方式。",七杀:"面对压力、挑战时的行动力。",正印:"吸收知识、获得支持的方式。",偏印:"独立思考与非传统学习。",食神:"从容表达、创造和享受生活。",伤官:"表达主张、发现问题和改进。",日主:"日柱天干，用来比较其他干支。",藏干:"地支中所含的天干。",纳音:"六十干支的传统五行配属。",空亡:"十天干配十二地支，每旬轮空的两个地支。",地势:"日干在各柱地支所处的十二长生阶段。",自坐:"本柱天干在本柱地支的十二长生阶段。",十神:"以日干为中心，按五行和阴阳比较其余天干。",格局:"从月令与透出的天干归纳的结构。",喜用神:"传统分析中用来平衡五行的元素。",调候:"按季节寒暖燥湿讨论平衡。",神煞:"由干支组合取出的传统象征，不能单独断吉凶。",大运:"按起运时间划分的十年阶段。",流年:"逐年的干支与原局、大运一起参看。",刑冲合害:"干支间的牵制、冲突与组合关系。"};
 const mode=$("depth");
 mode.insertAdjacentHTML("afterend",'<section id="plainText"></section><section id="pillarData"></section>');
 if(localStorage.getItem("gl-mode")==="pro")mode.lastElementChild.click();
 const traits={
 木:["重成长，愿意尝试","擅长规划和带人","容易同时开太多头","每周只定一个主要目标","教育、设计与内容策划"],
 火:["主动，表达直接","擅长带动气氛","急于得到回应","重要决定留一晚再答复","传播、演讲与活动运营"],
 土:["稳健，重承诺","做事有耐心","容易替别人承担太多","先确认职责再答应","项目管理、供应链与行政"],
 金:["细致，有原则","擅长辨别差异","容易在细节上反复","提前约定完成标准","工程、质检与工艺设计"],
 水:["敏锐，善于观察","能从变化中找到线索","考虑太久才行动","先做小范围试验再调整","研究、物流与咨询"]};
 function pillars(){
 const c=BAZI_STATE;if(!c||!c.basePillars)return;
 if(document.documentElement.lang==="en"){
 const day=c.dayPillar.gan;
 $("plainText").textContent="Day element · "+topicTerms.word(TG_WX[day])+". "+c.liunian.slice(0,3).map(y=>y.year+" · "+(y.score>=75?"Explore a new opportunity.":y.score>=55?"Maintain a steady pace.":"Leave space for changes.")).join(" ");
 $("pillarData").innerHTML="<table>"+["Hidden stems","Na Yin","Void"].map((v,i)=>"<tr><th>"+v+"</th>"+c.basePillars.map(p=>"<td>"+[DZ_CG[p.zhi].map(x=>topicTerms.word(x)).join(" "),topicTerms.word(LunarUtil.NAYIN[p.gan+p.zhi].slice(-1)),LunarUtil.getXunKong(p.gan+p.zhi).split("").map(x=>topicTerms.word(x)).join(" ")][i]+"</td>").join("")+"</tr>").join("")+"</table>";
 return;
 }
 const day=c.dayPillar.gan,u=LunarUtil;
 const stage=(g,z)=>u.CHANG_SHENG[(12+u.CHANG_SHENG_OFFSET[g]+(TIAN_GAN.indexOf(g)%2?-1:1)*DI_ZHI.indexOf(z))%12];
 const term=v=>terms[v]?'<button type="button" data-term="'+v+'">'+v+'</button>':v;
 const table=[["十神",p=>p.gan===day&&p===c.dayPillar?"日主":getShiShen(day,p.gan)],["藏干",p=>DZ_CG[p.zhi].map(x=>x+" "+term(getShiShen(day,x))).join("<br>")],["纳音",p=>u.NAYIN[p.gan+p.zhi]],["地势",p=>stage(day,p.zhi)],["自坐",p=>stage(p.gan,p.zhi)],["空亡",p=>u.getXunKong(p.gan+p.zhi)]];
 $("pillarData").innerHTML='<table><tr><th></th>'+["年","月","日","时"].slice(0,c.basePillars.length).map(x=>"<th>"+x+"柱</th>").join("")+"</tr>"+table.map(([k,get])=>"<tr><th>"+term(k)+"</th>"+c.basePillars.map(p=>"<td>"+term(get(p))+"</td>").join("")+"</tr>").join("")+'</table><details><summary>术语白话</summary>'+Object.keys(terms).map(term).join(" ")+"</details>";
 const list=traits[TG_WX[day]];
 $("plainText").innerHTML='<h3>性格关键词 · '+list[0]+'</h3>'+list.slice(1).map((v,i)=>"<p><b>"+["优势","课题","建议","行业方向"][i]+"</b>"+v+"</p>").join("")+"<h3>未来三年</h3>"+c.liunian.slice(0,3).map(y=>"<p><b>"+y.year+"</b>"+(y.score>=75?"适合主动争取机会，先从熟悉的事开始。":y.score>=55?"稳住节奏，给学习和合作留出时间。":"减少并行任务，给变化预留余地。")+"</p>").join("")+"<small>按日主五行与流年指数概括，供自我观察。</small>";
 }
 new MutationObserver(pillars).observe($("bazi-pillars"),{childList:true}); new MutationObserver(pillars).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
 $("bazi-result").addEventListener("click",e=>{let k=e.target.dataset.term||e.target.textContent.trim();if(Object.hasOwn(terms,k))openInfoModal(k,terms[k])});
 const shades={
 金:["香槟金","银白","古铜","#d4b479","#e0ded7","#916736","缎面"],
 木:["松绿","竹青","黛绿","#376656","#88a58b","#28473f","真丝"],
 水:["深海蓝","靛蓝","月白蓝","#234d69","#42567e","#bed3dd","丝绒"],
 火:["勃艮第红","朱砂","胭脂","#783340","#b35a47","#a05562","羊绒"],
 土:["燕麦驼","赭石","米白","#c2a580","#986347","#eee4cf","麂皮"]};
 window.wardrobe=(w,calendar=false)=>{
 const chart=computeUserChart(),x=chart?.xy;
 const day=[wxShengWo(w),w,wxSheng(w)],main=day.find(v=>x&&[x.yongShen,x.xiShen].includes(v))||x?.yongShen||day[0];
 const avoid=x?.jiShen||wxKeWo(w),s=shades[main];
 const pair=day.find(v=>v!==main&&v!==avoid)||wxSheng(main);
 if(document.documentElement.lang==="en"){
   const labels=["Champagne","Silver","Bronze","Pine","Bamboo","Dark jade","Ocean","Indigo","Moon blue","Burgundy","Vermilion","Rouge","Oat","Ochre","Ivory"];
   const names=["Metal","Wood","Water","Fire","Earth"];
   const index=k=>Object.keys(shades).indexOf(k);
   return '<div class="gl-panel silks"><div class="wash" style="--wash:'+s[3]+'"><b>'+labels[index(main)*3]+'</b></div><p>Daily element · '+names[index(w)]+'. Pair with '+labels[index(pair)*3]+'.</p>'+Object.values(shades).map((v,j)=>'<div class="tones"><b>'+names[j]+'</b>'+v.slice(3,6).map((c,i)=>'<span><i style="background:'+c+'"></i>'+labels[3*j+i]+'</span>').join("")+'</div>').join("")+'</div>';
 }
 const guide=calendar?'<summary><span class="wearArt" role="img" aria-label="五行色彩：木青绿、火朱红、土米黄、金香槟金、水黛蓝"></span>· 日干属'+w+'，宜穿'+s[0]+'、'+shades[pair][0]+'，少用'+avoid+'色。  〉</summary>':'';
 return (calendar?'<details class="wearGuide">'+guide:'')+'<div class="gl-panel silks">'+'<div class="wash" style="--wash:'+s[3]+'"><b>'+s[0]+'</b></div><p>日干属'+w+(x?" · 喜"+x.xiShen+"用"+x.yongShen:" · 按生我五行取色")+'，以'+s[0]+'为主，少用'+avoid+'色。</p><p>用'+s[6]+'搭配 <i style="background:'+shades[pair][3]+'"></i>'+shades[pair][0]+'配饰。</p>'+Object.entries(shades).map(([k,v])=>'<div class="tones"><b>'+k+'</b>'+v.slice(0,3).map((name,i)=>'<span><i style="background:'+v[i+3]+'"></i>'+name+'</span>').join("")+'</div>').join("")+'</div>'+(calendar?'</details>':'');
 };
 const el=$("huangli-clothing");
 function dress(){if(el.dataset.stem&&!el.querySelector(".silks"))el.innerHTML=wardrobe(el.dataset.stem,true)}
 new MutationObserver(dress).observe(el,{childList:true});dress();new MutationObserver(()=>{if(el.dataset.stem)el.innerHTML=wardrobe(el.dataset.stem,true)}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 const cal=$("cal-grid");
 cal.insertAdjacentHTML("afterend",'<div id="chooseDay"><select aria-label="择日助手"><option value="" data-en38="Date filter · All">择日助手 · 全部</option>'+["嫁娶","移徙","开市","出行","修造","会亲友"].map((x,i)=>'<option value="'+x+'" data-en38="'+["Marriage","Moving","Opening","Travel","Building","Friends"][i]+'">'+x+"</option>").join("")+'</select><button class="action27" onclick="openDailyFortuneSlip()">今日灵签</button></div>');
 const filter=$("chooseDay").firstChild;
 function mark(){for(let cell of cal.children){let args=cell.getAttribute("onclick")?.match(/\d+/g);if(!args)continue;
 let lunar=Solar.fromYmd(...args.map(Number)).getLunar();
 cell.dataset.fit=filter.value?(lunar.getDayYi().includes(filter.value)?"yes":lunar.getDayJi().includes(filter.value)?"no":"other"):""}}
 filter.onchange=mark;new MutationObserver(mark).observe(cal,{childList:true});
 $("panel-mine").querySelector(".card").insertAdjacentHTML("beforeend",'<div class="mineTools"><button class="action27" onclick="openMingpanNamecard()">命盘名片</button><button class="action27" onclick="openFortuneCheckin()">运势打卡</button><button class="action27" onclick="openDepth()" data-en38="Reports · No purchases">深度报告 · 暂无已购记录</button></div>');
})();

// Keep the day detail, monthly grid and traditional calendar on the same selected date.
(()=>{
 const $=id=>document.getElementById(id),cal=$("cal-day-detail"),L=lang481;
 const head=cal.parentElement.querySelector(".cal-head");
 $("cal-grid").after(cal);
 const hero=document.createElement("div");
 hero.id="calHero";
 head.before(hero);

 head.before(Object.assign(document.createElement("div"),{id:"almanacDate"}));
 function update(){
 const {y,m,d}=CAL_SEL,l=Solar.fromYmd(y,m,d).getLunar();
 const lunar=Solar.fromYmdHms(y,m,d,12,0,0).getLunar();
 const year=lunar.getYearInGanZhiExact(),month=lunar.getMonthInGanZhiExact(),day=lunar.getDayInGanZhi();
 const lm=(lunar.getMonth()<0?"闰":"")+lunar.getMonthInChinese()+"月",ld=lunar.getDayInChinese();
 const term=lunar.getJieQi()||lunar.getPrevJieQi().getName();
 const facts=[["干支",year+"年"],["生肖","属"+lunar.getYearShengXiaoExact()],["冲煞","冲"+lunar.getDayChongShengXiao()+" 煞"+lunar.getDaySha()],["值神",lunar.getDayTianShen()],["星宿",lunar.getXiu()+"宿"]];
 hero.innerHTML=`<div class="calScene">
 <div class="solarInfo">${y}年 <b>${m}月${d}日</b><em>星期${"日一二三四五六"[lunar.getWeek()]}</em>
 <div>${year}年　${month}月　${day}日</div>农历${lm+ld}<br>节气 · ${term} · ${lunar.getWuHou()}</div>
 <div class="lunarInfo"><strong>${ld}</strong><span>农历${lm} <i>${year}年</i></span></div></div>
 <div class="calFacts">${facts.map(([label,value])=>`<div>${label}<b>${value}</b></div>`).join("")}</div>`;
 cal.querySelectorAll(".dd-items").forEach((box,i)=>{
 const items=(i?lunar.getDayJi():lunar.getDayYi()).slice(0,6);
 const rows=document.createElement("div");
 rows.className="calRows";
 // Put the first six entries in at most four rows, preserving their order.
 const pairs=Math.max(0,items.length-4);
 for(let j=0;j<items.length;){
   const count=j<2*pairs?2:1;
   const row=document.createElement("div");
   row.textContent=items.slice(j,j+count).join("　");
   rows.append(row);
   j+=count;
 }
 box.after(rows);
 });
 $("almanacDate").innerHTML="<div><small>"+y+"</small><strong>"+L(m+"月"+d+"日",new Date(y,m-1,d).toLocaleDateString("en",{month:"long",day:"numeric"}))+"</strong></div><span>"+L((l.getJieQi()||l.getPrevJieQi().getName())+" · "+l.getWuHou(),"Solar calendar")+"</span>";
 }
 new MutationObserver(update).observe(cal,{childList:true});
 if(cal.children.length)update();
 const icons=["star","calendar","compass","scroll"];
 document.querySelectorAll(".cal-tool .ct-ic").forEach((x,i)=>x.innerHTML='<svg viewBox="0 0 24 24"><use href="#v-'+icons[i]+'"/></svg>');
 $("panel-mine").querySelector(".mineTools").insertAdjacentHTML("beforeend",'<button id="mineLang" class="action27" onclick="document.getElementById(\'lang36\').click()" data-en38="Language · Chinese">English / 中文</button>');
 const sky=$("sky");
 sky.insertAdjacentHTML("afterbegin",'<i class="birds"></i>');
 $("hp26").insertAdjacentHTML("afterbegin",'<p id="emptyPair" data-en38="Enter both birth dates and times to compare your charts.">请填写两人的出生日期与时间，查看双人合盘。</p>');
const form = $("hp26");
const slots = document.createElement("div");
slots.className = "hp-slots";
const refresh = () =>
  [...slots.children].forEach((btn, i) => {
    const key = i ? "b" : "a",
      fields = form.elements;
    const ready = fields[key + "date"].value && fields[key + "time"].value;
    btn.textContent =
      (fields[key + "name"].value || ["第一人", "第二人"][i]) + " · " + (ready ? "已填写" : "待填写");
  });
form.querySelectorAll(".people26>.box26").forEach((card, i) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.onclick = () => card.scrollIntoView({ block: "center" });
  slots.append(btn);
});
$("emptyPair").after(slots);
form.addEventListener("input", refresh);
form.addEventListener("change", refresh);
refresh();
 $("num24").noValidate=true;
})();
