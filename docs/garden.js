const stageNames=['种子','发芽','幼苗','生长','孕育','成熟']
const growthThresholds=[0,1,3,6,10,14]
let garden={active:[],collection:[]}

function daysApart(from,to){
 return (Date.parse(to)-Date.parse(from))/86400000
}

const deathAfter=[3,3,3,4,Infinity,Infinity]

function stageFor(growth){
 return growthThresholds.findLastIndex(threshold=>growth>=threshold)
}

// A new gap counts from the last check-in. Partial recovery can still leave the plant wilted.
function drought(growth,gap,stress){
 const stage=stageFor(growth)
 const dead=gap>=deathAfter[stage]
 const severity=stage===4?(gap>=5?4:gap>=3?3:gap):Math.min(gap,deathAfter[stage])
 return {dead,stress:Math.max(stress,severity)}
}

function plantState(plant,rows,day){
 const daily=new Map()
 for(const row of rows){
  if(row.day<plant.first_day||row.day>day)continue
  if(!daily.has(row.day))daily.set(row.day,[])
  daily.get(row.day).push(row)
 }
 const tags=new Map()
 let last=offset(plant.first_day,-1)
 let growth=0,stress=0,streak=0,best=0,total=0
 let recoveringToday=false,matured_on=null,dead=false
 for(const date of [...daily.keys()].sort()){
  const missed=daysApart(last,date)-1
  const condition=drought(growth,missed,stress)
  if(condition.dead){
   dead=true
   break
  }
  stress=condition.stress
  if(stress){
   stress--
   recoveringToday=date===day
  }else growth++
  streak=missed?1:streak+1
  best=Math.max(best,streak)
  last=date
  total+=daily.get(date).length
  for(const row of daily.get(date)){
   for(const tag of new Set(tagList(row)))tags.set(tag,(tags.get(tag)||0)+1)
  }
  if(growth===14){
   matured_on=date
   break
  }
 }
 // Only the uninterrupted gap after the latest watering counts. Today is still open.
 const inactiveDays=matured_on?0:Math.max(0,daysApart(last,day)-(dead?0:1))
 const condition=drought(growth,inactiveDays,stress)
 dead=condition.dead
 stress=condition.stress
 const tag=[...tags.keys()].sort((a,b)=>tags.get(b)-tags.get(a)||(a<b?-1:1))[0]
 const stage=stageFor(growth)
 return {...plant,growth,dead,recoveringToday,matured_on,best,total,stage,tag,stress,inactiveDays,
  water:dead?0:daily.get(day)?.length||0,waiting:day<plant.first_day}
}

function refreshGarden(data){
 const plants=sample?['sunflower','tomato','mimosa'].map((kind,member)=>{
  const date=offset(today,-[19,13,6][member])
  return {id:-member-1,member,kind,nickname:['Sunny','小红','青豆'][member],planted_on:date,first_day:date}
 }):data.plants||[]
 const perMember=new Map()
 for(const row of records){
  if(!perMember.has(row.member))perMember.set(row.member,[])
  perMember.get(row.member).push(row)
 }
 garden={
  active:plants.filter(p=>!p.matured_on&&!p.retired_on).map(p=>plantState(p,perMember.get(p.member)||[],today)),
  collection:plants.filter(p=>p.matured_on),
  unavailable:!sample&&data.gardenUnavailable
 }
 garden.mine=garden.active.find(p=>p.member===me)
 garden.harvests=garden.collection.filter(p=>p.member===me)
 const living=garden.active.filter(p=>!p.dead)
 garden.rainbow=living.length>=2&&living.every(p=>p.water)
}

function plantName(plant){
 return plant.nickname||species[plant.kind].name
}

function statusText(plant){
 if(plant.waiting)return '已播种，明天开始浇水'
 if(plant.matured_on)return '已成熟 · 点击植物查看'
 if(plant.dead)return '死亡'
 if(plant.stage===0&&plant.stress)return '缺水'
 if(plant.recoveringToday)return plant.stress?'恢复中 · 还需 '+plant.stress+' 天':'已恢复，明天继续生长'
 if(plant.stress){
  const descriptions=['','缺水 · 叶片下垂','缺水 · 叶片卷曲','休眠 · 落叶','严重枯萎']
  return descriptions[plant.stress]
 }
 if(plant.water>=3)return '蝴蝶来访，今日已浇水'
 if(plant.water===2)return '阳光充足，今日已浇水'
 return plant.water?'今日已浇水':'今日待浇水'
}

function gardenIsNight(){
 const hour=(new Date().getUTCHours()+8)%24
 return hour<6||hour>=19
}

function gardenScene(plant){
 const scene=['meadow',gardenIsNight()?'night':'',plant?.water>=2?'sunny':'']
 return `<div class="${scene.join(' ')}" aria-hidden="true">
  <i class="orb"></i><i class="cloud cloud-left"></i><i class="cloud cloud-right"></i>
  ${garden.rainbow?'<i class="rainbow"></i>':''}<div class="land"></div>
  ${plant?.best>=7?'<i class="petals"></i>':''}
  ${plant?.water>=3?'<i class="butterfly"></i>':''}
 </div>`
}

function plantButton(plant){
 const label=names[plant.member]+' · '+plantName(plant)+' · '+statusText(plant)
 return `<button class="plant-touch" data-plant-info="${plant.id}" aria-label="${esc(label)}" title="${esc(label)}">
  ${plantArt(plant.kind,plant.stage,plant.best,plant.stress)}
  ${plant.dead||(!plant.stage&&plant.stress)?`<span class="plant-label ${plant.dead?'dead':''}">${statusText(plant)}</span>`:''}
  <span class="sprinkle" aria-hidden="true"></span></button>`
}

function gardenPots(){
 const center=me>=0?me:garden.active[0]?.member??0
 const others=names.map((_,i)=>i).filter(i=>i!==center)
 const slots=[others[0],center,...others.slice(1)]
 if(!names.length)return ''
 return slots.map(member=>{
  if(member===undefined)return '<span class="pot-slot" aria-hidden="true"></span>'
  const plant=garden.active.find(p=>p.member===member)
  const mine=member===me
  const empty=mine&&!sample&&!garden.unavailable?
    `<button class="empty-pot" data-sow aria-label="选择植物">${icon('sprout',23)}</button>`:
    `<span class="empty-pot" title="暂未种植">${icon('sprout',23)}</span>`
  return `<div class="pot-slot ${mine?'mine':''}">
   ${plant?plantButton(plant):empty}
   <span class="pot-name" title="${esc(names[member])}">${esc(names[member])}</span>
  </div>`
 }).join('')
}

function plantProgress(plant){
 if(plant.dead)return '<span class="dim">生长停止 · 第 '+plant.growth+' 天</span>'
 return `<div class="growth-line"><progress aria-label="生长天数" max="14" value="${plant.growth}"></progress>
  <strong>${plant.growth} / 14 天</strong></div>`
}

function gardenEntry(){
 if(sample)return ''
 if(snapshot.cached)return ''
 if(garden.unavailable){
  return isLoopback?'<a class="outline" href="?garden-preview=1">本机试种</a>':'<button class="outline" id="retry">重新连接</button>'
 }
 if(guest)return '<button class="outline" data-add="">GitHub 登录</button>'
 return `<button class="primary" data-sow>${garden.harvests.length?'再种一株':'选择植物'}</button>`
}

function plantCard(){
 const plant=garden.mine
 const streak=me>=0?`<span class="garden-streak">${flame} 连续 ${runs(me)[0]} 天</span>`:''
 const collection=garden.harvests.length&&!sample?'<button data-collection>收藏</button>':''
 const header=`<div class="plot-heading"><span>花园</span>${collection}${streak}</div>`
 const scene=`<div class="plot-art">${gardenScene(plant)}<div class="pot-row">${gardenPots()}</div></div>`
 if(!plant){
  const text=snapshot.cached?'正在同步花园':garden.unavailable?'云端花园暂不可用':guest?'登录后，种下第一颗种子':'每天刷一题，给植物浇水'
  return `<section class="card plot">${header}${scene}
   <div class="plot-info vacant"><span>${text}</span>${gardenEntry()}</div></section>`
 }
 return `<section class="card plot">${header}
  ${scene}
  <div class="plot-info">
   <div class="plot-title"><strong>${esc(plantName(plant))}</strong><span>${stageNames[plant.stage]}</span></div>
   ${plantProgress(plant)}
   <div class="plant-status ${plant.stress?'thirsty':''}">${statusText(plant)}
    ${plant.dead&&!sample?'<button class="outline" data-sow>重新播种</button>':''}</div>
  </div></section>`
}

function collectionView(){
 const cards=garden.harvests.map(plant=>`<button class="harvest" data-plant-info="${plant.id}">
  ${plantArt(plant.kind,5,plant.summary.best)}<strong>${esc(plantName(plant))}</strong>
  <span class="dim">${plant.matured_on}</span></button>`).join('')
 openDialog('我的收藏',`<div class="harvests">${cards}</div>`)
}

function showPlantInfo(id){
 const plant=[...garden.active,...garden.collection].find(p=>p.id===id)
 if(!plant)return
 const stats=plant.summary||plant
 const end=plant.matured_on||today
 const mine=plant.member===me&&!sample
 const archived=Boolean(plant.summary)
 const gap=plant.inactiveDays&&plant.stage!==0&&!plant.dead?'连续 '+plant.inactiveDays+' 天未打卡 · ':''
 const details=archived?end+' 成熟':gap+statusText(plant)
 const actions=mine?`<div class="actions">
   ${plant.dead?'<button class="primary" data-sow>重新播种</button>':''}
   <button data-care>养护规则</button>
   ${!archived&&plant.matured_on?'<button class="primary" data-harvest>收藏植物</button>':''}
  </div>`:''
 openDialog(plantName(plant),`<div class="plant-details">
  <button class="plant-touch" data-touch aria-label="轻触植物">${plantArt(plant.kind,plant.stage??5,stats.best,plant.stress)}</button>
  <div><b>${esc(names[plant.member])} · ${species[plant.kind].name}</b>
   <p>${plant.planted_on} 种下 · ${stageNames[plant.stage??5]}<br>
   ${details}<br>完成 ${stats.total} 题 · 最长连续 ${stats.best} 天</p></div></div>
  ${archived?`<p>常练标签　${esc(stats.tag||'暂无')}</p>`:plantProgress(plant)}
  ${actions}`)
}

function careRules(){
 openDialog('植物怎么养？',`<div class="rules">
  <p><b>每天第一题自动浇水</b><br>香港时间每天最多生长 1 天。第 2 题带来阳光，第 3 题引来蝴蝶。连续 3 天解锁新花盆，7 天解锁花瓣背景。</p>
  <p><b>只计算连续未打卡的天数</b><br>按香港时间计算，今天还没结束就不算。每次打卡后重新计数，过去的间断不累加。</p>
  <p><b>连续未打卡会导致死亡</b><br>种子、发芽和幼苗在第 3 天死亡，生长期在第 4 天死亡。死亡后可重新播种。孕育期最多进入严重枯萎。</p>
  <p><b>每天打卡恢复一级</b><br>恢复健康后的下一次打卡继续生长。种子缺水两天时，需要两天补水。孕育期连续未打卡 1、2、3–4、5 天以上分别对应四级缺水。</p>
  <p><b>累计 14 个生长日即可收藏</b><br>按种下后的打卡日期计算，删除当天最后一题会重新计算。当天成熟再播种，新种子次日开始计数。</p>
  <p>至少两位成员种植，且所有在养植物都已浇水，首页就会出现彩虹。</p></div>`)
}

function showSeeds(){
 if(sample||guest||(garden.mine&&!garden.mine.dead)||garden.unavailable)return
 const options=Object.entries(species).map(([kind,info],index)=>`
  <label class="seed" style="--tint:${info.color}">
   <input type="radio" name="kind" value="${kind}" ${index===0?'checked':''}>
   <i class="seed-kernel" aria-hidden="true"></i><span>${info.name}</span>
  </label>`).join('')
 const used=garden.harvests.some(plant=>plant.matured_on===today)
 const watered=records.some(row=>row.member===me&&row.day===today)
 const message=used?'今天的水已给上一株，明天开始浇水。':
  watered?'今天已打卡，种下就能获得第一次浇水。':'每天完成一道题就能浇水，累计生长 14 天即可收藏。'
 openDialog('选一颗种子',`<form id="seeds">
  <span>${message}</span>
  <div class="seed-grid" role="radiogroup" aria-label="植物品种">${options}</div>
  <label>植物名字（选填）<input maxlength="16" name="nickname" placeholder="向日葵" autocomplete="off"></label>
  <span class="dim">${online?'植物和名字会公开展示。':''}连续未打卡 3 天，种子会死亡。</span>
  <div class="error" role="alert"></div>
  <div class="actions"><button type="button" data-dismiss>稍后再说</button>
  <button class="primary">${icon('sprout')} 开始种植</button></div></form>`)
 const form=$('#seeds')
 form.onchange=()=>{
  const info=species[form.elements.kind.value]
  form.elements.nickname.placeholder=info.name
 }
 form.onsubmit=event=>{
  event.preventDefault()
  saveGarden('sow',{kind:form.elements.kind.value,nickname:form.elements.nickname.value.trim()})
 }
}

function promptGardener(){
 if(!modal.open&&!document.querySelector('.new-year')&&['welcome','checkin'].includes(snapshot.invite))showSeeds()
}

function confirmHarvest(){
 const plant=garden.mine
 if(!plant?.matured_on||sample)return
 openDialog('收藏植物',`<div class="plant-details">${plantArt(plant.kind,5,plant.best)}
  <p>${esc(plantName(plant))} 已成熟！<br>收藏后会保存这段时间的成长档案，腾出花盆供下一次种植。</p></div>
  <div class="error" role="alert"></div>
  <div class="actions"><button data-dismiss>继续养护</button>
  <button class="primary" id="collect-plant">确认收藏</button></div>`)
 $('#collect-plant').onclick=()=>saveGarden('collect',{id:plant.id})
}

function playGardenEffect(effect){
 const target=$('.plot .mine .plant-touch')
 if(!target)return
 target.classList.add(effect)
 setTimeout(()=>target.classList.remove(effect),2000)
}

async function saveGarden(action,values){
 if(busy||sample||guest)return
 busy=true
 const form=$('#seeds')
 if(form)form.setAttribute('aria-busy','true')
 try{
  const data=await updateGarden(action,values)
  apply(data)
  modal.close()
  if(action!=='dismiss')page=0
  render()
  if(action==='dismiss')return
  scrollTo(0,0)
  if(action==='collect')notify('已保存成长档案，可以种下一株了。')
  if(action==='sow'){
   if(garden.mine?.water)playGardenEffect('watering')
   notify(garden.mine?.waiting?'种子已种下，明天开始浇水。':'种植成功')
  }
 }catch(error){
  if(action==='dismiss'){modal.close();notify('暂时无法保存稍后提醒设置。')}
  else if($('.error'))$('.error').textContent=error.message
  else notify(error.message)
 }finally{
  busy=false
  if(form)form.removeAttribute('aria-busy')
 }
}

function dismissDialog(){
 if(busy)return
 if($('#seeds')&&['welcome','checkin'].includes(snapshot.invite))saveGarden('dismiss')
 else modal.close()
}

document.addEventListener('click',event=>{
 const button=event.target.closest('button')
 if(!button||button.disabled)return
 const data=button.dataset
 if('sow' in data)showSeeds()
 if('care' in data)careRules()
 if('collection' in data)collectionView()
 if('harvest' in data)confirmHarvest()
 if('plantInfo' in data)showPlantInfo(+data.plantInfo)
 if('touch' in data){
  button.classList.add('touched')
  setTimeout(()=>button.classList.remove('touched'),1600)
 }
})
