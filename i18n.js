(()=>{
let L;try{L=localStorage.getItem('lang')}catch{}
L=L||((navigator.languages?.[0]||navigator.language||'ar').startsWith('ar')?'ar':'en');
const en=L==='en';window.LOC=en?'en-GB':'ar-EG-u-nu-latn';
addEventListener('DOMContentLoaded',()=>{
const b=document.createElement('button');b.id='lang';b.className='btn sm';b.setAttribute('data-raw','');b.setAttribute('aria-label',en?'التبديل إلى العربية':'Switch to English');
b.innerHTML='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" d="M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18"/></svg><span>'+(en?'عربي':'EN')+'</span>';
b.onclick=()=>{try{localStorage.setItem('lang',en?'ar':'en')}catch{}location.reload()};
const st=document.createElement('style');st.textContent=`
.hero{position:relative}
#lang{display:inline-flex;align-items:center;gap:6px;width:auto;margin:0}
.hero>#lang{position:absolute;top:10px;inset-inline-end:10px;z-index:2}
html body .hero h1,html body:not(.login) .hero h1{font-size:28px!important}
html body .hero .logo{width:64px;height:64px}
html body .hero .logo img{width:48px;height:37px}
@media(max-width:480px){html body .hero h1,html body:not(.login) .hero h1{font-size:23px!important}html body .hero .logo{width:50px;height:50px}html body .hero .logo img{width:40px;height:31px}}
@media(max-width:360px){html body .hero h1,html body:not(.login) .hero h1{font-size:20px!important}}`;
document.head.append(st);
// داخل أزرار الإطار العلوي بعد الدخول، وفي زاويته في صفحة الدخول
const place=()=>{const h=document.querySelector('.hero');if(!h)return;const f=document.querySelector('#sfoot'),to=f&&!document.body.classList.contains('login')?f:h;if(b.parentNode!==to)to.append(b)};
place();new MutationObserver(place).observe(document.querySelector('.hero'),{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']})});
window.TR=x=>x;window.ADD_NAMES=()=>{};
if(!en)return;
const st=document.createElement('style');st.textContent='.ft>div:first-child{display:none}.hero>div:first-child{min-width:0;flex:1 1 0}body:not(.login) .hero .tagline,body:not(.login) .dt{white-space:normal!important}';
addEventListener('DOMContentLoaded',()=>document.head.append(st));
document.documentElement.lang='en';document.documentElement.dir='ltr';
const D={};`
لمّة=Lamma
لمّة | غداء يجمعنا بكل سهولة=Lamma | Lunch together, made easier
غداء يجمعنا.. بكل سهولة=Lunch together, made easier
تنزيل التطبيق=Install app
📲 تنزيل التطبيق=📲 Install app
✅ التطبيق مثبّت=✅ App installed
جارٍ التحميل…=Loading…
تصميم وتطوير أحمد شريف · 2026=Designed and developed by Ahmed Sharif · 2026
🔐 دخول الموظفين=🔐 Staff sign in
اسم المستخدم=Username
اسم المستخدم (بالإنجليزية)=Username (in English)
اكتب الجزء الذي يسبق @ من بريدك الإلكتروني الخاص بالعمل، مثال: إذا كان بريدك الإلكتروني ahmad.ali@company.com فاسم المستخدم ahmad.ali=Enter the part before @ in your work email. Example: for ahmad.ali@company.com the username is ahmad.ali
كلمة السر=Password
إظهار كلمة السر=Show password
تسجيل الدخول=Sign in
🔑 نسيت كلمة السر: اطلب من المسؤول=🔑 Forgot password: ask the admin
➕ إنشاء حساب=➕ Create account
⏳ متابعة طلب كلمة السر=⏳ Check password request
اسمك بالعربية=Your name in Arabic
الاسم والعائلة=First and last name
4 إلى 6 أرقام=4 to 6 digits
أعد كتابتها=Repeat it
إرسال الطلب=Send request
رجوع=Back
أدخل اسم المستخدم وكلمة السر=Enter username and password
اكتب اسم المستخدم أولاً=Enter your username first
كلمتا السر غير متطابقتين=Passwords do not match
أُرسل طلبك، يمكنك الدخول بعد موافقة المسؤول=Request sent. You can sign in once the admin approves
اسم المستخدم أو كلمة السر غير صحيحة. بعد 5 محاولات خاطئة انتظر 10 دقائق=Wrong username or password. After 5 failed attempts wait 10 minutes
حسابك بانتظار موافقة المسؤول=Your account is awaiting admin approval
اسم المستخدم محجوز=Username already taken
تعذر الاتصال بالخادم، تحقق من الإنترنت=Cannot reach the server, check your internet
طلبي=My order
الملخص=Summary
السجل=History
إحصاءات=Stats
الإدارة=Admin
🚪 تسجيل الخروج=🚪 Sign out
هل تريد تسجيل الخروج؟=Do you want to sign out?
الإشعارات=Notifications
🔔 الإشعارات=🔔 Notifications
الإشعارات مفعّلة=Notifications on
الإشعارات غير مفعّلة=Notifications off
لا توجد إشعارات بعد.=No notifications yet.
🔔 هل تريد تفعيل الإشعارات؟=🔔 Enable notifications?
لنذكّرك بالطلب والتصويت والدفع، ونخبرك عند وصول طلبك.=We will remind you to order, vote and pay, and tell you when your order arrives.
نعم، فعّلها=Yes, enable
لاحقاً=Later
اختر وجبتك بكل سهولة=Choose your meal easily
اسمك=Your name
— اختر اسمك —=— Choose your name —
🔒 الطلبات مغلقة يومي الجمعة والسبت=🔒 No orders on Friday and Saturday
🔒 تم إغلاق استقبال الطلبات لليوم=🔒 Ordering is closed for today
الطلبات مغلقة=Ordering is closed
لا توجد مطاعم متاحة اليوم.=No restaurants available today.
اختر المطعم والأصناف=Choose restaurant and items
✅ طلبك الحالي=✅ Your current order
تعديل الطلب=Edit order
إلغاء الطلب=Cancel order
تم إلغاء الطلب=Order cancelled
تعديل الطلب — أضف أو احذف أصنافاً=Edit order — add or remove items
كرّر طلبي الأخير=Repeat my last order
لا توجد أصناف لهذا المطعم.=This restaurant has no items.
الحد الأقصى 20 من الصنف الواحد=Maximum 20 of one item
نفد اليوم=Sold out today
غير متاح اليوم=Unavailable today
ملاحظة (اختياري)=Note (optional)
🧺 طلبك=🧺 Your order
حذف=Remove
إلغاء التعديل=Discard changes
عرض الطلب=View order
تحديث الطلب=Update order
تأكيد الطلب=Confirm order
تم حفظ طلبك ✓=Order saved ✓
⭐ مفضلتك=⭐ Favourites
ابحث عن صنف ضمن المطاعم المتاحة اليوم=Search items in today's restaurants
أضف=Add
لا توجد أصناف مطابقة.=No matching items.
📦 حالة طلبك=📦 Your order status
📦 حالات طلبات اليوم=📦 Today's order statuses
تم إرسال الطلب=Order sent
تم تأكيده من المطعم=Confirmed by restaurant
قيد التحضير=Being prepared
جاهز للاستلام=Ready for pickup
تم التسليم=Delivered
لا توجد طلبات اليوم.=No orders today.
طلبوا=Ordered
الإجمالي=Total
الإجمالي (تقديري)=Total (estimate)
من طلب ماذا=Who ordered what
لا توجد طلبات حتى الآن.=No orders yet.
الجميع طلب 🎉=Everyone has ordered 🎉
⚠️ القيمة تقديرية، وسيُضاف إليها رسوم التوصيل، وقد تُعدَّل إذا تغيّر سعر المطعم.=⚠️ Estimated amount. Delivery fee is added and prices may change.
🔢 المبالغ مقرّبة للأعلى لسهولة الحساب=🔢 Amounts are rounded up
💳 الدفع=💳 Pay
👛 رصيدك=👛 Your balance
💰 مستحقاتك غير المسدّدة=💰 Your unpaid dues
لم يضف المسؤول معلومات الدفع بعد.=The admin has not added payment details yet.
نسخ=Copy
إغلاق=Close
تم إبلاغ المسؤول بالسداد ✓=Admin notified of your payment ✓
تراجع عن الإبلاغ=Withdraw notice
✅ تم تأكيد سداد هذا الطلب=✅ Payment confirmed
⏳ بانتظار التأكيد: أبلغتَ بالسداد=⏳ Awaiting confirmation of your payment
🗳️ صوّت على مطعم اليوم=🗳️ Vote for today's restaurant
تم تسجيل صوتك ✓=Vote recorded ✓
تم إلغاء صوتك ✓=Vote withdrawn ✓
اضغط على اختيارك مرة أخرى للتراجع عنه.=Tap your choice again to withdraw it.
صوّتوا=voted
لا أصوات بعد=No votes yet
الشهر=Month
لا توجد طلبات في هذا الشهر.=No orders this month.
المسدّد=Paid
المتبقي=Remaining
التفاصيل=Details
🏪 المطاعم=🏪 Restaurants
🔥 أكثر الأصناف طلباً=🔥 Most ordered items
⭐ أصنافك الأكثر طلباً=⭐ Your most ordered items
أيام فيها طلبات=Days with orders
عدد الطلبات=Orders
قيمة الطلبات=Order value
رسوم التوصيل=Delivery fees
متابعة=Continue
🔐 رمزك السري=🔐 Your password
رمز غير صحيح=Wrong password
المطاعم=Restaurants
البحث عن وجبة=Find a meal
ابحث عن وجبة=Search for a meal
ابحث عن مطعم=Search for a restaurant
اكتب اسم الوجبة للبحث في كل المطاعم=Type a meal name to search all restaurants
لا توجد نتائج مطابقة=No matching results
رجوع إلى المطاعم=Back to restaurants
لا توجد أصناف متاحة=No items available
عدد الأصناف=Items
الترتيب الأصلي=Default order
السعر: من الأرخص=Price: low to high
السعر: من الأغلى=Price: high to low
✏️ تعديل المطاعم=✏️ Edit restaurants
مثال: مطعم البيت الحلبي=e.g. Al Bait Al Halabi
مثال: وسط المدينة، قرب الساحة=e.g. City centre, near the square
رقم التواصل مع رمز الدولة *=Contact number with country code *
مثال: +963944123456=e.g. +963944123456
مثال: شاورما دجاج=e.g. Chicken shawarma
مثال: أسعاره مناسبة والتوصيل سريع=e.g. Fair prices and fast delivery
رقم الهاتف يجب أن يبدأ بـ + ثم رمز الدولة، مثل +963944123456=The phone number must start with + and the country code, e.g. +963944123456
اقترح مطعماً=Suggest a restaurant
مقترحاتي=My restaurant suggestions
مقترحات المطاعم=Restaurant suggestions
قيد المراجعة=Pending review
مقبول=Approved
مرفوض=Rejected
اسم المطعم *=Restaurant name *
المنطقة أو الموقع *=Location / area *
رقم التواصل *=Contact number *
أفضل وجبة *=Best recommended meal *
رابط Google Maps=Google Maps link
الموقع أو صفحة التواصل=Website / social media
ملاحظاتك=Recommendation notes
إرسال المقترح=Send suggestion
أكمل الحقول الإلزامية=Fill in the required fields
استلمنا مقترحك، وهو قيد المراجعة ✓=Suggestion received, pending review ✓
لم تقدّم أي مقترح بعد=No suggestions yet
سبب الرفض=Rejection reason
عدد المهتمين=Interested employees
أفضل وجبة=Best meal
قبول=Approve
رفض=Reject
دمج=Merge
قد يكون مكرراً=Possible duplicate
قد يكون موجوداً في القائمة=May already be listed
مراجعة وقبول=Review and approve
تأكيد القبول=Confirm approval
تأكيد الرفض=Confirm rejection
كل الحالات=All statuses
الأحدث=Newest
الأقدم=Oldest
الأكثر اهتماماً=Most interest
بحث باسم المطعم أو الموظف=Search restaurant or employee`.trim().split('\n').forEach(l=>{const i=l.indexOf('=');D[l.slice(0,i)]=l.slice(i+1)});
Object.assign(D,{"🧪 نسخة تجريبية — لا تؤثر على البيانات الحقيقية":"🧪 Test copy — real data is not affected","🧪 وضع التجربة المحلي — ضع رابط النشر التجريبي في API_URL_TEST وإلا لن يتصل الموقع بأي بيانات":"Local test mode — set API_URL_TEST or no data will load","تعذر الحفظ:":"Could not save:","خطأ":"Error","تم النسخ، الصقه في المجموعة ✓":"Copied, paste it in the group ✓","حدد النص وانسخه يدوياً":"Select the text and copy it","لا تملك صلاحية الإدارة":"You do not have admin rights","تم الدخول ✓":"Signed in ✓","أُلغيت صلاحية الإدارة لهذا الحساب":"Admin rights were removed from this account","الرمز الجديد (4 إلى 6 أرقام)":"New password (4 to 6 digits)","أعد كتابة الرمز الجديد":"Repeat the new password","الرمز من 4 إلى 6 أرقام":"Password must be 4 to 6 digits","الرمزان غير متطابقين":"Passwords do not match","تم تغيير رمزك ✓":"Password changed ✓","🔑 غيّر رمزك المؤقت":"🔑 Change your temporary password","اختر رمزاً جديداً لا يعرفه غيرك قبل المتابعة.":"Choose a new password only you know.","حفظ ومتابعة":"Save and continue","رُفض الطلب أو انتهت مدته":"Request rejected or expired","ما زال بانتظار موافقة المسؤول":"Still awaiting admin approval","⏳ بانتظار موافقة المسؤول":"⏳ Awaiting admin approval","رقم طلبك:":"Request number:","أخبر المسؤول بهذا الرقم إن سألك. اترك الصفحة مفتوحة أو ارجع إليها من هذا الجهاز.":"Give the admin this number if asked. Keep this page open or return on this device.","هل وافق المسؤول؟ تحقق الآن":"Approved? Check now","رمزك الجديد (4 إلى 6 أرقام)":"Your new password (4 to 6 digits)","أعد كتابته":"Repeat it","✅ تمت الموافقة، اختر رمزك":"✅ Approved, choose your password","حفظ ودخول":"Save and sign in","حُفظ اسم المستخدم ✓":"Username saved ✓","حفظ اسم الدخول":"Save username","تم قبول الحساب ✓":"Account approved ✓","رُفض الحساب":"Account rejected","👤 حسابات بانتظار موافقتك":"👤 Accounts awaiting your approval","قبول":"Approve","رفض":"Reject","لا يوجد رابط تجريبي (API_URL_TEST)":"No test link (API_URL_TEST)","ردّ غير متوقع من الخادم، تأكد أن النشر على Anyone":"Unexpected server reply, check deployment access is Anyone","أدخل اسمك ورمزك من جديد":"Enter your name and password again","تغيير الموظف":"Switch employee","استُعيدت مسودة طلبك":"Your draft order was restored","👁️ أنت تعاين واجهة الموظف":"👁️ Previewing the employee view","العودة للإدارة":"Back to admin","رجوع إلى دخول الموظفين":"Back to staff sign in","⚙️ دخول المسؤول":"⚙️ Admin sign in","أدخل رمزك السري لتتمكن من الطلب وتعديل طلبك.":"Enter your password to order and edit your order.","اختر رمزاً من 4 إلى 6 أرقام لحماية طلباتك. ستحتاجه لتعديل طلبك أو إلغائه من أي جهاز، ولا يستطيع غيرك تعديله بدونه. تذكّره جيداً.":"Choose a 4–6 digit password to protect your orders. You need it to edit or cancel from any device. Remember it.","حان موعد الإغلاق":"Closing time reached","متبقٍ":"Remaining","ساعة":"hours","دقيقة":"minutes","ℹ️ لم يُحدَّد وقت إغلاق، لذلك لا يظهر أي تنبيه أو عدّاد للموظفين.":"ℹ️ No closing time set, so staff see no warning or countdown.","⚠️ الإغلاق التلقائي ملغى لهذا اليوم لأنك أعدت فتح الطلبات يدوياً، فلا يظهر العدّاد.":"⚠️ Auto-close is off today because you reopened ordering.","تفعيل الإغلاق التلقائي لليوم":"Turn on auto-close for today","✅ مفعّل: يرى الموظفون تنبيه إغلاق الطلبات الساعة":"✅ On: staff see that ordering closes at","🔔 لتفعيل إشعاراتك: الإدارة ← «معاينة واجهة الموظف»، ثم اختر اسمك وأدخل رمزك.":"🔔 To enable notifications: Admin → preview employee view, choose your name and enter your password.","🔔 لتصلك الإشعارات: اضغط زر المشاركة ثم «إضافة إلى الشاشة الرئيسية»، وافتح الموقع من الأيقونة.":"🔔 For notifications: tap Share, “Add to Home Screen”, then open from the icon.","⚠️ تعذر تشغيل الإشعارات:":"⚠️ Could not start notifications:","⚠️ لم تعمل خدمة الإشعارات. تحقق من الإنترنت ومن مانع الإعلانات ثم أعد فتح التطبيق.":"⚠️ Notification service failed. Check internet and ad blocker, then reopen.","⏳ جارٍ تجهيز الإشعارات…":"⏳ Preparing notifications…","⚠️ هذا المتصفح لا يدعم الإشعارات. جرّب Chrome، أو Safari على الآيفون.":"⚠️ This browser does not support notifications. Try Chrome, or Safari on iPhone.","الإشعارات محظورة، فعّلها من إعدادات الجهاز":"Notifications are blocked, allow them in device settings","تم تفعيل الإشعارات ✓":"Notifications enabled ✓","تعذر تفعيل الإشعارات":"Could not enable notifications","أُرسل الإشعار إلى المشتركين ✓":"Notification sent ✓","لا يوجد مستلمون":"No recipients","لم تتم إضافة أسماء الموظفين بعد. أضفهم من تبويب الإدارة.":"No employees yet. Add them in Admin.","مرحباً":"Hello","🔒 أُغلق استقبال الطلبات تلقائياً الساعة":"🔒 Ordering closed automatically at","بصفتك مسؤولاً يمكنك إضافة الطلبات وتعديلها وإلغاؤها رغم الإغلاق.":"As admin you can still add, edit and cancel orders.","سيتم إغلاق استقبال الطلبات اليوم الساعة":"Ordering closes today at","بعد هذا الوقت لن يمكن إضافة الطلبات أو تعديلها أو إلغاؤها.":"After that, orders cannot be added, edited or cancelled.","🗳️ يبدأ التصويت على مطعم اليوم الساعة":"🗳️ Voting for today's restaurant starts at","، ويُفتح الطلب بعد اعتماد المطعم.":", ordering opens once a restaurant is approved.","⚖️ تعادل في التصويت بين":"⚖️ Vote tied between",". يُفتح الطلب بعد اعتماد المسؤول للمطعم.":". Ordering opens after the admin picks.","⚠️ أحد أصناف طلبك نفد اليوم، عدّل طلبك":"⚠️ An item in your order is sold out, please edit","الإجمالي (تقديري):":"Total (estimate):","صنف":"items","من":"From","آخر طلب لك من":"Your last order from","إنقاص":"Less","زيادة":"More","(تقديري)":"(estimate)","أُضيف:":"Added:","· في طلبك:":"· in your order:","تُعرض أول 30 نتيجة، أكمل الكتابة لتضييق البحث.":"Showing first 30 results, type more to narrow.","بحث عن صنف":"Search items","📍 نقطة الاستلام:":"📍 Pickup point:","تم تحديث الحالة ✓":"Status updated ✓","تغيير حالة كل الطلبات…":"Change status of all orders…","تغيير كل الطلبات إلى «":"Change all orders to “","الحالة":"Status","آخر تغيير:":"Last change:","مثال: الاستقبال، الطابق الأول":"e.g. Reception, first floor","📍 نقطة استلام الطلبات":"📍 Order pickup point","اتركه فارغاً لإخفائه.":"Leave empty to hide.","تم الحفظ ✓":"Saved ✓","حفظ الموقع":"Save location","تغيّر الطلب، حُدّث نص الرسالة":"Order changed, message updated","أضف رقم الهاتف أو واتساب من الإدارة ← المطاعم.":"Add a phone or WhatsApp number in Admin → Restaurants.","📞 اتصال":"📞 Call","رسالة واتساب":"WhatsApp message","إرسال عبر واتساب":"Send via WhatsApp","إزالة من المفضلة":"Remove from favourites","إضافة إلى المفضلة":"Add to favourites","🗑️ حذف طلبات (":"🗑️ Delete orders (","يُحذف طلب الموظف المحدد فقط. لا تتأثر الأصوات ولا بقية الطلبات.":"Only this employee's order is deleted. Votes and other orders are unaffected.","تم حذف طلب":"Order deleted for","مسجّل سداد، تأكيد الحذف؟":"Payment recorded, delete anyway?","تأكيد الحذف؟":"Confirm delete?","🔓 إعادة فتح الطلبات":"🔓 Reopen ordering","🔒 إغلاق الطلبات":"🔒 Close ordering","📣 وصل الطلب":"📣 Order arrived","💰 تذكير بالدفع":"💰 Payment reminder","✅ تأكيد استلام الطلبية وإنهاؤها":"✅ Confirm order received and finish","اضغط للتأكيد — التوصيل:":"Tap to confirm — delivery:","(لا يمكن التراجع)":"(cannot be undone)","تم إنهاء الطلبية ✓":"Order finished ✓","✅ تم استلام طلبية اليوم":"✅ Today's order received","رسوم التوصيل الإجمالية":"Total delivery fee","تخص الطلبية الحالية فقط، وتُوزَّع على":"Applies to the current order only, split between","موظف:":"employees:","لكل واحد":"each","⚠️ طلبات تحوي أصنافاً نفدت:":"⚠️ Orders with sold-out items:","لم يطلبوا بعد (":"Not ordered yet (","✏️ تعديل الأسعار الفعلية بعد الشراء":"✏️ Edit actual prices after purchase","غيّر سعر أي صنف تغيّر عند المطعم، وتُعاد حساب مبالغ كل من طلبه. لا يتغير سعر الصنف في المنيو.":"Change prices the restaurant changed; amounts are recalculated. Menu prices stay.","تم تحديث الأسعار ✓":"Prices updated ✓","حفظ الأسعار":"Save prices","💰 المبالغ المستحقة —":"💰 Amounts due —","\n\nالإجمالي:":"\n\nTotal:","\nشامل توصيل":"\nIncluding delivery","على كل شخص":"per person","المبالغ المستحقة على الموظفين":"Amounts due from employees","📤 مشاركة / نسخ للمجموعة":"📤 Share / copy to group","نص جاهز للإرسال للمطعم":"Message ready for the restaurant","📤 مشاركة / نسخ":"📤 Share / copy","💳 بعد إنهاء الطلبية يظهر زر الدفع في صفحة «الرئيسية»، في بطاقة «مستحقاتك غير المسدّدة».":"💳 After the order is finished, a pay button appears on the Home page under your unpaid dues.","⚠️ تعذر تحميل مستحقاتك:":"⚠️ Could not load your dues:","⚠️ عليك دين سابق:":"⚠️ Previous debt:","(يُسدَّد للمسؤول)":"(pay to the admin)","رصيدك لدى المسؤول:":"Your balance with admin:","يوم غير مسدّد · القيمة تقديرية":"unpaid days · estimate","⏳ أبلغتَ بالسداد عن":"⏳ You reported payment for","يوم، وبانتظار تأكيد المسؤول":"days, awaiting admin confirmation","أصناف طلبك السابق لم تعد في القائمة":"Items from your last order are no longer listed","أُضيف الطلب، وتعذّر":"Order added, could not add","صنف لم يعد متاحاً":"items no longer available","أُضيف آخر طلب لك، راجعه ثم أكّد ✓":"Last order added, review and confirm ✓","اختر اسمك وأدخل رمزك السري من تبويب «طلبي» لعرض إشعاراتك.":"Choose your name and enter your password in “My order” to see notifications.","المبلغ (تقديري):":"Amount (estimate):","تعذر تحميل معلومات الدفع، أغلق النافذة وحاول مجدداً.":"Could not load payment info, close and retry.","تم نسخ العنوان ✓":"Address copied ✓","حدد العنوان وانسخه يدوياً":"Select the address and copy it","أبلغت بالسداد عن هذا الطلب":"You reported payment for this order","تم تأكيد":"Confirmed","دفعة":"payments","💳 بلاغات السداد":"💳 Payment reports","🔄 تحديث":"🔄 Refresh","تعذر تحديث القائمة:":"Could not refresh:","لم يصل رد الخادم، راجع القائمة قبل إعادة المحاولة":"No server reply, check the list before retrying","✅ تم تأكيد":"✅ Confirmed","، وفشلت":", failed","بانتظار التأكيد:":"Awaiting confirmation:","تحديد الكل":"Select all","جارٍ التأكيد…":"Confirming…","تأكيد المدفوعات المحددة —":"Confirm selected payments —","تم رفض البلاغ":"Report rejected","⏳ بانتظار التأكيد":"⏳ Awaiting confirmation","✅ مؤكد:":"✅ Confirmed:","تأكيد الاستلام":"Confirm receipt","لم يصل المبلغ":"Not received","✅ المدفوعات المؤكدة":"✅ Confirmed payments","دفعة ·":"payments ·","الصورة كبيرة، قصّها على رمز QR فقط":"Image too large, crop to the QR code only","ملف غير صالح":"Invalid file","تم حفظ معلومات الدفع ✓":"Payment info saved ✓","حفظ":"Save","👛 حساب الدفع":"👛 Payment account","عنوان المحفظة":"Wallet address","صورة QR Code":"QR code image","اختر اسمك وأدخل رمزك السري من تبويب «طلبي» أولاً":"Choose your name and enter your password in “My order” first","تم التراجع عن الإبلاغ":"Report withdrawn","أُلغي تسجيل الدفع":"Payment record removed","اختر اسمك من تبويب طلبي لعرض سجلك.":"Choose your name in “My order” to see your history.","أدخل رمزك السري من تبويب «طلبي» لعرض سجلك.":"Enter your password in “My order” to see your history.","(من أصل":"(of","— مسدّد":"— paid","💰 المستحقات الشهرية —":"💰 Monthly dues —","\n\nالمتبقي:":"\n\nRemaining:","📤 مشاركة / نسخ المستحقات":"📤 Share / copy dues","⬇️ تصدير الشهر إلى Excel":"⬇️ Export month to Excel","الكل":"All","🔔 أبلغوا":"🔔 Reported","عليهم متبقٍ":"With balance due","✅ مسدّد":"✅ Paid","لم يصل رد الخادم، راجع السجل قبل إعادة المحاولة":"No server reply, check the history before retrying","الفترة":"Period","كل الشهر (المدفوعات الكاملة)":"Whole month (full payments)","يوم":"Day","لا يوجد أحد في هذه القائمة.":"Nobody in this list.","تحديد":"Select","✅ دُفع":"✅ Paid","🔔 تأكيد الدفع":"🔔 Confirm payment","تسجيل دفع":"Record payment","🔔 تأكيد":"🔔 Confirm","مسدّد":"Paid","✅ تسجيل سداد كل الأيام":"✅ Mark all days paid","يوم ·":"days ·","المتبقي:":"Remaining:","· مسدّد":"· paid","✅ مسدّد بالكامل":"✅ Fully paid","يُعتمد المطعم الأكثر أصواتاً":"The restaurant with most votes is chosen","عند الساعة":"at","بعد أن يعتمده المسؤول":"once the admin approves it","، ثم يُفتح الطلب. يمكنك تغيير صوتك قبل الاعتماد.":", then ordering opens. You can change your vote until then.","صوت":"votes","عدد المصوّتين:":"Voters:","بدء تصويت جديد سيمسح أصوات اليوم ويلغي المطعم المعتمد. هل تريد المتابعة؟":"A new vote clears today's votes and chosen restaurant. Continue?","بدأ تصويت جديد ✓":"New vote started ✓","مطعم محدد:":"Chosen restaurant:","مطعم محدد (لم يُختر بعد)":"Fixed restaurant (not chosen)","انتهى التصويت":"Voting ended","تصويت جارٍ":"Voting in progress","حتى":"until","كل المطاعم متاحة":"All restaurants available","بلا إغلاق تلقائي":"No auto-close","الإغلاق التلقائي ملغى لليوم":"Auto-close off today","يُغلق الطلب":"Ordering closes","اليوم:":"Today:","المهلة من 0 إلى 240 دقيقة":"Delay must be 0 to 240 minutes","تم حفظ المهلة ✓":"Delay saved ✓","الساعة":"Hour","الدقيقة":"Minute","اختر الساعة أولاً":"Choose the hour first","مسح":"Clear","🏪 مطعم اليوم":"🏪 Today's restaurant","مطعم محدد":"Fixed restaurant","🗳️ تصويت":"🗳️ Vote","كل المطاعم":"All restaurants","اختر المطعم":"Choose restaurant","— اختر مطعماً —":"— Choose a restaurant —","🗳️ اختير تلقائياً حسب نتيجة التصويت.":"🗳️ Chosen automatically by vote.","يرى الموظفون هذا المطعم فقط.":"Staff see only this restaurant.","يصوّت الموظفون ولا يُفتح الطلب حتى يُعتمد المطعم الفائز: تلقائياً عند انتهاء الوقت إن حدّدته، أو بزر الاعتماد.":"Staff vote; ordering opens once the winner is approved, automatically at end time if set, or by button.","ينتهي التصويت الساعة (اختياري)":"Voting ends at (optional)","مهلة الطلب بعد انتهاء التصويت (بالدقائق)":"Ordering time after voting (minutes)","يُغلق استقبال الطلبات تلقائياً بعد هذه المهلة من وقت انتهاء التصويت.":"Ordering closes this long after voting ends.","المصوّتون:":"Voters:","انتهى وقت التصويت،":"Voting time ended,","والفائز:":"winner:","والنتيجة تعادل":"result is a tie","ولا أصوات":"no votes","✅ اعتماد الفائز:":"✅ Approve winner:","⚖️ تعادل، اختر المطعم المعتمد:":"⚖️ Tie, choose the restaurant:","✅ اعتماد":"✅ Approve","لا أصوات بعد":"No votes yet","يختار كل موظف من أي مطعم يشاء.":"Each employee chooses any restaurant.","⏰ إغلاق الطلبات":"⏰ Order closing","الإغلاق التلقائي كل يوم الساعة (اختياري)":"Daily auto-close time (optional)","اتركه فارغاً لتعطيله. يظهر للموظفين تنبيه بهذا الوقت أعلى صفحة الطلب مع الوقت المتبقي. يُحتسب بتوقيت مشروع Apps Script.":"Leave empty to disable. Staff see this time and countdown. Uses the Apps Script time zone.","إغلاق الطلبات ورسوم التوصيل يدوياً من تبويب الملخص.":"Close ordering and set delivery fee in Summary.","🗳️ نتيجة آخر تصويت (":"🗳️ Last vote result (","🚫 أصناف نفدت اليوم":"🚫 Sold out today","اضغط الصنف لتعطيله لهذا اليوم فقط، ويعود تلقائياً غداً دون حذفه من القائمة.":"Tap an item to disable it today only.","التاريخ":"Date","الموظف":"Employee","المطعم":"Restaurant","الصنف":"Item","الكمية":"Quantity","سعر الوحدة":"Unit price","ملاحظات":"Notes","عدد الأيام":"Days","حصة التوصيل":"Delivery share","الإجمالي المستحق (مقرّب للأعلى)":"Total due (rounded up)","عدد الأصناف":"Items count","المجموع":"Sum","الطلبات":"Orders","الموظفون":"Employees","المطاعم":"Restaurants","الأيام":"Days","لا توجد طلبات لتصديرها":"No orders to export","تم تجهيز ملف Excel ✓":"Excel file ready ✓","🗳️ سجل التصويت":"🗳️ Vote log","اليوم":"Today","تعذر تحميل السجل:":"Could not load log:","لا توجد أصوات مسجلة في هذا اليوم.":"No votes that day.","لم يصوّتوا (":"Did not vote (","الجميع صوّت":"Everyone voted","🛡️ لديك صلاحية مسؤول":"🛡️ You have admin rights","ادخل بحسابك الشخصي، دون كلمة سر الإدارة.":"Sign in with your own account, no admin password needed.","دخول لوحة الإدارة":"Open admin panel","الرمز السري للإدارة":"Admin password","🔐 دخول المسؤول":"🔐 Admin sign in","الرمز غير صحيح":"Wrong password","دخول":"Sign in","👁️ معاينة واجهة الموظف":"👁️ Preview employee view","تم تسجيل الخروج من وضع الإدارة":"Signed out of admin mode","المعاينة تعرض الموقع كما يراه الموظف وتعود منها بضغطة، أما الخروج":"Preview shows the employee view with one tap back, but signing out","فيحتاج إدخال الرمز مرة أخرى.":"requires the password again.","فيعيدك إلى واجهة الموظف.":"returns you to the employee view.","📊 اليوم":"📊 Today","👥 الأشخاص":"👥 People","⚙️ الإعدادات":"⚙️ Settings","🗳️ التصويت واختيار المطعم":"🗳️ Vote & restaurant","💳 المدفوعات":"💳 Payments","📒 الحركات":"📒 Transactions","العملة":"Currency","رمز العملة (اختياري)":"Currency symbol (optional)","يظهر بجانب كل المبالغ في التطبيق.":"Shown next to all amounts.","المطاعم والأصناف":"Restaurants and items","اكتب كل صنف في سطر بهذا الشكل: اسم الصنف | السعر":"One item per line: item name | price","نقداً":"Cash","تحويل بنكي":"Bank transfer","محفظة إلكترونية":"E-wallet","أخرى":"Other","المبلغ المستلم":"Amount received","خصم من الرصيد":"Deduct from balance","له رصيد":"Has credit","عليه دين":"Owes","لا يوجد رصيد لهذا الموظف":"No balance for this employee","تم السداد من الرصيد ✓":"Paid from balance ✓","تأكيد الخصم":"Confirm deduction","إلغاء":"Cancel","— قيمة الطلب:":"— order value:","رصيده الآن:":"Current balance:","يبقى عليه دين:":"Still owes:","يصبح رصيده صفراً":"Balance becomes zero","لن يُسجَّل استلام أي مال.":"No money received will be recorded.","مبلغ غير صالح:":"Invalid amount:","المرجع (اختياري)":"Reference (optional)","تأكيد السداد":"Confirm payment","👛 أرصدة الموظفين":"👛 Employee balances","لا توجد أرصدة.":"No balances.","موظف غير نشط":"Inactive employee","له":"Credit","عليه":"Debt","استرداد":"Refund","تصحيح":"Correction","تصحيح (موجب أو سالب)":"Correction (positive or negative)","اختر الموظف":"Choose employee","المبلغ":"Amount","ملاحظة (إلزامية للتصحيح)":"Note (required for correction)","سُجلت الحركة ✓":"Transaction saved ✓","تسجيل الحركة":"Record transaction","➕ حركة يدوية":"➕ Manual transaction","تُضاف إلى رصيد الموظف ولا تغيّر حالة الطلبات. الاسترداد ينقص الرصيد.":"Changes the balance, not order status. A refund reduces the balance.","📒 دفتر الحركات":"📒 Ledger","عرض الدفتر":"Show ledger","مرجع:":"Reference:","طلب":"Order","سجّلها:":"Recorded by:","لا توجد حركات بعد.":"No transactions yet.","تحميل الأقدم":"Load older","تعذر التحديث:":"Could not update:","لم يطلبوا":"Not ordered","إجمالي التكلفة":"Total cost","غير مسدد اليوم":"Unpaid today","مستحقات قديمة":"Older dues","· دين رصيد":"· balance debt","لا يوجد.":"None.","اضغط على أي مؤشر لعرض تفاصيله.":"Tap a figure for details.","وقت الإغلاق اليوم:":"Closing time today:","أحدث الطلبات":"Latest orders","الوقت":"Time","الرمز الحالي":"Current password","الرمز الجديد (8 خانات على الأقل)":"New password (8+ characters)","🔑 تغيير كلمة سر الإدارة":"🔑 Change admin password","الرمز الحالي غير صحيح":"Current password is wrong","الرمز الجديد 8 خانات على الأقل":"New password needs 8+ characters","تم تغيير الرمز ✓":"Password changed ✓","تغيير الرمز":"Change password","🕒 الدخول":"🕒 Visits","🟢 داخل التطبيق الآن":"🟢 In the app now","لا أحد الآن":"No one right now","سجل الدخول":"Visit log","دخل:":"Entered:","آخر نشاط:":"Last active:","لا يوجد دخول مسجّل بعد.":"No visits recorded yet.","📜 سجل العمليات الإدارية":"📜 Admin activity log","عرض السجل":"Show log","من:":"From:","← إلى:":"← to:","بواسطة":"By","لا توجد عمليات بعد.":"No activity yet.","🔑 طلبات الرمز":"🔑 Password requests","لا توجد طلبات.":"No requests.","تمت الموافقة ✓":"Approved ✓","رُفض الطلب":"Request rejected","· رقم":"· no.","✅ وافقت":"✅ Approved","للمسؤول الرئيسي فقط":"Main admin only","موافقة":"Approve","تأكد أن الموظف نفسه هو من طلب (اسأله عن رقم الطلب) قبل الموافقة.":"Make sure the employee really made the request (ask the number).","اسم مكرر:":"Duplicate name:","تم حفظ الموظفين ✓":"Employees saved ✓","اسم الموظف":"Employee name","تصفير الرمز السري":"Reset password","سيُصفَّر ✓":"Will reset ✓","🔑 تصفير":"🔑 Reset","لم يفعّل الإشعارات":"Notifications not enabled","رمز مؤقت لـ":"Temporary password for","سيُطلب منه تغييره عند أول دخول.":"They must change it at first sign-in.","تم حفظ الرمز ✓":"Password saved ✓","حفظ الرمز":"Save password","رمز مؤقت جديد":"New temporary password","⚠️ عيّن رمزاً":"⚠️ Set a password","إلغاء صلاحية المسؤول من":"Remove admin rights from","منح":"Grant","صلاحية مسؤول؟":"admin rights?","أُلغيت الصلاحية ✓":"Rights removed ✓","مُنحت الصلاحية. عيّن له رمزاً ليتمكن من الدخول":"Rights granted. Set a password so they can sign in","مُنحت الصلاحية ✓":"Rights granted ✓","إلغاء صلاحية المسؤول":"Remove admin rights","منح صلاحية مسؤول":"Grant admin rights","🛡️ مسؤول":"🛡️ Admin","يديره المسؤول الرئيسي":"Managed by main admin","· سيُصفَّر":"· will reset","الموظفون (":"Employees (","عدّل الاسم مباشرة وستبقى طلبات الموظف وسجلّه كما هي. زر 🔑 يصفّر رمزه السري إذا نسيه (سيختار رمزاً جديداً)، و✕ يعطّل الموظف بعد الضغط على حفظ، مع الاحتفاظ بطلباته ومدفوعاته.":"Edit names directly; history is kept. 🔑 resets a forgotten password, ✕ deactivates after saving, keeping orders and payments.","🔔 فعّل الإشعارات (":"🔔 Notifications on (",") · 🔕 لم يفعّلها":") · 🔕 off","➕ إضافة موظف":"➕ Add employee","حفظ الموظفين":"Save employees","غير النشطين":"Inactive","أُعيد تنشيط":"Reactivated","إعادة تنشيط":"Reactivate","اسم المطعم":"Restaurant name","شاورما دجاج | 120\nبرجر لحم | 150":"Chicken shawarma | 120\nBeef burger | 150","مثال: الطلب قبل 11، اسأل عن أبو محمد":"e.g. Order before 11, ask for Abu Mohammad","اكتب اسم المطعم":"Enter restaurant name","حفظ التعديلات":"Save changes","إضافة المطعم":"Add restaurant","اضغط مرة أخرى للتأكيد":"Tap again to confirm","حذف المطعم":"Delete restaurant","تم الحذف":"Deleted","➕ مطعم جديد":"➕ New restaurant","الاسم":"Name","الأصناف":"Items","رقم الهاتف":"Phone number","رقم واتساب (مع رمز الدولة)":"WhatsApp number (with country code)","ملاحظات التواصل":"Contact notes","تم":"Done","أنت تفتح الموقع من داخل تطبيق آخر (واتساب/تيليجرام/فيسبوك...).\nاضغط ⋮ أو أيقونة المشاركة ثم «فتح في المتصفح» (Chrome على أندرويد، Safari على آيفون)، ثم اضغط هذا الزر مرة أخرى.":"You opened the site inside another app.\nTap ⋮ or Share, “Open in browser” (Chrome / Safari), then tap this button again.","على الآيفون:\n1) افتح الموقع في Safari.\n2) اضغط زر المشاركة ⬆️ أسفل الشاشة.\n3) اختر «إضافة إلى الشاشة الرئيسية».":"On iPhone:\n1) Open the site in Safari.\n2) Tap Share ⬆️.\n3) Choose “Add to Home Screen”.","من قائمة المتصفح ⋮ اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».\nإن لم يظهر الخيار فافتح الموقع في Chrome.":"From the browser menu ⋮ choose “Install app” or “Add to Home screen”.\nIf missing, open in Chrome.","تعذر تحميل البيانات:":"Could not load data:","تأكد من إعدادات النشر":"Check deployment settings","تعذر التحديث، يُعرض آخر ما حُفظ":"Could not refresh, showing saved data","تاريخ غير صالح":"Invalid date","الموظف غير موجود":"Employee not found","هذا الحساب غير نشط، راجع المسؤول":"This account is inactive, contact the admin","الرمز السري من 4 إلى 6 أرقام":"Password must be 4 to 6 digits","محاولات خاطئة كثيرة، حاول بعد 10 دقائق أو اطلب من المسؤول":"Too many wrong attempts, wait 10 minutes or ask the admin","لا يوجد رمز لهذا الموظف، اطلبه من المسؤول":"No password for this employee, ask the admin","حساب هذا المسؤول يديره المسؤول الرئيسي فقط":"Only the main admin manages this account","حالة غير صالحة":"Invalid status","الحد الأقصى للمفضلة 50 صنفاً":"Maximum 50 favourites","لا يمكن تعديل غير طلبات اليوم":"Only today's orders can be edited","الطلب مسدّد أو أُبلغ بسداده، راجع المسؤول":"Order is paid or reported paid, contact the admin","الصنف غير موجود في القائمة:":"Item not in menu:","غيّر ADMIN_CODE في Code.gs أولاً: الإدارة معطّلة ما دام الرمز الافتراضي":"Change ADMIN_CODE in Code.gs first","محاولات خاطئة كثيرة على الإدارة، حاول بعد 10 دقائق":"Too many admin attempts, wait 10 minutes","رمز الإدارة غير صحيح":"Wrong admin password","هذه العملية للمسؤول الرئيسي فقط":"Main admin only","شهر غير صالح":"Invalid month","غير مصرح":"Not authorised","طلب غير معروف":"Unknown request","يبدأ التصويت الساعة":"Voting starts at","الطلب فارغ":"Order is empty","تعادل في التصويت، انتظر اعتماد المسؤول للمطعم":"Vote tied, wait for the admin","التصويت على المطعم جارٍ، انتظر اعتماد المطعم":"Voting in progress, wait for approval","نفد هذا الصنف اليوم:":"Sold out today:","الطلب اليوم من المطعم المعتمد فقط، حدّث الصفحة":"Only the approved restaurant today, refresh","رقم الهاتف غير صالح":"Invalid phone number","اكتب رقم واتساب مع رمز الدولة، مثل 963 ثم الرقم":"Enter WhatsApp with country code, e.g. 963…","لا يمكنك تعديل أو حذف حساب مسؤول:":"You cannot edit or delete an admin:","التصويت غير متاح الآن":"Voting is not available now","المطعم غير موجود":"Restaurant not found","تعذر الإبلاغ: إما سبق الإبلاغ أو لم تُنهَ الطلبية بعد":"Already reported, or order not finished yet","الطلب غير موجود":"Order not found","وقت الإغلاق غير صالح":"Invalid closing time","وقت انتهاء التصويت غير صالح":"Invalid voting end time","قائمة الأصناف غير صالحة":"Invalid item list","حُفظ الإشعار في الجرس، لكن الإرسال للهاتف تعذر:":"Saved in the bell, but phone sending failed:","أضف ONESIGNAL_KEY في Script Properties":"Add ONESIGNAL_KEY in Script Properties","لا يوجد بين المستلمين من فعّل الإشعارات":"No recipient has notifications enabled","معرّف غير صالح":"Invalid ID","نوع غير صالح":"Invalid type","مبلغ غير صالح":"Invalid amount","اكتب سبب التصحيح":"Enter the reason for correction","اختر طريقة الدفع":"Choose payment method","صورة QR غير صالحة أو كبيرة":"QR image invalid or too large","الطلب لم يعد موجوداً":"Order no longer exists","لم يعد بانتظار التأكيد":"No longer awaiting confirmation","عُدّل الطلب، راجعه من جديد":"Order was edited, review again","الطلب مسدّد مسبقاً":"Order already paid","اختر رمزاً مختلفاً عن المؤقت":"Choose a different password from the temporary one","الرمز المؤقت غير صحيح":"Wrong temporary password","اكتب اسمك بالعربية":"Enter your name in Arabic","اسم المستخدم: أحرف إنجليزية وأرقام ونقطة، 3 خانات على الأقل":"Username: English letters, digits and dot, 3+ characters","كلمة السر من 4 إلى 6 أرقام":"Password must be 4 to 6 digits","طلبات كثيرة بانتظار الموافقة، راجع المسؤول":"Too many pending requests, contact the admin","هذا الاسم مسجل، راجع المسؤول":"This name is registered, contact the admin","الطلب لم يعد موجوداً، حدّث الصفحة":"Order no longer exists, refresh","اسم المستخدم غير معروف":"Unknown username","يوجد طلب سابق لهذا الاسم، راجع المسؤول":"A request already exists for this name, contact the admin","الطلب غير موافق عليه أو انتهت مدته":"Request not approved or expired","الطلب تغيّر أو انتهت مدته، حدّث القائمة":"Request changed or expired, refresh","نوع إشعار غير معروف":"Unknown notification type"});
for(const[k,v]of [["⚖️ تعادل في التصويت", "⚖️ Vote tied"], [". اعتمد المطعم من الإدارة ← التصويت واختيار المطعم", ". Approve one in Admin → Vote & restaurant"], ["تعادل بين: ", "Tie between: "], ["🍽️ وصل الطلب", "🍽️ Order arrived"], ["طلبك وصل، تفضل باستلامه", "Your order is here, please collect it"], [" من: ", " from: "], ["💰 تذكير بالدفع", "💰 Payment reminder"], ["عليك مستحقات غداء، افتح الموقع لمعرفة المبلغ", "You have lunch dues, open the app for the amount"], ["🗳️ صوّت على مطعم اليوم", "🗳️ Vote for today's restaurant"], ["التصويت مفتوح الآن", "Voting is open"], ["⏰ لا تنسَ طلبك", "⏰ Don't forget your order"], ["يُغلق الطلب الساعة ", "Ordering closes at "], ["💳 بلاغ سداد", "💳 Payment report"], [" أبلغ بالسداد، راجع المدفوعات", " reported a payment, check Payments"], ["⚠️ لم يتم تأكيد الدفع", "⚠️ Payment not confirmed"], ["لم يؤكد المسؤول سداد طلب يوم ", "Admin did not confirm payment for the order of "], ["، راجعه", ", please check"], ["✅ تم تأكيد دفعتك", "✅ Payment confirmed"], ["تم تأكيد سداد طلب يوم ", "Payment confirmed for the order of "], [" بمبلغ ", " amount "], ["👤 حساب جديد", "👤 New account"], [") بانتظار موافقتك", ") is awaiting your approval"], ["🔑 طلب رمز دخول", "🔑 Password request"], [" يطلب رمزاً، رقم الطلب ", " requests a password, request no. "]])D[k.trim()]??=v.trim();
D['يبقى له رصيد:']='Remaining credit:';
D['مثبّت']='Installed';
Object.assign(D,{'الصنف':'Item','الكمية':'Qty','من طلب':'Ordered by','الأيام':'Days'});
Object.assign(D,{'اسمك بالإنجليزية':'Your name in English','اكتب اسمك بالإنجليزية':'Enter your name in English','اكتب اسمك بالأحرف الإنجليزية':'Please write your name in English letters','الاسم بالإنجليزية':'Name in English','حفظ الاسم':'Save name','حُفظ الاسم ✓':'Name saved ✓','⚠️ ينقصه الاسم الإنجليزي':'⚠️ English name missing'});
Object.assign(D,{'اضغط للفتح':'Tap to open',"👥 العمل نيابة عن موظف":"👥 Act for an employee","العمل نيابة عن موظف":"Act for an employee","👥 اختر الموظف":"👥 Choose an employee","إنهاء":"End","إنهاء دخول الطوارئ":"End emergency sign-in","👑 الحساب الرئيسي":"👑 Main account","الحساب الرئيسي":"Main account","لم يُربط حساب رئيسي بعد. اختر حسابك لتدخل الإدارة به دون كلمة سر الإدارة.":"No main account linked yet. Choose your account to open Admin without the admin password.","لنقله إلى حساب آخر ادخل بكلمة سر الإدارة (دخول الطوارئ).":"To move it to another account, sign in with the admin password (emergency sign-in).","— اختر الحساب —":"— Choose account —","رمز جديد من 6 أرقام":"New 6-digit code","رمز الحساب الرئيسي 6 أرقام":"The main account code must be 6 digits","اختر الحساب":"Choose an account","ربط هذا الحساب كمسؤول رئيسي؟":"Make this account the main admin?","نقل الحساب الرئيسي":"Move main account","ربط الحساب":"Link account","تم ربط الحساب الرئيسي ✓":"Main account linked ✓","سجّل دخولك للمتابعة":"Sign in to continue","⚙️ دخول الطوارئ":"⚙️ Emergency sign-in","دخول الطوارئ":"Emergency sign-in","🔐 دخول الطوارئ":"🔐 Emergency sign-in","🛡️ الإدارة":"🛡️ Admin","هذا القسم للمسؤولين فقط.":"This section is for admins only.","بكلمة سر الإدارة، للربط الأول أو عند نسيان رمز الحساب الرئيسي.":"Uses the admin password, for first-time linking or if the main account code is forgotten.","↩️ العودة لواجهتي":"↩️ Back to my view","العودة لواجهتي":"Back to my view","👑 المسؤول الرئيسي":"👑 Main admin","🛡️ مسؤول مفوَّض":"🛡️ Delegate admin","مسؤول مفوَّض":"Delegate admin","اكتب الرمز الحالي":"Enter the current code","لا يمكن إلغاء صلاحية الحساب الرئيسي":"The main account cannot lose its permissions","لا يمكن حذف الحساب الرئيسي أو تصفير رمزه":"The main account cannot be deleted or have its code reset","ربط الحساب الرئيسي يتطلب كلمة سر الإدارة":"Linking the main account requires the admin password",'فتح':'Open','🗑️ مسح الكل':'🗑️ Clear all','مسح الكل':'Clear all','مسح كل الإشعارات؟':'Clear all notifications?','اسحب الإشعار يميناً أو يساراً لمسحه':'Swipe a notification left or right to clear it','سجّل دخول الإدارة للمتابعة':'Sign in as admin to continue'});
Object.assign(D,{'حذف نهائي':'Delete permanently','حُذف الحساب نهائياً ✓':'Account deleted ✓','حذف حساب نهائياً':'Account permanently deleted','لا يُحذف إلا حساب غير نشط':'Only inactive accounts can be deleted','لا يمكن الحذف: عليه مستحقات غير مسددة':'Cannot delete: this person has unpaid dues','لا يمكن الحذف: رصيده ليس صفراً':'Cannot delete: the balance is not zero'});
const EMO=/(?:\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*|✕|✓)/u;
for(const[k,v]of Object.entries(D)){const a=k.split(EMO),b=v.split(EMO);if(a.length>1&&a.length===b.length)a.forEach((x,i)=>{if(/[\u0621-\u064A]/.test(x))D[x.trim()]??=b[i].trim()})}
let F=Object.keys(D).filter(k=>k.length>=6||/^(صنف|يوم|صوت|ساعة|دفعة)/.test(k)).sort((a,b)=>b.length-a.length);
const P=[[/^(.*?)متبقٍ (?:(\d+) ساعة(?: و ?)?)?(?:(\d+) دقيقة)?$/,(a,p,h,m)=>p+[h&&h+' h',m&&m+' min'].filter(Boolean).join(' ')+' left'],[/^(\d+) صنف$/,'$1 items'],[/^(\d+) يوم$/,'$1 days'],[/^(\d+) صوت$/,'$1 votes']];
const PRE=[['مرحباً ','Hello '],['الإجمالي (تقديري): ','Total (estimate): '],['المبلغ (تقديري): ','Amount (estimate): '],['رصيدك لدى المسؤول: ','Your balance: '],['📍 نقطة الاستلام: ','📍 Pickup point: '],['🔒 أُغلق استقبال الطلبات تلقائياً الساعة ','🔒 Ordering closed automatically at '],['آخر طلب لك من ','Your last order from '],['من ','From '],['عدد المصوّتين: ','Voters: ']];
// قوالب للجمل التي تتضمن أرقاماً أو أسماء
const TPL=`المحدد: {a}=Selected: {a}
موظفون محددون ({a})=Chosen employees ({a})
اختيار موظفين بالاسم ({a})=Choose employees by name ({a})
أُرسلت الرسالة إلى {a} ✓=Message sent to {a} ✓
عدد المستلمين: {a}=Recipients: {a}
أكّد {a} من {b}={a} of {b} confirmed
قرأ {a} من {b}={a} of {b} read it
ضغطوا «تم» ({a})=Tapped “Done” ({a})
قرؤوا دون تأكيد ({a})=Read, not confirmed ({a})
قرؤوا ({a})=Read ({a})
لم يقرؤوا ({a})=Not read ({a})
مجموعة {a}=Group {a}
رسالة: {a}=Message: {a}
يفتح التصويت تلقائياً الساعة {a}=Voting opens automatically at {a}
التصويت جارٍ، ويُعتمد الفائز تلقائياً الساعة {a}=Voting is on, the winner is approved automatically at {a}
ينتهي التصويت الساعة {a}=Voting ends at {a}
التصويت مفتوح حتى {a}=Voting is open until {a}
متبقٍ {a} ساعة و{b} دقيقة={a} h {b} min left
متبقٍ {a} ساعة={a} h left
متبقٍ {a} دقيقة={a} min left
{a} صوت={a} votes
المصوّتون: {a}=Voted: {a}
عدد المصوّتين: {a}=Voted: {a}
✅ اعتماد {a}=✅ Approve {a}
إن لم تختر حتى {a} يُعتمد الأقدم اختياراً.=If you do not choose by {a}, the least recently used one is approved.
🕒 يفتح التصويت الساعة {a}=🕒 Voting opens at {a}
ينتهي {a}، ويُغلق الطلب {b}=Ends at {a}, ordering closes at {b}
يُغلق الطلب الساعة {a}=Ordering closes at {a}
اليوم ({a})=Today ({a})
الغد ({a})=Tomorrow ({a})
{a}، اطلب قبل {b}={a}, order before {b}
{a}، يمكنك الطلب الآن={a}, you can order now
تعادل بين: {a}. إن لم تختر حتى {b} يُعتمد الأقدم اختياراً=Tie between: {a}. If you do not choose by {b}, the least recently used one is approved
تعادل بين: {a}. اختر المطعم من «طلب اليوم»=Tie between: {a}. Choose the restaurant in “Today's order”
يوجد {a} طلب اليوم لا يناسب هذا القرار. الطلبات لا تُحذف، ويصل إشعار لأصحابها. هل تريد المتابعة؟={a} orders today do not fit this decision. Orders are not deleted, and their owners are notified. Continue?
يبدأ التصويت الساعة {a}=Voting starts at {a}
قرار يوم {a}=Decision for {a}
مطعم محدد: {a}=One restaurant: {a}
الاسم القديم: {a}، الجديد: {b}=Old name: {a}, new: {b}
عدد الطلبات حتى الآن {a} ويُغلق الطلب الساعة {b}=Orders so far: {a}, ordering closes at {b}
✅ تسجيل سداد الجميع — {a}=✅ Record payment for all — {a}
🙋 مستلم طلبية اليوم: {a}=🙋 Collecting today's order: {a}
📦 حالة طلبك: {a}=📦 Your order: {a}
تغيير اسمك إلى «{a}»؟ سيظهر الاسم الجديد في كل طلباتك، ويصل إشعار للمسؤول.=Change your name to “{a}”? The new name will appear on all your orders and the admin will be notified.
وافق المسؤول على طلبك السابق. أكمله من الجهاز الذي أرسلته منه، أو أعد المحاولة بعد {a} ساعة=The admin approved your previous request. Finish it on the device you sent it from, or try again in {a} h
طلبك السابق قيد المراجعة. راجع المسؤول، أو أعد المحاولة بعد {a} ساعة=Your previous request is under review. Ask the admin, or try again in {a} h
حسابات جديدة ({a})=New accounts ({a})
له رصيد {a}=Has credit of {a}
عليه دين {a}=Owes {a}
له {a}=Credit {a}
عليه {a}=Owes {a}
طلب {a}-{b}-{c}=Order of {a}-{b}-{c}
{a} يستلم طلبية اليوم، شكراً!={a} is collecting today's order, thank you!
يبدأ الساعة {a}=Starts at {a}
تُغلق الساعة {a}=Closes at {a}
يظهر سؤال واحد كل يوم بالتناوب. العدد: {a}=One question appears each day in rotation. Total: {a}
تم الحفظ، وتُرك المكرر: {a}=Saved, duplicates skipped: {a}
«{a}» يحتاج من جوابين إلى أربعة=“{a}” needs two to four answers
هذا المطعم موجود في القائمة: {a}=This restaurant is already on the list: {a}
المطعم موجود مسبقاً: {a}=Restaurant already exists: {a}
«{a}» موظف غير نشط، أعد تنشيطه بدل إضافته=“{a}” is inactive, reactivate them instead of adding
تخص الطلبية الحالية فقط، وتُوزَّع على {a} موظف: {b} لكل واحد=Applies to the current order only, split between {a} employees: {b} each
فعّل الإشعارات ({a} من {b}) ·=Notifications on ({a} of {b}) ·
سعر في طلب {a}=Price in the order of {a}
تواصل {a}=Contact of {a}
سعر {a}=Price of {a}
صلاحية {a}=Role of {a}
رمز {a}=Code of {a}
اسم دخول {a}=Username of {a}
إعداد {a}=Setting {a}
{a} (غير نشط)={a} (inactive)
{a} (بانتظار الموافقة)={a} (awaiting approval)
الكل ({a})=All ({a})
🔔 أبلغوا ({a})=🔔 Reported ({a})
عليهم متبقٍ ({a})=With balance due ({a})
✅ مسدّد ({a})=✅ Paid ({a})
مسدّد ({a})=Paid ({a})
المتبقي: {a}=Remaining: {a}
الإجمالي: {a}=Total: {a}
مسدّد {a} من {b}=Paid {a} of {b}
مسدّد {a}=Paid {a}
تم تأكيد سداد طلب يوم {a} بقيمة {b}=Payment confirmed for the order of {a}, amount {b}
تم تأكيد سداد طلب يوم {a} بمبلغ {b}=Payment confirmed for the order of {a}, amount {b}
لم يؤكد المسؤول سداد طلب يوم {a}، راجعه=The admin did not confirm payment for {a}, please check with them
👥 تعمل الآن نيابة عن {a}=👥 Now acting for {a}
{a} أبلغ بالسداد، راجع المدفوعات{b}={a} reported a payment, check payments{b}
{a} ({b}) بانتظار موافقتك={a} ({b}) is waiting for your approval
{a} يطلب رمزاً، رقم الطلب {b}={a} is asking for a code, request no. {b}
{a} يوم غير مسدّد=Unpaid days: {a}
القيمة تقديرية=Estimated amount
⚠️ عليك دين سابق: {a} (يُسدَّد للمسؤول)=⚠️ Previous debt: {a} (pay the admin)
⏳ أبلغتَ بالسداد عن {a} يوم، وبانتظار تأكيد المسؤول=⏳ Payment reported for {a} day(s), waiting for admin confirmation
✅ تم تأكيد {a} دفعة، وفشلت {b}=✅ Payments confirmed: {a}, failed: {b}
✅ تم تأكيد {a} دفعة=✅ Payments confirmed: {a}
تم تأكيد {a} من {b} دفعة=Confirmed {a} of {b} payments
بانتظار التأكيد: {a}=Waiting for confirmation: {a}
تأكيد المدفوعات المحددة — {a}=Confirm selected payments — {a}
✅ مؤكد: {a}=✅ Confirmed: {a}
{a} دفعة={a} payments
يوم {a}=Day {a}
تحديد {a}=Select {a}
رقم {a}=No. {a}
الموظفون ({a})=Employees ({a})
غير النشطين ({a})=Inactive ({a})
لم يطلبوا بعد ({a})=Not ordered yet ({a})
لم يصوّتوا ({a}): {b}=Not voted yet ({a}): {b}
🗑️ حذف طلبات ({a})=🗑️ Delete orders ({a})
آخر تغيير: {a}=Last change: {a}
🔔 فعّل الإشعارات ({a} من {b})=🔔 Notifications on ({a} of {b})
🔕 لم يفعّلها=🔕 not enabled
المصوّتون: {a}=Voters: {a}
🗳️ نتيجة آخر تصويت ({a})=🗳️ Last vote result ({a})
إلغاء صلاحية المسؤول من {a}؟=Remove admin rights from {a}?
منح {a} صلاحية مسؤول؟=Give {a} admin rights?
رمز مؤقت لـ {a}=Temporary code for {a}
أُعيد تنشيط {a}={a} reactivated
اسم مكرر: {a}=Duplicate name: {a}
تم حذف طلب {a}=Deleted the order of {a}
أُضيف: {a}=Added: {a}
بواسطة {a}=By {a}
سجّلها: {a}=Recorded by: {a}
مرجع: {a}=Ref: {a}
حذف حساب {a} نهائياً؟ لا يمكن التراجع.=Permanently delete the account of {a}? This cannot be undone.
تعذر الحفظ: {a}=Could not save: {a}`.split('\n').flatMap(l=>{const b=x=>x.replace(/^[\p{Extended_Pictographic}\uFE0F\s]+/u,''),i=l.indexOf('='),k=b(l.slice(0,i));return k===l.slice(0,i)?[l]:[l,k+'='+b(l.slice(i+1))]}).map(l=>{const i=l.indexOf('='),names=[];
const re=l.slice(0,i).replace(/[.*+?^$()|[\]\\]/g,'\\$&').replace(/\{(\w)\}/g,(_,n)=>{names.push(n);return'([\\s\\S]*?)'});
return[new RegExp('^'+re+'$'),l.slice(i+1),names]});
const tpl=t=>{for(const[re,out,names]of TPL){const m=t.match(re);if(m)return out.replace(/\{(\w)\}/g,(_,n)=>{const v=m[names.indexOf(n)+1];return Object.hasOwn(D,v)?D[v]:tpl(v)??v})}};
// قوائم الأسماء المفصولة بفاصلة، والأسماء المسبوقة برمز
const names=t=>{const p=t.match(/^([◂▸◀▶►•]\s*)([\s\S]+)$/);if(p&&D[p[2]])return p[1]+D[p[2]];
const a=t.split('، ');if(a.length>1&&a.some(x=>D[x]))return a.map(x=>D[x]||x).join(', ')};
const one=s=>{const m=s.match(/^(\u2068?)([\s\S]*?)(\u2069?)$/),t=m[2];
if(Object.hasOwn(D,t))return m[1]+D[t]+m[3];
const q=tpl(t)??names(t);if(q!=null)return m[1]+q+m[3];
for(const[r,v]of P)if(r.test(t))return m[1]+t.replace(r,v)+m[3];
for(const[a,v]of PRE)if(t.startsWith(a)){const x=t.slice(a.length);return m[1]+v+(D[x]||x)+m[3]}
let o=t;for(const k of F){const x=k.trim(),v=D[k].trim();if(x.length<2)continue;
if(o.startsWith(x+' ')){const r=o.slice(x.length+1);o=v+' '+(D[r]||r)}if(o.endsWith(' '+x))o=o.slice(0,-x.length)+v;
if(x.length>8&&o.includes(x))o=o.replace(x,v)}
return o===t?s:m[1]+o+m[3]};
const tr=s=>{const t=s.trim();if(!t)return s;const r=Object.hasOwn(D,t)?D[t]:!t.includes(' · ')?one(t):t.split(' · ').map(one).join(' · ');return r===t?s:s.replace(t,()=>r)};
const walk=n=>{if(n.nodeType===3){if(/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode?.nodeName))return;const v=tr(n.data);if(v!==n.data)n.data=v;return}
if(n.nodeType!==1||n.hasAttribute('data-raw'))return;
for(const a of['placeholder','aria-label','title'])if(n.hasAttribute(a)){const o=n.getAttribute(a),v=tr(o);if(v!==o)n.setAttribute(a,v)}
n.childNodes.forEach(walk)};
new MutationObserver(ms=>ms.forEach(m=>m.type==='childList'?m.addedNodes.forEach(walk):walk(m.target))).observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['placeholder','aria-label','title']});
const c=window.confirm.bind(window);window.confirm=s=>c(tr(String(s)));
window.TR=tr;
Object.assign(D,{"طلبات كثيرة، حاول لاحقاً":"Too many requests, try later","محاولات خاطئة كثيرة، حاول لاحقاً أو اطلب من المسؤول":"Too many wrong attempts, try later or ask the admin","اسم المستخدم أو كلمة السر غير صحيحة. تكرار الخطأ يقفل الدخول مؤقتاً":"Wrong username or password. Repeated mistakes lock sign-in temporarily","كلمة السر للحساب الجديد 6 أرقام":"New accounts need a 6-digit password","6 أرقام":"6 digits","حدّث الصفحة ثم أعد المحاولة":"Refresh the page and try again","تعذر إنشاء الحساب: الاسم أو اسم المستخدم مسجل، راجع المسؤول":"Could not create the account: name or username is registered, contact the admin"});
// أسماء الموظفين تأتي من الخادم بعد الدخول، ولا تُحفظ في هذا الملف
window.ADD_NAMES=l=>{for(const[a,b]of l){D[a]=b;if(a.length>=6&&!F.includes(a))F.push(a)}F.sort((a,b)=>b.length-a.length)};

Object.assign(D,{"الرئيسية": "Home", "📢 إعلان": "📢 Announcement", "📢 إدارة الإعلان": "📢 Manage announcement", "حفظ الإعلان": "Save announcement", "🍽️ وصل الغداء!": "🍽️ Lunch is here!", "استلمت": "Got it", "🙋 من يستلم طلبية اليوم؟": "🙋 Who collects today's order?", "أتطوع لاستلام الطلبية": "I'll collect it", "تراجع": "Withdraw", "😄 سؤال اليوم": "😄 Question of the day", "🗳️ التصويت مفتوح": "🗳️ Voting is open", "✅ الطلبات مفتوحة": "✅ Ordering is open", "🔒 الطلبات مغلقة": "🔒 Ordering is closed", "عدّل طلبك": "Edit order", "⭐ كيف كان غداؤك الأخير؟": "⭐ How was your last lunch?"});

Object.assign(D,{"😄 الأسئلة":"😄 Questions","➕ سؤال جديد":"➕ New question","✏️ تعديل السؤال":"✏️ Edit question","حفظ السؤال":"Save question","نص السؤال":"Question"});

Object.assign(D,{"⏳ بانتظارك":"⏳ Waiting for you","👤 حسابات جديدة":"👤 New accounts"});

Object.assign(D,{"➕ إضافة أسئلة":"➕ Add questions"});
Object.assign(D,{"عدد الذين طلبوا:":"Employees who ordered:","اضغط لفتح «طلبي»":"Tap to open “My order”","القائمة":"Menu","تصغير":"Collapse","توسيع":"Expand","إخفاء القائمة":"Hide menu"});
Object.assign(D,{"🍴 مقترح مطعم جديد": "🍴 New restaurant suggestion", "✅ قُبل مقترحك": "✅ Your suggestion was approved", "❌ لم يُقبل مقترحك": "❌ Your suggestion was not approved", "تعذر تحميل المقترحات": "Could not load suggestions", "واتساب (مع رمز الدولة)": "WhatsApp (with country code)", "ملاحظة التواصل": "Contact note", "الأصناف: اسم الصنف | السعر": "Items: item name | price", "إضافة المطعم إلى القائمة الرسمية؟": "Add this restaurant to the official list?", "اكتب سبب الرفض": "Enter the rejection reason", "الخريطة": "Map", "الرابط": "Link", "هل هما المطعم نفسه؟": "Are they the same restaurant?", "من تاريخ": "From date", "إلى تاريخ": "To date", "من": "From", "إلى": "To", "اضغط للتصويت": "Tap to vote", "نص الإعلان (اتركه فارغاً لحذفه)": "Announcement text (leave empty to delete)", "ينتهي في": "Ends on", "أرسل إشعاراً أيضاً": "Also send a notification", "بالهناء والشفاء ✓": "Enjoy your meal ✓", "خطوة صغيرة منك تُفرح الفريق كله.": "A small step from you makes the whole team happy.", "إلغاء المتطوع": "Remove volunteer", "تغيير المتطوع…": "Change volunteer…", "🗳️ التصويت لم يبدأ": "🗳️ Voting has not started", "بانتظار اعتماد المسؤول": "Waiting for the admin to decide", "اختياري": "Optional", "😋 لذيذ": "😋 Delicious", "😐 عادي": "😐 Okay", "🙁 لم يعجبني": "🙁 Didn't like it", "السطر الأول للسؤال، ثم كل جواب في سطر": "First line is the question, then one answer per line", "اكتب سؤالاً واحداً على الأقل": "Enter at least one question", "عدّل سؤالاً واحداً فقط": "Edit only one question", "القائمة كبيرة، احذف أسئلة قديمة أولاً": "The list is too long, delete old questions first", "السؤال ثم أجوبته (2 إلى 4) كل منها في سطر، واترك سطراً فارغاً بين سؤال وآخر.": "Write the question, then its answers (2 to 4), one per line. Leave an empty line between questions.", "لا توجد أسئلة، لذلك لا تظهر البطاقة للموظفين.": "No questions yet, so employees don't see the card.", "تعديل": "Edit", "النظام": "System", "موظف محذوف": "Deleted employee", "مطعم محذوف": "Deleted restaurant", "غير محدد": "Not specified", "تأكيد سداد": "Payment confirmed", "إلغاء سداد": "Payment cancelled", "عُدّل الطلب، أعد المحاولة": "The order was changed, try again", "تغيّرت الطلبات أثناء الإنهاء، أعد المحاولة": "Orders changed while finishing, try again", "الحساب ليس ضمن غير النشطين، حدّث الصفحة": "This account is not inactive, refresh the page", "هذا الحساب غير نشط": "This account is inactive", "أضف السر ONESIGNAL_KEY في إعدادات Worker": "Add the ONESIGNAL_KEY secret in the Worker settings", "لم تُنقل هذه العملية بعد": "This operation is not available", "رابط الخريطة غير صالح": "Invalid map link", "الرابط يجب أن يبدأ بـ https://": "The link must start with https://", "سبق أن اقترحت هذا المطعم": "You already suggested this restaurant", "المقترح غير موجود أو سبق البت فيه": "This suggestion no longer exists or was already decided", "لا يمكن الدمج إلا بين مقترحين قيد المراجعة": "Only suggestions under review can be merged", "أدخل اسم المطعم وصنفاً واحداً على الأقل بسعره": "Enter the restaurant name and at least one item with its price", "اتركه فارغاً لتعطيله. يظهر للموظفين تنبيه بهذا الوقت أعلى صفحة الطلب مع الوقت المتبقي. يُحتسب بتوقيت دمشق.": "Leave empty to disable. Employees see this time and the time left at the top of the order page. Damascus time is used.", "ردّ غير متوقع من الخادم، حاول بعد قليل": "Unexpected server response, try again shortly", "حاول بعد قليل": "Try again shortly", "حفظ مطعم": "Restaurant saved", "حذف مطعم": "Restaurant deleted", "تغيير الأسعار": "Prices changed", "تعديل إعدادات الطلبات": "Order settings changed", "تعديل معلومات الدفع": "Payment details changed", "إعادة التصويت": "Voting restarted", "عدد الأصوات": "Number of votes", "إنهاء اليوم": "Day finished", "طلبات مفتوحة": "Open orders", "تعديل سداد": "Payment changed", "تغيير حالة طلب": "Order status changed", "حركة مالية يدوية": "Manual transaction", "تعديل الموظفين": "Employees changed", "إعادة تنشيط موظف": "Employee reactivated", "قبول أو رفض حساب جديد": "New account approved or rejected", "تغيير اسم مستخدم": "Username changed", "منح صلاحية مسؤول": "Admin rights granted", "إلغاء صلاحية مسؤول": "Admin rights removed", "ربط الحساب الرئيسي": "Main account linked", "تعيين رمز موظف": "Employee code set", "الموافقة على طلب رمز": "Code request approved", "رفض طلب رمز": "Code request rejected", "تغيير رمز الإدارة": "Admin password changed", "دمج مقترحي مطعم": "Restaurant suggestions merged", "قبول مقترح مطعم": "Restaurant suggestion approved", "رفض مقترح مطعم": "Restaurant suggestion rejected", "تعذرت قراءة التفاصيل": "Details unavailable", "موظف": "Employee", "مطعم": "Restaurant", "مسؤول": "Admin", "موجود": "Set", "العملة": "Currency", "يوم الإعدادات": "Settings day", "المطعم المعتمد": "Approved restaurant", "إغلاق الطلبات يدوياً": "Manual closing", "رسوم التوصيل": "Delivery fee", "وقت الإغلاق": "Closing time", "إعادة فتح الطلبات": "Reopen ordering", "الأصناف النافدة": "Sold-out items", "يوم التصويت": "Voting day", "نهاية التصويت": "Voting end", "نقطة الاستلام": "Pickup point", "عنوان المحفظة": "Wallet address", "صورة QR": "QR image"});
Object.assign(D,{"اسم المستخدم غير مسجل": "This username is not registered", "هذا الحساب غير نشط، راجع المسؤول": "This account is inactive, contact the admin", "❌ رفض المسؤول طلب الرمز. يمكنك إرسال طلب جديد الآن.": "❌ The admin rejected the password request. You can send a new one now.", "⏳ انتهت مدة طلب الرمز (24 ساعة). يمكنك إرسال طلب جديد الآن.": "⏳ The password request expired (24 hours). You can send a new one now.", "لم يعد طلب الرمز السابق موجوداً. يمكنك إرسال طلب جديد.": "The previous password request no longer exists. You can send a new one.", "⏳ طلبك ما زال قيد المراجعة": "⏳ Your request is still under review", "⏳ طلبك قيد المراجعة": "⏳ Your request is under review", "✕ إلغاء الطلب وتغيير اسم المستخدم": "✕ Cancel request and change username", "إلغاء الطلب وتغيير اسم المستخدم": "Cancel request and change username", "رقم طلبك": "Request number"});
Object.assign(D,{"تقديم الطلب": "Place order", "طلب اليوم": "Today's order", "الطلبات السابقة": "Past orders", "حسابي المالي": "My balance", "الإحصاءات": "Statistics", "إعداداتي": "My settings", "إدارة المطاعم": "Manage restaurants", "إعدادات النظام": "System settings", "اطلب": "Order", "المستحقات": "My dues", "التنقل السريع": "Quick navigation", "المزيد": "More", "قيد التأكيد": "Pending", "غير مسدّد": "Unpaid", "التصويت": "Vote", "الطلب": "Order", "الوصول": "Arrival", "الإنهاء": "Finish", "السداد": "Payment", "تعادل في التصويت، اختر المطعم المعتمد": "Vote tied, choose the restaurant", "التصويت جارٍ. اعتمد المطعم عندما يكتمل": "Voting is in progress. Approve the restaurant when it is done", "اختيار المطعم": "Choose restaurant", "الطلبات مغلقة ولا توجد طلبات": "Ordering is closed and there are no orders", "استقبال الطلبات مفتوح": "Ordering is open", "أغلقت الطلبات. أبلغ الموظفين عند وصول الطعام": "Ordering is closed. Tell employees when the food arrives", "وصل الطلب. راجع رسوم التوصيل والأسعار ثم أنهِ الطلبية": "The order arrived. Check the delivery fee and prices, then finish", "مراجعة وإنهاء": "Review and finish", "أُنهيت الطلبية. سجّل المبالغ المستلمة": "The order is finished. Record the payments received", "تسجيل السداد": "Record payments", "اكتمل اليوم، كل الطلبات مسدّدة": "All done, every order is paid", "يُسجَّل السداد بعد إنهاء الطلبية، لأن رسوم التوصيل والأسعار قد تتغير قبلها.": "Payments are recorded after the order is finished, because the delivery fee and prices may still change.", "إلغاء تسجيل هذا الدفع؟": "Undo this payment?", "إلغاء التسجيل": "Undo", "🗳️ قبل الطلب: المطعم والتصويت والإغلاق": "🗳️ Before ordering: restaurant, vote, closing", "🧺 أثناء الطلب: الحالات والملخص": "🧺 During ordering: statuses and summary", "🍽️ بعد الوصول: التوصيل والأسعار والإنهاء": "🍽️ After arrival: delivery, prices, finish", "💳 السداد": "💳 Payment", "شهر": "Month", "من تاريخ إلى تاريخ": "Date range", "🔍 فلاتر إضافية": "🔍 More filters", "بحث باسم الصنف": "Search by item", "حالة الدفع": "Payment status", "حالة الطلب": "Order status", "✕ مسح الفلاتر": "✕ Clear filters", "مسح الفلاتر": "Clear filters", "لا توجد طلبات مطابقة.": "No matching orders.", "طلبات": "Orders", "⬇️ تصدير النتائج إلى Excel": "⬇️ Export results to Excel", "🔁 كرّر هذا الطلب": "🔁 Repeat this order", "هذا المطعم لم يعد في القائمة": "This restaurant is no longer listed", "لم يُعتمد مطعم اليوم بعد": "Today's restaurant is not chosen yet", "هذا المطعم غير متاح اليوم": "This restaurant is not available today", "لديك طلب اليوم، عدّله من هنا": "You already have an order today, edit it here", "المستحق عليك": "You owe", "رصيد لك": "Your credit", "دين عليك": "Your debt", "الرصيد": "Balance", "أيام غير مسدّدة": "Unpaid days", "✅ لا توجد طلبات غير مسدّدة": "✅ No unpaid orders", "📒 حركاتي المالية": "📒 My transactions", "أثرها على الرصيد": "Effect on balance", "⬇️ كشف حساب شهري": "⬇️ Monthly statement", "ملف Excel فيه طلباتك وحركاتك ورصيدك أول الشهر وآخره.": "An Excel file with your orders, transactions, and balance at the start and end of the month.", "تحميل الكشف": "Download statement", "لا توجد بيانات في هذا الشهر": "No data for this month", "الخلاصة": "Summary", "كشف حساب شهري": "Monthly statement", "قيمة الطلبات مع التوصيل": "Orders including delivery", "الرصيد أول الشهر": "Balance at month start", "الرصيد آخر الشهر": "Balance at month end", "الحركات": "Transactions", "الأصناف": "Items", "النوع": "Type", "طريقة الدفع": "Payment method", "المرجع": "Reference", "الاسم بالعربية": "Name in Arabic", "👤 حسابي": "👤 My account", "لتغيير اسم المستخدم راجع المسؤول.": "Ask the admin to change your username.", "لم يتغيّر الاسم": "The name did not change", "تم تغيير الاسم ✓": "Name changed ✓", "حفظ الاسم بالعربية": "Save Arabic name", "كلمة السر الحالية": "Current password", "كلمة السر الجديدة (6 أرقام)": "New password (6 digits)", "أعد كتابة كلمة السر الجديدة": "Repeat the new password", "🔑 تغيير كلمة السر": "🔑 Change password", "تغيير كلمة السر": "Change password", "اكتب كلمة السر الحالية": "Enter your current password", "كلمة السر الجديدة 6 أرقام": "The new password must be 6 digits", "تم تغيير كلمة السر ✓": "Password changed ✓", "اختر كلمة سر مختلفة عن الحالية": "Choose a password different from the current one", "كلمة السر الحالية غير صحيحة": "The current password is wrong", "ستحتاج إلى الدخول من جديد على أجهزتك الأخرى.": "You will need to sign in again on your other devices.", "الإشعارات لا تعمل في النسخة المحلية.": "Notifications do not work in the local copy.", "✅ الإشعارات مفعّلة على هذا الجهاز.": "✅ Notifications are on for this device.", "الإشعارات غير مفعّلة.": "Notifications are off.", "تفعيل الإشعارات": "Turn on notifications", "⚙️ التطبيق": "⚙️ App", "اللغة": "Language", "التطبيق على الجهاز": "App on this device", "🔔 التنبيهات التلقائية": "🔔 Automatic alerts", "تذكير أسبوعي بالدفع": "Weekly payment reminder", "معطّل": "Off", "يصل فقط لمن عليه مستحقات لم يبلّغ بسدادها. بتوقيت دمشق.": "Sent only to people with unpaid dues they have not reported. Damascus time.", "تنبيه المسؤولين إذا كانت الطلبات أقل من": "Alert admins if orders are fewer than", "يصل قبل الإغلاق التلقائي بنحو 20 دقيقة. اتركه فارغاً لتعطيله.": "Sent about 20 minutes before automatic closing. Leave empty to turn off.", "😄 أسئلة اليوم": "😄 Questions of the day", "✏️ تغيير اسم موظف": "✏️ Employee name changed", "⚠️ الطلبات قليلة": "⚠️ Few orders", "لم تتم إضافة أسماء الموظفين بعد. أضفهم من «الأشخاص».": "No employees yet. Add them in “People”.", "أضف رقم الهاتف أو واتساب من «إدارة المطاعم».": "Add a phone or WhatsApp number in “Manage restaurants”.", "💳 بعد إنهاء الطلبية يظهر زر الدفع في صفحة «حسابي المالي».": "💳 After the order is finished, the pay button appears in “My balance”.", "اختر اسمك وأدخل رمزك السري من تبويب «تقديم الطلب» لعرض إشعاراتك.": "Choose your name and enter your password in “Place order” to see your notifications.", "اختر اسمك وأدخل رمزك السري من تبويب «تقديم الطلب» أولاً": "Choose your name and enter your password in “Place order” first", "الإغلاق اليدوي في قسم «أثناء الطلب»، ورسوم التوصيل في قسم «بعد الوصول».": "Manual closing is under “During ordering”, and the delivery fee under “After arrival”.", "اضغط لفتح «تقديم الطلب»": "Tap to open “Place order”", "عرض حسابي المالي": "Open my balance", "🔔 فعّل الإشعارات من «إعداداتي»": "🔔 Turn on notifications in “My settings”", "وقت التذكير غير صالح": "Invalid reminder time", "يوم التذكير غير صالح": "Invalid reminder day", "هذا الاسم مستخدم لموظف آخر": "Another employee already has this name", "تغيير اسم موظف": "Employee name changed", "يوم تذكير الدفع": "Payment reminder day", "وقت تذكير الدفع": "Payment reminder time", "حد تنبيه قلة الطلبات": "Few-orders alert limit", "الفترة غير صالحة": "Invalid period", "أطول فترة للمسؤول 3 أشهر": "The longest period for admins is 3 months", "أطول فترة سنة واحدة": "The longest period is one year", "كل يوم الأحد": "Every Sunday", "كل يوم الاثنين": "Every Monday", "كل يوم الثلاثاء": "Every Tuesday", "كل يوم الأربعاء": "Every Wednesday", "كل يوم الخميس": "Every Thursday", "كل يوم الجمعة": "Every Friday", "كل يوم السبت": "Every Saturday"});
// التصويت
Object.assign(D,{"🚫 لا يوجد غداء اليوم": "🚫 No lunch today","لا يوجد غداء اليوم": "No lunch today","لا يوجد غداء": "No lunch","لن تُستقبل طلبات اليوم": "No orders will be taken today","🔒 اليوم عطلة، الطلبات مغلقة": "🔒 Day off, ordering is closed",". يُفتح الطلب بعد اعتماد المطعم.": ". Ordering opens once a restaurant is approved.","إغلاق الطلبات اليوم الساعة": "Ordering closes today at","هذا الوقت لليوم فقط. الوقت الثابت في «إعدادات النظام».": "This time is for today only. The fixed time is in “System settings”.","تعادل في التصويت، اختر المطعم المعتمد": "Tie in voting, choose the approved restaurant","التصويت جارٍ. أنهِ التصويت عندما يكتمل": "Voting is on. End it when everyone has voted","اليوم عطلة. لفتح الطلب اختر قرار اليوم": "Day off. To open ordering, set today's decision","⏰ قبل الطلب: الإغلاق والأصناف وسجل التصويت": "⏰ Before ordering: closing, items and voting history","ينتهي الآن": "Ending now","🗳️ صوّت على مطعم اليوم": "🗳️ Vote for today's restaurant","يُعتمد المطعم الأكثر أصواتاً، ثم يُفتح الطلب. اضغط اسم المطعم لترى أصنافه.": "The restaurant with the most votes is approved, then ordering opens. Tap a restaurant name to see its items.","✓ صوتك": "✓ Your vote","صوتك": "Your vote","صوّت": "Vote","لا توجد أصناف لهذا المطعم.": "This restaurant has no items.","يمكنك تغيير صوتك أو سحبه حتى ينتهي التصويت.": "You can change or withdraw your vote until voting ends.","🗳️ تصويت": "🗳️ Vote","🍴 مطعم محدد": "🍴 One restaurant","🏪 كل المطاعم": "🏪 All restaurants","🚫 لا يوجد غداء": "🚫 No lunch","🏪 مطعم اليوم": "🏪 Today's restaurant","تمديد 10 دقائق": "Extend 10 minutes","مُدّد التصويت ✓": "Voting extended ✓","التصويت جارٍ دون وقت انتهاء": "Voting is on with no end time","إنهاء الآن": "End now","إنهاء التصويت واعتماد النتيجة الآن؟": "End voting and approve the result now?","انتهى التصويت ✓": "Voting ended ✓","⚖️ تعادل، اختر المطعم المعتمد:": "⚖️ Tie, choose the approved restaurant:","اعتُمد المطعم ✓": "Restaurant approved ✓","إعادة فتح التصويت 10 دقائق": "Reopen voting for 10 minutes","أُعيد فتح التصويت ✓": "Voting reopened ✓","اليوم عطلة": "Day off","لا يفتح التصويت تلقائياً في أيام العطلة.": "Voting does not open automatically on days off.","كل المطاعم متاحة": "All restaurants are available","المحفوظ للغد": "Saved for tomorrow","يعمل الغد بالجدول المعتاد ✓": "Tomorrow follows the usual schedule ✓","✏️ تغيير قرار اليوم أو تجهيز الغد": "✏️ Change today or prepare tomorrow","الغد": "Tomorrow","مطاعم مغلقة في هذا اليوم": "Restaurants closed on this day","اضغط المطعم المغلق، فلا يظهر في التصويت ولا في الطلب.": "Tap a closed restaurant and it will not appear in voting or ordering.","مسح الأصوات الحالية والبدء من جديد": "Clear current votes and start over","طُبّق على اليوم ✓": "Applied to today ✓","حُفظ للغد ✓": "Saved for tomorrow ✓","تطبيق على اليوم الآن": "Apply to today now","حفظ للغد": "Save for tomorrow","يُطبّق فوراً، ويصل إشعار للموظفين.": "Applies immediately, and staff are notified.","يُطبّق تلقائياً صباح الغد في موعد الفتح.": "Applies automatically tomorrow at opening time.","الأحد": "Sunday","الاثنين": "Monday","الثلاثاء": "Tuesday","الأربعاء": "Wednesday","الخميس": "Thursday","الجمعة": "Friday","السبت": "Saturday","🗳️ جدول التصويت": "🗳️ Voting schedule","جدول التصويت": "Voting schedule","تلقائي كل يوم عمل": "Automatic every workday","متوقف": "Off","لا يفتح التصويت وحده، وتحدد قرار كل يوم من «طلب اليوم».": "Voting does not open by itself. Set each day's decision in “Today's order”.","أيام العمل": "Workdays","يفتح التصويت": "Voting opens","ينتهي التصويت": "Voting ends","يُغلق الطلب": "Ordering closes","الأوقات بتوقيت دمشق.": "Times are in Damascus time.","خيارات إضافية": "More options","تذكير بالتصويت قبل نهايته (دقيقة)": "Voting reminder before it ends (minutes)","تذكير بالطلب قبل إغلاقه (دقيقة)": "Order reminder before closing (minutes)","مهلة اختيارك عند التعادل (دقيقة)": "Time for you to settle a tie (minutes)","أقل وقت للطلب بعد الاعتماد (دقيقة)": "Minimum ordering time after approval (minutes)","اكتب 0 لإيقاف التذكير، أو لانتظار اختيارك دائماً عند التعادل.": "Enter 0 to turn off a reminder, or to always wait for your choice in a tie.","استبعاد مطعم آخر يوم من التصويت": "Exclude the previous day's restaurant from voting","المطاعم المشاركة في التصويت": "Restaurants included in voting","حُفظ الجدول ✓": "Schedule saved ✓","حفظ الجدول": "Save schedule","لديك تغييرات غير محفوظة.": "You have unsaved changes.","يعمل من أول يوم لم يُفتح تصويته بعد. لتغيير اليوم نفسه استخدم «طلب اليوم».": "Takes effect from the first day whose voting has not opened yet. To change today, use “Today's order”.","هذا المطعم ليس ضمن تصويت اليوم": "This restaurant is not in today's vote","هذا المطعم غير متاح اليوم": "This restaurant is not available today","لا يوجد تصويت اليوم": "There is no vote today","التصويت منتهٍ": "Voting has ended","بدأت الطلبات، غيّر المطعم بدلاً من إعادة التصويت": "Ordering has started. Change the restaurant instead of reopening the vote","يمكن التخطيط لليوم أو للغد فقط": "You can only plan today or tomorrow","اختر قرار اليوم": "Choose the day's decision","اترك مطعماً واحداً متاحاً على الأقل": "Leave at least one restaurant available","اترك مطعماً واحداً على الأقل في التصويت": "Leave at least one restaurant in the vote","اختر يوم عمل واحداً على الأقل": "Choose at least one workday","وقت غير صالح": "Invalid time","رتّب الأوقات: فتح التصويت، ثم انتهاؤه، ثم إغلاق الطلب": "Put the times in order: voting opens, voting ends, ordering closes","🍴 مطعم اليوم": "🍴 Today's restaurant","🔁 تغيّر مطعم اليوم": "🔁 Today's restaurant changed","راجع طلبك وعدّله قبل الإغلاق": "Check your order and edit it before closing","⏰ لم تصوّت بعد": "⏰ You have not voted yet","🗳️ صوّت الجميع": "🗳️ Everyone voted","يمكنك إنهاء التصويت الآن من «طلب اليوم»": "You can end voting now in “Today's order”","قرار مطعم اليوم": "Restaurant decision","إنهاء التصويت": "End voting","تمديد التصويت": "Extend voting","تعديل جدول التصويت": "Voting schedule edited","نهاية التصويت": "Voting end","وقت الإغلاق": "Closing time","تصويت": "Vote","كل المطاعم": "All restaurants"});
// الرسائل
Object.assign(D,{"الرسائل": "Messages", "رسالة جديدة": "New message", "📣 رسالة جديدة": "📣 New message", "الغداء وصل": "Lunch has arrived", "تفضل باستلام طلبك.": "Please collect your order.", "تذكير بالسداد": "Payment reminder", "عليك مستحقات غداء، يرجى السداد في أقرب وقت.": "You have lunch dues, please pay as soon as possible.", "لم تطلب بعد": "You have not ordered yet", "سيُغلق الطلب قريباً، أرسل طلبك الآن.": "Ordering closes soon, place your order now.", "تأخر الغداء": "Lunch is delayed", "سيتأخر الطلب اليوم، نعتذر عن ذلك.": "Today's order will be late, sorry about that.", "لم يطلبوا اليوم": "Have not ordered today", "لم يصوّتوا اليوم": "Have not voted today", "طلبوا اليوم": "Ordered today", "عليهم مستحقات": "Have dues", "المسؤولون": "Admins", "ابحث عن موظف": "Search for an employee", "الجميع": "Everyone", "مجموعة محذوفة": "Deleted group", "حُفظت الرسالة وستُرسل في موعدها ✓": "Message saved, it will be sent on time ✓", "وصلت الرسالة إلى جرس التطبيق، وتعذر إشعار الهاتف": "The message reached the in-app bell, but the phone notification failed", "اختر المستلمين": "Choose the recipients", "اكتب العنوان ونص الرسالة": "Enter the title and the message text", "اختر موعداً لاحقاً": "Choose a later time", "أبعد موعد ممكن بعد 60 يوماً": "The latest possible time is 60 days ahead", "لا يوجد مستلمون الآن": "There are no recipients right now", "تأكيد الموعد": "Confirm time", "إرسال الآن": "Send now", "مراجعة الرسالة": "Review message", "يُطلب من المستلم الضغط على «تم».": "Recipients are asked to tap “Done”.", "موعد الإرسال": "Send time", "هذه هي القائمة الآن، وتُحسب من جديد وقت الإرسال.": "This is the list now. It is worked out again at send time.", "مراجعة ثم إرسال": "Review and send", "إلى": "To", "مجموعات تلقائية": "Automatic groups", "اختيار موظفين بالاسم": "Choose employees by name", "قوالب جاهزة": "Templates", "العنوان": "Title", "نص الرسالة": "Message text", "اطلب من المستلم الضغط على «تم»": "Ask recipients to tap “Done”", "الآن": "Now", "في وقت لاحق": "Later", "بتوقيت جهازك، وقد يتأخر الإرسال حتى 5 دقائق.": "In your device's time. Sending may be up to 5 minutes late.", "👥 المجموعات": "👥 Groups", "المجموعات": "Groups", "اسم المجموعة": "Group name", "الأعضاء": "Members", "اكتب اسم المجموعة": "Enter the group name", "اختر عضواً واحداً على الأقل": "Choose at least one member", "يوجد مجموعة بهذا الاسم": "A group with this name already exists", "حُفظت المجموعة ✓": "Group saved ✓", "حفظ المجموعة": "Save group", "لا توجد مجموعات بعد. أنشئ مجموعة لترسل إليها كلما احتجت.": "No groups yet. Create one to message it whenever you need.", "لا توجد مجموعات بعد. ينشئها المسؤول الرئيسي.": "No groups yet. The main admin creates them.", "حذف هذه المجموعة؟ الرسائل السابقة تبقى في السجل.": "Delete this group? Past messages stay in the log.", "حُذفت المجموعة ✓": "Group deleted ✓", "➕ مجموعة جديدة": "➕ New group", "الرسائل السابقة": "Past messages", "لا توجد رسائل بعد.": "No messages yet.", "بانتظار الموعد": "Scheduled", "أُلغيت": "Cancelled", "أُرسلت": "Sent", "المرسل": "Sender", "موظف سابق": "Former employee", "🔔 إعادة الإرسال لمن لم يؤكد": "🔔 Resend to those who have not confirmed", "🔔 إعادة الإرسال لمن لم يقرأ": "🔔 Resend to those who have not read it", "إلغاء هذه الرسالة المجدولة؟": "Cancel this scheduled message?", "أُلغيت الرسالة ✓": "Message cancelled ✓", "إلغاء الموعد": "Cancel sending", "شغّل ملف schema-messages.sql في قاعدة البيانات أولاً.": "Run schema-messages.sql in the database first.", "وصل تأكيدك ✓": "Your confirmation was received ✓", "✅ تم": "✅ Done", "✅ أكّدت الاطلاع": "✅ You confirmed", "الرسالة غير موجودة": "Message not found", "المجموعة غير موجودة": "Group not found", "تعذر الإرسال، أعد المحاولة": "Could not send, try again", "أُرسلت الرسالة، ولا يمكن إلغاؤها": "The message was already sent and cannot be cancelled", "الرسالة لم تُرسل بعد": "The message has not been sent yet", "لا يوجد من يحتاج إلى إعادة الإرسال": "Nobody needs a resend", "انتظر 10 دقائق بين كل إعادة وأخرى": "Wait 10 minutes between resends", "حفظ مجموعة": "Group saved", "حذف مجموعة": "Group deleted", "إرسال رسالة": "Message sent", "إلغاء رسالة مجدولة": "Scheduled message cancelled", "إعادة إرسال رسالة": "Message resent", "أرسل إشعاراً أيضاً": "Also send a notification"});
// ترتيب الصفحة. لا يغيّر ترجمة موجودة
for(const[k,v]of Object.entries({"🧩 ترتيب الصفحة": "🧩 Arrange page", "مستلم الطلبية": "Order collector", "سؤال اليوم": "Question of the day", "التصويت وحالة الطلب": "Voting and order status", "المستحقات": "Dues", "زر تفعيل الإشعارات": "Turn on notifications button", "طلبك الحالي وحالته": "Your current order and its status", "تقييم آخر غداء": "Rate the last lunch", "بانتظارك": "Waiting for you", "إدارة الإعلان": "Manage announcement", "أرقام اليوم": "Today's numbers", "حالة طلبك": "Your order status", "ملخص المطاعم": "Restaurant summary", "لم يطلبوا بعد": "Have not ordered yet", "نتيجة آخر تصويت": "Last vote result", "مطعم اليوم": "Today's restaurant", "خطوات اليوم": "Today's steps", "لوحة الأرقام": "Dashboard", "الترحيب والإعلان والرسائل وتنبيه وصول الغداء": "Greeting, announcement, messages and the lunch-arrived alert", "الترحيب والإعلان والرسائل": "Greeting, announcement and messages", "التنبيهات": "Alerts", "شريط خطوات اليوم والتنبيهات": "The steps bar and alerts", "كامل": "Full", "نصف": "Half", "مطوي": "Folded", "صفحة الموظف": "Employee page", "صفحة المسؤول": "Admin page", "لا يظهر الآن": "Not showing now", "لديك تغييرات غير محفوظة. هل تريد تركها؟": "You have unsaved changes. Leave them?", "حرّك الإطار بالسهمين واختر حجمه. «نصف» يضع إطارين متجاورين على الشاشة العريضة، وعلى الهاتف يبقى كل إطار بعرض كامل.": "Move a frame with the arrows and choose its size. “Half” puts two frames side by side on wide screens; on phones each frame stays full width.", "يبقى في الأعلى دائماً:": "Always stays at the top:", "حُفظ الترتيب للجميع ✓": "Layout saved for everyone ✓", "جارٍ الحفظ…": "Saving…", "حفظ للجميع": "Save for everyone", "إلغاء": "Cancel", "الترتيب الأصلي": "Original layout", "إعادة هذه الصفحة إلى ترتيبها الأصلي للجميع؟": "Return this page to its original layout for everyone?", "عاد الترتيب الأصلي ✓": "Original layout restored ✓", "معاينة": "Preview", "ترتيب غير صالح": "Invalid layout", "تغيير ترتيب صفحة": "Page layout changed"}))D[k]??=v;
for(const[k,v]of Object.entries({"اضغط للتصويت": "Tap to vote", "المستحق والرصيد": "Dues and balance", "المستحقات والدفع": "Dues and payment", "أيام غير مسدّدة": "Unpaid days", "حركاتي المالية": "My transactions", "كشف حساب شهري": "Monthly statement", "المطاعم والبحث": "Restaurants and search", "اقتراح مطعم": "Suggest a restaurant", "أرقام الشهر": "Month's numbers", "المطاعم": "Restaurants", "أكثر الأصناف طلباً": "Most ordered items", "أصنافك الأكثر طلباً": "Your most ordered items", "حسابي": "My account", "تغيير كلمة السر": "Change password", "الإشعارات": "Notifications", "التطبيق": "App", "بلاغات السداد": "Payment reports", "أرصدة الموظفين": "Staff balances", "الحركات المالية": "Transactions", "حساب الدفع": "Payment account", "المطاعم والأصناف": "Restaurants and items", "إضافة مطعم": "Add restaurant", "مقترحات المطاعم": "Restaurant suggestions", "طلبات الرمز": "PIN requests", "الموظفون": "Employees", "من دخل ومتى": "Who signed in and when", "رسالة جديدة": "New message", "المجموعات": "Groups", "الرسائل السابقة": "Past messages", "العملة": "Currency", "جدول التصويت": "Voting schedule", "التنبيهات التلقائية": "Automatic alerts", "أسئلة اليوم": "Daily questions", "الحساب الرئيسي": "Main account", "كلمة سر الإدارة": "Admin password", "سجل العمليات الإدارية": "Admin activity log", "يظهر هذا الترتيب لكل من يفتح الصفحة.": "This layout is shown to everyone who opens the page.", "يظهر هذا الترتيب للمسؤولين.": "This layout is shown to admins."}))D[k]??=v;
// وسيلة الاستخدام في صفحة الأشخاص
Object.assign(D,{"تطبيق أندرويد":"Android app","الموقع":"Website","الموقع فقط":"Website only","لم يُسجَّل بعد":"Not recorded yet","لم يُسجَّل استخدام بعد":"No use recorded yet"});
// تمديد وقت الطلب، والمظهر
Object.assign(D,{"تمديد وقت الطلب 10 دقائق":"Extend ordering 10 minutes","إعادة فتح الطلب 10 دقائق":"Reopen ordering for 10 minutes","مُدّد وقت الطلب ✓":"Ordering time extended ✓","⏰ مُدّد وقت الطلب":"⏰ Ordering time extended","تمديد وقت الطلب":"Extend ordering time","لا توجد طلبات اليوم":"No ordering today","لم يبدأ يوم الطلب بعد":"Today's ordering has not started yet","الطلبات مفتوحة دون وقت إغلاق":"Ordering is open with no closing time","تغيّر وقت الإغلاق، راجع الوقت الجديد":"The closing time changed, check the new time","لا يمكن التمديد بعد منتصف الليل":"Cannot extend past midnight","المظهر":"Appearance","فاتح":"Light","تلقائي":"Auto","داكن":"Dark","التلقائي يتبع إعداد الهاتف. يُحفظ على هذا الجهاز.":"Auto follows your phone setting. Saved on this device."});
// تطبيق أندرويد
Object.assign(D,{"📲 تطبيق لمّة لأندرويد":"📲 Lamma for Android","نزّل الملف ثم افتحه.":"Download the file, then open it.","اسمح بالتثبيت من هذا المصدر إذا طلب الهاتف ذلك.":"Allow installing from this source if your phone asks.","سجّل الدخول، وفعّل الإشعارات من «إعداداتي».":"Sign in, then turn on notifications in “My settings”.","احذف نسخة لمّة القديمة حتى لا تصلك الإشعارات مرتين.":"Remove the old Lamma version so you do not get notifications twice.","تنزيل الملف":"Download file"});
// الأيقونة تُفصل عن النص عند العرض، فنضيف كل عبارة أيضاً بدونها
const bare=x=>x.replace(/^[\p{Extended_Pictographic}\uFE0F\s]+/u,'');
for(const[k,v]of Object.entries(D)){const b=bare(k);if(b&&b!==k&&!Object.hasOwn(D,b))D[b]=bare(v)}
})();
