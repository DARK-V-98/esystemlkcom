const glyphs={
 E:'M68 6H5V56H68M5 31H56',
 S:'M68 6H18C0 6 0 31 18 31H53C72 31 72 56 53 56H3',
 Y:'M2 4L35 33L68 4M35 33V60',
 T:'M0 6H70M35 6V60',
 M:'M4 60V6L37 41L70 6V60',
 L:'M5 2V56H68',
 K:'M6 2V60M68 3L31 31L68 59M5 31H31'
}
$('#wordmark').innerHTML=[...'ESYSTEMLK'].map((c,i)=>`<g transform="translate(${i*131} 0)"><path d="${glyphs[c]}" style="--n:${i}"/></g>`).join('')
for(const host of [$('.sky'),...document.querySelectorAll('.chapter'),$('#work'),$('#universe'),$('#journey'),$('#systems'),$('#about')]){
 const field=document.createElement('div')
 field.className='stars'
 field.setAttribute('aria-hidden','true')
 field.innerHTML=Array.from({length:host.matches('.sky')?70:46},()=>`<i style="left:${100*Math.random()}%;top:${100*Math.random()}%;scale:${.3+Math.random()*.7};animation-delay:-${Math.random()*10}s"></i>`).join('')
 host.append(field)
}
const globeEl=$('#globe'),ctx=globeEl.getContext('2d')
const calm=matchMedia('(prefers-reduced-motion: reduce)')
// Build a geographic land mask once, then project its dots and coastline together.
const rad=Math.PI/180
function buildEarth(){
 const mask=document.createElement('canvas')
 mask.width=2160;mask.height=1080
 const pen=mask.getContext('2d')
 const shore=[]
 pen.beginPath()
 for(const ring of coasts){
  const edge=[]
  for(let j=0;j<ring.length;j+=2){
   const lng=ring[j]/100,lat=ring[j+1]/100
   const x=(180+lng)*6,y=(90-lat)*6
   if(!j)pen.moveTo(x,y)
   else pen.lineTo(x,y)
   const point=vector(lat,lng)
   if(!edge.length||Math.hypot(...point.map((v,k)=>v-edge.at(-1)[k]))>.008)edge.push(point)
  }
  pen.closePath()
  if(edge.length>2)shore.push(edge)
 }
 pen.fill('evenodd')
 const maskData=pen.getImageData(0,0,2160,1080).data
 const land=[]
 for(let row=0;row<164;row++){
  const lat=row*1.1-89.8
  const step=1.1/Math.cos(lat*rad)
  for(let lng=-180;lng<180;lng+=step){
   const offset=Math.floor((90-lat)*6)*2160+Math.floor((lng+180)*6)
   if(maskData[offset*4+3]>100)land.push(vector(lat,lng))
  }
 }
 return {land,shore}
}
function vector(lat,lng){
 const radius=Math.cos(lat*rad)
 return [radius*Math.sin(lng*rad),Math.sin(lat*rad),radius*Math.cos(lng*rad)]
}
const earth=buildEarth()
// Pixel offsets keep multiple pins at one location distinguishable.
const pins=[
 [6.9271,79.8612,-13,9],[6.9271,79.8612,0,18],[6.9271,79.8612,0,0],
 [7.1895,79.8587,-9,-16],[7.1895,79.8587,6,-19],
 [7.169,79.889,16,-6],[6.899,79.918,15,10],
 [19.076,72.878],[12.972,77.595],
 [51.507,-.128,5,6],[53.48,-2.24,-5,-6],
 [40.713,-74.006],[34.052,-118.244],
 [35.676,139.65],[31.23,121.47],[52.52,13.405]
].map(([lat,lng,dx=0,dy=0])=>({point:vector(lat,lng),dx,dy}))
// Each trip starts at the central Colombo pin. Follow a great circle and
// lift the middle of the flight above the globe, keeping both endpoints fixed.
const tripOrigin=pins[2]
const trips=[
 [7,72,19],[8,82,15],[14,97,22],[13,108,25],[15,49,30],
 [9,37,32],[10,27,35],[11,6,42],[12,-4,52]
].map(([id,lon,lat])=>{
 const end=pins[id],a=tripOrigin.point,b=end.point
 const arc=Math.acos(a.reduce((sum,v,i)=>sum+v*b[i],0))
 const points=Array.from({length:121},(_,i)=>{
  const f=i/120
  const lift=1+Math.min(.105,.45*arc)*Math.sin(Math.PI*f)
  return a.map((v,k)=>lift*(v*Math.sin((1-f)*arc)+b[k]*Math.sin(f*arc))/Math.sin(arc))
 })
 return {id,lon,lat,points,end}
})
const tripTime=3.6
let longitude=67,latitude=21,clock=0,visible=false,loop=0,last=0,drag=null,hold=0
const radius=355
function drawRoutes(project,playing){
 const position=clock/tripTime
 const index=Math.floor(position)%trips.length
 const phase=position%1
 ctx.save()
 ctx.lineCap='round'
 ctx.lineJoin='round'
 for(let age=2;age>=0;age--){
  if(age>Math.floor(position)&&playing)continue
  const trip=trips[(index+trips.length-age)%trips.length]
  const progress=age||!playing?1:Math.max(0,Math.min(1,(phase-.11)/.68))
  const count=Math.round(progress*120)
  if(!count)continue
  const points=trip.points.slice(0,count+1).map((v,i)=>{
   const pt=project(v)
   pt.x+=trip.end.dx*i/120
   pt.y+=trip.end.dy*i/120
   return pt
  })
  function path(start){
   ctx.beginPath()
   let linked=false
   for(let i=start;i<points.length;i++){
    const pt=points[i]
    if(pt.visible){
     if(linked)ctx.lineTo(pt.x,pt.y)
     else ctx.moveTo(pt.x,pt.y)
    }
    linked=pt.visible
   }
  }
  const opacity=age===0?1:age===1 ? .5-.25*phase:.25*(1-phase)
  path(0)
  ctx.globalAlpha=opacity
  ctx.strokeStyle='#8942ff99';ctx.lineWidth=8;ctx.stroke()
  ctx.strokeStyle='#8ef6ff';ctx.lineWidth=2.6;ctx.stroke()
  const tip=points.at(-1)
  if(age||!tip.visible)continue
  path(Math.max(0,count-19))
  ctx.lineWidth=4;ctx.strokeStyle='#f0ffff';ctx.shadowColor='#48eaff';ctx.shadowBlur=13;ctx.stroke()
  ctx.beginPath();ctx.arc(tip.x,tip.y,6,0,Math.PI*2)
  ctx.fillStyle='#fff';ctx.fill()
  if(progress===1&&playing){
   const pulse=(phase-.79)/.21
   ctx.beginPath();ctx.arc(tip.x,tip.y,9+pulse*28,0,Math.PI*2)
   ctx.globalAlpha=1-pulse;ctx.lineWidth=3;ctx.stroke()
  }
  ctx.shadowBlur=0
 }
 ctx.restore()
}
const ocean=ctx.createRadialGradient(240,170,15,390,390,370)
ocean.addColorStop(0,'#231861')
ocean.addColorStop(.8,'#0a0c26')
ocean.addColorStop(.94,'#15104d')
ocean.addColorStop(1,'#5742b2')
function drawGlobe(t){
 loop=0
 if(!visible)return
 const playing=!document.body.classList.contains('stopped')
 if(!t||t-last>=40){
  const delta=t&&last?Math.min(90,t-last):0
  last=t
  if(playing){
   clock+=delta/1000
   if(!drag&&t>hold){
    const trip=trips[Math.floor(clock/tripTime)%trips.length]
    const blend=1-Math.exp(-delta/780)
    const distance=trip.lon-longitude
    longitude+=(distance-360*Math.round(distance/360))*blend
    latitude+=(trip.lat-latitude)*blend
   }
  }
  const c=Math.cos(longitude*rad),s=Math.sin(longitude*rad)
  const ct=Math.cos(latitude*rad),st=Math.sin(latitude*rad)
  let x,y,z
  function project(v){
   const depth=v[0]*s+v[2]*c
   z=v[1]*st+depth*ct
   x=400+radius*(v[0]*c-v[2]*s)
   y=400-radius*(v[1]*ct-depth*st)
   return z>0
  }
  ctx.clearRect(0,0,800,800)
  ctx.beginPath();ctx.arc(400,400,radius,0,Math.PI*2)
  ctx.fillStyle=ocean;ctx.fill()
  ctx.strokeStyle='#a49bff';ctx.lineWidth=1.5;ctx.stroke()
  ctx.beginPath()
  for(const edge of earth.shore){
   let active=false
   for(const v of edge){
    if(!project(v)){active=false;continue}
    if(active)ctx.lineTo(x,y)
    else ctx.moveTo(x,y)
    active=true
   }
  }
  ctx.strokeStyle='#9488efac';ctx.lineWidth=1.25;ctx.stroke()
  ctx.fillStyle='#9482ff'
  for(const point of earth.land){
   if(!project(point))continue
   const r=1.1+.75*z
   ctx.fillRect(x-r,y-r,r*2,r*2)
  }
  drawRoutes(point=>{
   const front=project(point)
   return {x,y,visible:front||Math.hypot(x-400,y-400)>radius}
  },playing)
  const placed=[]
  pins.forEach(({point,dx,dy},i)=>{
   if(!project(point))return
   x+=dx;y+=dy
   const pulse=playing ? .5+.5*Math.sin(clock*3.8+i*1.6):.7
   ctx.globalAlpha=Math.min(1,z*7)*(.55+.45*pulse)
   ctx.beginPath();ctx.arc(x,y,6+6*pulse,0,Math.PI*2)
   ctx.fillStyle='#ff5bca55';ctx.fill()
   ctx.strokeStyle='#ff88eb99';ctx.stroke()
   placed.push([x,y,pulse,z])
  })
  for(const [cx,cy,pulse,depth] of placed){
   ctx.globalAlpha=Math.min(1,depth*8)
   ctx.beginPath();ctx.arc(cx,cy,4+pulse*1.3,0,Math.PI*2)
   ctx.fillStyle='#ff70d6';ctx.fill()
   ctx.beginPath();ctx.arc(cx,cy,1.8+pulse*1.4,0,Math.PI*2)
   ctx.fillStyle='#fff';ctx.fill()
  }
  ctx.globalAlpha=1
 }
 if(playing)loop=requestAnimationFrame(drawGlobe)
}
function redraw(){cancelAnimationFrame(loop);drawGlobe(0)}
new IntersectionObserver(([e])=>{visible=e.isIntersecting;redraw()}).observe(globeEl)
globeEl.addEventListener('pointerdown',e=>{
 drag={x:e.clientX,lon:longitude}
 globeEl.setPointerCapture(e.pointerId)
})
globeEl.addEventListener('pointermove',e=>{
 if(!drag)return
 longitude=drag.lon-(e.clientX-drag.x)*170/globeEl.clientWidth
 redraw()
})
globeEl.onlostpointercapture=()=>{drag=null;hold=performance.now()+2200}
globeEl.addEventListener('keydown',e=>{
 if(!['ArrowLeft','ArrowRight'].includes(e.key))return
 e.preventDefault()
 longitude+=e.key==='ArrowRight'?15:-15
 hold=performance.now()+2400
 redraw()
})
// Visitors whose device asks for less motion start paused; pressing play turns motion on and is remembered.
function setStopped(stopped){
 document.body.classList.toggle('stopped',stopped)
 document.documentElement.classList.toggle('play',!stopped)
 try{localStorage.setItem('motion',stopped?'off':'on')}catch{}
 $('#pause').setAttribute('aria-label',stopped?'Resume motion':'Pause motion')
 $('#pause path').setAttribute('d',stopped?'M8 5L19 12L8 19Z':'M9 6V18M15 6V18')
 redraw()
}
$('#pause').onclick=()=>setStopped(!document.body.classList.contains('stopped'))
if(calm.matches&&!document.documentElement.classList.contains('play'))setStopped(true)
