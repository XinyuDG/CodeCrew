const rankLabels = {week:'本周刷题', total:'累计刷题', streak:'连续打卡'}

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
