document.querySelectorAll('.grid').forEach(grid=>{
 grid.addEventListener('pointermove',event=>{
  if(noMotion() || event.pointerType!=='mouse')return
  const card=event.target.closest('.card')
  if(!card)return
  const rect=card.getBoundingClientRect()
  card.style.setProperty('--x',event.clientX-rect.left+'px')
  card.style.setProperty('--y',event.clientY-rect.top+'px')
 })
})
new MutationObserver(()=>{
 if(!document.body.classList.contains('stopped') && dialog.open)
  $('#detail').animate([{opacity:.2,translate:'0 14px'},{opacity:1,translate:'0 0'}],{duration:300,easing:'ease-out'})
}).observe($('#detail'),{childList:true})


// Each glyph has its own entrance, resting movement and exit path.
const glyphMotion=[
 ['translateX(-160px) skewX(-30deg)','translateX(-7px) skewX(-5deg)'],
 ['rotate(-175deg) scale(.25)','rotate(-8deg) translateY(5px)'],
 ['translateY(-145px) scaleY(1.9)','translateY(-9px)'],
 ['translate(66px,100px) rotate(95deg)','translate(4px,7px) rotate(6deg)'],
 ['scale(3.6) rotate(10deg)','scale(1.12)'],
 ['scaleY(.02) translateX(75px)','scaleY(.87) translateY(-4px)'],
 ['translateY(160px) skewY(-40deg)','skewY(-6deg) translateY(5px)'],
 ['rotate(-110deg) translateY(-80px)','rotate(6deg) translateX(5px)'],
 ['translateX(180px) scaleX(.1)','translateX(8px) scaleX(1.06)']
]
const panels=[...document.querySelectorAll('main > div.hero,main > section')]
const names=['Home','Software','Android apps','iOS apps','Digital marketing','Universe','Process','Systems','Playground','Client stories','Portfolio','Build a quote','About','Contact']
const controls=document.createElement('div')
controls.className='scene-control'
controls.setAttribute('role','navigation')
controls.setAttribute('aria-label','Section navigation')
document.body.append(controls)
const positions=panels.map((panel,i)=>{
 const button=document.createElement('button')
 button.setAttribute('aria-label',names[i])
 button.onclick=()=>changeScene(i)
 controls.append(button)
 return button
})
const ring=document.createElement('div')
ring.className='link-ring'
ring.setAttribute('aria-hidden','true')
document.body.append(ring)
const letters=[...document.querySelectorAll('#wordmark path')]
const anchor=['.eclipse','.trace','.trace','.trace','.trace','#solar','.pathway','.planet','#playground [data-stage]','.sample','#portfolio [data-stage]','#quote article','#globe','#contact button']
const noMotion=()=>document.body.classList.contains('stopped')
const ownMotion=new Set()
function animateNode(el,frames,ms,delay=0,repeat=false){
 const a=el.animate(frames,{duration:ms,delay,easing:repeat?'ease-in-out':'cubic-bezier(.38,0,.19,1)',iterations:repeat?Infinity:1,direction:repeat?'alternate':'normal',fill:repeat?'none':'backwards'})
 ownMotion.add(a)
 a.onfinish=()=>ownMotion.delete(a)
 return a
}
function playName(){
 if(noMotion())return
 letters.forEach((letter,i)=>{
  const [from,rest]=glyphMotion[i]
  const delay=[90,280,170,400,0,360,210,320,120][i]
  animateNode(letter,[{opacity:0,transform:from},{opacity:1,transform:rest,offset:.79},{opacity:1,transform:'none'}],1000,delay)
  animateNode(letter,[{transform:'none'},{transform:rest}],1750+i*140,delay+1000,true)
 })
}
function focalPoint(i){
 const r=(panels[i].querySelector(anchor[i]) || panels[i]).getBoundingClientRect()
 return {x:r.left+r.width/2,y:i===0?r.bottom-12:r.top+r.height/2,d:i===0?r.width*.34:Math.min(r.width,innerHeight*.65)}
}
function circleFrame({x,y,d},opacity,turn){
 return {transform:'translate('+x+'px,'+y+'px) rotate('+turn+'deg) scale('+(d/300)+')',opacity}
}
// One continuous stroke changes shape in viewport coordinates.
const threadEl=$('#thread'),stroke=threadEl.querySelector('path')
const curves=[
 [[0,.85],[.15,.63],[.3,.70],[.47,.31],[.62,.49],[.8,.24],[1,.04]],
 [[0,.48],[.37,.87],[1,.11]],
 [[0,.88],[.23,.88],[.23,.54],[.55,.54],[.55,.26],[.82,.26],[.82,.08],[1,.08]],
 [[0,.88],[.12,.64],[.24,.79],[.36,.52],[.56,.69],[.73,.29],[.82,.42],[1,.04]]
]
const serviceScene=n=>n>=1&&n<=4
function shape(n){
 const r=panels[n].querySelector('.trace').getBoundingClientRect()
 const points=curves[n-1]
 return Array.from({length:97},(_,i)=>{
  const x=i/96
  const j=points.findIndex(([u])=>u>=x)
  const [u,v]=points[Math.max(0,j-1)], [w,h]=points[j]
  return [r.left+x*r.width,r.top+r.height*(w===u?v:v+(h-v)*(x-u)/(w-u))]
 })
}
const pathOf=points=>'M'+points.map(p=>p.join(' ')).join(' L')
let morph=0
function connectLine(from,to,go){
 cancelAnimationFrame(morph)
 const target=serviceScene(to)?shape(to):null
 const start=serviceScene(from)?shape(from):null
 threadEl.style.display=target||start&&go?'block':'none'
 if(!go){
  if(target)stroke.setAttribute('d',pathOf(target))
  stroke.style.opacity=1
  return
 }
 if(!start&&!target)return
 const now=performance.now()
 function paint(t){
  const raw=Math.min(1,(t-now)/1185)
  const k=raw*raw*(3-2*raw)
  stroke.style.opacity=start&&target?1:start?Math.max(0,1-2*k):Math.max(0,2*k-1)
  if(start&&target){
   stroke.setAttribute('d',pathOf(start.map(([x,y],i)=>{
    const wave=Math.sin(Math.PI*k)
    return [x+(target[i][0]-x)*k,y+(target[i][1]-y)*k+wave*(Math.sin(i*.13+k*4)*32-40)]
   })))
  }else stroke.setAttribute('d',pathOf(target||start))
  if(raw<1)morph=requestAnimationFrame(paint)
  else if(!target)threadEl.style.display='none'
 }
 paint(now)
}
document.querySelectorAll('.bars').forEach(el=>{
 const heights=[24,41,32,52,47,68,85,62,88,76,96,82,94,100]
 el.innerHTML=heights.map((h,i)=>'<i style="height:'+h+'%;--i:'+i+'"></i>').join('')
})
let index=-1,busy=false
function changeScene(next,historyMode='push'){
 if(next<0||next>=panels.length||next===index)return
 const previous=index
 const leaving=panels[previous],entering=panels[next]
 const backwards=next<previous
 const moving=previous>=0&&!noMotion()
 const reverse=backwards?-1:1
 const name='#'+entering.id
 if(historyMode!=='none'&&location.hash!==name)history[historyMode+'State'](null,'',name)
 toggle(false)
 index=next
 const currentLetters=letters.map(l=>getComputedStyle(l).transform)
 ownMotion.forEach(a=>a.cancel())
 ownMotion.clear()
 panels.forEach((el,n)=>{
  el.inert=n!==next
  el.classList.toggle('front',n===next)
  el.classList.toggle('retiring',moving&&n===previous)
 })
 if(leaving?.id==='portfolio'){
  leaving.querySelectorAll('audio').forEach(audio=>audio.pause())
  leaving.dispatchEvent(new Event('leave-preview'))
 }
 entering.scrollTop=0
 positions.forEach((button,n)=>button.setAttribute('aria-current',n===next?'step':'false'))
 links.forEach(link=>link.classList.toggle('active',link.hash===name||(next>=1&&next<=4&&link.hash==='#services')))
 if(leaving?.contains(document.activeElement))entering.focus({preventScroll:true})
 busy=moving
 connectLine(previous,next,moving)
 if(moving){
  const a=focalPoint(previous),b=focalPoint(next)
  const middle={x:innerWidth*.5,y:innerHeight*.51,d:Math.min(innerHeight*.86,innerWidth*.9)}
  if(!(serviceScene(previous)&&serviceScene(next))) animateNode(ring,[circleFrame(a,0,0),{...circleFrame(a,.7,25*reverse),offset:.16},{...circleFrame(middle,.85,115*reverse),offset:.51},circleFrame(b,0,235*reverse)],1200)
  const from=previous===0?2.45:1.52
  const out=animateNode(leaving,[{opacity:1,transform:'none'},{opacity:0,transform:'scale('+(backwards?.52:from)+') rotate('+(-2*reverse)+'deg)'}],840)
  out.addEventListener('finish',()=>leaving.classList.remove('retiring'))
  const intro=animateNode(entering,[{opacity:0,transform:'scale('+(backwards?1.65:.51)+') rotate('+(reverse*2)+'deg)'},{opacity:1,transform:'none'}],1000,185)
  intro.addEventListener('finish',()=>{busy=false;alignLine()})
  if(previous===0)letters.forEach((l,i)=>animateNode(l,[{transform:currentLetters[i],opacity:1},{transform:glyphMotion[i][0],opacity:0}],610,i*15))
  const cards=entering.querySelectorAll('.card,.projects a,.contacts>div,.script-copy,.story,.network,[data-stage] > div,[data-stage] > article')
  cards.forEach((el,i)=>animateNode(el,[{opacity:0,transform:'perspective(950px) translateZ(-190px) rotateY('+(i%2?16:-16)+'deg)'},{opacity:1,transform:'none'}],650,350+i*40))
 }
 if(next===0)playName()
}
function byLocation(){
 if(focusDialog.open)closePlanet(true)
 const n=panels.findIndex(panel=>'#'+panel.id===location.hash)
 changeScene(n<0?0:n,'none')
}
function settle(){
 connectLine(-1,index,false)
 ownMotion.forEach(a=>a.cancel())
 ownMotion.clear()
 panels.forEach(panel=>panel.classList.remove('retiring'))
 busy=false
 if(!noMotion()&&index===0)playName()
}
$('#pause').addEventListener('click',settle)
window.addEventListener('hashchange',byLocation)
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#"]')
 if(!link||e.ctrlKey||e.metaKey||e.shiftKey)return
 const n=panels.findIndex(panel=>'#'+panel.id===link.hash)
 if(n<0)return
 e.preventDefault()
 changeScene(n)
})
function canReadMore(dir){
 const panel=panels[index]
 return dir>0?panel.scrollHeight-panel.clientHeight-panel.scrollTop>2:panel.scrollTop>2
}
let pressure=0,lastWheel=0
window.addEventListener('wheel',e=>{
 if(document.querySelector("dialog[open]")||e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.target.closest('select,textarea,[data-lenis-prevent]'))return
 const dir=Math.sign(e.deltaY)
 if(canReadMore(dir)&&!busy)return
 e.preventDefault()
 const now=performance.now(),gap=now-lastWheel
 lastWheel=now
 if(busy){pressure=0;return}
 if(gap>170||Math.sign(pressure)!==dir)pressure=0
 pressure+=e.deltaY*(e.deltaMode?32:1)
 if(Math.abs(pressure)>42){changeScene(index+dir,'replace');pressure=0}
},{passive:false})
let startTouch
// iOS lets a panel bounce past its ends while the finger is down, so ignore that part.
function scrollSpot(){
 const panel=panels[index]
 return Math.max(0,Math.min(panel.scrollTop,panel.scrollHeight-panel.clientHeight))
}
window.addEventListener('touchstart',e=>{
 if(document.querySelector("dialog[open]")||e.touches.length!==1||e.target.closest('input,textarea,select,#solar,#globe,[data-lenis-prevent]')){startTouch=null;return}
 startTouch={y:e.touches[0].clientY,top:scrollSpot()}
},{passive:true})
window.addEventListener('touchend',e=>{
 if(!startTouch||busy||document.querySelector("dialog[open]"))return
 const delta=startTouch.y-e.changedTouches[0].clientY,dir=Math.sign(delta)
 if(Math.abs(delta)>46&&Math.abs(startTouch.top-scrollSpot())<3&&!canReadMore(dir))changeScene(index+dir,'replace')
 startTouch=null
},{passive:true})
window.addEventListener('keydown',e=>{
 if(document.querySelector("dialog[open]")||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,textarea,select')||e.key===' '&&e.target.closest('button'))return
 const dir=({ArrowDown:1,ArrowUp:-1,PageDown:1,PageUp:-1,' ':e.shiftKey?-1:1})[e.key]
 if(dir){
  e.preventDefault()
  if(busy)return
  if(canReadMore(dir))panels[index].scrollBy({top:dir*innerHeight*.65,behavior:noMotion()?'instant':'smooth'})
  else changeScene(index+dir,'replace')
 }else if(e.key==='Home'||e.key==='End'){
  e.preventDefault()
  changeScene(e.key==='Home'?0:panels.length-1)
 }
})
panels.forEach(el=>el.tabIndex=-1)
document.documentElement.classList.add('cinema')
byLocation()

function alignLine(){
 if(serviceScene(index)&&!busy)connectLine(-1,index,false)
}
window.addEventListener('resize',alignLine)
document.fonts.ready.then(alignLine)
panels.forEach(panel=>panel.addEventListener('scroll',alignLine,{passive:true}))
