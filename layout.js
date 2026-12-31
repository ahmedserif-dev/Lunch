// ترتيب إطارات الصفحات: يحدده المسؤول الرئيسي ويصل إلى الجميع (يعتمد على دوال index.html)
// إطار جديد = سطر هنا، و fr('المفتاح', العنصر) في الصفحة. ما لا يحمل مفتاحاً يبقى ثابتاً أعلى الصفحة
// المفتاح «_» يبقى أسفل الصفحة. صفحة لها e وحده أو a وحده: ترتيب واحد لكل من يراها
// [المفتاح، الاسم، الأحجام المتاحة]: f كامل، h نصف، c مطوي. الترتيب هنا هو الأصلي
const FRAMES={
  home:{
    e:[['runner','مستلم الطلبية','fhc'],['q','سؤال اليوم','fhc'],['day','التصويت وحالة الطلب','fhc'],['dues','المستحقات','fhc'],['push','زر تفعيل الإشعارات','fh'],['mine','طلبك الحالي وحالته','fhc'],['rate','تقييم آخر غداء','fhc']],
    a:[['wait','بانتظارك','fhc'],['ann','إدارة الإعلان','fh'],['runner','مستلم الطلبية','fhc'],['q','سؤال اليوم','fhc'],['day','التصويت وحالة الطلب','fhc'],['rate','تقييم آخر غداء','fhc']]},
  today:{
    e:[['stats','أرقام اليوم','fhc'],['mine','حالة طلبك','fhc'],['sum','ملخص المطاعم','fhc'],['miss','لم يطلبوا بعد','fh'],['lv','نتيجة آخر تصويت','fh']],
    a:[['mode','مطعم اليوم','fhc'],['steps','خطوات اليوم','f'],['dash','لوحة الأرقام','fhc']]},
  money:{e:[['stats','المستحق والرصيد','fhc'],['dues','المستحقات والدفع','fhc'],['days','أيام غير مسدّدة','fhc'],['txns','حركاتي المالية','fhc'],['stmt','كشف حساب شهري','fhc']]},
  dir:{e:[['list','المطاعم والبحث','f'],['sug','اقتراح مطعم','fhc']]},
  stats:{e:[['nums','أرقام الشهر','fhc'],['rests','المطاعم','fhc'],['top','أكثر الأصناف طلباً','fhc'],['mine','أصنافك الأكثر طلباً','fhc']]},
  me:{e:[['acct','حسابي','fhc'],['pw','تغيير كلمة السر','fhc'],['notif','الإشعارات','fhc'],['app','التطبيق','fhc']]},
  pay:{a:[['claims','بلاغات السداد','fhc'],['bal','أرصدة الموظفين','fhc'],['txn','الحركات المالية','fhc'],['wallet','حساب الدفع','fhc']]},
  mrest:{a:[['list','المطاعم والأصناف','fhc'],['new','إضافة مطعم','fh'],['sug','مقترحات المطاعم','fhc']]},
  people:{a:[['req','طلبات الرمز','fhc'],['staff','الموظفون','fhc'],['visits','من دخل ومتى','fhc']]},
  msgs:{a:[['new','رسالة جديدة','fhc'],['groups','المجموعات','fhc'],['log','الرسائل السابقة','fhc']]},
  system:{a:[['cur','العملة','fhc'],['sched','جدول التصويت','fhc'],['alerts','التنبيهات التلقائية','fhc'],['qs','أسئلة اليوم','fh'],['owner','مالك التطبيق','fhc'],['code','كلمة سر الإدارة','fhc'],['alog','سجل العمليات الإدارية','fhc']]}
};
const FR_PIN={home:{e:'الترحيب والإعلان والرسائل وتنبيه وصول الغداء',a:'الترحيب والإعلان والرسائل'},today:{e:'التنبيهات',a:'شريط خطوات اليوم والتنبيهات'}};
const FR_SIZE={f:'كامل',h:'نصف',c:'مطوي'},FR_VIEW={e:'صفحة الموظف',a:'صفحة المسؤول'};
const fr=(k,x)=>{if(x)x.dataset.f=k;return x};
const frView=page=>{const F=FRAMES[page];return F.e&&F.a?(S.admin?'a':'e'):F.e?'e':'a'};
const frTwo=page=>!!(FRAMES[page].e&&FRAMES[page].a);
// مالك التطبيق والمسؤول الرئيسي في كل الصفحات، حتى التي يعملان فيها كموظفين
const frBoss=()=>top_()||(!!S.canAdmin&&!!S.main);
// الترتيب المحفوظ، مع تجاهل ما حُذف ووضع الإطار الجديد بعد جاره الأصلي
function frOrder(page,view,saved){
  const all=FRAMES[page][view],out=[];
  for(const x of Array.isArray(saved)?saved:[]){const d=all.find(a=>a[0]===x[0]);if(d&&!out.some(o=>o[0]===d[0]))out.push([d[0],d[2].includes(x[1])?x[1]:'f'])}
  all.forEach((d,i)=>{if(out.some(o=>o[0]===d[0]))return;const at=i?out.findIndex(o=>o[0]===all[i-1][0])+1:0;out.splice(at,0,[d[0],'f'])});
  return out;
}
const frSaved=(page,view)=>S.layout?.[page]?.[view];
// يعيد توزيع إطارات صفحة مرسومة. edit: يظهر مكان الإطارات الغائبة الآن
function frArrange(c,page,view,order,edit){
  if(c.tagName==='P')return el('div',{},c); // ما زالت الصفحة تُحمَّل
  const by={},pins=[],end=[];
  for(const x of [...c.children]){const k=x.dataset.f;k==='_'?end.push(x):k?(by[k]??=[]).push(x):pins.push(x)}
  const names=Object.fromEntries(FRAMES[page][view]),show=order.filter(([k])=>by[k]||edit),out=[];
  for(let i=0;i<show.length;i++){
    const[k,z]=show[i],w=el('div',{class:'fr'}),L=by[k];
    // النصف بلا جار بجانبه يأخذ العرض كاملاً
    if(z==='h'&&show[i+1]?.[1]==='h'&&!out.at(-1)?.open){w.classList.add('half');w.open=true}
    else if(z==='h'&&out.at(-1)?.open)w.classList.add('half');
    if(!L)w.append(el('div',{class:'frx'},el('b',{},names[k]),el('span',{class:'mut'},'لا يظهر الآن')));
    else if(z==='c')w.append(frFold(page+k,names[k],L));
    else w.append(...L);
    out.push(w);
  }
  c.classList.add('frs');c.replaceChildren(...pins,...out,...end);
  return c;
}
function frFold(id,name,L){
  const h=L.length===1&&L[0].querySelector(':scope>h2'),s=el('summary',{});
  if(h){s.append(...h.childNodes);h.remove()}else s.append(ic(name));
  return el('details',{class:'card frf',open:S.op['fr'+id]||false,ontoggle:e=>{S.op['fr'+id]=e.target.open}},s,...L);
}
// الصفحة كما يراها الجميع. بلا ترتيب محفوظ تبقى كما رُسمت
function frPage(c){
  const page=S.tab,F=FRAMES[page];
  if(!F||S.behalf)return c;
  if(c.tagName==='P')return c;
  const v=frView(page),x=frSaved(page,v);
  if(x)frArrange(c,page,v,frOrder(page,v,x));
  if(frBoss())c.append(el('button',{class:'btn frb',onclick:()=>frOpen(page,v)},'🧩 ترتيب الصفحة'));
  return c;
}

// ---------- أداة الترتيب (المسؤول الرئيسي) ----------
function frOpen(page,view){
  const list=frOrder(page,view,frSaved(page,view));
  S.fl={page,view,list,was:JSON.stringify(list)};render();window.scrollTo(0,0);
}
const frDirty=()=>!!S.fl&&JSON.stringify(S.fl.list)!==S.fl.was;
const frLeave=()=>!frDirty()||confirm('لديك تغييرات غير محفوظة. هل تريد تركها؟');
// صفحة الموظف تُرسم مؤقتاً دون وضع الإدارة، ودون طلب بيانات من الخادم
function frDraw(page,view){
  const adm=S.admin,at=S.homeAt,who=S.homeFor;
  if(frTwo(page))S.admin=view==='a';
  S.homeAt=Date.now();S.homeFor=S.me;
  try{return pageOf()()}finally{S.admin=adm;S.homeAt=at;S.homeFor=who}
}
function frEditor(){
  const f=S.fl,defs=FRAMES[f.page][f.view],names=Object.fromEntries(defs),title=NAV.find(x=>x[0]===f.page)[1],n=f.list.length;
  const chip=(on,t,fn,label)=>el('button',{class:'chip'+(on?' on':''),'aria-pressed':String(on),'aria-label':label||null,onclick:fn},t);
  const move=(i,d)=>{const was=rowTops(),[x]=f.list.splice(i,1);f.list.splice(i+d,0,x);f.last=x[0];render();glide(was);
    const b=k=>document.getElementById('fr-'+k+'-'+x[0]),y=b(d<0?'up':'dn');(y&&!y.disabled?y:b(d<0?'dn':'up'))?.focus({preventScroll:true})};
  const arrow=(i,d,k)=>el('button',{class:'btn sm',id:'fr-'+(d<0?'up':'dn')+'-'+k,'aria-label':(d<0?'رفع':'إنزال')+' '+names[k],disabled:d<0?i===0:i===n-1,onclick:()=>move(i,d)},d<0?'▲':'▼');
  const row=([k,z],i)=>el('div',{class:'frow'+(f.last===k?' on':''),'data-k':k},grip(f),el('b',{},names[k]),el('div',{class:'fra'},arrow(i,-1,k),arrow(i,1,k)),
    el('div',{class:'frz'},...[...defs.find(d=>d[0]===k)[2]].map(s=>chip(z===s,FR_SIZE[s],()=>{f.list[i][1]=s;f.last=k;render()},FR_SIZE[s]+' '+names[k]))));
  const save=async(items,msg)=>{f.busy=true;render();const ok=await W('saveLayout',{page:f.page,view:f.view,items,...(S.code?{code:S.code}:S.far?{}:{asAdmin:true})},msg);f.busy=false;if(ok&&S.fl===f)S.fl=null;render();if(ok)window.scrollTo(0,0)};
  const dirty=frDirty();
  const box=el('div',{class:'card',id:'fr-edit'},el('h2',{},'🧩 ترتيب الصفحة'),
    frTwo(f.page)?el('div',{class:'row'},...Object.entries(FR_VIEW).map(([v,t])=>{const x=chip(f.view===v,t,()=>{if(f.view!==v&&frLeave())frOpen(f.page,v)});x.style.flex='1';return x})):el('div',{class:'mut'},f.view==='e'?'يظهر هذا الترتيب لكل من يفتح الصفحة.':'يظهر هذا الترتيب للمسؤولين.'),
    el('p',{class:'mut'},'اسحب الإطار من النقاط أو حرّكه بالسهمين، واختر حجمه. «نصف» يضع إطارين متجاورين على الشاشة العريضة، وعلى الهاتف يبقى كل إطار بعرض كامل.'),
    ...f.list.map(row),
    FR_PIN[f.page]?el('p',{class:'mut'},el('span',{},'يبقى في الأعلى دائماً:'),' ',el('span',{},FR_PIN[f.page][f.view])):null,
    el('button',{class:'btn pri',disabled:f.busy||!dirty,onclick:()=>save(f.list.map(([k,z])=>[k,z,names[k]]),'حُفظ الترتيب للجميع ✓')},f.busy?'جارٍ الحفظ…':'حفظ للجميع'),
    el('div',{class:'row',style:'margin-top:8px'},el('button',{class:'btn',style:'flex:1',disabled:f.busy,onclick:()=>{if(frLeave()){S.fl=null;render();window.scrollTo(0,0)}}},'إلغاء'),
      frSaved(f.page,f.view)?el('button',{class:'btn',style:'flex:1',disabled:f.busy,onclick:()=>{if(confirm('إعادة هذه الصفحة إلى ترتيبها الأصلي للجميع؟'))save(null,'عاد الترتيب الأصلي ✓')}},'الترتيب الأصلي'):null));
  const view=frArrange(frDraw(f.page,f.view),f.page,f.view,f.list,true);view.inert=true;
  return el('div',{},box,el('h2',{class:'frp'},el('span',{},'معاينة'),': ',el('span',{},title)),el('div',{class:'frv'},view));
}

// ---------- طي البطاقات ذات العنوان ----------
// يُحفظ ما طُوي على الجهاز نفسه
let folds={};try{folds=JSON.parse(localStorage.getItem('folds')||'{}')||{}}catch{}
function foldCard(k,n){
  const h=n?.tagName==='DIV'&&n.classList.contains('card')&&n.querySelector(':scope>h2');
  if(!h)return n;
  const id=k+(n.classList.contains('contact')?'c:':':')+h.textContent.split(' — ')[0].trim();
  h.remove();
  return el('details',{class:n.className+' fd',open:!folds[id],ontoggle:e=>{if(e.target.open===!folds[id])return;e.target.open?delete folds[id]:folds[id]=1;try{localStorage.setItem('folds',JSON.stringify(folds))}catch{}}},el('summary',{},h),...n.childNodes);
}
