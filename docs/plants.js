// All sprites share the same soil line and view box, including the seedling stages.
const species={
 sunflower:{name:'向日葵',color:'#ffebac'},
 tomato:{name:'小番茄',color:'#ffdece'},
 mimosa:{name:'含羞草',color:'#daf0ce'},
 cosmos:{name:'波斯菊',color:'#f8dfea'},
 basil:{name:'罗勒',color:'#d2eddf'}
}

function flowerPot(decorated,dry){
 const rim=decorated?'#36596b':'#893e2b'
 const base=decorated?'#559caf':'#d9754b'
 const light=decorated?'#98d8d3':'#f9ab73'
 return `<path fill="#354036" opacity=".20" d="M20 82h40v3H20zM25 85h30v1H25z"/>
 <path fill="${rim}" d="M21 62h38v9h-3v5h-2v5h-2v2H28v-2h-2v-5h-2v-5h-3z"/>
 <path fill="${base}" d="M26 71h28v4h-2v5H28v-5h-2z"/>
 <path fill="${light}" d="M27 71h5v4h2v5h-5v-5h-2z"/>
 <path fill="#53292a" opacity=".2" d="M26 71h28v2H26zM48 73h4v7h-4z"/>
 <path fill="${base}" d="M23 64h34v5H23z"/>
 <path fill="${light}" d="M23 64h34v2H23zM25 66h7v2h-7z"/>
 <path fill="${dry?'#af7b47':'#614331'}" d="M24 62v-2h5v-1h22v1h5v2z"/>
 <path fill="${dry?'#f7c585':'#976344'}" d="M28 60h4v1h-4zM48 60h3v1h-3z"/>
 ${decorated?'<path fill="#fff3bf" d="M32 74h2v2h-2zm6 0h4v2h2v2h-2v2h-4v-2h-2v-2h2zm8 0h2v2h-2z"/>':''}`
}

function leaf(x,y,side,size=1,angle=0){
 return `<g transform="translate(${x} ${y}) scale(${side*size} ${size}) rotate(${angle})">
  <path fill="#225938" d="M0 0v-5h2v-3h3v-2h6v-2h8v5h-2v4h-3v2h-4v2H2V0z"/>
  <path fill="#4a9d39" d="M2-1v-4h2v-2h3v-2h6v-1h4v3h-2v3h-3v2H8v1z"/>
  <path fill="#a8d950" d="M2-3v-2h3v-2h3v-2h7v1h-4v2H8v1H5v2z"/>
  <path fill="#246d38" d="M1-1h4v-2h3v-1h3v-1h2v1h-2v2H8v1H5v1H1z"/>
 </g>`
}

function stem(d,width=3){
 return `<path d="${d}" stroke="#265934" stroke-width="${width}" fill="none"/>
 <path d="${d}" stroke="#76ae3f" stroke-width="1" fill="none" transform="translate(-.6 0)"/>`
}

function blossom(x,y,size,petals,center,number=10){
 const rays=Array.from({length:number},(_,i)=>`<g transform="rotate(${i*360/number})">
  <path fill="${petals[0]}" d="M-3-4v-7h1v-2h1v-2h3v2h1v2h1v7z"/>
  <path fill="${petals[1]}" d="M-2-6v-5h1v-2h2v2h1v5z"/>
  <path fill="${petals[2]}" d="M-1-9v-3h1v-1h1v4z"/>
 </g>`).join('')
 return `<g transform="translate(${x} ${y}) scale(${size})">${rays}
 <path fill="${center[0]}" d="M-3-7h6v2h2v2h2v6H5v2H3v2h-6V5h-2V3h-2v-6h2v-2h2z"/>
 <path fill="${center[1]}" d="M-3-5h6v2h2v5H3v2h-6V2h-2v-5h2z"/>
 <path fill="${center[2]}" d="M-3-3h2v2h-2zM1-2h2v2H1zM-1 1h2v2h-2z"/>
 </g>`
}

function tomato(x,y,size,ripe){
 return `<g transform="translate(${x} ${y}) scale(${size})">
 <path fill="${ripe?'#9b3627':'#356830'}" d="M-5-6H5v2h2v2h1v6H6v2H4v2h-8V6h-2V4h-2v-6h1v-2h2z"/>
 <path fill="${ripe?'#f15332':'#91c640'}" d="M-5-4H4v2h2v5H4v2H2v1h-6V4h-2v-6h1z"/>
 <path fill="${ripe?'#ff9d5a':'#d2ed79'}" d="M-5-2h4v2h-2v2h-2z"/>
 <path fill="#265f2e" d="M-5-7h4v-3h2v3h4v2H2v2H0v-2h-5z"/>
 </g>`
}

function mimosaFrond(x,y,side,size,angle){
 const pairs=Array.from({length:6},(_,i)=>`<path transform="translate(${3+i*3} 0)"
  fill="${i%2?'#4e9f46':'#6bb854'}" stroke="#30753d" stroke-width=".55"
  d="M0 0l1-5 3-1-1 4zM0 0l1 5 3 1-1-4z"/>`).join('')
 return `<g transform="translate(${x} ${y}) scale(${side*size} ${size}) rotate(${angle})">
  <path d="M0 0h22" stroke="#265d31" stroke-width="1.5"/><g class="leaflets">${pairs}</g>
 </g>`
}

function plantCrown(kind,stage){
 if(!stage)return '<path fill="#51311f" d="M37 61v-4h2v-2h5v4h-2v2z"/><path fill="#ebb56f" d="M38 59v-2h4v1h-2v1z"/>'
 if(stage<=2){
  const y=stage===1?52:44
  const size=stage===1?.5:.78
  return stem(`M40 61V${y}`)+leaf(40,y+1,-1,size,-6)+leaf(40,y,1,size,5)
   +(stage===2?leaf(40,45,1,.58,-40)+leaf(40,54,-1,.5,25):'')
 }
 const mature=stage===5
 const bud=stage===4
 const y=stage===3?38:24
 const stalk=stem(`M40 61V${y}`,4)
 if(kind==='mimosa'){
  let fronds=stalk
  for(const side of [-1,1]){
   fronds+=mimosaFrond(40,50,side,1.15,12)+mimosaFrond(40,42,side,1.28,-20)
   if(stage>=4)fronds+=mimosaFrond(40,32,side,1.08,-36)
  }
  if(mature)fronds+=stem('M40 35L28 20M40 32L48 15',2)+
   blossom(27,19,.5,['#ce598c','#f88bc4','#ffd3e4'],['#ed81af','#ffd1dd','#fff4ea'],14)+
   blossom(49,14,.6,['#ce598c','#f88bc4','#ffd3e4'],['#ed81af','#ffd1dd','#fff4ea'],14)
  return fronds
 }
 if(kind==='cosmos'){
  const pink=['#ad4476','#f77ead','#ffb0c7']
  const pollen=['#be6423','#ffb61e','#ffef84']
  let flowers=stalk+stem('M40 52L20 35M40 48L58 30',2)
  for(const side of [-1,1]){
   flowers+=mimosaFrond(40,55,side,.8,-18)+mimosaFrond(40,46,side,.65,-50)
  }
  if(bud)flowers+=leaf(40,25,1,.48,-60)+blossom(20,33,.36,pink,pollen,8)
  if(mature)flowers+=blossom(19,32,.71,pink,pollen,8)+blossom(60,28,.82,['#d6909d','#ffe6df','#fffdf6'],pollen,8)+blossom(37,17,.92,['#b03068','#e64b89','#ff92ae'],pollen,8)
  return flowers
 }
 const base=stalk+leaf(40,53,-1,1.12,18)+leaf(40,49,1,1.13,6)
 if(kind==='tomato'){
  let branches=base+stem('M40 45L25 30H19M40 39L52 29H60',2)
  branches+=leaf(32,38,-1,.82,-17)+leaf(50,32,1,.85,-8)+leaf(40,y+3,-1,.75,-26)
  if(bud||mature)branches+=leaf(39,27,1,.85,-2)+tomato(19,38,1,mature)+tomato(60,37,.88,mature)
  if(mature)branches+=stem('M40 30L34 26',2)+tomato(33,34,.96,true)+tomato(49,45,.78,true)+tomato(49,22,.65,false)
  return branches
 }
 if(kind==='basil'){
  let herbs=base+leaf(40,41,-1,1.18,-9)+leaf(40,37,1,1.14,9)
  if(stage>=4)herbs+=leaf(40,30,-1,1,-13)+leaf(40,28,1,.99,-8)+leaf(40,44,1,.82,37)
  if(mature)herbs+=leaf(40,23,1,.83,-33)+leaf(40,23,-1,.71,-35)+leaf(24,46,-1,.85,-25)+leaf(54,40,1,.9,-23)+leaf(40,53,-1,.9,-28)
  return herbs
 }
 let sunflower=base+leaf(40,40,-1,.9,-3)
 if(bud)sunflower+=leaf(40,29,1,.8,-44)+leaf(40,30,-1,.8,-40)+blossom(40,21,.45,['#d68422','#ffc52d','#ffed7a'],['#5d341f','#985124','#e99d40'])
 if(mature)sunflower+=blossom(40,21,1.29,['#d98315','#ffbe18','#ffe765'],['#5e321f','#864625','#e39a3b'],13)
 return sunflower
}

// Young plants have shorter stems and fewer leaves. The last pose is a broken, dry stalk.
function youngCrown(kind,stage,level){
 const tall=stage===3
 const height=[0,51,43,33][stage]
 const dead=level===(tall?4:3)
 if(dead){
  const top=height+8
  return `<path stroke="#553728" stroke-width="4" fill="none" d="M40 61V${top}l-5-3m-3 2l-6 4v6"/>
  <path fill="#99532e" d="M23 ${top+6}h6v4h-2v3h-4zM44 57h4v-3h5v-3h6v5h-5v3H44z"/>
  <path fill="#db994d" d="M25 ${top+7}h2v3h-2zM49 55h4v2h-4z"/>`
 }
 const y=height+level*3
 const x=40-level*3
 const [outline,body,vein]=[
  null,['#385a26','#92b739','#e5e960'],['#755022','#d6a12d','#ffdc6a'],['#693b21','#b4652a','#edac4a']
 ][level]
 const branch=d=>`<path fill="none" stroke="${outline}" stroke-width="4" d="${d}"/><path fill="none" stroke="${body}" stroke-width="2" d="${d}"/>`
 const leaves=(a,b,side,size,tilt=0)=>{
  const angle=[0,10,38,65][level]+tilt
  const shape=kind==='mimosa'||kind==='cosmos'
   ?'<path d="M0 0h4v-4h4v-3h4v3h3v-3h4v4h3v5h-4v3h-4V2h-3v3H7V2H0z"/>'
   :'<path d="M0 0v-4h3v-3h10v2h4v3h3v4h2v8h-4V7h-5V5H8V3H4V1z"/>'
  return `<g transform="translate(${a} ${b}) scale(${side*size} ${size}) rotate(${angle})" fill="${outline}">
   ${shape}<path fill="${body}" d="M3-1v-2h4v-2h5v2h4v3h3v5h-2V3h-5V1H7v-2z"/>
   <path fill="${vein}" d="M7-4h5v2h3v2h-4v-2H7z"/></g>`
 }
 const size=[0,.55,.83,1][stage]
 let art=branch(`M40 61V${Math.round((60+y)/2)}L${x} ${y}`)
 art+=leaves(x,y,-1,size,8)+leaves(x,y,1,size,-6)
 if(stage>=2&&level<3)art+=leaves(40,51,1,size*.72,8)
 if(tall){
  const side=kind==='tomato'||kind==='cosmos'
  if(side)art+=branch('M40 51L21 39M40 48L56 36')+leaves(21,39,-1,.65)+leaves(56,36,1,.74)
  if(level<3)art+=leaves(40,47,-1,1)+leaves(40,43,1,1,-12)
  if(kind==='basil'&&level<3)art+=leaves(x,y,-1,.83,-36)+leaves(x,y,1,.87,-40)
 }
 return art
}

function dryCrown(kind,stage,level){
 const [edge,mid,light]=[null,['#385d29','#82af37','#e3df57'],['#665b22','#b9a832','#ffdc64'],
  ['#774623','#cf8032','#ffc05b'],['#593622','#985533','#d59251']][level]
 const branch=d=>`<path d="${d}" fill="none" stroke="${edge}" stroke-width="4" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${mid}" stroke-width="2"/>`
 function curl(x,y,side,size,tilt=0){
  const angle=[0,-28,4,27,49][level]+tilt
  return `<g transform="translate(${x} ${y}) scale(${side*size} ${size}) rotate(${angle})">
   <path fill="${edge}" d="M0 0v-3h4v-2h9v2h4v3h3v5h2v10h-4v-3h-4V9h-4V6H7V3H3V1z"/>
   <path fill="${mid}" d="M3-1h3v-2h6v2h4v3h2v4h2v6h-1V9h-4V7h-4V4H8V1H3z"/>
   <path fill="${light}" d="M6-2h6v2h3v2h2v3h-3V3h-3V1H6z"/>
   <path fill="${edge}" d="M4 0h5v2h3v2h2v2h-3V4H9V2H4z"/></g>`
 }
 const far=level>=3, bare=level===4
 const height=24
 const y=height+level*2-2
 const x=40-level*3
 const joint=Math.round((60+y)/2)
 let art=branch(`M40 61V${joint}L${x+2} ${y}H${x}`)

 const bud=stage>=4
 if(kind==='mimosa'||kind==='cosmos'){
  function folded(a,b,side,s){
   let frond=`<path stroke="${edge}" stroke-width="2" d="M0 0H22"/>`
   for(let i=0;i<(bare?2:5);i++){
    frond+=`<path transform="translate(${4*i} 0)" fill="${mid}" d="M0 0l4 -${7-level}h3L3 0z"/><path transform="translate(${4*i} 0)" fill="${edge}" d="M0 0l4 ${8-level}h3L3 0z"/>`
   }
   return `<g transform="translate(${a} ${b}) scale(${side*s} ${s}) rotate(${level*20-18})">${frond}</g>`
  }
  for(const side of [-1,1]){
   art+=folded(40,48,side,far?.72:.94)
   if(kind==='mimosa')art+=folded(x,y,side,1.04)+folded((40+x)/2,(joint+y)/2,side,1.14)
  }
  if(kind==='cosmos'){
   const tip=y+3*level
   art+=branch(`M40 49L53 ${y+6}H61V${tip+6}M${x} ${y}h-8l-6 5v${3*level}`)
   if(bud)art+=hanging(x-14,tip+5,true)
  }
  return art
 }
 function hanging(a,b,pink){
  if(level===1)return blossom(a,b+3,pink?.34:.44,pink?['#b4456e','#ef73a1','#ffb3bb']:['#bf681a','#ffb328','#ffe47a'],['#743e24','#bd6c24','#ffdb69'],9)
  const petal=far?mid:pink?'#ef73a1':'#ffbc20'
  const rim=far?edge:pink?'#ab4667':'#c07516'
  return `<g transform="translate(${a} ${b}) rotate(${38-level*10}) scale(${bare?.65:.9})">
   <path fill="${rim}" d="M-11 8V3h2V0h4v-3H5v3h4v3h2v5H8v3H4V8H2v5h-4V8h-2v3h-4V8z"/>
   <path fill="${petal}" d="M-9 7V3h3V1h3v-2h6v2h3v2h3v4H7v2H5V6H1v5h-2V6h-4v3h-2V7z"/>
   <path fill="${pink&&!far?'#ffcf49':'#743e24'}" d="M-4 2h8v4h-8z"/>
   <path fill="${edge}" d="M-5-3H5V0H-5z"/></g>`
 }
 if(kind==='tomato'){
  const tip=y+8+level*2
  art+=branch(`M40 46L25 ${tip-6}H17V${tip}M40 45L53 ${tip-9}H61V${tip-2}`)
  if(bud){
   for(const [a,b] of [[17,tip],[61,tip-2]]){
    art+=far?`<g transform="translate(${a} ${b})"><path fill="${edge}" d="M-5 0H5v8H3v4h-6V8h-2z"/><path fill="${mid}" d="M-3 2h2v5h-2zm4 0h2v7H1z"/></g>`:tomato(a,b+6,level===1?.85:.69,false)
   }
  }
  if(!bare)art+=curl(x,y,1,.8,-12)+curl(x,y,-1,.69)
 }else if(kind==='basil'){
  art+=curl(x,y,1,1,-17)+curl(x,y,-1,.91)
  if(!bare)art+=curl((x+40)/2,joint-4,-1,1.19)+curl((x+40)/2,joint-5,1,1.18,-14)
 }else{
  if(bud){
   const tip=y+level*3
   art+=branch(`M${x} ${y}h-7l-4 4V${tip}`)+hanging(x-11,tip,false)
  }
  art+=curl(x+2,y+4,1,.88,-13)
 }
 if(!bare)art+=curl(40,49,-1,far?.61:.98,6)
 return art+curl(40,46,1,far?.73:1.1,-8)
}

function plantArt(kind,stage,best=0,stress=0){
 const dry=stage>0&&stress>0
 const dead=stage<4&&stress>=deathAfter[stage]
 const crown=!dry?plantCrown(kind,stage):stage<4?youngCrown(kind,stage,stress):dryCrown(kind,stage,stress)
 return `<svg class="plant-art ${kind} stress-${stress}" viewBox="0 0 80 88" aria-hidden="true" shape-rendering="crispEdges">
  ${flowerPot(best>=3,dry)}
  ${dry&&stress>=2?'<path fill="none" stroke="#63422b" stroke-width="1.4" d="M27 61l4-1 3 2 4-3M43 61l3-2 4 3 3-2"/>':''}
  ${dry&&!dead?'<g transform="translate(12 -2) scale(.9)"><path fill="#357d99" stroke="#fff" stroke-width="2" d="M65 5l7 11v5l-4 4h-6l-4-4v-5z"/><path fill="#fff" d="M64 12h2v6h-2zm0 8h2v2h-2z"/></g>':''}
  ${dry&&stress>=3?'<path fill="#995023" d="M7 75h7v2h5v5h-8v-3H7zM58 81h4v-4h9v3h-4v3h-9z"/><path fill="#edaa43" d="M10 76h4v2h4v2h-4v-2h-4zm53 3h5v1h-5z"/>':''}
  <g class="crown"><g class="touch-motion">${crown}</g></g>
 </svg>`
}
