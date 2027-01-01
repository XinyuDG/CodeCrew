const isLoopback=['127.0.0.1','localhost','[::1]'].includes(location.hostname)
const gardenPreview=isLoopback&&new URLSearchParams(location.search).has('garden-preview')
const online=!gardenPreview&&Boolean(PROJECT_URL && PUBLISHABLE_KEY)
const client=online?supabase.createClient(PROJECT_URL,PUBLISHABLE_KEY,{
 auth:{flowType:'pkce',storageKey:'codecrew-auth-v1'}
}):null
const startDay='2026-12-29'
let uid=null,guest=false
const cacheKey='codecrew-cache-v2'
function readCache(){
 try{
  const raw=localStorage.getItem(cacheKey)
  if(!raw)return null
  const c=JSON.parse(raw)
  if(!c||!Array.isArray(c.rows)||!Array.isArray(c.members))return null
  return {rows:c.rows,members:c.members,identity:-1,plants:[],gardenUnavailable:true,cached:true}
 }catch{return null}
}
function writeCache(data){
 try{
  const payload={rows:data.rows,members:data.members}
  const prev=localStorage.getItem(cacheKey)
  if(prev){
   try{
    const p=JSON.parse(prev)
    if(p&&JSON.stringify({rows:p.rows,members:p.members})===JSON.stringify(payload))return
   }catch{}
  }
  localStorage.setItem(cacheKey,JSON.stringify({...payload,savedAt:Date.now()}))
 }catch{}
}
function clearCache(){
 try{
  localStorage.removeItem(cacheKey)
  localStorage.removeItem('codecrew-cache-v1')
 }catch{}
}
async function authenticate(){
 if(!online)return
 const {data,error}=await client.auth.getSession()
 if(error)throw error
 uid=data.session?.user.id||null
 guest=!uid
 if(uid){
  const {error}=await client.rpc('join_crew')
  if(error)throw error
 }
 client.auth.onAuthStateChange((event,session)=>{
   if((event==='SIGNED_OUT'&&uid)||(event==='SIGNED_IN'&&session?.user.id!==uid)){
    clearCache()
    location.reload()
   }
 })
}
async function login(){
 const {error}=await client.auth.signInWithOAuth({provider:'github',options:{redirectTo:new URL('./',location.href).href}})
 if(error)notify(error.message)
}
async function fetchRows(table,order){
 const result=[]
 while(true){
  let query=client.from(table).select('*').order(order,{ascending:table!=='crew_records'})
  if(table==='crew_profiles')query=query.order('id')
  if(table==='crew_records')query=query.gte('day',startDay)
  const {error,data}=await query.range(result.length,result.length+499)
  if(error)throw error
  result.push(...data)
  if(data.length<500)return result
 }
}
function checkResult(result){
 if(result.error)throw Error(result.error.code==='23505'?'当天已打卡这道题，请编辑原记录。':result.error.message)
 if(!result.data.length)throw Error('记录已变化，请刷新后重试。')
}
const previewStore=gardenPreview?'codecrew-garden-preview-v1':'codecrew-preview-v1'
function localPreview(item){
 const saved=JSON.parse(localStorage.getItem(previewStore)||'null')
 const data={members:['本机用户'],identity:0,rows:saved?.rows||[],plants:saved?.plants||[],
   invite:saved?.invite??(gardenPreview&&!saved?'welcome':null)}
 if(item){
  if(item.id&&!item.delete&&data.rows.find(r=>r.id===item.id)?.day!==item.day)throw Error('打卡日期不可修改。')
  if(!item.delete&&data.rows.some(r=>r.member===0&&r.day===item.day&&r.number===item.number&&r.id!==item.id))throw Error('当天已记录这道题')
  data.rows=data.rows.filter(r=>r.id!==item.id)
  if(!item.delete)data.rows.unshift({...item,id:item.id||Date.now(),member:0})
  data.rows.sort((a,b)=>b.day.localeCompare(a.day))
  if(!item.id&&!data.invite&&!data.plants.length)data.invite='checkin'
  localStorage.setItem(previewStore,JSON.stringify(data))
 }
 return data
}
async function request(item){
 if(item&&!item.delete&&!item.id&&item.day!==todayHK())throw Error('只能打卡香港时间的今天，请重新打开打卡表单。')
 if(!online)return localPreview(item)
 if(item){
  if(!uid)throw Error('请先使用 GitHub 登录')
  const {day,number,title,difficulty,tags,minutes,note}=item
  const fields={number,title,difficulty,tags,minutes,note}
  const table=client.from('crew_records')
  if(!item.id)checkResult(await table.insert({...fields,day}).select('id'))
  else{
   const mutation=item.delete?table.delete():table.update(fields)
   checkResult(await mutation.eq('id',item.id).eq('owner',uid).eq('revision',item.revision).select('id'))
  }
 }
 const [all,profiles,garden]=await Promise.all([
  fetchRows('crew_records','id'),fetchRows('crew_profiles','joined'),readGarden()
 ])
 const ids=new Map(profiles.map((p,i)=>[p.id,i]))
 const rows=all.filter(r=>ids.has(r.owner)).map(r=>({...r,member:ids.get(r.owner)})).sort((a,b)=>b.day.localeCompare(a.day))
 const plants=garden.plants.filter(p=>ids.has(p.owner)).map(p=>({...p,member:ids.get(p.owner)}))
 const result={rows,members:profiles.map(p=>p.handle),identity:ids.get(uid)??-1,plants,
  invite:garden.invite,gardenUnavailable:garden.unavailable}
 writeCache(result)
 return result
}

async function readGarden(){
 try{
  const plants=await fetchRows('crew_plants','id')
  if(!uid)return {plants}
  const {data,error}=await client.from('crew_garden_invites').select('reason').eq('owner',uid).maybeSingle()
  if(error)throw error
  return {plants,invite:data?.reason}
 }catch(error){
  // Keep check-ins available while the separate garden migration is pending.
  return {plants:[],unavailable:true}
 }
}

async function updateGarden(action,values={}){
 if(!online){
  const data=localPreview()
  if(action==='sow'){
   const day=todayHK()
   const previous=data.plants.find(plant=>!plant.matured_on&&!plant.retired_on)
   if(previous){
    if(!plantState(previous,data.rows,day).dead)throw Error('已有一株正在养护的植物。')
    previous.retired_on=day
   }
   const used=data.plants.some(plant=>plant.matured_on===day)
   data.plants.unshift({id:Date.now(),member:0,...values,planted_on:day,first_day:used?offset(day,1):day})
  }
  if(action==='collect'){
   const plant=data.plants.find(p=>p.id===values.id&&!p.matured_on&&!p.retired_on)
   if(!plant)throw Error('植物状态已更新，请刷新。')
   const state=plantState(plant,data.rows,todayHK())
   if(!state.matured_on)throw Error('植物尚未成熟。')
   plant.matured_on=state.matured_on
   plant.summary={best:state.best,total:state.total,tag:state.tag}
  }
  data.invite='dismissed'
  localStorage.setItem(previewStore,JSON.stringify(data))
  return data
 }
 if(!uid)throw Error('请先使用 GitHub 登录。')
 let result
 if(action==='sow')result=await client.rpc('crew_sow',{plant_kind:values.kind,plant_name:values.nickname})
 if(action==='collect')result=await client.rpc('crew_collect',{plant_id:values.id})
 if(action==='dismiss')result=await client.from('crew_garden_invites').update({reason:'dismissed'}).eq('owner',uid)
 if(result.error)throw Error(result.error.code==='23505'?'已有一株正在养护的植物，请刷新。':result.error.message)
 return request()
}
