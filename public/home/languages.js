let language='en'
try{language=localStorage.getItem('esystemlk-language')||'en'}catch{}
const local=(en,si,ta)=>({en,si,ta})[language]||en
const words=new Map()
function phrases(rows){
 for(const line of rows.trim().split('\n')){
  const [en,si,ta]=line.split('|')
  words.set(en,[en,si,ta])
 }
}
phrases(`
Services|සේවා|சேவைகள்
Universe|තාක්ෂණය|தொழில்நுட்பம்
Process|ක්‍රියාවලිය|செயல்முறை
Products|නිෂ්පාදන|தயாரிப்புகள்
Pricing|මිල ගණන්|விலைகள்
Work|ව්‍යාපෘති|திட்டங்கள்
About|අප ගැන|எங்களைப் பற்றி
Contact|අමතන්න|தொடர்பு
Start a project|ව්‍යාපෘතියක් අරඹන්න|திட்டம் தொடங்க
Software · Android · iOS · Marketing|මෘදුකාංග · Android · iOS · අලෙවිකරණය|மென்பொருள் · Android · iOS · சந்தைப்படுத்தல்
Explore our services|අපේ සේවා බලන්න|சேவைகளைப் பாருங்கள்
Working remotely from Sri Lanka for clients in the USA, UK, Australia, Dubai, India and Europe|ශ්‍රී ලංකාවේ සිට ඇමරිකාව, එක්සත් රාජධානිය, ඕස්ට්‍රේලියාව, ඩුබායි, ඉන්දියාව සහ යුරෝපයේ සේවාදායකයින්ට දුරස්ථව සේවය සපයමු|இலங்கையிலிருந்து அமெரிக்கா, இங்கிலாந்து, ஆஸ்திரேலியா, துபாய், இந்தியா, ஐரோப்பா வாடிக்கையாளர்களுக்குத் தொலைவிலிருந்து பணியாற்றுகிறோம்
01 / 04　 Custom software|01 / 04　 මෘදුකාංග|01 / 04　 மென்பொருள்
Your business.|ඔබේ ව්‍යාපාරයට|உங்கள் வணிகம்.
One system.|එකම පද්ධතියක්.|ஒரே அமைப்பு.
Bring sales, stock and reporting together in a dashboard built around your team.|විකුණුම්, තොග හා වාර්තා එකම තැනකින් කළමනාකරණය කරන්න.|விற்பனை, இருப்பு மற்றும் அறிக்கைகளை ஒரே இடத்தில் நிர்வகியுங்கள்.
Explore software|මෘදුකාංග බලන්න|மென்பொருள்
More services +|තවත් සේවා +|மேலும் +
More services|තවත් සේවා|மேலும் சேவைகள்
02 / 04　 Android apps|02 / 04　 Android යෙදුම්|02 / 04　 Android செயலிகள்
One tap.|එක් ස්පර්ශයෙන්|ஒரே தொடுதல்.
All set.|සියල්ල සූදානම්.|எல்லாம் தயார்.
Let customers book a visit in seconds with a custom Android app.|Android යෙදුමකින් තත්පර කිහිපයකින් වේලාවක් වෙන් කරගන්න.|Android செயலியில் சில நொடிகளில் நேரம் பதிவு செய்யலாம்.
Explore Android|Android බලන්න|Android பார்க்க
03 / 04　 iOS apps|03 / 04　 iOS යෙදුම්|03 / 04　 iOS செயலிகள்
Every order.|සෑම ඇණවුමක්ම|ஒவ்வொரு ஆர்டரும்
In sight.|ඔබේ ඇස් ඉදිරිපිට.|உங்கள் பார்வையில்.
Give iPhone customers live delivery updates, from checkout to their doorstep.|ඇණවුමේ සිට බෙදාහැරීම දක්වා iPhone වෙත සජීවී තොරතුරු ලබා දෙන්න.|ஆர்டர் முதல் விநியோகம் வரை iPhone இல் நேரடி தகவல்களை வழங்குங்கள்.
Explore iOS|iOS බලන්න|iOS பார்க்க
04 / 04　 Digital marketing|04 / 04　 ඩිජිටල් අලෙවිකරණය|04 / 04　 டிஜிட்டல் சந்தைப்படுத்தல்
Get seen.|කැපී පෙනෙන්න.|கவனம் ஈருங்கள்.
Get inquiries.|විමසීම් ලබාගන්න.|விசாரணைகளைப் பெறுங்கள்.
Reach new customers with search and social campaigns. Follow every click through to an inquiry.|සෙවුම් හා සමාජ මාධ්‍ය දැන්වීම් හරහා නව පාරිභෝගිකයන් හඳුනාගන්න.|தேடல் மற்றும் சமூக ஊடக விளம்பரங்களால் புதிய வாடிக்கையாளர்களை அடையுங்கள்.
Explore marketing|වැඩි විස්තර|மேலும் அறிய
Technology universe|තාක්ෂණ විශ්වය|தொழில்நுட்பப் பிரபஞ்சம்
Our stack|අපේ තාක්ෂණ|எங்கள் தொழில்நுட்ப
in orbit.|ලෝකය|உலகம்
Drag to rotate · Select a planet to explore|කරකවන්න ඇදගෙන යන්න · ග්‍රහලෝකයක් තෝරන්න|சுழற்ற இழுக்கவும் · கோளைத் தேர்ந்தெடுக்கவும்
How we work|අපි වැඩ කරන ආකාරය|எங்கள் செயல்முறை
From idea to launch|අදහසේ සිට දියත් කිරීම දක්වා|யோசனை முதல் வெளியீடு வரை
Our Products|අපේ නිෂ්පාදන|எங்கள் தயாரிப்புகள்
Free app for Windows 10 and 11|Windows 10 සහ 11 සඳහා නොමිලේ|Windows 10 மற்றும் 11 க்கான இலவச செயலி
Live wallpapers that freeze and free their memory while you play games.|ඔබ ක්‍රීඩා කරන විට නවතින, මතකය නිදහස් කරන සජීවී බිතුපත්.|நீங்கள் விளையாடும்போது நின்று, நினைவகத்தை விடுவிக்கும் நேரடி வால்பேப்பர்கள்.
See Kinolayer|Kinolayer බලන්න|Kinolayer பார்க்க
Billing, customer credit and stock for small shops. Works without internet.|කුඩා කඩ සඳහා බිල්, පාරිභෝගික ණය සහ තොග. අන්තර්ජාලය අවශ්‍ය නැත.|சிறு கடைகளுக்கான பில், வாடிக்கையாளர் கடன், இருப்பு. இணையம் தேவையில்லை.
See Kinotill|Kinotill බලන්න|Kinotill பார்க்க
Business|ව්‍යාපාර|வணிகம்
Desktop|පරිගණක|கணினி
Client portfolio|අපේ ව්‍යාපෘති|வாடிக்கையாளர் திட்டங்கள்
Full portfolio ↗|සියලු ව්‍යාපෘති ↗|அனைத்துத் திட்டங்களும் ↗
Visit website ↗|වෙබ් අඩවිය බලන්න ↗|இணையதளம் ↗
About ESYSTEMLK|ESYSTEMLK ගැන|ESYSTEMLK பற்றி
One team, many skills|එක කණ්ඩායමක්, විවිධ කුසලතා|ஒரு குழு, பல திறன்கள்
Since 2018, ESYSTEMLK has worked with more than 25 businesses. Our developers, designers and marketers work remotely from Sri Lanka with clients worldwide. We offer a free initial consultation and ongoing support after launch.|2018 සිට ESYSTEMLK ව්‍යාපාර 25කට අධික සංඛ්‍යාවක් සමඟ වැඩ කර ඇත. අපේ කණ්ඩායම ශ්‍රී ලංකාවේ සිට ලොව පුරා සේවය කරයි. මුල් සාකච්ඡාව නොමිලේ. දියත් කිරීමෙන් පසුවත් සහාය ලබා දේ.|2018 முதல் ESYSTEMLK 25க்கும் மேற்பட்ட நிறுவனங்களுடன் பணியாற்றியுள்ளது. எங்கள் குழு இலங்கையிலிருந்து உலகம் முழுவதும் சேவை வழங்குகிறது. ஆரம்ப ஆலோசனை இலவசம். வெளியீட்டிற்குப் பிறகும் ஆதரவு உண்டு.
Let's Talk|කතා කරමු|பேசலாம்
businesses served|ව්‍යාපාර සමඟ|நிறுவனங்கள்
Contact ESYSTEMLK|ESYSTEMLK අමතන්න|ESYSTEMLK தொடர்பு
Get in touch|අපව අමතන්න|தொடர்பு கொள்ளுங்கள்
Call or email|දුරකථන හා ඊමේල්|தொலைபேசி அல்லது மின்னஞ்சல்
Follow us|අප හා එක්වන්න|எங்களைப் பின்தொடருங்கள்
Back to top ↑|නැවත මුලට ↑|முகப்புக்கு ↑
Tell us about your project|ඔබේ ව්‍යාපෘතිය ගැන කියන්න|உங்கள் திட்டம் பற்றி கூறுங்கள்
What would you like to build?|ඔබ සෑදීමට බලාපොරොත්තු වන්නේ කුමක්ද?|எதை உருவாக்க விரும்புகிறீர்கள்?
Open email app|ඊමේල් යෙදුම විවෘත කරන්න|மின்னஞ்சலைத் திறக்கவும்
Discuss this project|ව්‍යාපෘතිය ගැන කතා කරමු|திட்டம் பற்றி பேசலாம்
Service|සේවාව|சேவை
Custom Software|විශේෂ මෘදුකාංග|தனிப்பயன் மென்பொருள்
Android Apps|Android යෙදුම්|Android செயலிகள்
iOS Apps|iOS යෙදුම්|iOS செயலிகள்
Digital Marketing|ඩිජිටල් අලෙවිකරණය|டிஜிட்டல் சந்தைப்படுத்தல்
Websites & Web Apps|වෙබ් අඩවි හා යෙදුම්|இணையதளங்கள் மற்றும் செயலிகள்
UI/UX Design|UI/UX නිර්මාණ|UI/UX வடிவமைப்பு
Game Development|ක්‍රීඩා සංවර්ධනය|விளையாட்டு உருவாக்கம்
Privacy|පෞද්ගලිකත්වය|தனியுரிமை
Terms|කොන්දේසි|விதிமுறைகள்
Refunds|මුදල් ආපසු ගෙවීම්|பணம் திரும்பப் பெறுதல்
Cloud Hosting|ක්ලවුඩ් හොස්ටින්|மேக ஹோஸ்டிங்
Maintenance & Support|නඩත්තු හා සහාය|பராமரிப்பு மற்றும் ஆதரவு
`)
const originals=new WeakMap()
function tr(value){
 const key=value.trim().replace(/\s+/g,' ')
 const item=words.get(value.trim())||words.get(key)
 return item?value.replace(value.trim(),local(...item)):value
}
function translate(root){
 const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
 let node
 while(node=walk.nextNode()){
  if(!node.nodeValue.trim()||node.parentElement.closest('script,svg,#locale,style'))continue
  if(!originals.has(node))originals.set(node,node.nodeValue)
  const value=tr(originals.get(node))
  if(node.nodeValue!==value)node.nodeValue=value
 }
 for(const el of root.querySelectorAll('[placeholder]')){
  el.dataset.original??=el.placeholder
  el.placeholder=tr(el.dataset.original)
 }
}
document.documentElement.lang=language
phrases(`
Sales overview|විකුණුම්|விற்பனை
Mon　 Tue　 Wed　 Thu　 Fri　 Sat　 Sun|සඳු　 අඟ　 බදා　 බ්‍රහ　 සිකු　 සෙන　 ඉරි|தி　 செ　 பு　 வி　 வெ　 ச　 ஞா
Book a visit|වේලාවක් වෙන් කරන්න|நேரம் பதிவு
Booking confirmed|වෙන් කිරීම සාර්ථකයි|பதிவு உறுதியானது
Wednesday · 10:30 AM|බදාදා · පෙ.ව. 10:30|புதன் · காலை 10:30
My orders|ඇණවුම්|ஆர்டர்கள்
Out for delivery|බෙදාහැරීමට පිටත් විය|வழியில் உள்ளது
Arriving in 12 minutes|විනාඩි 12කින් පැමිණේ|12 நிமிடங்களில் வரும்
✦　New inquiry|✦　නව විමසීමක්|✦　புதிய விசாரணை
Connect inventory, sales and reporting in one place, with dashboards and permissions for each role.|තොග, විකුණුම් සහ වාර්තා එක් තැනකින් කළමනාකරණය කරන්න. එක් එක් කාර්යභාරයට අවශ්‍ය තොරතුරු සහ අවසර සකසන්න.|இருப்பு, விற்பனை, அறிக்கைகளை ஒரே இடத்தில் நிர்வகிக்கவும். பணிக்கு ஏற்ப அனுமதிகளை அமைக்கவும்.
We design, develop and test Android apps for phones and tablets, including booking, payments and notifications.|වෙන් කිරීම්, ගෙවීම් සහ දැනුම්දීම් සහිත Android යෙදුම් දුරකථන සහ ටැබ්ලට් සඳහා නිර්මාණය කර පරීක්ෂා කරමු.|முன்பதிவு, கட்டணம், அறிவிப்புகள் கொண்ட Android செயலிகளை உருவாக்கி சோதிக்கிறோம்.
Connect your ordering system to an iOS app with live order tracking, customer accounts and push notifications.|සජීවී ඇණවුම් තොරතුරු, පාරිභෝගික ගිණුම් සහ දැනුම්දීම් සහිත iOS යෙදුමක් ඇණවුම් පද්ධතියට සම්බන්ධ කරන්න.|நேரடிக் கண்காணிப்பு, பயனர் கணக்குகள் மற்றும் அறிவிப்புகளுடன் iOS செயலியை ஆர்டர் அமைப்பில் இணைக்கலாம்.
Plan a content calendar, reach the right audience and measure which campaigns generate inquiries.|අන්තර්ගතය සැලසුම් කර, ඉලක්කගත පිරිස වෙත ළඟා වී විමසීම් ලැබෙන දැන්වීම් හඳුනාගන්න.|உள்ளடக்கத்தைத் திட்டமிட்டு, சரியான பார்வையாளர்களை அடைந்து, விசாரணை தரும் விளம்பரங்களை அளவிடுங்கள்.
Responsive business websites and interactive web applications. We design the interface, prototype the main screens and build a site that works across phones and desktops.|අතුරුමුහුණත සහ ප්‍රධාන තිර සැලසුම් කර දුරකථන හා පරිගණකවලට ගැළපෙන වෙබ් අඩවි සහ යෙදුම් නිර්මාණය කරමු.|முக்கிய திரைகளை வடிவமைத்து கணினி மற்றும் கைப்பேசியில் இயங்கும் தளங்களையும் செயலிகளையும் உருவாக்குகிறோம்.
Games for phones, PCs and the browser. We start with a playable prototype, then build the levels, art and sound and help you release the game.|දුරකථන, පරිගණක සහ බ්‍රවුසරය සඳහා ක්‍රීඩා. මුලින්ම ක්‍රීඩා කළ හැකි ආදර්ශයක් සාදා, පසුව අදියර, චිත්‍ර සහ ශබ්ද එකතු කර ක්‍රීඩාව නිකුත් කිරීමට උදව් කරමු.|கைப்பேசி, கணினி மற்றும் உலாவிக்கான விளையாட்டுகள். முதலில் விளையாடக்கூடிய மாதிரியை உருவாக்கி, பிறகு நிலைகள், ஓவியம், ஒலி சேர்த்து வெளியிட உதவுகிறோம்.
Research, wireframes and interactive prototypes. Test how customers navigate your website or app before development begins.|යෙදුම සෑදීමට පෙර ආදර්ශ හරහා පාරිභෝගිකයන් එය භාවිත කරන ආකාරය පරීක්ෂා කරන්න.|உருவாக்கத்திற்கு முன்பே மாதிரிகள் மூலம் பயனர் அனுபவத்தைச் சோதிக்கலாம்.
Hosting, SSL setup and performance tuning. We configure hosting, caching and monitoring to keep your website responsive.|වේගවත් වෙබ් අඩවියක් සඳහා හොස්ටින්, SSL, තාවකාලික ගබඩා සහ අධීක්ෂණය සකසමු.|தளம் வேகமாக இயங்க ஹோஸ்டிங், SSL, தற்காலிக சேமிப்பு, கண்காணிப்பை அமைக்கிறோம்.
Updates, security monitoring and bug fixes. We troubleshoot issues, review performance and maintain your software after launch.|දියත් කිරීමෙන් පසු මෘදුකාංගය යාවත්කාලීන කර දෝෂ නිවැරදි කර කාර්යසාධනය සහ ආරක්ෂාව අධීක්ෂණය කරමු.|வெளியீட்டிற்குப் பிறகு மென்பொருளைப் புதுப்பித்து, பிழைகளைச் சரிசெய்து செயல்திறனையும் பாதுகாப்பையும் கண்காணிக்கிறோம்.
Automate customer conversations on WhatsApp.|WhatsApp පිළිතුරු ස්වයංක්‍රීය කරන්න.|WhatsApp உரையாடல்களைத் தானியக்குங்கள்.
Link your account by QR code, schedule messages and review response activity from a dashboard.|QR කේතයෙන් ගිණුම සම්බන්ධ කර පණිවිඩ කාලසටහන්ගත කර ප්‍රතිචාර බලන්න.|QR குறியீட்டால் இணைத்து செய்திகள் அனுப்ப நேரம் குறிக்கவும், பதில்களைக் காணவும்.
Mirror an Android screen to a Windows PC.|Android තිරය Windows පරිගණකයට.|Android திரையை Windows இல் காணலாம்.
Connect via USB or Wi-Fi. Premium adds OBS output, recording and keyboard mapping.|USB හෝ Wi-Fi හරහා සම්බන්ධ කරන්න. Premium සමඟ OBS, පටිගත කිරීම සහ යතුරු සැකසුම් ලැබේ.|USB அல்லது Wi-Fi மூலம் இணைக்கவும். Premium இல் OBS, பதிவு, விசை அமைப்புகள் உள்ளன.
Manage your ESYSTEMLK projects in one place.|ව්‍යාපෘති එකම තැනකින් බලන්න.|திட்டங்களை ஒரே இடத்தில் காணவும்.
Customize your crosshair for Windows games.|Windows ක්‍රීඩා සඳහා ඉලක්ක සලකුණ සකසන්න.|Windows விளையாட்டுகளில் குறியை மாற்றுங்கள்.
Choose a crosshair and access frame rate monitoring, screen capture and keyboard shortcuts.|ඉලක්ක සලකුණ තෝරා තිර රූප, රාමු වේගය හා කෙටිමං භාවිත කරන්න.|குறியைத் தேர்ந்தெடுத்து திரைப்பிடிப்பு, பட வேகம் மற்றும் விசைப்பலகை குறுக்குவழிகளைப் பயன்படுத்துங்கள்.
A learning management system for SmartLabs.|SmartLabs ඉගෙනුම් කළමනාකරණය.|SmartLabs கற்றல் மேலாண்மை.
Visit the learning portal built for SmartLabs.|SmartLabs සඳහා සෑදූ ඉගෙනුම් පද්ධතියට පිවිසෙන්න.|SmartLabs கற்றல் தளத்தைப் பாருங்கள்.
Online registration for SmartLabs.|SmartLabs මාර්ගගත ලියාපදිංචිය.|SmartLabs இணையப் பதிவு.
Open the registration portal for SmartLabs.|SmartLabs ලියාපදිංචි පිටුව විවෘත කරන්න.|SmartLabs பதிவுத் தளத்தைத் திறக்கவும்.
Reduce image file sizes for the web.|පින්තූර ගොනු ප්‍රමාණය අඩු කරන්න.|படக் கோப்பின் அளவைக் குறைக்கவும்.
Prepare smaller images for your website or social posts.|වෙබ් අඩවි හා සමාජ මාධ්‍ය සඳහා කුඩා ගොනු සකසන්න.|இணையம் மற்றும் சமூக ஊடகங்களுக்கு படங்களின் அளவைக் குறைக்கவும்.
Change image dimensions online.|රූපයේ දිග පළල වෙනස් කරන්න.|படத்தின் நீள அகலத்தை மாற்றவும்.
Resize a photo to suit your website or campaign.|ඔබේ වෙබ් අඩවියට හෝ දැන්වීමට ගැළපෙන ලෙස පින්තූරය සකසන්න.|தளம் அல்லது விளம்பரத்திற்கேற்ப படத்தை மாற்றவும்.
Add a watermark to a PDF.|PDF ගොනුවකට දිය සලකුණක් එක් කරන්න.|PDF இல் நீர்க்குறி சேர்க்கவும்.
Mark a document before sharing it with a client or colleague.|ලිපිගොනුව බෙදා ගැනීමට පෙර සලකුණක් එක් කරන්න.|பகிரும் முன்பு ஆவணத்தில் குறி சேர்க்கவும்.
`)
phrases(`
We build websites, apps and software for everyday work.|අපි ඔබේ දෛනික වැඩට ගැළපෙන වෙබ් අඩවි, යෙදුම් සහ මෘදුකාංග හදනවා.|உங்கள் அன்றாட வேலைக்கான இணையதளங்கள், செயலிகள், மென்பொருளை உருவாக்குகிறோம்.
See our work|අපේ වැඩ බලන්න|எங்கள் பணிகள்
Tell us your idea|ඔබේ අදහස කියන්න|உங்கள் யோசனை
Motion|චලනය|இயக்கம்
Automatic|ස්වයංක්‍රීය|தானியங்கி
Full|සම්පූර්ණ|முழு
Balanced|සමබර|சமநிலை
Eco|අවම|சிக்கனம்
Off|අක්‍රියයි|நிறுத்து
Try a sale ↗|විකිණීමක් කර බලන්න ↗|விற்றுப் பாருங்கள் ↗
Book a visit ↗|වේලාවක් වෙන් කරන්න ↗|நேரம் ஒதுக்குங்கள் ↗
Track an order ↗|ඇණවුම බලන්න ↗|ஆர்டரைப் பாருங்கள் ↗
Try a budget ↗|වියදම ගණන් බලන්න ↗|செலவைக் கணக்கிடுங்கள் ↗
Try a demo ↗|අත්හදා බලන්න ↗|முயன்று பாருங்கள் ↗
Ring up a sale and see what’s left on the shelf. Your stock and sales report update together.|විකිණීමක් කළ විට ඉතිරි තොගයත් විකුණුම් වාර්තාවත් එකවර යාවත්කාලීන වෙනවා.|விற்பனையைப் பதிவு செய்தவுடன் இருப்பும் விற்பனை அறிக்கையும் புதுப்பிக்கப்படும்.
Let customers pick a time, book a visit and change their plans from their Android phone.|ඔබේ ගනුදෙනුකරුවන්ට Android දුරකථනයෙන් වේලාවක් වෙන් කරගන්නත් එය වෙනස් කරන්නත් පුළුවන්.|வாடிக்கையாளர்கள் தங்கள் Android கைபேசியில் நேரத்தைத் தேர்வு செய்து முன்பதிவு செய்யலாம், மாற்றவும் செய்யலாம்.
Show iPhone customers when their order leaves the shop and when to expect it.|ඇණවුම වෙළඳසැලෙන් පිටත් වූ වේලාවත් ලැබෙන වේලාවත් iPhone එකෙන් බලන්න පුළුවන්.|ஆர்டர் எப்போது கடையிலிருந்து கிளம்பியது, எப்போது வந்து சேரும் என iPhone பயனர்களுக்குக் காட்டுங்கள்.
Find out which ads lead to enquiries and how much each one costs.|විමසීම් ලැබෙන්නේ කුමන දැන්වීම්වලින්ද, ඒ සඳහා කොපමණ වැය වෙනවාද කියලා බලන්න.|எந்த விளம்பரத்திலிருந்து விசாரணைகள் வருகின்றன, ஒவ்வொன்றுக்கும் எவ்வளவு செலவாகிறது எனப் பாருங்கள்.
How much will it cost?|කීයක් වැය වේවිද?|எவ்வளவு செலவாகும்?
Can we start with my current website?|දැනට තියෙන වෙබ් අඩවියෙන් පටන් ගන්න පුළුවන්ද?|இப்போதுள்ள இணையதளத்திலிருந்து தொடங்கலாமா?
What happens after launch?|දියත් කළ පසු මොකද වෙන්නේ?|வெளியிட்ட பிறகு என்ன நடக்கும்?
Send us the link and one thing you’d like to change. That gives us a starting point for your free consultation.|වෙබ් ලිපිනයත් ඔබට වෙනස් කරන්න අවශ්‍ය දෙයක් ගැනත් එවන්න. අපේ නොමිලේ සාකච්ඡාව එතැනින් පටන් ගනිමු.|இணைப்பையும் நீங்கள் மாற்ற விரும்பும் ஒரு விஷயத்தையும் அனுப்புங்கள். இலவச ஆலோசனையை அங்கிருந்து தொடங்கலாம்.
We’ll show your team how to use the software. Ask us about ongoing support if you’d like help with updates.|මෘදුකාංගය භාවිතා කරන හැටි අපි ඔබේ කණ්ඩායමට පෙන්වන්නම්. යාවත්කාලීන කිරීම් සඳහා සහාය අවශ්‍ය නම් අපෙන් අහන්න.|மென்பொருளைப் பயன்படுத்த உங்கள் குழுவுக்குக் கற்றுத் தருவோம். புதுப்பிப்புகளுக்கு உதவி தேவைப்பட்டால் எங்களிடம் கேளுங்கள்.
`)

phrases(`
Meet ESYSTEMLK|අපි ESYSTEMLK|நாங்கள் ESYSTEMLK
We’re a remote team of developers, designers and marketers in Sri Lanka. Since 2018, we’ve worked with more than 25 businesses here and overseas. Your first conversation with us is free, and we’re here to help after launch.|2018 සිට ESYSTEMLK ව්‍යාපාර 25කට අධික සංඛ්‍යාවක් සමඟ වැඩ කර ඇත. අපේ කණ්ඩායම ශ්‍රී ලංකාවේ සිට ලොව පුරා සේවය කරයි. මුල් සාකච්ඡාව නොමිලේ. දියත් කිරීමෙන් පසුවත් සහාය ලබා දේ.|2018 முதல் ESYSTEMLK 25க்கும் மேற்பட்ட நிறுவனங்களுடன் பணியாற்றியுள்ளது. எங்கள் குழு இலங்கையிலிருந்து உலகம் முழுவதும் சேவை வழங்குகிறது. ஆரம்ப ஆலோசனை இலவசம். வெளியீட்டிற்குப் பிறகும் ஆதரவு உண்டு.
Compare our|අපේ|எங்கள்
packages|මිල සැලසුම්|தொகுப்புகளை ஒப்பிடுங்கள்
or|බලන්න හෝ|அல்லது
build an estimate|ඇස්තමේන්තුවක් සකසන්න|ஒரு மதிப்பீட்டை உருவாக்குங்கள்
in rupees or US dollars. If you need something custom, tell us how it should work.|රුපියල් හෝ ඇමෙරිකානු ඩොලර්වලින්. වෙනත් අවශ්‍යතාවක් තිබේ නම් අපට කියන්න.|ரூபாய் அல்லது அமெரிக்க டாலரில். தனிப்பட்ட தேவைகள் இருந்தால் எங்களிடம் சொல்லுங்கள்.
`)
