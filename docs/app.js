
const $=s=>document.querySelector(s)
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const paths={
 sprout:'M12 21v-7C12 6 17 3 22 3c0 7-4 11-10 11Zm0 2C12 9 8 7 2 7c0 6 4 9 10 9Z',
 dashboard:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 book:'M5 4h14v16H5a2 2 0 01-2-2V6a2 2 0 012-2M3 17q0-2 2-2h14M8 8h6',
 chart:'M4 19v-6M10 19V5M16 19V9M22 19V3',
 down:'m6 9 6 6 6-6',left:'m15 6-6 6 6 6',right:'m9 6 6 6-6 6',
 plus:'M12 5v14M5 12h14',close:'M6 6l12 12M6 18 18 6',arrow:'M4 12h16m-6-6 6 6-6 6',
 people:'M15 21v-2a6 5 0 00-12 0v2M13 7a4 4 0 11-8 0 4 4 0 018 0M17 4q6 3 0 7M18 15q4 1 4 6',
 check:'m5 12 5 5L20 6',cal:'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4',
 time:'M21 12a9 9 0 11-18 0 9 9 0 0118 0M12 7v5l3 2',
 pulse:'M2 12h5l3-9 4 18 3-9h5',target:'M22 12a10 10 0 11-20 0 10 10 0 0120 0M17 12a5 5 0 11-10 0 5 5 0 0110 0M12 12h.1',
 search:'M17 10a7 7 0 11-14 0 7 7 0 0114 0M15 15l6 6',
 download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
 pie:'M10 3a9 9 0 1011 11H10zM14 2v8h8q-1-7-8-8',
 edit:'m4 15 12-12 5 5-12 12-6 1zM13 6l5 5',
 sun:'M12 8a4 4 0 100 8 4 4 0 000-8M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41',
 moon:'M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z'
}
const icon=(s,size=18)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${s=='check'?3:1.9}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[s]}"/></svg>`
const avatars=[
`<path fill="#29252a" d="M3 17V4h3v2h2v2h6V6h2V4h3v13h-2v2H5v-2z"/><path fill="#ffb6a6" d="M4 6h1v1h1v1H4zm12 1h1V6h1v2h-2z"/><path fill="#fff0c7" d="M6 11h2v3H6zm8 0h2v3h-2zM9 16h4v1H9z"/><path fill="#ff9184" d="M10 14h2v1h-2zM4 14h2v1H4zm12 0h2v1h-2z"/>`,
`<path fill="#2c3026" d="M2 17V9h2V5h2V4h3v2h4V4h3v1h2v4h2v8h-2v2H4v-2z"/><path fill="#80c767" d="M3 16v-6h2V6h3v2h6V6h3v4h2v6h-2v2H5v-2z"/><path fill="#ecffc6" d="M5 15h12v2H5z"/><path fill="#23262b" d="M6 7h2v3H6zm8 0h2v3h-2zM8 12h1v1h4v-1h1v2H8z"/><path fill="#fc9493" d="M4 12h3v1H4zm11 0h3v1h-3z"/>`,
`<path fill="#342833" d="M2 16V5h2V4h3v2h2v1h4V6h2V4h3v1h2v11h-2v2h-2v1H6v-1H4v-2z"/><path fill="#ff9247" d="M3 14V6h3v2h10V6h3v8h-2v2H5v-2z"/><path fill="#fff2d1" d="M3 11h2v2h3v2h6v-2h3v-2h2v4h-2v2h-2v1H7v-1H5v-2H3z"/><path fill="#352939" d="M6 10h2v3H6zm8 0h2v3h-2zM9 14h4v2H9z"/>`]
const avatar=(i,n=36)=>`<svg aria-hidden="true" width="${n}" height="${n}" class="av a${i%3}" viewBox="0 0 22 22" shape-rendering="crispEdges">${avatars[i%3]}</svg>`
const flame=`<svg viewBox="0 0 16 20" width="22" height="26" aria-hidden="true"><path fill="#322a1c" d="M6 0h3v2h2v3h2v4h2v7h-2v2h-2v2H5v-2H3v-2H1V9h2V6h2v2h1z"/><path fill="#ff7136" d="M7 2h1v2h2v3h2v4h2v4h-2v2H4v-2H2v-5h2V8h1v3h2z"/><path fill="#ffd956" d="M7 10h2v3h2v4H9v1H7v-1H5v-3h2z"/></svg>`
const labels=['团队概览','刷题记录','数据统计'],levels={easy:'简单',medium:'中等',hard:'困难'}
const todayHK=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Hong_Kong'}).format(new Date())
const offset=(day,n)=>new Date(Date.parse(day)+86400000*n).toISOString().slice(0,10)
const dateText=d=>d.slice(5).replace('-','/')
const weekday=d=>'日一二三四五六'[new Date(d).getUTCDay()]
const monthDay=d=>`${+d.slice(5,7)}月${+d.slice(8,10)}日`
const title=(s,i)=>`<h2>${icon(i,21)}${s}</h2>`
let today=todayHK(),names=[],me=0,snapshot
let page=0,period=0,sample=false,records=[],filterMember='',filterLevel='',query='',statsMember='',problemTag='',busy=false,authReady=false
let heatMember=null,rankMetric='week'
const modal=$('dialog')
modal.addEventListener('cancel',event=>{event.preventDefault();dismissDialog()})
let timer
function notify(msg){
 $('#toast').textContent=msg
 $('#toast').classList.add('visible')
 clearTimeout(timer)
 timer=setTimeout(()=>$('#toast').classList.remove('visible'),3200)
}
const problems=[
 [1,'两数之和','easy','数组,哈希表'],[3,'无重复字符的最长子串','medium','滑动窗口'],[206,'反转链表','easy','链表'],
 [15,'三数之和','medium','双指针'],[42,'接雨水','hard','单调栈'],[20,'有效的括号','easy','栈'],[53,'最大子数组和','medium','动态规划'],
 [70,'爬楼梯','easy','动态规划'],[146,'LRU 缓存','medium','哈希表'],[21,'合并两个有序链表','easy','链表'],
 [76,'最小覆盖子串','hard','滑动窗口'],[102,'二叉树的层序遍历','medium','二叉树'],[121,'买卖股票的最佳时机','easy','数组'],
 [200,'岛屿数量','medium','深度优先搜索'],[56,'合并区间','medium','排序'],[4,'寻找两个正序数组的中位数','hard','二分查找'],
 [49,'字母异位词分组','medium','哈希表'],[94,'二叉树的中序遍历','easy','二叉树'],[11,'盛最多水的容器','medium','双指针'],
 [5,'最长回文子串','medium','字符串'],[141,'环形链表','easy','链表'],[33,'搜索旋转排序数组','medium','二分查找']]
function demo(){
 const data=[]
 for(let age=0;age<20;age++){
  for(let m of [0,1,2]){
   if([[7,13,18],[2,5,9,15],[0,3,8,12,14]][m].includes(age))continue
   const i=data.length, [number,title,difficulty,tags]=problems[i%problems.length]
   data.push({id:-1-i,member:m,day:offset(today,-age),number,title,difficulty,tags,minutes:[12,28,16,34,45,18,26][i%7],note:'这是一条示例记录。实际打卡时可以在这里写下你的思路和复杂度分析。'})
  }
 }
 return data
}

function apply(data){
 snapshot=data
 names=sample?['Pixel','Mochi','Nova']:data.members
 me=sample?0:data.identity
 records=sample?demo():data.rows.filter(r=>r.day>=startDay&&r.day<=today)
 refreshGarden(data)
}
function reset(){filterMember=filterLevel=query=statsMember=problemTag='';period=0}
function toggleExample(){
 sample=!sample
 heatMember=null
 reset()
 render()
}
function challengeDay(){
 return Math.floor((Date.parse(today)-Date.parse(startDay))/86400000)+1
}
function render(){
 if(!snapshot)return
 apply(snapshot)
 $('nav').innerHTML=labels.map((n,i)=>`<button class="${page===i?'active':''}" data-page="${i}">${icon(['dashboard','book','chart'][i])}${n}</button>`).join('')
 $('#sample').textContent=sample?'退出示例':'查看示例'
 $('#sample').setAttribute('aria-pressed',String(sample))
 const anonymous=guest||me<0
 const pending=online&&!authReady
 $('#user').disabled=pending
 $('#user').innerHTML=pending?'<span class="sk sk-user"></span>':anonymous?'GitHub 登录':avatar(me,36)
 $('#user').setAttribute('aria-label',pending?'正在同步账号':anonymous?'GitHub 登录':online?'我的账号':'本机存储')
 $('#team').innerHTML=icon('people',21)
 const hour=(new Date().getUTCHours()+8)%24
 const greeting=hour<6?'夜深了':hour<12?'早上好':hour<14?'中午好':hour<18?'下午好':'晚上好'
 const done=new Set(records.filter(r=>r.day===today).map(r=>r.member)).size
 const person=sample||online?names[me]:null
 const heading=page?labels[page]:`${greeting}，${esc(person||'刷题人')}<i class="rays"></i>`
 const dateLabel=`${today.slice(0,4)} 年 ${+today.slice(5,7)} 月 ${+today.slice(-2)} 日　星期${weekday(today)}`
 const count=online||sample?`今日已打卡 <b>${done} / ${names.length}</b> 人`:(done?'今日已打卡':'今日待打卡')
 const sub=page===1?`共记录 ${records.length} 次解题`:page===2?'刷题节奏与难度分布':`${dateLabel}<span class="sep"></span>${count}`
 const banner=sample?'<aside class="example">示例看板 · 仅供查看，退出后回到自己的记录</aside>':online?'':'<aside>本机模式 · 打卡记录仅保存在当前浏览器</aside>'
 const action=sample?'<button class="primary" data-return>退出示例</button>':`<button class="primary" data-add="" ${pending?'disabled':''}>${icon('plus',21)}打卡</button>`
 $('#main').innerHTML=`${banner}<div class="heading"><div><h1>${heading}</h1><div class="sub">${sub}</div></div>${action}</div>`+
 (page===0?overview():page===1?historyView():stats())
 scrollHeatmap()
}
function scrollHeatmap(){
 const sc=$('.hm-scroll')
 if(sc)sc.scrollLeft=sc.scrollWidth
}
function renderHeatmap(){
 $('.heat').outerHTML=heatmap()
 scrollHeatmap()
 const control=$('#heat-by')||$('[data-scope="team"]')
 control.focus({preventScroll:true})
}
function renderShell(){
 $('nav').innerHTML=labels.map((n,i)=>`<button class="${page===i?'active':''}" data-page="${i}">${icon(['dashboard','book','chart'][i])}${n}</button>`).join('')
 $('#sample').textContent='查看示例'
 $('#sample').setAttribute('aria-pressed','false')
 $('#user').innerHTML='<span class="sk sk-user"></span>'
 $('#user').setAttribute('aria-label','正在加载账号')
 $('#team').innerHTML=icon('people',21)
 const hour=(new Date().getUTCHours()+8)%24
 const greeting=hour<6?'夜深了':hour<12?'早上好':hour<14?'中午好':hour<18?'下午好':'晚上好'
 const dateLabel=`${today.slice(0,4)} 年 ${+today.slice(5,7)} 月 ${+today.slice(-2)} 日　星期${weekday(today)}`
 const feedRow='<div class="sk-feedrow"><span class="sk sk-av"></span><span class="sk sk-bar"></span><span class="sk sk-pill-sm"></span><span class="sk sk-short"></span></div>'
 const legendRow='<div class="sk-legendrow"><span class="sk sk-dot"></span><span class="sk sk-bar"></span><span class="sk sk-short"></span></div>'
 $('#main').innerHTML=`${online?'':'<aside>本机模式 · 打卡记录仅保存在当前浏览器</aside>'}
 <div class="heading"><div><h1>${greeting}，刷题人<i class="rays"></i></h1><div class="sub">${dateLabel}<span class="sep"></span>正在加载打卡数据…</div></div><button class="primary" disabled>${icon('plus',21)}打卡</button></div>
 <div class="grid" aria-busy="true" aria-label="正在加载">
  <section class="card week"><div class="cardhead"><h2>${icon('cal',21)}打卡日历 <small>第 ${challengeDay()} 天</small></h2><span class="sk sk-pill"></span></div>
   <div class="sk-rows">${Array.from({length:3},()=>`<div class="sk-row"><span class="sk-person"><span class="sk sk-av"></span><span class="sk sk-name"></span></span>${'<span class="sk sk-box"></span>'.repeat(7)}</div>`).join('')}</div>
  </section>
  <section class="card sk-camp"><h2>花园</h2><span class="sk sk-garden"></span><span class="sk sk-line"></span></section>
  <section class="card heat"><h2>刷题贡献热力图</h2><span class="sk sk-year"></span></section>
  <section class="card"><h2>小组排行榜</h2><div class="sk-list">${feedRow.repeat(3)}</div></section>
  <section class="card feed"><div class="cardhead"><h2>${icon('pulse',21)}最近动态</h2><span class="sk sk-pill"></span></div>
   <div class="sk-list">${feedRow.repeat(4)}</div>
  </section>
  <section class="card distribution"><div class="cardhead"><h2>${icon('pie',21)}难度分布</h2><span class="sk sk-pill"></span></div>
   <div class="sk-donutrow"><span class="sk sk-donut"></span><div class="sk-legend">${legendRow.repeat(3)}</div></div>
  </section>
 </div>`
}
function overview(){
 const firstWeek=sample?-2:-Math.floor((challengeDay()-1)/7)
 const from=sample?offset(today,-6+period*7):offset(startDay,(period-firstWeek)*7)
 const days=Array.from({length:7},(_,i)=>offset(from,i))
 const colHeads=days.map(d=>`<div class="day ${d===today?'today':''} ${d>today?'future':''}"><small>${d===today?'今天':'周'+weekday(d)}</small><b>${+d.slice(-2)}</b></div>`).join('')
 const rows=names.map((name,i)=>{
  const mine=records.filter(r=>r.member===i)
  return `<div class="person"><button data-filter="${i}" title="${esc(name)}" aria-label="查看 ${esc(name)} 的刷题记录">${avatar(i,41)}<strong>${esc(name)}</strong>${i===me&&!sample&&online?'<em>我</em>':''}</button></div>`+days.map(d=>{
   const count=mine.filter(r=>r.day===d).length
   const canAdd=!sample&&i===me&&d===today
   const action=count?`data-cell="${i}|${d}"`:canAdd?`data-add="${d}"`:'disabled'
   const status=count?count+' 题':d>today?'尚未开始':canAdd?'点击打卡':'未打卡'
   return `<div class="square"><button ${action} class="daybox ${count?'done':''} ${d===today?'now':''} ${d>today?'future':''}" title="${esc(name)} · ${d} · ${status}">${count?icon('check',21):canAdd?icon('plus',17):'–'}</button></div>`
  }).join('')
 }).join('')
 const heading=sample?'示例日历':`打卡日历 <small>第 ${challengeDay()} 天</small>`
 const navigation=`<div class="period"><button data-shift="-1" aria-label="前七天" ${period<=firstWeek?'disabled':''}>${icon('left',16)}</button><span>${dateText(from)} – ${dateText(days[6])}</span><button data-shift="1" aria-label="后七天" ${period>=0?'disabled':''}>${icon('right',16)}</button></div>`
 const status=sample?'示例数据':online?'全队累计':'我的累计'
 const hint=names.length===1?`<div class="calendar-note">${icon('cal',17)}${records.some(r=>r.day===today)?'今天已完成打卡。点击绿色方格查看题解。':'在当天的方格点加号，记录一道题即可完成打卡。'}</div>`:''
 return `<div class="grid">
 <section class="card week ${names.length>3?'many':''}"><div class="cardhead">${title(heading,'cal')}${navigation}</div>
 <div class="matrix"><div class="memberlabel">成员</div>${colHeads}${rows}${hint}</div>${names.length?'':'<div class="first">还没有打卡记录，登录后开启第一天。</div>'}</section>
 ${plantCard()}
 ${heatmap()}
 ${leaderboard()}
 <section class="card distribution"><div class="cardhead">${title('难度分布','pie')}<span class="dim">${status}</span></div>${donut(records)}</section>
 <section class="card feed"><div class="cardhead">${title('最近动态','pulse')}<button class="all" data-page="1">全部记录 ${icon('arrow',15)}</button></div>${list(records.slice(0,6))}</section>
 </div>`
}
function runs(i){
 const ds=[...new Set(records.filter(r=>r.member===i).map(r=>r.day))].sort()
 let best=0,current=0,last
 for(const day of ds){current=last&&day===offset(last,1)?current+1:1;best=Math.max(best,current);last=day}
 return [last>=offset(today,-1)?current:0,best]
}
function streak(){
 if(me<0)return `<section class="card camp"><h2>${flame}连续打卡</h2><p>登录后记录你的第一题</p><button class="outline" data-add="">GitHub 登录</button></section>`
 const [current,best]=runs(me)
 return `<section class="camp card"><h2>${flame}我的连续打卡</h2><div class="big">${current}<span>天</span></div><div class="best">历史最长 <b>${best}</b> 天</div></section>`
}
function donut(items){
 const counts=Object.keys(levels).map(l=>items.filter(i=>i.difficulty===l).length),n=items.length
 const a=counts[0]/n*100,b=(counts[0]+counts[1])/n*100
 return `<div class="split"><div class="donut" style="background:${n?`conic-gradient(#65d3a3 0 ${a}%,#ffbd59 ${a}% ${b}%,#ff8278 ${b}% 100%)`:'var(--donut-empty)'}"><div><strong>${n}</strong><span>总题次</span></div></div><div class="legend">${Object.entries(levels).map(([l,label],i)=>`<div><i class="${l}"></i>${label}<b>${counts[i]}</b></div>`).join('')}</div></div>`
}
function heatmap(){
 const home=page===0
 if(home&&heatMember!==''&&!names[heatMember])heatMember=me>=0?String(me):''
 const member=home?heatMember:statsMember
 const team=member===''
 const weeks=53
 const firstMon=offset(monday(today),-(weeks-1)*7)
 const items=records.filter(r=>r.day>=firstMon&&(team||r.member===+member))
 const counts=new Map()
 for(const r of items)counts.set(r.day,(counts.get(r.day)||0)+1)
 const level=n=>n>=5?4:n>2?3:n
 const state=sample?'示例数据':online?(team?'全队':'个人'):'我的记录'
 const monthMarks=[]
 for(let w=0,prevMonth=-1;w<weeks;w++){
  const m=+offset(firstMon,w*7).slice(5,7)
  if(m!==prevMonth){monthMarks.push([w,m]);prevMonth=m}
 }
 if(monthMarks.length>1&&monthMarks[1][0]<2)monthMarks.shift()
 const monthLabel=new Map(monthMarks.map(([w,m])=>[w,`${m}月`]))
 let months='',cells=''
 for(let w=0;w<weeks;w++)months+=`<span>${monthLabel.get(w)||''}</span>`
 for(let w=0;w<weeks;w++){
  for(let i=0;i<7;i++){
   const d=offset(firstMon,w*7+i)
   if(d>today){
    cells+='<span class="hm-cell void" aria-hidden="true"></span>'
    continue
   }
   const n=counts.get(d)||0,notStarted=!sample&&d<startDay
   const label=`${d===today?'今天 · ':''}${monthDay(d)} 周${weekday(d)} · ${notStarted?'尚未开始':n?n+' 题':'未打卡'}`
   const cls=`hm-cell l${level(n)}${d===today?' today':''}${notStarted?' pre':''}`
   cells+=n?`<button class="${cls}" data-day="${d}" data-tip="${esc(label)}" aria-label="${esc(label)}"></button>`:`<span class="${cls}" data-tip="${esc(label)}" aria-hidden="true"></span>`
  }
 }
 const days=counts.size
 const summary=`<strong>${items.length} 题 · ${days} 天</strong>`
 const controls=home?`<div class="switches" role="group" aria-label="热力图范围">
  ${switchButton('scope','team','团队',team)}
  ${names.length?switchButton('scope','personal','个人',!team):''}
 </div>`:memberSelect('statby',statsMember)
 const selector=home&&!team?`<select id="heat-by" aria-label="查看个人热力图">${options(names,member)}</select>`:''
 const dayLabels=['一','','三','','五','','日'].map(t=>`<span>${t}</span>`).join('')
 return `<section class="card heat">
 <div class="cardhead">${title(home?'刷题贡献热力图':'打卡热力图 <small>近一年</small>','cal')}${controls}</div>
 ${selector}
 <div class="hm-scroll"><div class="heatmap" role="group" aria-label="打卡热力图">
  <span aria-hidden="true"></span><div class="hm-months" aria-hidden="true">${months}</div>
  <div class="hm-days" aria-hidden="true">${dayLabels}</div><div class="hm-weeks">${cells}</div>
 </div></div>
 <div class="hm-foot"><span class="heat-summary">${state} · ${summary}</span><div class="hm-legend" aria-hidden="true"><span>少</span><i class="l0"></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i><span>多</span></div></div>
 </section>`
}

const tagList=r=>r.tags.split(/[,，、]/).map(s=>s.trim()).filter(Boolean)
const statsItems=()=>records.filter(r=>!statsMember||r.member===+statsMember)
function problemGroups(items){
 const map=new Map()
 for(const r of items){
  let g=map.get(r.number)
  if(!g){g={number:r.number,recs:[],members:new Set()};map.set(r.number,g)}
  g.recs.push(r);g.members.add(r.member)
 }
 return [...map.values()].sort((a,b)=>a.number-b.number)
}
function tagData(items){
 const map=new Map()
 for(const r of items)for(const t of new Set(tagList(r))){
  if(!map.has(t))map.set(t,new Set())
  map.get(t).add(r.number)
 }
 return [...map].sort((a,b)=>b[1].size-a[1].size||a[0].localeCompare(b[0],'zh-CN'))
}
function tagTabsHTML(tags,total){
 return `<button class="tagtab${problemTag?'':' active'}" data-tag="" aria-pressed="${!problemTag}">全部 <b>${total}</b></button>`+
 tags.map(([t,set])=>`<button class="tagtab${problemTag===t?' active':''}" data-tag="${esc(t)}" aria-pressed="${problemTag===t}">${esc(t)} <b>${set.size}</b></button>`).join('')
}
function problemRowsHTML(groups){
 const list=problemTag?groups.filter(g=>g.recs.some(r=>tagList(r).includes(problemTag))):groups
 if(!list.length)return `<div class="empty">${records.length?'没有符合条件的题目':'还没有打卡记录'}</div>`
 const head='<div class="problem-head"><span>题号</span><span>题目名称</span><span>难度</span><span>完成成员</span><span></span></div>'
 return head+list.map(g=>{
  const latest=g.recs.reduce((a,b)=>a.day>=b.day?a:b)
  const members=[...g.members].sort((a,b)=>a-b)
  const avs=members.slice(0,4).map(i=>avatar(i,24)).join('')+(members.length>4?`<b>+${members.length-4}</b>`:'')
  const memberNames=members.map(i=>names[i]||'').filter(Boolean).join('、')
  return `<button class="problem-row" data-problem="${g.number}" title="查看完成成员的心得">
   <span class="pnum">#${g.number}</span>
   <strong>${esc(latest.title)}</strong>
   <em class="${latest.difficulty}">${levels[latest.difficulty]}</em>
   <span class="pmembers">${avs}<span class="pnames">${esc(memberNames)}</span></span>
   ${icon('right',15)}
  </button>`
 }).join('')
}
function problemCard(items=statsItems()){
 const tags=tagData(items),groups=problemGroups(items)
 if(problemTag&&!tags.some(([t])=>t===problemTag))problemTag=''
 return `<section class="card problemcard"><div class="cardhead">${title('题型','chart')}<span class="dim">按题型查看题目与成员心得</span></div>
 <div class="tagtabs" id="tagtabs">${tagTabsHTML(tags,groups.length)}</div>
 <div class="problist" id="problist">${problemRowsHTML(groups)}</div></section>`
}
function renderProblems(){
 const items=statsItems()
 const tags=tagData(items),groups=problemGroups(items)
 if(problemTag&&!tags.some(([t])=>t===problemTag))problemTag=''
 const tabs=$('#tagtabs'),list=$('#problist')
 if(tabs)tabs.innerHTML=tagTabsHTML(tags,groups.length)
 if(list)list.innerHTML=problemRowsHTML(groups)
}
function problemDetail(number){
 const n=+number
 const items=statsItems().filter(r=>r.number===n)
 if(!items.length)return
 const latest=items.reduce((a,b)=>a.day>=b.day?a:b)
 const byMember=new Map()
 for(const r of items){
  if(!byMember.has(r.member))byMember.set(r.member,[])
  byMember.get(r.member).push(r)
 }
 const members=[...byMember.keys()].sort((a,b)=>a-b)
 const tags=[...new Set(items.flatMap(r=>tagList(r)))]
 const notes=members.map(m=>{
  const recs=byMember.get(m).sort((a,b)=>b.day.localeCompare(a.day))
  return `<article class="note-card"><div class="who">${avatar(m,30)}${esc(names[m]||'')}</div>${recs.map(r=>`<div class="note-date">${r.day}${r.minutes?` · ${r.minutes} 分钟`:''}</div><pre>${esc(r.note||'未填写题解')}</pre>`).join('')}</article>`
 }).join('')
 const body=`<div class="problem-tags"><em class="${latest.difficulty}">${levels[latest.difficulty]}</em>${tags.map(t=>`<span class="ptag">${esc(t)}</span>`).join('')}<span class="dim">${members.length} 人完成</span></div>
 <div class="problem-notes">${notes}</div>
 <div class="actions"><button class="primary" data-dismiss>关闭</button></div>`
 openDialog(`${latest.number}. ${latest.title}`,body)
}
function list(items){
 if(!items.length){
  if(records.length||sample)return '<div class="empty">没有符合条件的记录</div>'
  return `<div class="empty"><strong>还没有打卡记录</strong><button data-add="">${icon('plus',15)}${guest?'登录后打卡':'记录第一道题'}</button></div>`
 }
 return `<div class="list">${items.map(r=>`<button class="record" data-id="${r.id}">
 <span class="author">${avatar(r.member,31)}${names[r.member]}</span>
 <strong><span class="num">${r.number}.</span> ${esc(r.title)}</strong>
 <em class="${r.difficulty}">${levels[r.difficulty]}</em>
 <span class="tag">${esc(tagList(r)[0]||'—')}</span>
 <span class="when">${r.day===today?'今天':r.day===offset(today,-1)?'昨天':dateText(r.day)}</span>${icon('right',15)}</button>`).join('')}</div>`
}
function options(obj,value){
 return Object.entries(obj).map(([k,v])=>`<option value="${k}" ${String(value)===k?'selected':''}>${v}</option>`).join('')
}
function memberSelect(id,value){
 return `<select id="${id}" aria-label="成员"><option value="">全部成员</option>${options(names,value)}</select>`
}
function filtered(){
 return records.filter(r=>(!filterMember||r.member===+filterMember)&&(!filterLevel||r.difficulty===filterLevel)&&`${r.number} ${r.title} ${r.tags} ${r.note}`.toLowerCase().includes(query.toLowerCase().trim()))
}
function historyView(){
 return `<section class="card"><div class="filters"><label>${icon('search')}<input id="q" value="${esc(query)}" placeholder="搜索题号、题名、标签或题解"></label>${memberSelect('by',filterMember)}<select id="level" aria-label="难度"><option value="">全部难度</option>${options(levels,filterLevel)}</select><button id="export">${icon('download',17)}导出 Markdown</button></div><div id="results">${list(filtered())}</div></section>`
}
function stats(){
 const items=statsItems()
 const tags=new Map()
 for(const row of items)for(const tag of new Set(tagList(row)))tags.set(tag,(tags.get(tag)||0)+1)
 const sorted=[...tags].sort((a,b)=>b[1]-a[1]).slice(0,8)
 return `<div class="grid"><section class="card"><div class="cardhead">${title('成员统计','people')}</div>
 <div class="table"><table><thead><tr><th>成员</th><th>打卡天数</th><th>连续天数</th><th>题次</th><th>用时（分）</th></tr></thead><tbody>${names.map((n,i)=>{
 const mine=records.filter(r=>r.member===i)
 return `<tr><td><button data-filter="${i}">${avatar(i,32)}${n}</button></td><td>${new Set(mine.map(r=>r.day)).size}</td><td>${runs(i)[0]}</td><td>${mine.length}</td><td>${mine.reduce((sum,r)=>sum+r.minutes,0)}</td></tr>`
 }).join('')}</tbody></table></div></section>${streak()}
 ${heatmap()}
 ${problemCard(items)}
 <section class="card"><div class="cardhead">${title('常练标签','chart')}</div>
 ${sorted.map(([t,n])=>`<div class="rank"><span>${esc(t)}</span><div><i style="width:${100*n/sorted[0][1]}%"></i></div><b>${n}</b></div>`).join('')||'<p>还没添加标签</p>'}</section>
 <section class="card"><div class="cardhead">${title('难度分布','pie')}<span class="dim">${names[statsMember]||(online||sample?'全队累计':'我的累计')}</span></div>${donut(items)}</section></div>`
}
function openDialog(heading,body){
 $('#modal').innerHTML=`<div class="cardhead"><h2>${esc(heading)}</h2><button class="icon" data-dismiss aria-label="关闭">${icon('close',22)}</button></div>${body}`
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function edit(day,row){
 if(online&&!authReady){notify('正在同步账号信息，请稍候');return}
 if(guest)return login()
 if(sample)return
 const currentDay=todayHK()
 if(!row&&day&&day!==currentDay)return notify('只能打卡香港时间的今天。')
 const r=row||{number:'',title:'',day:currentDay,member:me,tags:'',note:'',minutes:'',difficulty:'easy'}
 openDialog(row?'编辑打卡':'记录打卡',`<form>
 <div class="formrow"><div class="who">${avatar(r.member)}${names[r.member]}</div><span class="fixed-day">${r.day} · 香港时间</span></div>
 ${online?'<p class="hint">提交后，题解、用时和 GitHub 用户名将公开可见。</p>':''}
 <div class="formrow"><label>题号<input name="number" placeholder="1" type="number" min="1" max="999999" value="${r.number}" required></label><label>题目名称<input required name="title" maxlength="120" placeholder="两数之和" value="${esc(r.title)}"></label></div>
 <div class="formrow"><label>难度<select name="difficulty">${options(levels,r.difficulty)}</select></label><label>用时（分钟）<input name="minutes" type="number" min="0" max="1440" placeholder="选填" value="${r.minutes||''}"></label></div>
 <label>标签<input maxlength="100" name="tags" placeholder="数组，哈希表" value="${esc(r.tags)}"></label>
 <label>解题思路与复盘<textarea name="note" maxlength="12000" rows="5" placeholder="记录你的思路、代码或下次想复习的地方…">${esc(r.note)}</textarea></label>
 <div class="error" role="alert"></div><div class="actions"><button type="button" data-dismiss>取消</button><button class="primary">${icon('check')} ${row?'保存修改':'完成打卡'}</button></div></form>`)
 const form=$('dialog form')
 form.oninput=e=>{
 if(e.target.name!=='number'||row)return
 const p=problems.find(p=>p[0]===+e.target.value)
 if(p&&(!form.elements.title.value||form.elements.title.value===form.dataset.prev)){
 form.elements.title.value=form.dataset.prev=p[1];form.elements.difficulty.value=p[2];form.elements.tags.value=p[3]
 }else if(!p&&form.dataset.prev&&form.dataset.prev===form.elements.title.value){
 form.elements.title.value='';form.elements.tags.value='';form.elements.difficulty.value='easy'
 }
 }
 form.onsubmit=e=>{
 e.preventDefault()
 const obj=Object.fromEntries(new FormData(form))
 save({...obj,day:r.day,number:+obj.number,minutes:+obj.minutes,member:r.member,id:r.id,revision:r.revision},row?'记录已更新':'打卡成功')
 }
}
async function save(item,message){
 if(busy)return
 busy=true
 try{
 const previous=garden.mine
 const data=await request(item)
 today=todayHK()
 apply(data)
 reset()
 modal.close()
 render()
 notify(online?message:message+' · 已保存到此浏览器')
 if(!item.id&&!item.delete){
  const current=garden.mine
  if(current&&!previous?.matured_on&&current.matured_on){
   playGardenEffect('bloom')
   notify('植物成熟了！点击植物即可收藏。')
  }else if(current?.water===1){
   playGardenEffect('watering')
   notify('打卡成功 · '+statusText(current))
  }
  if(!celebrateNewYear(item.day,data))promptGardener()
 }
 }catch(e){if($('.error'))$('.error').textContent=e.message;else notify(e.message)}
 finally{busy=false}
}
function detail(r){
 if(!r)return
 openDialog(`${r.number}. ${r.title}`,`<div class="who">${avatar(r.member)}${names[r.member]} · ${r.day}</div>
 <p><em class="${r.difficulty}">${levels[r.difficulty]}</em>　${esc(r.tags)}　${r.minutes?r.minutes+' 分钟':''}</p>
 <pre>${esc(r.note||'未填写题解')}</pre><div class="actions">
 ${!sample&&r.member===me?`<button id="del" class="danger">删除</button><button class="outline" id="modify">${icon('edit')}编辑</button>`:''}<button class="primary" id="download">${icon('download')}导出题解</button></div>`)
 $('#download').onclick=()=>download([r])
 if($('#modify')){
 $('#modify').onclick=()=>edit('',r)
 $('#del').onclick=()=>{
 openDialog('删除这条记录？',`<p>将从团队看板移除 ${esc(r.title)}，此操作无法撤销。</p><div class="error"></div><div class="actions"><button data-dismiss>取消</button><button class="danger" id="confirm">确认删除</button></div>`)
 $('#confirm').onclick=()=>save({id:r.id,revision:r.revision,delete:true},'记录已删除')
 }
 }
}
function download(rows){
 if(!rows.length)return notify('没有可导出的记录')
 const md=rows.map(r=>`# ${r.day} · ${names[r.member]}\n\n## ${r.number}. ${r.title}\n\n${levels[r.difficulty]} | ${r.tags} | ${r.minutes} 分钟\n\n${r.note}\n\n- [x] 完成今日打卡`).join('\n\n---\n\n')
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([md],{type:'text/markdown;charset=utf-8'}))
 a.download=`CodeCrew-${sample?'示例-':''}${today}.md`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
function team(){
 const body=sample?'示例成员及数据只用于演示。':online?'成员的打卡记录和题解公开可见。':'记录保存在这个浏览器中。清除网站数据会丢失记录，可在刷题记录中导出 Markdown。'
 const members=names.map((n,i)=>`<button data-filter="${i}">${avatar(i,30)}${esc(n)}</button>`).join('')
 const logout=online&&authReady&&!guest?'<p><button class="outline" id="logout">退出 GitHub 登录</button></p>':''
 openDialog(sample?'示例成员':online?'社区成员':'本机存储',`<p>${body}</p><div class="crewlist">${members}</div>${logout}`)
}
document.addEventListener('click',async e=>{
 hideTip()
 const btn=e.target.closest('button')

 if(!btn||btn.disabled)return
 if(!snapshot&&btn.id!=='theme'&&btn.id!=='retry')return
 const d=btn.dataset
 if('page' in d){page=+d.page;reset();render();scrollTo(0,0)}
 if(btn.id==='user'){if(guest||me<0)await login();else team()}
 if(btn.id==='logout'){clearCache();await client.auth.signOut({scope:'local'});location.reload()}
 if(btn.id==='team')team()
 if(btn.id==='theme')toggleTheme()
 if(btn.id==='sample'||'return' in d)toggleExample()
 if('filter' in d){modal.close();page=1;reset();filterMember=d.filter;render()}
 if('shift' in d){period+=+d.shift;render()}
 if('metric' in d){rankMetric=d.metric;renderLeaderboard()}
 if('scope' in d){heatMember=d.scope==='team'?'':String(me>=0?me:0);renderHeatmap()}
 if('add' in d)edit(d.add)
 if('cell' in d){
 const [m,date]=d.cell.split('|')
 const items=records.filter(r=>r.day===date&&r.member===+m)
 openDialog(names[m]+' · '+date,list(items)+(!sample&&+m===me&&date===todayHK()?`<div class="actions"><button data-add="${date}" class="primary">再记一题</button></div>`:''))
 }
 if('day' in d){
  const member=page===0?heatMember:statsMember
  const items=records.filter(r=>r.day===d.day&&(member===''||r.member===+member))
  const extra=!sample&&me>=0&&d.day===todayHK()&&(member===''||+member===me)?`<div class="actions"><button data-add="${d.day}" class="primary">再记一题</button></div>`:''
  openDialog(`${monthDay(d.day)} 周${weekday(d.day)} · ${items.length} 题`,`${list(items)}${extra}`)
 }
 if('tag' in d){problemTag=d.tag;renderProblems()}
 if('problem' in d)problemDetail(d.problem)
 if('id' in d)detail(records.find(r=>r.id===+d.id))
 if('dismiss' in d)dismissDialog()
 if(btn.id==='export')download(filtered())
 if(btn.id==='retry')location.reload()
})
document.addEventListener('input',e=>{
 if(e.target.id==='q'){query=e.target.value;$('#results').innerHTML=list(filtered())}
})
document.addEventListener('change',e=>{
 if(e.target.id==='by'){filterMember=e.target.value;$('#results').innerHTML=list(filtered())}
 if(e.target.id==='level'){filterLevel=e.target.value;$('#results').innerHTML=list(filtered())}
 if(e.target.id==='statby'){statsMember=e.target.value;problemTag='';render()}
 if(e.target.id==='heat-by'){heatMember=e.target.value;renderHeatmap()}
})
const tip=$('#tip')
const hideTip=()=>tip.classList.remove('on')
function showTip(el){
 const r=el.getBoundingClientRect()
 tip.textContent=el.dataset.tip
 tip.classList.add('on')
 const t=tip.getBoundingClientRect()
 tip.style.left=Math.max(8,Math.min(r.left+r.width/2-t.width/2,innerWidth-t.width-8))+'px'
 const above=r.top-t.height-8
 tip.style.top=(above>=8?above:r.bottom+8)+'px'
}
const tipTarget=e=>{
 const el=e.target.closest?.('[data-tip]')
 return el&&el.closest('.heatmap')?el:null
}
document.addEventListener('pointerover',e=>{const el=tipTarget(e);if(el)showTip(el)})
document.addEventListener('pointerout',e=>{if(tipTarget(e))hideTip()})
document.addEventListener('focusin',e=>{const el=tipTarget(e);if(el)showTip(el)})
document.addEventListener('focusout',e=>{if(tipTarget(e))hideTip()})
document.addEventListener('scroll',hideTip,true)
addEventListener('resize',hideTip)
const darkQuery=matchMedia('(prefers-color-scheme: dark)')
const reduceMotionQuery=matchMedia('(prefers-reduced-motion: reduce)')
const themeMeta=document.querySelector('meta[name="color-scheme"]')
const snowCanvas=$('#snow')
function storedScheme(){try{const s=localStorage.getItem('codecrew-theme');return s==='light'||s==='dark'?s:null}catch{return null}}
let themeOverride=storedScheme()
const resolvedScheme=()=>themeOverride||(darkQuery.matches?'dark':'light')
let snowFrame=0,snowLast=0,snowW=0,snowH=0,snowFlakes=[]
const snowPointer={x:0,y:0,vx:0,vy:0,t:0,active:false}
function trackSnowPointer(e){
 const now=performance.now()
 if(snowPointer.active&&snowPointer.t){
  const dt=Math.max(8,now-snowPointer.t)/1000
  const vx=Math.max(-1500,Math.min(1500,(e.clientX-snowPointer.x)/dt))
  const vy=Math.max(-1500,Math.min(1500,(e.clientY-snowPointer.y)/dt))
  snowPointer.vx=snowPointer.vx*.4+vx*.6
  snowPointer.vy=snowPointer.vy*.4+vy*.6
 }
 snowPointer.x=e.clientX;snowPointer.y=e.clientY;snowPointer.t=now;snowPointer.active=true
}
addEventListener('pointermove',trackSnowPointer,{passive:true})
addEventListener('pointerdown',trackSnowPointer,{passive:true})
addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')snowPointer.active=false},{passive:true})
addEventListener('pointercancel',()=>{snowPointer.active=false})
addEventListener('blur',()=>{snowPointer.active=false})
document.documentElement.addEventListener('pointerleave',()=>{snowPointer.active=false})
function makeFlake(initial){
 return {x:Math.random()*snowW,y:initial?Math.random()*snowH:-8-Math.random()*24,r:.8+Math.random()*2.1,vy:26+Math.random()*46,vx:-8+Math.random()*16,ix:0,iy:0,drift:Math.random()*Math.PI*2,driftSpeed:.4+Math.random()*1.1,alpha:.35+Math.random()*.5}
}
function setupSnowCanvas(){
 const dpr=Math.min(devicePixelRatio||1,2)
 snowW=innerWidth;snowH=innerHeight
 snowCanvas.width=Math.round(snowW*dpr);snowCanvas.height=Math.round(snowH*dpr)
 const ctx=snowCanvas.getContext('2d')
 ctx.setTransform(dpr,0,0,dpr,0,0)
 const count=Math.max(30,Math.min(90,Math.round(snowW/18)))
 snowFlakes=Array.from({length:count},()=>makeFlake(true))
}
function snowTick(now){
 if(!snowFrame)return
 snowFrame=requestAnimationFrame(snowTick)
 const dt=snowLast?Math.min(.05,(now-snowLast)/1000):.016
 snowLast=now
 const ctx=snowCanvas.getContext('2d')
 ctx.clearRect(0,0,snowW,snowH)
 ctx.fillStyle='#eaf3ff'
 const decay=Math.exp(-3.2*dt),R=120,R2=R*R
 snowPointer.vx*=Math.exp(-6*dt)
 snowPointer.vy*=Math.exp(-6*dt)
 for(const f of snowFlakes){
  f.ix*=decay
  f.iy*=decay
  if(snowPointer.active){
   const dx=f.x-snowPointer.x,dy=f.y-snowPointer.y,d2=dx*dx+dy*dy
   if(d2<R2){
    const d=Math.sqrt(d2)||1,k=1-d/R
    f.ix+=(dx/d*1900*k+snowPointer.vx*2.4*k)*dt
    f.iy+=(dy/d*1900*k+snowPointer.vy*2.4*k)*dt
    const sp=Math.hypot(f.ix,f.iy)
    if(sp>650){f.ix*=650/sp;f.iy*=650/sp}
   }
  }
  f.drift+=f.driftSpeed*dt
  f.x+=(f.vx+Math.sin(f.drift)*14+f.ix)*dt
  f.y+=(f.vy+f.iy)*dt
  if(f.y>snowH+8||f.x<-12||f.x>snowW+12){Object.assign(f,makeFlake(false));f.y=-8}
  ctx.globalAlpha=f.alpha
  ctx.beginPath()
  ctx.arc(f.x,f.y,f.r,0,Math.PI*2)
  ctx.fill()
 }
 ctx.globalAlpha=1
}
function resizeSnow(){
 if(!snowFrame)return
 const oldW=snowW||1,oldH=snowH||1,dpr=Math.min(devicePixelRatio||1,2)
 snowW=innerWidth;snowH=innerHeight
 snowCanvas.width=Math.round(snowW*dpr);snowCanvas.height=Math.round(snowH*dpr)
 snowCanvas.getContext('2d').setTransform(dpr,0,0,dpr,0,0)
 for(const f of snowFlakes){f.x*=snowW/oldW;f.y*=snowH/oldH}
}
function stopSnow(){
 if(snowFrame){cancelAnimationFrame(snowFrame);snowFrame=0}
 snowLast=0
 if(snowCanvas){
  const ctx=snowCanvas.getContext('2d')
  ctx.setTransform(1,0,0,1,0,0)
  ctx.clearRect(0,0,snowCanvas.width,snowCanvas.height)
 }
}
function syncSnow(){
 if(!snowCanvas)return
 snowPointer.active=false
 snowPointer.vx=snowPointer.vy=0
 const on=resolvedScheme()==='dark'&&!reduceMotionQuery.matches&&!$('.new-year')
 if(on){
  if(!snowFrame){
   setupSnowCanvas()
   snowCanvas.style.display='block'
   snowLast=0
   addEventListener('resize',resizeSnow)
   snowFrame=requestAnimationFrame(snowTick)
  }
 }else{
  stopSnow()
  snowCanvas.style.display='none'
  removeEventListener('resize',resizeSnow)
 }
}
function applyTheme(){
 const dark=resolvedScheme()==='dark'
 if(themeMeta)themeMeta.content=themeOverride||'light dark'
 const btn=$('#theme')
 if(btn){
  const label=dark?'切换到白天模式':'切换到夜晚模式'
  btn.innerHTML=icon(dark?'sun':'moon',21)
  btn.title=label
  btn.setAttribute('aria-label',label)
 }
 const meta=document.querySelector('meta[name="theme-color"]')
 if(meta)meta.content=dark?'#0f1519':'#f8f9f4'
 syncSnow()
}
function toggleTheme(){
 const target=resolvedScheme()==='dark'?'light':'dark'
 themeOverride=((target==='dark')===darkQuery.matches)?null:target
 try{
  if(themeOverride)localStorage.setItem('codecrew-theme',themeOverride)
  else localStorage.removeItem('codecrew-theme')
 }catch{}
 applyTheme()
}
darkQuery.addEventListener('change',applyTheme)
reduceMotionQuery.addEventListener('change',applyTheme)
addEventListener('storage',e=>{
 if(e.key==='codecrew-theme'){themeOverride=storedScheme();applyTheme()}
})
const cachedData=online?readCache():null
if(cachedData){apply(cachedData);render()}else renderShell()
applyTheme()
async function boot(){
 try{
 await authenticate()
 const data=await request()
 authReady=true
 apply(data)
 render()
 promptGardener()
 }catch(e){
 if(snapshot){
  render()
  notify('暂时无法同步，已显示上次缓存数据')
 }else{
  $('#main').innerHTML=`<section class="card"><p>${esc(e.message)}</p><button class="primary" id="retry">重新连接</button></section>`
  return
 }
 }
 let night=gardenIsNight()
 function checkDay(){
  const nowNight=gardenIsNight()
  if(today===todayHK()&&night===nowNight)return
  night=nowNight
  today=todayHK()
  period=0
  render()
 }
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkDay()})
 setInterval(async()=>{
 checkDay()
 if(document.hidden||modal.open||busy||$('#q')===document.activeElement)return
 try{
 const beforeSync=snapshot
 if(online&&!authReady)await authenticate()
 const data=await request()
 if(modal.open||busy||snapshot!==beforeSync)return
 authReady=true
 if(today!==todayHK()||JSON.stringify(snapshot)!==JSON.stringify(data)){
 today=todayHK();apply(data)
 render()
 promptGardener()
 }
 }catch{notify('暂时无法同步，请检查服务连接')}
 },30000)
}
boot()
