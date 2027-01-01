function celebrateNewYear(day,data){
 const first='2026-12-31'
 const last='2027-01-01'
 if(day<first||day>last)return false
 const own=data.rows.filter(row=>row.member===data.identity&&row.day>=first&&row.day<=last)
 if(own.length!==1)return false
 const key='codecrew-new-year-2027:'+(uid||previewStore)
 try{
  if(localStorage.getItem(key))return false
  localStorage.setItem(key,'shown')
 }catch{
  // The saved check-in still prevents a second celebration when storage is blocked.
 }
 const dialog=document.createElement('dialog')
 dialog.className='new-year'
 dialog.setAttribute('aria-labelledby','new-year-title')
 dialog.innerHTML=`<canvas aria-hidden="true"></canvas>
  <section>
   <h2 id="new-year-title">新年快乐！</h2>
   <p>A fresh start. A better year. ✨</p>
   <p>2027的第一天你也有刷题耶！看来你接下来的一年注定是精彩的一年哦😎！</p>
  </section>
  <button aria-label="关闭新年祝福">×</button>`
 document.body.append(dialog)
 dialog.showModal()
 syncSnow()
 const stop=matchMedia('(prefers-reduced-motion: reduce)').matches
  ?null:fireworks(dialog.querySelector('canvas'))
 const timer=setTimeout(()=>dialog.close(),5500)
 dialog.onclick=()=>dialog.close()
 dialog.onclose=()=>{
  clearTimeout(timer)
  stop?.()
  dialog.remove()
  syncSnow()
  promptGardener()
 }
 return true
}

function fireworks(canvas){
 const ctx=canvas.getContext('2d')
 if(!ctx)return
 const colors=['#ffcf62','#7de9f8','#ff86af','#c9a6ff','#82ebae']
 const bursts=[
  [0,.22,.22],[.32,.77,.25],[.8,.14,.74],[1.2,.86,.75],
  [1.7,.51,.14],[2.15,.31,.83],[2.5,.67,.84],[3,.17,.23],[3.3,.81,.18]
 ]
 const sparks=bursts.flatMap(([time,x,y],index)=>Array.from({length:64},(_,i)=>{
  const angle=i*Math.PI/32
  const speed=.55+Math.random()*.55
  return {time,x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,
   color:colors[index%colors.length],life:1.15+Math.random()*.7}
 }))
 const start=performance.now()
 let frame
 function draw(now){
  const width=canvas.clientWidth
  const height=canvas.clientHeight
  if(canvas.width!==width||canvas.height!==height){
   canvas.width=width
   canvas.height=height
  }
  ctx.clearRect(0,0,width,height)
  const scale=Math.min(width,height)*.28
  for(const spark of sparks){
   const age=(now-start)/1000-spark.time
   if(age<0||age>spark.life)continue
   const distance=1-Math.exp(-age*2.8)
   const x=spark.x*width+spark.vx*scale*distance
   const y=spark.y*height+scale*(spark.vy*distance+.32*age*age)
   ctx.globalAlpha=1-age/spark.life
   ctx.strokeStyle=spark.color
   ctx.lineWidth=2
   ctx.beginPath()
   ctx.moveTo(x,y)
   ctx.lineTo(x-spark.vx*9,y-spark.vy*9-age*3)
   ctx.stroke()
  }
  frame=requestAnimationFrame(draw)
 }
 frame=requestAnimationFrame(draw)
 return ()=>cancelAnimationFrame(frame)
}
