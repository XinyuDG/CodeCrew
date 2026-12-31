const rankLabels = {week:'本周刷题', total:'累计刷题', streak:'连续打卡'}
const heatmapStart = '2026-12-01'

function monday(day){
 return offset(day,-((new Date(day).getUTCDay()+6)%7))
}

function rankings(){
 const weekStart=monday(today)
 const members=names.map((name,member)=>{
  const mine=records.filter(row=>row.member===member)
  return {
   name,member,
   week:mine.filter(row=>row.day>=weekStart).length,
   total:mine.length,
   streak:runs(member)[0]
  }
 })
 members.sort((a,b)=>b[rankMetric]-a[rankMetric]||a.name.localeCompare(b.name))
 let place=0
 return members.map((entry,index)=>{
  const score=entry[rankMetric]
  if(index===0||score!==members[index-1][rankMetric])place=index+1
  return {...entry,score,place}
 })
}

function switchButton(key,value,label,selected){
 return `<button data-${key}="${value}" aria-pressed="${selected}">${label}</button>`
}

function leaderboard(){
 const unit=rankMetric==='streak'?'天':'题'
 const range=rankMetric==='week'?dateText(monday(today))+' – '+dateText(today):
  rankMetric==='total'?'全部打卡记录':'按连续打卡日期计算'
 const rows=rankings().map(({name,member,score,place})=>`
  <li class="${member===me?'mine':''}">
   <span class="place">${place}</span>
   <button data-filter="${member}">${avatar(member,30)}<span>${esc(name)}</span></button>
   <strong>${score} <small>${unit}</small></strong>
  </li>`).join('')
 return `<section class="card leaderboard">
  <div class="cardhead">${title('小组排行榜','people')}<span class="dim">${range}</span></div>
  <div class="switches" role="group" aria-label="排行榜维度">
   ${Object.entries(rankLabels).map(([key,label])=>switchButton('metric',key,label,rankMetric===key)).join('')}
  </div>
  ${rows?`<ol>${rows}</ol>`:'<p>还没有成员加入</p>'}
 </section>`
}

function renderLeaderboard(){
 $('.leaderboard').outerHTML=leaderboard()
 $(`[data-metric="${rankMetric}"]`).focus({preventScroll:true})
}

function heatmap(){
 if(heatMember!==''&&!names[heatMember])heatMember=me>=0?String(me):''
 const team=heatMember===''
 const counts=new Map()
 const first=monday(heatmapStart)
 const weeks=Math.max(1,Math.ceil((Date.parse(today)-Date.parse(first)+86400000)/(7*86400000)))
 let total=0
 for(const row of records){
  if(row.day<heatmapStart||(!team&&row.member!==+heatMember))continue
  counts.set(row.day,(counts.get(row.day)||0)+1)
  total++
 }
 const months=[],cells=[]
 for(let index=0;index<weeks*7;index++){
  const day=offset(first,index)
  const week=Math.floor(index/7)+1
  if(day<heatmapStart||day>today){
   cells.push('<span aria-hidden="true"></span>')
   continue
  }
  if(day.endsWith('-01')){
   const month=+day.slice(5,7)
   const label=month===1||day===heatmapStart?day.slice(0,4)+'年'+month+'月':month+'月'
   months.push(`<span style="grid-column:${week}">${label}</span>`)
  }
  const count=counts.get(day)||0
  const level=Math.min(count,4)
  const label=day+' · '+count+' 题'
  const active=count?`data-heat-day="${day}"`:'disabled'
  cells.push(`<button class="heat-cell level-${level}" ${active} title="${label}" aria-label="${label}"></button>`)
 }
 const selector=team?'':`<select id="heat-by" aria-label="查看个人热力图">${options(names,heatMember)}</select>`
 return `<section class="card heatmap">
  <div class="cardhead">${title('刷题贡献热力图','chart')}
   <div class="switches" role="group" aria-label="热力图范围">
    ${switchButton('scope','team','团队',team)}
    ${names.length?switchButton('scope','personal','个人',!team):''}
   </div>
  </div>
  <div class="heat-summary">
   ${selector}<span>${heatmapStart} 至 ${today}</span><strong>${total} 题 · ${counts.size} 天</strong>
  </div>
  <div class="heat-scroll">
   <div class="heat-calendar" style="--weeks:${weeks}">
    <div class="heat-months">${months.join('')}</div>
    <div class="heat-days" aria-hidden="true"><span>一</span><span>三</span><span>五</span><span>日</span></div>
    <div class="heat-grid">${cells.join('')}</div>
   </div>
  </div>
  <div class="heat-legend" aria-label="每天刷题量从少到多">少
   ${[0,1,2,3,4].map(level=>`<i class="level-${level}" aria-hidden="true"></i>`).join('')}
   多
  </div>
 </section>`
}

function renderHeatmap(){
 $('.heatmap').outerHTML=heatmap()
 const control=$('#heat-by')||$('[data-scope="team"]')
 control.focus({preventScroll:true})
}
