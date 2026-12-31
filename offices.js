// المكاتب: اسم المكتب في الرأس، صفحة «مكاتبي»، وتبديل مالك التطبيق بينها (يعتمد على دوال index.html)
// S.office = {id,name} من الخادم، وفارغ ما دام هناك مكتب واحد فلا يظهر شيء. S.far = {id,name,auth} والمالك يدير مكتباً آخر
// عند التبديل يُمسح كل ما حُمّل من المكتب السابق، ولا يبقى إلا ما في هذه القائمة
const FAR_KEEP=new Set(['auth','code','req','uname','hideReq','reqMsg','askedEn','off','farN']);
function farClear(){
  for(const k of Object.keys(S))if(!FAR_KEEP.has(k))delete S[k];
  Object.assign(S,{cart:[],edit:0,month:key.slice(0,7),rest:[],staff:[],orders:[],cfg:{},admin:false,tab:'home',sel:{r:'',i:null,q:1,note:''},me:'',pin:'',loaded:0,err:'',_j:'',auto:false,last:{},lastFor:'',logF:{},op:{},draft:{},sdraft:null,pd:{},votes:[],vote:{on:false,over:false},notifs:[],mo:{},farN:(S.farN||0)+1});
}
function farGo(o){
  if(o.id===(S.far?.id||S.office?.id||'1'))return;
  const auth=S.auth||S.far?.auth||null;
  if(o.id==='1')return leaveFar();
  farClear();Object.assign(S,{far:{id:o.id,name:o.name,auth},auth:null,admin:true});
  render();window.scrollTo(0,0);
  reload(true).then(render).catch(e=>{if(S.far){leaveFar();fail(e)}});
}
function leaveFar(quiet){
  if(!S.far)return;
  const auth=S.far.auth;
  farClear();Object.assign(S,{far:null,auth,admin:!auth,canAdmin:!!auth,main:!!auth,mine:!!auth});
  if(auth)restoreMe();
  if(quiet)return;
  render();window.scrollTo(0,0);reload(true).then(render).catch(()=>{});
}
// اسم المكتب تحت اسم لمّة. لمالك التطبيق زرّ يبدّل المكتب، ولغيره نص فقط
function offPill(){
  let x=$('#offp');const o=S.far||S.office,own=top_()||S.mine;
  if(locked()||!o){x?.remove();return}
  if(!x||x.tagName!==(own?'BUTTON':'DIV')){x?.remove();x=own?el('button',{id:'offp',class:'own',onclick:offSwitch}):el('div',{id:'offp'});$('.hero h1').after(x)}
  x.classList.toggle('far',!!S.far);
  x.replaceChildren(navIcon('office'),el('span',{'data-raw':''},o.name));
  if(own)x.append(el('span',{'aria-hidden':'true'},'▾'));
}
async function offSwitch(){
  const box=el('div',{},el('p',{class:'mut'},'جارٍ التحميل…')),ov=modal(el('h2',{},'تبديل المكتب'),box);
  if(!await offLoad())return box.replaceChildren(el('p',{class:'mut'},S.off?.err||'خطأ'));
  const now=S.far?.id||S.office?.id||'1';
  box.replaceChildren(...S.off.d.list.map(o=>el('button',{class:'btn offsw'+(o.id===now?' pri':''),onclick:()=>{ov.remove();farGo(o)}},el('span',{'data-raw':''},o.name),el('span',{class:'mut'},o.id==='1'?'مكتبك':o.on?'':'موقوف'))),
    el('p',{class:'mut'},'طلبك وحسابك المالي يبقيان في مكتبك.'));
}
async function offLoad(){
  try{S.off={d:await call('offList'),at:Date.now()};return true}catch(e){S.off={err:(e&&e.message)||'خطأ',at:Date.now()};return false}
}
async function offDo(b,a,p,msg){
  b.disabled=true;
  try{S.off={d:await call(a,p),at:Date.now()};toast(msg);S.offN=S.offE=null;if(a==='offNew')offLoad();await reload(true).catch(()=>{});render()}catch(e){b.disabled=false;fail(e)}
}
function rOffices(){
  const c=el('div');
  if(!S.off||(!S.off.busy&&Date.now()-S.off.at>60000)){const old=S.off?.d;S.off={d:old,busy:1,at:Date.now()};offLoad().then(()=>{if(S.tab==='offices')refresh()})}
  const d=S.off.d,now=S.far?.id||S.office?.id||'1';
  if(!d)return el('p',{class:'mut'},S.off.err||'جارٍ التحميل…');
  if(d.list.length>1&&!d.cron)c.append(el('div',{class:'banner bad',style:'margin-bottom:12px'},el('b',{},'خطوة ناقصة في Cloudflare'),el('div',{},'غيّر Cron Trigger في lamma-api إلى:'),el('code',{class:'offcron',dir:'ltr'},'* * * * *'),el('div',{},'حتى تعمل التذكيرات والنسخ الاحتياطي في كل المكاتب. يختفي هذا التنبيه بعد دقائق من التغيير.')));
  for(const o of d.list){
    const card=el('div',{class:'card offc'},el('div',{class:'ph'},el('h2',{'data-raw':''},o.name),el('span',{class:'pchip p-'+(o.on?'ok':'due')},o.on?'يعمل':'موقوف')),
      el('div',{},el('span',{},'المسؤول الرئيسي'),': ',el('b',{},o.main||'أنت')),
      el('div',{class:'mut'},el('span',{},'الموظفون'),': '+o.staff+' · ',el('span',{},'طلبوا اليوم'),': '+o.today,o.wait?[' · ',el('b',{},'بانتظار الموافقة: '+o.wait)]:null));
    if(S.offE===o.id){
      const i=el('input',{type:'text',maxlength:40,value:o.name,'aria-label':'اسم المكتب'});
      card.append(i,el('div',{class:'row vbtns'},el('button',{class:'btn pri',onclick:e=>offDo(e.currentTarget,'offSave',{id:o.id,name:i.value},'حُفظ اسم المكتب ✓')},'حفظ'),el('button',{class:'btn',onclick:()=>{S.offE=null;render()}},'إلغاء')));
    }else card.append(el('div',{class:'row vbtns'},o.id===now?el('span',{class:'mut offnow'},'أنت هنا الآن'):el('button',{class:'btn pri',onclick:()=>farGo(o)},'فتح المكتب'),el('button',{class:'btn',onclick:()=>{S.offE=o.id;render()}},'تعديل الاسم'),
      o.id==='1'?null:el('button',{class:'btn'+(o.on?' danger':''),onclick:e=>(!o.on||confirm('إيقاف هذا المكتب؟ لن يستطيع موظفوه الدخول، ولا يُحذف شيء من بياناته.'))&&offDo(e.currentTarget,'offSave',{id:o.id,on:!o.on},o.on?'أُوقف المكتب ✓':'شُغّل المكتب ✓')},o.on?'إيقاف':'تشغيل')));
    c.append(card);
  }
  c.append(offNew(d));
  return c;
}
function offNew(d){
  const box=el('div',{class:'card'},el('h2',{},'مكتب جديد'));
  if(!d.free){
    box.append(d.next?el('div',{},el('p',{class:'mut'},'لكل مكتب قاعدة بيانات مستقلة. أضفها في Cloudflare أولاً:'),el('ol',{class:'offol'},el('li',{},'من Storage & Databases ثم D1 أنشئ قاعدة جديدة فارغة، مثل ',el('bdi',{dir:'ltr'},'lamma-'+d.next)),el('li',{},'افتح lamma-api ثم Bindings وأضف D1 database باسم ',el('b',{dir:'ltr'},'DB_'+d.next)),el('li',{},'اضغط Deploy ثم ارجع إلى هنا واضغط «تحديث»')),el('button',{class:'btn',onclick:async e=>{e.currentTarget.disabled=true;await offLoad();render()}},'🔄 تحديث')):el('p',{class:'mut'},'وصلت إلى الحد الأقصى: 5 مكاتب.'));
    return box;
  }
  const f=S.offN??={name:'',copy:''};
  box.append(el('label',{},'اسم المكتب'),el('input',{type:'text',maxlength:40,value:f.name,placeholder:'مثال: مكتب حلب',oninput:e=>{f.name=e.target.value}}),
    el('label',{},'كيف يبدأ المكتب؟'),el('select',{onchange:e=>{f.copy=e.target.value}},el('option',{value:''},'فارغ'),...d.list.map(o=>el('option',{value:o.id,selected:f.copy===o.id},'نسخ من '+o.name))),
    el('p',{class:'mut'},'النسخ يشمل المطاعم وقوائمها وجدول التصويت والعملة، دون الموظفين والطلبات والحسابات.'),
    el('button',{class:'btn pri',onclick:e=>f.name.trim().length<2?toast('اكتب اسم المكتب'):offDo(e.currentTarget,'offNew',f,'أُنشئ المكتب ✓')},'إنشاء المكتب'),
    el('p',{class:'mut'},'بعد الإنشاء يختار الموظفون هذا المكتب عند إنشاء حساباتهم، وتوافق عليهم من داخله ثم تعيّن مسؤوله الرئيسي.'));
  return box;
}
// اختيار المكتب عند إنشاء حساب. لا يظهر ما دام هناك مكتب واحد
function offPick(){
  const box=el('div',{});
  const draw=()=>{const l=S.offs?.list;if(!l?.length)return;
    box.replaceChildren(el('label',{},'مكتبك'),...l.map(o=>el('label',{class:'offr'},el('input',{type:'radio',name:'office',value:o.id,checked:S.offs.pick===o.id,onchange:()=>{S.offs.pick=o.id}}),el('span',{'data-raw':''},o.name))))};
  if(S.offs)draw();
  else{S.offs={list:null,pick:''};call('offices').then(l=>{if(S.offs){S.offs.list=l;draw()}}).catch(()=>{if(S.offs)S.offs=null})}
  return box;
}
