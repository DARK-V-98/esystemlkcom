const inbox = 'info@esystemlk.com'
const serviceRows = [
 ['code','Custom Software','Business systems, databases and API integrations.','Connect inventory, sales and reporting in one place, with dashboards and permissions for each role.'],
 ['mobile','Android Apps','Custom Android experiences for your customers and team.','We design, develop and test Android apps for phones and tablets, including booking, payments and notifications.'],
 ['mobile','iOS Apps','Custom apps for iPhone and iPad.','Connect your ordering system to an iOS app with live order tracking, customer accounts and push notifications.'],
 ['ads','Digital Marketing','Social campaigns, SEO, analytics and paid advertising.','Plan a content calendar, reach the right audience and measure which campaigns generate inquiries.'],
 ['code','Websites & Web Apps','Responsive business websites and interactive web applications.','We design the interface, prototype the main screens and build a site that works across phones and desktops.'],
 ['mobile','Game Development','Games for phones, PCs and the browser.','We start with a playable prototype, then build the levels, art and sound and help you release the game.'],
 ['mobile','UI/UX Design','Research, wireframes and interactive prototypes.','Test how customers navigate your website or app before development begins.'],
 ['code','Cloud Hosting','Hosting, SSL setup and performance tuning.','We configure hosting, caching and monitoring to keep your website responsive.'],
 ['code','Maintenance & Support','Updates, security monitoring and bug fixes.','We troubleshoot issues, review performance and maintain your software after launch.'],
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
function openService([,name,summary,details]){
 show('<div class="label">Service</div><h2>'+name+'</h2><p>'+details+'</p><button id="ask">Discuss this project '+icon('arrow')+'</button>')
 $('#ask').onclick=()=>openContact(name)
 $('#ask').focus()
}
document.querySelectorAll('[data-service]').forEach(button=>{
 button.onclick=()=>openService(serviceRows[Number(button.dataset.service)])
})
$('#extras').onclick=()=>{
 show('<h2>More services</h2>'+serviceRows.slice(4).map(([,name,summary,details],i)=>'<details><summary><i class="pack '+["desktop","android","software","cloud","tools"][i]+'" aria-hidden="true"></i>'+name+'</summary><p>'+summary+' '+details+'</p></details>').join('')+'<button id="ask">Start a project</button>')
 $('#ask').onclick=()=>openContact()
}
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
