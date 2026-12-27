// الصفحة الرئيسية (تعتمد على دوال index.html)
const QS=`كيف تحب الشاورما؟|مع ثوم زيادة|مع مخلل زيادة|الاثنين وبلا نقاش
من يأكل آخر حبة بطاطا؟|الأسرع|صاحب الطلب|نتفاوض رسمياً
حالتك قبل الغداء؟|هادئ|لا تكلمني|بدأت أرى الملفات سندويشات
الطلب تأخر، ماذا تفعل؟|أنتظر بصبر|أسأل كل دقيقتين|أهاجم بسكويت الزميل
زميلك يقول «لقمة بس»، تقصد؟|لقمة فعلاً|نصف السندويشة|وداعاً يا غدائي
الفلافل بالنسبة لك؟|فطور فقط|تصلح لكل وقت|أسلوب حياة
بعد الغداء أنت؟|نشيط جداً|أحتاج شاي|أحتاج مخدة
كم «حبة» مخلل تكفيك؟|واحدة|صحن|البرطمان
لو صار زميلك طبخة، ماذا يكون؟|كبة (متماسك)|فتوش (منعش)|شطة (انتبه منه)
أصعب قرار اليوم؟|ماذا أطلب|متى أطلب|حمية أم لا
حميتك تبدأ؟|اليوم|الأحد القادم|أي حمية؟
الثوم قبل الاجتماع؟|مستحيل|عادي|سلاح استراتيجي
رائحة أكل زميلك؟|أتجاهلها|أسأل من أين|أقترب بحجة سؤال
المقبلات؟|حمص|متبل|الاثنين، الحساب لاحقاً
مشروب الغداء؟|عيران|كولا|ماء، أنا ملتزم
نسيت أن تطلب، ماذا تفعل؟|أصوم بكرامة|أشارك زميلاً|أنظر بحزن حتى يعطوني
الخبز؟|قليل|ضروري|هو الوجبة الأساسية
من يختار المطعم؟|التصويت|أنا|أي أحد المهم نأكل
الحلو بعد الغداء؟|لا شكراً|قطعة صغيرة|أين الصينية؟
وصل طلبك ناقصاً؟|أسامح|أتصل فوراً|أكتب قصيدة عتاب
أكلتك المفضلة يوم الخميس؟|مشاوي|بيتزا|أي شيء لأنه الخميس`.split('\n').map(x=>x.split('|'));
const todayQ=()=>Math.floor(Date.parse(key)/864e5)%QS.length;
const hcard=(...k)=>el('div',{class:'card',style:'margin-top:14px'},...k);
const hbtn=(t,f,c='btn')=>el('button',{class:c,style:'width:100%;margin-top:8px',onclick:f},t);
const goOrder=()=>{S.tab='order';render();window.scrollTo(0,0)};
async function hsend(p,msg){
  try{S.home=await call('home',{staffId:S.me,pin:S.pin,...p});S.homeFor=S.me;S.homeAt=Date.now();if(msg)toast(msg);if(p.op==='recv')await reload(true);refresh()}
  catch(e){S.homeAt=Date.now();fail(e)}
}
function rHome(){
  const c=el('div'),h=S.home||{},me=S.staff.find(s=>s.id===S.me),mine=!S.admin&&S.orders.find(x=>x.staffId===S.me),q=todayQ();
  if(S.homeFor!==S.me||Date.now()-(S.homeAt||0)>30000){S.homeFor=S.me;S.homeAt=Date.now();hsend({})}
  if(me&&!S.admin)c.append(el('div',{class:'greet'},el('h2',{},'مرحباً '+me.name)));
  if(h.ann)c.append(el('div',{class:'banner note',style:'margin-top:12px'},el('b',{},'📢 إعلان'),el('div',{},h.ann.t)));
  if(S.admin){
    const t=el('input',{type:'text',maxlength:200,placeholder:'نص الإعلان (اتركه فارغاً لحذفه)',value:h.ann?.t||''}),u=el('input',{type:'date',value:h.ann?.until||key}),n=el('input',{type:'checkbox'});
    c.append(el('details',{class:'card',style:'margin-top:14px'},el('summary',{},'📢 إدارة الإعلان'),t,el('label',{},'ينتهي في'),u,el('label',{},n,' أرسل إشعاراً أيضاً'),
      hbtn('حفظ الإعلان',()=>hsend({op:'ann',text:t.value,until:u.value,push:n.checked},'تم الحفظ ✓'),'btn pri')));
  }
  if(mine&&h.arrived&&stOf(mine)<4)c.append(el('div',{class:'card',id:'harr',style:'margin-top:14px;border-color:var(--coral)'},el('h2',{},'🍽️ وصل الغداء!'),pickupLine(),hbtn('استلمت',()=>hsend({op:'recv'},'بالهناء والشفاء ✓'),'btn pri')));
  if(S.orders.length){
    const r=h.runner,can=me&&!S.prev;
    c.append(hcard(el('h2',{},'🙋 من يستلم طلبية اليوم؟'),
      el('p',{class:'mut'},r?r.name+' يستلم طلبية اليوم، شكراً!':'خطوة صغيرة منك تُفرح الفريق كله.'),
      !r&&can?hbtn('أتطوع لاستلام الطلبية',()=>hsend({op:'take'}),'btn pri'):null,
      r&&(r.id===S.me||S.admin)?hbtn(r.id===S.me?'تراجع':'إلغاء المتطوع',()=>hsend({op:'drop'})):null,
      S.admin?el('select',{onchange:e=>e.target.value&&hsend({op:'take',who:e.target.value})},el('option',{value:''},'تغيير المتطوع…'),...S.staff.map(s=>el('option',{value:s.id},s.name))):null));
  }
  if(me&&h.q){
    const qa=h.q,tot=qa.n.reduce((a,b)=>a+b,0),x=QS[q];
    c.append(hcard(el('h2',{},'😄 سؤال اليوم'),el('p',{},x[0]),...x.slice(1).map((o,i)=>hbtn(o+(qa.my!=null&&tot?' — '+Math.round(qa.n[i]*100/tot)+'%':'')+(qa.my===i?' ✓':''),()=>hsend({op:'qa',i})))));
  }
  const vc=(title,sub)=>el('button',{class:'card',style:'display:block;width:100%;margin-top:14px;text-align:start;font:inherit;color:inherit;cursor:pointer',onclick:goOrder},el('h2',{},title),...sub);
  if(S.early)c.append(vc('🗳️ التصويت لم يبدأ',[el('div',{},'يبدأ الساعة '+S.early)]));
  else if(voting()){const t=voteTally();c.append(vc('🗳️ التصويت مفتوح',[...S.rest.map(r=>el('div',{class:'line'},el('span',{},r.name),el('b',{},Math.round((t[r.id]||0)*100/(S.votes.length||1))+'%'))),el('div',{class:'mut'},'اضغط للتصويت')]))}
  else if(tied())c.append(vc('⚖️ تعادل في التصويت',[el('div',{},'بانتظار اعتماد المسؤول')]));
  else c.append(vc(closed()?'🔒 الطلبات مغلقة':'✅ الطلبات مفتوحة',[el('div',{class:'mut'},!closed()&&S.cfg.closeAt&&S.cfg.openDay!==key?'تُغلق الساعة '+S.cfg.closeAt:'اضغط لفتح «طلبي»')]));
  if(me&&!S.admin){if(S.duesFor!==S.me)loadDues();const d=duesCard();if(d)c.append(d)}
  if(mine){
    const L=openL(mine),t=ordTotal({lines:L}),lk=lns(mine).some(l=>l.done)||mine.paid!=null||!!mine.claim;
    if(L.length)c.append(hcard(el('h2',{},'✅ طلبك الحالي'),pickupLine(),...L.map(l=>el('div',{class:'line'},el('span',{},lineTxt(l)),el('span',{class:'mut'},l.rn))),t?el('div',{class:'mut'},'الإجمالي (تقديري): '+money(t)):null,
      closed()?null:hbtn('عدّل طلبك',goOrder),closed()||lk?null:hbtn('إلغاء الطلب',()=>confirm('تأكيد الحذف؟')&&W('delOrder',{staffId:S.me,pin:S.pin},'تم إلغاء الطلب'),'btn danger')));
    c.append(statusCard(mine));
  }
  if(me&&h.rate)c.append(hcard(el('h2',{},'⭐ كيف كان غداؤك الأخير؟'),el('div',{class:'mut'},'اختياري · '+h.rate.rn),
    el('div',{class:'row'},...['😋 لذيذ','😐 عادي','🙁 لم يعجبني'].map((n,i)=>el('button',{class:'btn'+(h.rate.my===i?' pri':''),style:'flex:1',onclick:()=>hsend({op:'rate',i})},n)))));
  return c;
}
