const inbox = 'info@esystemlk.com'
const serviceRows = [
 ['code','Custom Software','Business systems, databases and API integrations.','Connect inventory, sales and reporting in one place, with dashboards and permissions for each role.'],
 ['mobile','Android Apps','Custom Android experiences for your customers and team.','We design, develop and test Android apps for phones and tablets, including booking, payments and notifications.'],
 ['mobile','iOS Apps','Custom apps for iPhone and iPad.','Connect your ordering system to an iOS app with live order tracking, customer accounts and push notifications.'],
 ['ads','Digital Marketing','Social campaigns, SEO, analytics and paid advertising.','Plan a content calendar, reach the right audience and measure which campaigns generate inquiries.'],
 ['code','Websites & Web Apps','Responsive business websites and interactive web applications.','We design the interface, prototype the main screens and build a site that works across phones and desktops.'],
 ['mobile','UI/UX Design','Research, wireframes and interactive prototypes.','Test how customers navigate your website or app before development begins.'],
 ['code','Cloud Hosting','Hosting, SSL setup and performance tuning.','We configure hosting, caching and monitoring to keep your website responsive.'],
 ['code','Maintenance & Support','Updates, security monitoring and bug fixes.','We troubleshoot issues, review performance and maintain your software after launch.'],
]
// Each row contains a category, title, summary, details and optional public link.
const systemRows = [
 ['Business','EBOT 2.1','Automate customer conversations on WhatsApp.','Link your account by QR code, schedule messages and review response activity from a dashboard.'],
 ['Desktop','MIRRA','Mirror an Android screen to a Windows PC.','Connect via USB or Wi-Fi. Premium adds OBS output, recording and keyboard mapping.','/mirra'],
 ['Desktop','CrossCore','Customize your crosshair for Windows games.','Choose a crosshair and access frame rate monitoring, screen capture and keyboard shortcuts.','/store'],
 ['Education','SmartLabs LMS','A learning management system for SmartLabs.','Visit the learning portal built for SmartLabs.','https://lms.smartlabs.lk'],
 ['Education','SmartLabs Register','Online registration for SmartLabs.','Open the registration portal for SmartLabs.','https://register.smartlabs.lk'],
 ['Web tools','Image Compressor','Reduce image file sizes for the web.','Prepare smaller images for your website or social posts.','/tools/image-compressor'],
 ['Web tools','Image Resizer','Change image dimensions online.','Resize a photo to suit your website or campaign.','/tools/image-resizer'],
 ['Web tools','PDF Watermark','Add a watermark to a PDF.','Mark a document before sharing it with a client or colleague.','/tools/pdf-watermark']
]
const $ = s => document.querySelector(s)
const icon = (id,cls='') => '<svg aria-hidden="true" class="'+cls+'"><use href="#'+id+'"/></svg>'
const dialog = $('dialog')
function show(html){
 $('#detail').innerHTML=html
 translate($('#detail'))
 if(!dialog.open) dialog.showModal()
}
function openContact(subject='New project'){
 show('<h2>Start a project</h2><p>'+local('Draft an email to ','ඊමේල් කරන්න ','மின்னஞ்சல் அனுப்புங்கள் ')+inbox+local(' or contact us on ',' හෝ ',' அல்லது ')+'<a href="https://wa.me/94765711396?text='+encodeURIComponent(subject)+'">WhatsApp</a>.</p><form><label>Tell us about your project<textarea required rows="4" placeholder="What would you like to build?"></textarea></label><button>Open email app '+icon('arrow','up')+'</button></form>')
 $('form').onsubmit=e=>{
  e.preventDefault()
  location.href='mailto:'+inbox+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent($('textarea').value)
 }
}
function card([type,name,summary,details,url],service=false){
 const b=document.createElement('button')
 b.className='card'
 const categoryIcon=({'Business':'business','Desktop':'desktop','Education':'education','Web tools':'tools'})[type]
 const picture='<i aria-hidden="true" class="pack '+categoryIcon+'"></i>'
 b.innerHTML=(service?'<i>'+icon(type)+'</i>':picture+'<span>'+type+'</span>')+icon('arrow','up')+'<h3>'+name+'</h3><p>'+summary+'</p>'
 b.onclick=()=>{
  show('<div class="label">'+(service?'Service':type)+'</div><h2>'+name+'</h2><p>'+details+'</p>'+(url?'<a class="visit" href="'+url+'">'+local('Open ','බලන්න ','திறக்க ')+name+' ↗</a>':'')+'<button id="ask">Discuss this project '+icon('arrow')+'</button>')
  $('#ask').onclick=()=>openContact(name)
  $('#ask').focus()
 }
 return b
}
document.querySelectorAll('[data-service]').forEach(button=>{
 button.onclick=()=>card(serviceRows[Number(button.dataset.service)],true).click()
})
$('#extras').onclick=()=>{
 show('<h2>More services</h2>'+serviceRows.slice(4).map(([,name,summary,details],i)=>'<details><summary><i class="pack '+["desktop","software","cloud","tools"][i]+'" aria-hidden="true"></i>'+name+'</summary><p>'+summary+' '+details+'</p></details>').join('')+'<button id="ask">Start a project</button>')
 $('#ask').onclick=()=>openContact()
}
const category=$('.filters select'),search=$('input')
new Set(systemRows.map(row=>row[0])).forEach(name=>category.add(new Option(name,name)))
function render(){
 const rows=systemRows.filter(row=>(!category.value||category.value===row[0])&&(row.join(' ')+' '+row.map(tr).join(' ')).toLowerCase().includes(search.value.trim().toLowerCase()))
 $('#results').replaceChildren(...rows.map(row=>card(row)))
 if(!rows.length) $('#results').textContent='No matches. Try another search or category.'
 translate($('#results'))
}
search.oninput=category.onchange=render
render()
$('.close').onclick=()=>dialog.close()
document.querySelectorAll('[data-contact]').forEach(b=>b.onclick=()=>openContact())
function toggle(open){
 $('#nav').classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',open)
 $('#menu').textContent=open?'×':'☰'
}
$('#menu').onclick=()=>toggle(!$('#nav').classList.contains('open'))
$('#nav').onclick=()=>toggle(false)
const links=[...document.querySelectorAll('nav a')]
