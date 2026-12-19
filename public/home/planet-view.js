/* Examples of possible deliverables, separate from verified portfolio work. */
const buildTypes={
 store:['Online stores and product catalogs','අන්තර්ජාල වෙළඳසැල් හා නිෂ්පාදන ලැයිස්තු','இணையக் கடைகள் மற்றும் தயாரிப்புப் பட்டியல்கள்'],
 portal:['Customer portals and account dashboards','පාරිභෝගික ද්වාර හා ගිණුම් පුවරු','வாடிக்கையாளர் தளங்கள் மற்றும் கணக்கு முகப்புகள்'],
 site:['Fast, search-friendly business websites','වේගවත්, සෙවීමට පහසු ව්‍යාපාර වෙබ් අඩවි','வேகமான, தேடலுக்கு ஏற்ற வணிகத் தளங்கள்'],
 stock:['Stock and sales management systems','තොග හා විකුණුම් කළමනාකරණ පද්ධති','இருப்பு மற்றும் விற்பனை மேலாண்மை'],
 api:['APIs connecting apps and business systems','යෙදුම් හා පද්ධති සම්බන්ධ කරන API','செயலிகளையும் வணிக அமைப்புகளையும் இணைக்கும் API'],
 billing:['Billing and invoice workflows','ගෙවීම් හා බිල්පත් පද්ධති','கட்டண மற்றும் விலைப்பட்டியல் செயல்முறைகள்'],
 file:['High-speed file processing tools','වේගවත් ගොනු සැකසුම් මෙවලම්','வேகமான கோப்புச் செயலாக்கக் கருவிகள்'],
 desk:['Desktop utilities and productivity apps','පරිගණක මෙවලම් හා කාර්යක්ෂමතා යෙදුම්','கணினிப் பயன்பாடுகள் மற்றும் செயலிகள்'],
 data:['Data import and conversion tools','දත්ත ආනයනය හා පරිවර්තනය','தரவு இறக்குமதி மற்றும் மாற்றக் கருவிகள்'],
 media:['Screen capture and media processing','තිර පටිගත කිරීම හා මාධ්‍ය සැකසීම','திரைப்பதிவும் ஊடகச் செயலாக்கமும்'],
 live:['Live reporting dashboards','සජීවී වාර්තා පුවරු','நேரடி அறிக்கை முகப்புகள்'],
 book:['Booking and scheduling tools','වෙන් කිරීම් හා කාලසටහන්','முன்பதிவு மற்றும் அட்டவணைக் கருவிகள்'],
 ui:['Reusable interface components','නැවත භාවිත කළ හැකි අතුරුමුහුණත් කොටස්','மீண்டும் பயன்படுத்தக்கூடிய இடைமுகக் கூறுகள்'],
 forms:['Interactive forms and price calculators','ක්‍රියාකාරී පෝරම හා මිල ගණක','ஊடாடும் படிவங்கள் மற்றும் விலைக் கணிப்பான்கள்'],
 pages:['Responsive campaign pages','සෑම තිරයකටම ගැළපෙන ප්‍රචාරක පිටු','அனைத்துத் திரைகளுக்கும் ஏற்ற விளம்பரப் பக்கங்கள்'],
 track:['Real-time delivery tracking','සජීවී බෙදාහැරීම් තොරතුරු','நேரடி விநியோகக் கண்காணிப்பு'],
 alerts:['Order alerts and notifications','ඇණවුම් පිළිබඳ දැනුම්දීම්','ஆர்டர் அறிவிப்புகள்'],
 profiles:['Customer profiles and preferences','පාරිභෝගික පැතිකඩ හා මනාප','வாடிக்கையாளர் சுயவிவரங்கள் மற்றும் விருப்பங்கள்'],
 records:['Searchable product and order records','සෙවිය හැකි භාණ්ඩ හා ඇණවුම් වාර්තා','தேடக்கூடிய பொருள் மற்றும் ஆர்டர் பதிவுகள்'],
 reports:['Automated business reports','ස්වයංක්‍රීය ව්‍යාපාර වාර්තා','தானியங்கி வணிக அறிக்கைகள்'],
 login:['Mobile sign-in and account setup','ජංගම ප්‍රවේශය හා ගිණුම් සැකසුම','கைபேசி உள்நுழைவு மற்றும் கணக்கு அமைப்பு'],
 deploy:['Automated app deployments','ස්වයංක්‍රීය යෙදුම් ස්ථාපනය','தானியங்கி செயலி வெளியீடு'],
 env:['Consistent test and production environments','පරීක්ෂණ සහ භාවිතයට සමාන පරිසර','சீரான சோதனை மற்றும் இயக்கச் சூழல்கள்'],
 cloud:['Cloud-hosted applications','ක්ලවුඩ් මත ධාවනය වන යෙදුම්','மேகத்தில் இயங்கும் செயலிகள்'],
 backup:['File storage and backups','ගොනු ගබඩා හා උපස්ථ','கோப்புச் சேமிப்பும் காப்புப் பிரதிகளும்'],
 design:['Clickable website and app prototypes','වෙබ් හා යෙදුම් ආදර්ශ','ஊடாடும் தள மற்றும் செயலி மாதிரிகள்'],
 cms:['Editable websites and company blogs','සංස්කරණය කළ හැකි වෙබ් හා බ්ලොග් අඩවි','திருத்தக்கூடிய தளங்கள் மற்றும் வலைப்பதிவுகள்'],
 motion:['Animated product showcases','සජීවීකරණය කළ නිෂ්පාදන දර්ශන','அசைவூட்டப்பட்ட தயாரிப்பு விளக்கங்கள்'],
 android:['Android apps for field teams','ක්ෂේත්‍ර කණ්ඩායම් සඳහා Android යෙදුම්','களப் பணியாளர்களுக்கான Android செயலிகள்'],
 ios:['Native iPhone and iPad apps','iPhone හා iPad යෙදුම්','iPhone மற்றும் iPad செயலிகள்']
}
const builtWith={
 nextjs:'site store portal', java:'stock billing api', rust:'file desk data', cplusplus:'media desk file',
 csharp:'desk billing stock', php:'portal book api', react:'live ui forms', typescript:'portal api live',
 tailwindcss:'ui pages portal', nodejs:'api track alerts', mongodb:'records profiles', postgresql:'records stock reports',
 firebase:'login alerts track', docker:'deploy env', amazonwebservices:'cloud backup deploy', figma:'design ui',
 wordpress:'cms store pages', javascript:'forms motion live', html5:'site forms pages', css3:'motion ui pages',
 mysql:'records billing stock', laravel:'book portal api', kotlin:'android book track', swift:'ios alerts book', python:'reports data api'
}
const focusDialog=$('#techFocus')
const focusWorld=$('.focus-world')
let zoomAnimations=[],zoomClosing=false,returnPlanet
function stopZoom(){
 zoomAnimations.forEach(a=>a.cancel())
 zoomAnimations=[]
}
function zoomPlanet(out){
 stopZoom()
 const start=returnPlanet.getBoundingClientRect()
 const end=focusWorld.getBoundingClientRect()
 const x=start.left+start.width/2-end.left-end.width/2
 const y=start.top+start.height/2-end.top-end.height/2
 const tripOrigin='translate3d('+x+'px,'+y+'px,0) scale('+start.width/end.width+')'
 const duration=out?640:850
 const move=(node,frames)=>{
  const a=node.animate(frames,{duration,easing:out?'cubic-bezier(.55,.04,.25,1)':'cubic-bezier(.2,.72,.19,1)',direction:out?'reverse':'normal',fill:'both'})
  zoomAnimations.push(a)
  return a
 }
 move($('.veil'),[{opacity:0},{opacity:1}])
 move($('.cosmos'),[{transform:'none'},{transform:'scale(1.55)'}])
 move($('.focus-info'),[{opacity:0,transform:'translateY(20px)'},{opacity:0,offset:.32},{opacity:1,transform:'none'}])
 const last=move(focusWorld,[{transform:tripOrigin},{transform:'translate3d(0,0,0) scale(1)'}])
 if(out)last.onfinish=finishZoom
}
function openPlanet(i){
 if(focusDialog.open)return
 chooseTech(i)
 returnPlanet=worlds[i]
 const [file,name,...description]=stack[i]
 focusWorld.style.setProperty('--tone',returnPlanet.style.getPropertyValue('--tone'))
 focusWorld.classList.toggle('sun',i===0)
 focusWorld.querySelector('img').src='tech/'+file+'.svg'
 $('#focusName').textContent=name
 $('#focusIntro').textContent=local(...description)
 $('#focusLabel').textContent=local('Technology universe','තාක්ෂණ විශ්වය','தொழில்நுட்பப் பிரபஞ்சம்')+' · '+String(i+1).padStart(2,'0')
 $('#buildLabel').textContent=local('What we can build','අපට නිර්මාණය කළ හැකි දේ','எங்களால் உருவாக்க முடிவது')
 $('#buildList').replaceChildren(...builtWith[file].split(' ').map(key=>{
  const li=document.createElement('li')
  li.textContent=local(...buildTypes[key])
  return li
 }))
 $('#goBack').textContent=local('← Back to universe','← විශ්වයට ආපසු','← பிரபஞ்சத்திற்குத் திரும்பு')
 resetCursor()
 focusDialog.showModal()
 focusDialog.scrollTop=0
 kickOrbit()
 returnPlanet.style.visibility='hidden'
 if(!noMotion())zoomPlanet(false)
}
function finishZoom(){
 stopZoom()
 returnPlanet.style.visibility=''
 focusDialog.close()
 zoomClosing=false
 returnPlanet.focus({preventScroll:true})
 kickOrbit()
}
function closePlanet(immediate=false){
 if(!focusDialog.open)return
 if(immediate||noMotion())return finishZoom()
 if(zoomClosing)return
 zoomClosing=true
 // Restore the unscaled universe before measuring the return position.
 stopZoom()
 zoomPlanet(true)
}
$('#goBack').onclick=()=>closePlanet()
focusDialog.oncancel=e=>{e.preventDefault();closePlanet()}
focusDialog.onclick=e=>{if(e.target===focusDialog||e.target.matches('.veil,.focus-layout'))closePlanet()}
window.addEventListener('resize',()=>{if(focusDialog.open)closePlanet(true)})
