const stack=[
 ['nextjs','Next.js','Our main framework for building fast websites and full-stack applications with React.','React සමඟ වේගවත් වෙබ් අඩවි සහ යෙදුම් තැනීමට අප භාවිත කරන ප්‍රධාන රාමුව.','React உடன் வேகமான இணையதளங்களையும் முழுமையான செயலிகளையும் உருவாக்கும் எங்கள் முதன்மைக் கட்டமைப்பு.'],
 ['java','Java','Application servers and business software.','ව්‍යාපාර මෘදුකාංග සහ සේවාදායක යෙදුම්.','வணிக மென்பொருள் மற்றும் சேவையகச் செயலிகள்.'],
 ['rust','Rust','Fast, memory-safe systems software.','වේගවත් සහ මතක ආරක්ෂාව සහිත මෘදුකාංග.','நினைவகப் பாதுகாப்புடன் வேகமான மென்பொருள்.'],
 ['cplusplus','C++','Performance-critical applications and native tools.','ඉහළ කාර්යසාධනයක් අවශ්‍ය යෙදුම්.','அதிக வேகத்தில் இயங்கும் செயலிகள்.'],
 ['csharp','C#','Desktop applications and .NET services.','පරිගණක යෙදුම් සහ .NET සේවා.','கணினிச் செயலிகள் மற்றும் .NET சேவைகள்.'],
 ['php','PHP','Server-side development for websites, business systems and APIs.','වෙබ් අඩවි, ව්‍යාපාර පද්ධති සහ API සඳහා සේවාදායක කේතය.','இணையதளங்கள், வணிக அமைப்புகள் மற்றும் API க்கான சேவையக நிரலாக்கம்.'],
 ['react','React','Interactive interfaces built from reusable components.','නැවත භාවිත කළ හැකි කොටස් සහිත අතුරුමුහුණත්.','மீண்டும் பயன்படுத்தக்கூடிய கூறுகளால் உருவாகும் இடைமுகங்கள்.'],
 ['typescript','TypeScript','Type checking for JavaScript projects.','JavaScript කේතයේ දත්ත වර්ග පරීක්ෂාව.','JavaScript நிரல்களில் தரவு வகைச் சரிபார்ப்பு.'],
 ['tailwindcss','Tailwind CSS','Responsive layouts and consistent styling.','සියලු තිර සඳහා ගැළපෙන වෙබ් සැලසුම්.','அனைத்துத் திரைகளுக்கும் ஏற்ற வடிவமைப்பு.'],
 ['nodejs','Node.js','Server-side JavaScript for APIs and live updates.','API සහ සජීවී යාවත්කාලීන සඳහා JavaScript.','API மற்றும் நேரடி புதுப்பிப்புகளுக்கான JavaScript.'],
 ['mongodb','MongoDB','Flexible document storage for application data.','යෙදුම් දත්ත ලේඛන ලෙස ගබඩා කිරීම.','செயலி தரவை ஆவணங்களாகச் சேமித்தல்.'],
 ['postgresql','PostgreSQL','Relational databases for transactions and reporting.','ගනුදෙනු හා වාර්තා සඳහා සම්බන්ධිත දත්ත සමුදා.','பரிவர்த்தனைகள் மற்றும் அறிக்கைகளுக்கான தரவுத்தளம்.'],
 ['firebase','Firebase','App authentication, notifications and real-time data.','පරිශීලක තහවුරු කිරීම, දැනුම්දීම් සහ සජීවී දත්ත.','பயனர் சரிபார்ப்பு, அறிவிப்புகள் மற்றும் நேரடித் தரவு.'],
 ['docker','Docker','Package apps and their dependencies into containers.','යෙදුම් සහ අවශ්‍ය කොටස් එක්ව ඇසුරුම් කිරීම.','செயலிகளையும் அவற்றின் சார்புகளையும் தொகுத்தல்.'],
 ['amazonwebservices','AWS','Cloud infrastructure, storage and hosting.','වලාකුළු යටිතල පහසුකම් හා දත්ත ගබඩා.','மேகக் கட்டமைப்பு, சேமிப்பு மற்றும் ஹோஸ்டிங்.'],
 ['figma','Figma','Design systems and clickable prototypes.','නිර්මාණ පද්ධති සහ ක්‍රියාකාරී ආදර්ශ.','வடிவமைப்பு அமைப்புகள் மற்றும் செயல்படும் மாதிரிகள்.'],
 ['wordpress','WordPress','Websites with an editable content management system.','අන්තර්ගතය පහසුවෙන් වෙනස් කළ හැකි වෙබ් අඩවි.','உள்ளடக்கத்தை எளிதில் மாற்றக்கூடிய இணையதளங்கள்.'],
 ['javascript','JavaScript','Interactive behavior in the browser.','වෙබ් පිටුවල අන්තර්ක්‍රියා.','உலாவியில் ஊடாடும் அம்சங்கள்.'],
 ['html5','HTML5','The structure and meaning of web content.','වෙබ් අන්තර්ගතයේ ව්‍යුහය.','இணையப் பக்கங்களின் கட்டமைப்பு.'],
 ['css3','CSS','Web layouts, visual styling and animation.','වෙබ් පිටු සැලසුම් සහ සජීවීකරණය.','இணைய வடிவமைப்பு மற்றும் அசைவூட்டம்.'],
 ['mysql','MySQL','Structured data for web applications.','වෙබ් යෙදුම් සඳහා දත්ත ගබඩා.','இணையச் செயலிகளுக்கான தரவுத்தளம்.'],
 ['laravel','Laravel','PHP framework for web platforms and APIs.','වෙබ් පද්ධති සහ API සඳහා PHP රාමුව.','இணையத் தளங்கள் மற்றும் API க்கான PHP கட்டமைப்பு.'],
 ['kotlin','Kotlin','Native Android application development.','Android යෙදුම් සංවර්ධනය.','Android செயலி உருவாக்கம்.'],
 ['swift','Swift','Native apps for iPhone and iPad.','iPhone හා iPad යෙදුම්.','iPhone மற்றும் iPad செயலிகள்.'],
 ['python','Python','Automation, data processing and backend tools.','ස්වයංක්‍රීයකරණය සහ දත්ත සැකසුම.','தானியக்கமும் தரவுச் செயலாக்கமும்.']
]
const solarEl=$('#solar')
let selectedTech=0,orbitPaused=false,orbitDrag=null,orbitWidth=0
const tracks=[.199,.326,.457]
tracks.forEach(radius=>{
 const track=document.createElement('div')
 track.className='track'
 track.style.width=radius*200+'%'
 solarEl.append(track)
})
const worlds=stack.map(([file,name],i)=>{
 const planet=document.createElement('button')
 planet.className='world'
 planet.setAttribute('aria-label',name)
 planet.title=name
 planet.innerHTML='<img draggable="false" alt="" loading="lazy" decoding="async" src="tech/'+file+'.svg">'
 planet.style.setProperty('--tone',[256,201,16,209,286,222,185,217,178,125,142,207,38,202,30,334,205][i%17])
 planet.setAttribute('aria-haspopup','dialog')
 planet.onclick=()=>{if(!dragged)openPlanet(i)}
 solarEl.append(planet)
 return planet
})
function chooseTech(i){
 selectedTech=(i+stack.length)%stack.length
 const [file,name,...description]=stack[selectedTech]
 $('#techList').value=String(selectedTech)
 $('#techDemo').dataset.demo=/flutter|android|swift|kotlin/.test(file)?'Appointments':/sql|mongo/.test(file)?'Inventory':/react|next|tailwind|html/.test(file)?'Website':'Store'
 $('.tech-name img').src='tech/'+file+'.svg'
 $('.tech-name strong').textContent=name
 $('.chosen-tech p').textContent=local(...description)
 $('#techCount').textContent=String(selectedTech+1).padStart(2,'0')+' / '+stack.length
 worlds.forEach((el,k)=>el.setAttribute('aria-pressed',k===selectedTech))
 if(!document.body.classList.contains('stopped'))$('.chosen-tech').animate([{opacity:.3,transform:'translateX(-10px)'},{opacity:1,transform:'none'}],{duration:350})
}
// A counter-rotation keeps the SVGs upright. The browser interpolates
// transforms between two keyframes, with no per-frame DOM or layout work.
const flights=[]
const periods=[34000,51000,74000]
const flatOrbit=()=>['eco','off'].includes(document.documentElement.dataset.quality)
let orbitTime=0,flatFrame=0
// Project the same orbit onto the screen without a 3D layer per button.
function placePlanets(){
 flatFrame=0
 if(!flatOrbit())return
 worlds.slice(1).forEach((el,i)=>{
  const band=i<4?0:i<12?1:2
  const turns=(i-[0,4,12][band])/[4,8,12][band]+band*14/360
  const angle=(turns+(band===1?-1:1)*orbitTime/periods[band])*Math.PI*2
  const radius=tracks[band]*orbitWidth
  el.style.transform='translate(-50%,-50%) translate('+Math.cos(angle)*radius+'px,'+Math.sin(angle)*radius*.695+'px)'
 })
}
const universeEl=$('#universe')
function rebuildOrbits(width){
 if(!width||Math.abs(width-orbitWidth)<1)return
 orbitWidth=width
 const elapsed=flights[0]?.currentTime??orbitTime
 flights.splice(0).forEach(a=>a.cancel())
 orbitTime=elapsed
 if(flatOrbit()){
  placePlanets()
  kickOrbit()
  return
 }
 worlds.slice(1).forEach((el,i)=>{
  const band=i<4?0:i<12?1:2
  const phase=(i-[0,4,12][band])*360/[4,8,12][band]+band*14
  const radius=tracks[band]*width
  el.style.removeProperty('transform')
  const frame=angle=>({transform:'rotateX(46deg) rotateZ('+angle+'deg) translateX('+radius+'px) rotateZ('+(-angle)+'deg) rotateX(-46deg) translate(-50%,-50%)'})
  const a=el.animate([frame(phase),frame(phase+(band===1?-360:360))],{
   duration:periods[band],iterations:Infinity,easing:'linear'
  })
  a.currentTime=elapsed
  flights.push(a)
 })
 kickOrbit()
}
function kickOrbit(){
 $('#orbitPlay').hidden=['eco','off'].includes(document.documentElement.dataset.quality)
 const run=document.documentElement.dataset.quality!=='eco'&&universeEl.classList.contains('front')&&!orbitPaused&&!$('#techFocus').open&&!document.body.classList.contains('stopped')&&!orbitDrag&&!document.hidden
 for(const animation of flights){
  if(run && animation.playState!=='running')animation.play()
  if(!run && animation.playState!=='paused')animation.pause()
 }
}
let dragged=false
solarEl.addEventListener('pointerdown',e=>{
 dragged=false
 orbitDrag={start:e.clientX,time:flights[0]?.currentTime??orbitTime}
 kickOrbit()
})
solarEl.addEventListener('pointermove',e=>{
 if(!orbitDrag)return
 const d=e.clientX-orbitDrag.start
 if(Math.abs(d)>5){dragged=true;solarEl.setPointerCapture(e.pointerId)}
 if(dragged){
  const time=orbitDrag.time+d*34000/Math.max(orbitWidth,300)
  const positive=time<0?time+3774000:time
  if(flatOrbit()){
   orbitTime=positive
   if(!flatFrame)flatFrame=requestAnimationFrame(placePlanets)
  }else for(const animation of flights)animation.currentTime=positive
 }
})
function releaseOrbit(){if(orbitDrag){orbitDrag=null;kickOrbit();setTimeout(()=>dragged=false,50)}}
window.addEventListener('pointerup',releaseOrbit)
window.addEventListener('pointercancel',releaseOrbit)
solarEl.onfocusout=kickOrbit
$('#prevTech').onclick=()=>chooseTech(selectedTech-1)
$('#nextTech').onclick=()=>chooseTech(selectedTech+1)
$('#orbitPlay').onclick=()=>{
 orbitPaused=!orbitPaused
 $('#orbitPlay').textContent=orbitPaused?'▶':'Ⅱ'
 $('#orbitPlay').setAttribute('aria-label',orbitPaused?'Play orbit':'Pause orbit')
 kickOrbit()
}
new ResizeObserver(([entry])=>rebuildOrbits(entry.contentRect.width)).observe(solarEl)
document.addEventListener('visibilitychange',kickOrbit)
new MutationObserver(()=>{if(universeEl.classList.contains('front'))rebuildOrbits(solarEl.clientWidth);kickOrbit()}).observe($('#universe'),{attributes:true,attributeFilter:['class']})
window.addEventListener('qualitychange',()=>{
 orbitWidth=0
 if(universeEl.classList.contains('front'))rebuildOrbits(solarEl.clientWidth)
 kickOrbit()
})

const stages=[
 [['Consultation','සාකච්ඡාව','ஆலோசனை'],['Tell us who will use the product and what they need to do. We agree on scope, cost and a delivery plan.','භාවිත කරන්නන් හා අවශ්‍යතා හඳුනාගෙන වැඩ පරාසය, මිල හා කාලසටහන සැලසුම් කරමු.','பயனர்களையும் தேவைகளையும் அறிந்து செலவு, பணிவரம்பு மற்றும் கால அட்டவணையைத் தீர்மானிப்போம்.']],
 [['Design','සැලසුම','வடிவமைப்பு'],['Review the main screens and test a prototype before development begins.','සංවර්ධනයට පෙර තිර හා ක්‍රියාකාරී ආදර්ශ පරීක්ෂා කරන්න.','உருவாக்கத்திற்கு முன்பு திரைகளையும் மாதிரியையும் சோதிக்கலாம்.']],
 [['Development','සංවර්ධනය','உருவாக்கம்'],['We build the screens you reviewed and connect them to the tools you already use.','අතුරුමුහුණත් සාදා දත්ත සහ ඔබේ මෙවලම් සම්බන්ධ කරමු.','இடைமுகத்தை உருவாக்கி தரவையும் உங்கள் கருவிகளையும் இணைப்போம்.']],
 [['Testing','පරීක්ෂාව','சோதனை'],['We check key tasks across devices and fix issues before release.','විවිධ උපාංග මත ක්‍රියාකාරීත්වය පරීක්ෂා කර දෝෂ නිවැරදි කරමු.','பல சாதனங்களில் சோதித்து பிழைகளைச் சரிசெய்வோம்.']],
 [['Launch','දියත් කිරීම','வெளியீடு'],['We put it live, check that everything works and walk your team through it.','පද්ධතිය දියත් කර පරීක්ෂා කර ඔබේ කණ්ඩායමට මඟ පෙන්වමු.','வெளியீட்டிற்குப் பின் செயல்பாட்டைச் சரிபார்த்து உங்கள் குழுவை வழிநடத்துவோம்.']],
 [['Maintenance','නඩත්තුව','பராமரிப்பு'],['After launch, we monitor performance, handle updates and help resolve issues.','දියත් කිරීමෙන් පසු කාර්යසාධනය බලා යාවත්කාලීන සහ සහාය ලබා දෙමු.','வெளியீட்டிற்குப் பிறகு செயல்திறனைக் கண்காணித்து புதுப்பிப்புகளையும் ஆதரவையும் வழங்குவோம்.']]
]
let step=0
function showStep(i){
 step=i%stages.length
 $('.pathway').style.setProperty('--progress',step/5*100+'%')
 ;[...$('.pathway').children].forEach((b,k)=>{
  b.classList.toggle('reached',k<=step)
  b.setAttribute('aria-pressed',k===step)
 })
 $('#stepText').innerHTML='<h3>'+local(...stages[step][0])+'</h3><p>'+local(...stages[step][1])+'</p>'
 $('#stepNext').textContent=step===5?local('Start again ↻','නැවත බලන්න ↻','மீண்டும் பார்க்க ↻'):local('Next step →','ඊළඟ පියවර →','அடுத்த படி →')
 if(!document.body.classList.contains('stopped'))$('#stepText').animate([{opacity:0,translate:'0 15px'},{opacity:1,translate:'0'}],{duration:400})
}
stages.forEach(([name],i)=>{
 const b=document.createElement('button')
 b.innerHTML='<b>0'+(i+1)+'</b><span>'+local(...name)+'</span>'
 b.onclick=()=>showStep(i)
 $('.pathway').append(b)
})
$('#stepNext').onclick=()=>showStep(step+1)
showStep(0)

const stories=[
 ['FlyCargo Lanka','www.flycargolanka.lk',['Help senders arrange a shipment and check its status.','පාර්සලයක් යවා එහි තත්ත්වය සොයා බැලීම.','பொதியை அனுப்பி அதன் நிலையைக் கண்காணித்தல்.'],['Visitors can calculate fees, book a courier and track a package online.','මිල ගණනය, කුරියර් වෙන් කිරීම හා පාර්සල් සොයා බැලීම අන්තර්ජාලයෙන් කළ හැකිය.','கட்டணம் கணக்கிடுதல், கூரியர் பதிவு மற்றும் பொதிக் கண்காணிப்பு இணையத்தில் கிடைக்கின்றன.'],[['Booked','වෙන් කළා','பதிவு'],['In transit','ප්‍රවාහනයේ','பயணத்தில்'],['Delivered','භාර දුන්නා','வழங்கப்பட்டது']]],
 ['Josh Tours','www.joshtours.lk',['Help travelers find a rental vehicle and request a quote.','කුලී රථයක් තෝරා මිල විමසීම.','வாடகை வாகனத்தைத் தேர்ந்தெடுத்து விலை கேட்பது.'],['The website connects the fleet listing to quote requests and WhatsApp.','වාහන ලැයිස්තුවෙන් මිල ඉල්ලීම් හා WhatsApp වෙත යොමු කරයි.','வாகனப் பட்டியலிலிருந்து விலை கோரவும் WhatsApp மூலம் தொடர்புகொள்ளவும் முடியும்.'],[['Car','මෝටර් රථය','கார்'],['Van','වෑන් රථය','வேன்'],['SUV','SUV','SUV']]],
 ['Aarya Bathware','www.aaryahardware.lk',['Let customers explore products before placing an order.','ඇණවුමට පෙර භාණ්ඩ සොයා බැලීම.','ஆர்டர் செய்வதற்கு முன் பொருட்களைப் பார்வையிடுதல்.'],['Customers can browse the collection and add products to a shopping cart.','භාණ්ඩ නරඹා සාප්පු කරත්තයට එකතු කළ හැකිය.','பொருட்களைப் பார்த்து வண்டியில் சேர்க்கலாம்.'],[['Tap','කරාමය','குழாய்'],['Basin','බේසම','தொட்டி'],['Shower','ෂවර්','ஷவர்']]],
 ['SmartLabs','www.smartlabs.lk',['Help students choose a course and practice for English exams.','සිසුන්ට පාඨමාලාවක් තෝරා විභාගයට පුහුණු වීමට උපකාර කිරීම.','மாணவர்கள் பாடம் தேர்ந்து ஆங்கிலத் தேர்வுக்குப் பயிற்சி செய்தல்.'],['Students can access course information, level tests and an LMS portal.','පාඨමාලා තොරතුරු, මට්ටම් පරීක්ෂණ හා LMS ලබාගත හැකිය.','பாட விவரங்கள், நிலைச் சோதனை மற்றும் LMS தளம் கிடைக்கின்றன.'],[['PTE','PTE','PTE'],['IELTS','IELTS','IELTS'],['Grammar','ව්‍යාකරණ','இலக்கணம்']]]
]
let storyIndex=0
function showCase(n){
 storyIndex=(n+stories.length)%stories.length
 const [name,host,goal,result,choices]=stories[storyIndex]
 $('#caseInfo').innerHTML='<h2>'+name+'</h2><p>'+local(...goal)+'</p><strong>'+local('Live features','ක්‍රියාත්මක විශේෂාංග','செயலிலுள்ள அம்சங்கள்')+'</strong><p>'+local(...result)+'</p>'
 $('#siteName').textContent=host
 $('#liveSite').href='https://'+host
 $('#caseNumber').textContent='0'+(storyIndex+1)+' / 04'
 const demo=$('#caseDemo')
 demo.innerHTML='<small>'+local('Interactive example','ක්‍රියාකාරී ආදර්ශය','செயல்படும் மாதிரி')+'</small><h3></h3><div></div><output></output>'
 demo.querySelector('h3').textContent=local(...[
 ['Track a parcel','පාර්සලය සොයන්න','பொதியைக் கண்காணிக்க'],
 ['Choose a vehicle','වාහනය තෝරන්න','வாகனம் தேர்ந்தெடுக்க'],
 ['Add to cart','කරත්තයට දමන්න','வண்டியில் சேர்க்க'],
 ['Choose a course','පාඨමාලාව තෝරන්න','பாடத்தைத் தேர்ந்தெடுக்க']
 ][storyIndex])
 let cart=0
 const controls=demo.querySelector('div'),out=demo.querySelector('output')
 choices.forEach((text,i)=>{
  const button=document.createElement('button')
  button.textContent=local(...text)
  button.onclick=()=>{
   for(const b of controls.children)b.setAttribute('aria-pressed',b===button)
   out.textContent=[local('Shipping stage ','අදියර ','நிலை ')+(i+1)+'/3',local('Request a quote for ','මිල විමසන්න ','விலை கேட்க ')+button.textContent,local('Items in cart ','කරත්තයේ භාණ්ඩ ','வண்டியில் பொருட்கள் ')+(cart+1),button.textContent+local(' · Practice plan',' · පුහුණු සැලැස්ම',' · பயிற்சித் திட்டம்')][storyIndex]
   if(storyIndex===2)cart++
   out.style.setProperty('--fill',storyIndex===2?Math.min(100,cart*20)+'%':(i+1)*100/3+'%')
  }
  controls.append(button)
 })
 if(storyIndex!==2)controls.firstChild.click()
 else out.textContent=local('Your cart is empty','කරත්තය හිස්','வண்டி காலியாக உள்ளது')
 if(!document.body.classList.contains('stopped'))$('.sample').animate([{opacity:.35,transform:'rotateY(14deg)'},{opacity:1,transform:'none'}],{duration:500})
}
$('#casePrev').onclick=()=>showCase(storyIndex-1)
$('#caseNext').onclick=()=>showCase(storyIndex+1)
showCase(0)


// Buttons lean slightly towards the mouse.
let magnet,magnetFrame=0
function resetCursor(){
 cancelAnimationFrame(magnetFrame)
 if(magnet)magnet.style.removeProperty('translate')
 magnet=null
}
document.addEventListener('pointermove',e=>{
 if(document.documentElement.dataset.quality!=='full'||e.pointerType!=='mouse'||document.body.classList.contains('stopped')||document.querySelector("dialog[open]")||e.target.closest('input,textarea,select'))return resetCursor()
 const hit=e.target.closest('a,button,summary,canvas')
 const button=hit?.matches('button:not(.world,.card,#menu),.btn')?hit:null
 if(button!==magnet)resetCursor()
 magnet=button
 if(button){
  cancelAnimationFrame(magnetFrame)
  magnetFrame=requestAnimationFrame(()=>{
   const r=button.getBoundingClientRect()
   button.style.translate=(e.clientX-r.x-r.width/2)*.08+'px '+(e.clientY-r.y-r.height/2)*.13+'px'
  })
 }
})
document.documentElement.addEventListener('pointerleave',resetCursor)
function switchLanguage(code){
 language=code
 try{localStorage.setItem('esystemlk-language',code)}catch{}
 document.documentElement.lang=code
 $('#locale').value=code
 if(code!=='en'||document.body.dataset.translated)translate(document.body)
 document.body.dataset.translated=code
 if($('#systems').classList.contains('front'))render()
 chooseTech(selectedTech)
 stages.forEach(([name],i)=>$('.pathway').children[i].querySelector('span').textContent=local(...name))
 showStep(step)
 showCase(storyIndex)
 document.fonts.ready.then(()=>{if(typeof alignLine==='function')alignLine()})
 if(document.documentElement.classList.contains('cinema')&&!document.body.classList.contains('stopped'))$('main').animate([{opacity:.35},{opacity:1}],{duration:275})
}
$('#locale').onchange=e=>switchLanguage(e.target.value)
stack.forEach(([,name],i)=>$('#techList').add(new Option(name,String(i))))
$('#techList').onchange=e=>openPlanet(Number(e.target.value))
$('#techDemo').onclick=()=>closePlanet(true)
switchLanguage(language)
