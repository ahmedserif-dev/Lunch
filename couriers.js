// مندوبو التوصيل: صفحة الإدارة، واختيار مندوب اليوم، وبطاقته في «طلب اليوم» (يعتمد على دوال index.html)
const cuIcon=()=>{const x=document.createElement('span');x.className='ic';x.setAttribute('aria-hidden','true');x.innerHTML=NAV_ICONS.couriers;return x};
const cuRests=x=>x.rests.map(id=>S.rest.find(r=>r.id===id)?.name).filter(Boolean);
// واتساب يحتاج الرقم الدولي. الرقم المحلي السوري 09 يصبح 9639، والأرضي بلا واتساب
const cuWa=t=>/^\+/.test(t)?t.slice(1):/^09\d{8}$/.test(t)?'963'+t.slice(1):/^9639\d{8}$/.test(t)?t:'';
async function cuLoad(){
  if(S.cuBusy)return;S.cuBusy=true;
  try{S.cu=await call('couriers');S.cuErr=''}catch(e){S.cuErr=(e&&e.message)||'خطأ'}
  S.cuBusy=false;refresh();
}
async function cuDo(a,p,msg){try{S.cu=await call(a,p);if(msg)toast(msg);await hsend({});return true}catch(e){fail(e);return false}}
const cuCopy=async t=>{try{await navigator.clipboard.writeText(t);toast('تم نسخ الرقم ✓')}catch{toast('تعذر النسخ')}};
const cuActs=x=>{const w=cuWa(x.phone);return el('div',{class:'cuacts'},el('a',{class:'btn pri',href:'tel:'+x.phone},'📞 اتصال'),
  w?el('button',{class:'btn',onclick:()=>window.open('https://wa.me/'+w,'_blank','noopener')},'واتساب'):null,el('button',{class:'btn',onclick:()=>cuCopy(x.phone)},'نسخ'))};
const cuInfo=x=>[el('div',{class:'cunum',dir:'ltr'},x.phone),x.note?el('p',{class:'mut'},x.note):null].filter(Boolean);

// ---------- طلب اليوم ----------
// أعلى الصفحة، للمسؤولين ومستلم الطلبية، حتى تنتهي الطلبية
function cuToday(O){
  if(!O.some(o=>openL(o).length))return null;
  const x=S.home?.courier;
  if(x)return el('div',{class:'card cutop'},el('h2',{},cuIcon(),'مندوب اليوم: ',x.name),...cuInfo(x),cuActs(x),trLink(x),S.admin&&canDo('deliver')?el('button',{class:'cuchg',onclick:()=>openSec('during','cupick')},'تغيير المندوب'):null);
  return S.admin&&canDo('deliver')&&closed()&&S.home?el('button',{class:'btn cuask',onclick:()=>openSec('during','cupick')},cuIcon(),'اختيار مندوب اليوم'):null;
}
function cuPick(O){
  if(!S.cu&&!S.cuErr)cuLoad();
  const c=el('div',{id:'cupick'}),box=el('div',{class:'card'},el('h2',{},'مندوب اليوم'),c),cur=S.home?.courier?.id||S.cu?.find(x=>x.today)?.id||'';
  if(!S.cu){c.append(el('p',{class:'mut'},S.cuErr||'جارٍ التحميل…'));return box}
  const today=new Set(O.flatMap(o=>lns(o).map(l=>l.rid))),near=x=>x.rests.some(r=>today.has(r))?0:x.rests.length?2:1; // مندوب مطعم اليوم، ثم العام، ثم غيره
  const L=[...S.cu].sort((a,b)=>near(a)-near(b)||a.name.localeCompare(b.name,'ar'));
  if(L.length)c.append(el('select',{'aria-label':'مندوب اليوم',disabled:!!S.cuSet,onchange:async e=>{const id=e.target.value;S.cuSet=true;e.target.disabled=true;await cuDo('dayCourier',{id},id?'تم اختيار المندوب ✓':'أُلغي الاختيار');S.cuSet=false;render()}},
    el('option',{value:''},'لم يُحدَّد'),...L.map(x=>el('option',{value:x.id,selected:x.id===cur},x.name+(cuRests(x).length?' · '+cuRests(x).join('، '):'')))),
    el('p',{class:'mut'},'يرى رقمه المسؤولون ومستلم الطلبية فقط. وتُسجَّل له رسوم التوصيل عند الإنهاء.'),
    el('label',{class:'vck'},el('input',{type:'checkbox',checked:S.home?.courPay!==false,onchange:async e=>{const on=e.target.checked;e.target.disabled=true;if(!await cuDo('courPay',{on},'تم الحفظ ✓'))render()}}),'المندوب يدفع ثمن الطلب للمطعم اليوم'));
  else c.append(el('p',{class:'mut'},'لا يوجد مندوبون بعد.'));
  c.append(el('button',{class:'btn',onclick:()=>{S.cuEd=L.length?null:'new';goTab('couriers');window.scrollTo(0,0)}},L.length?'إدارة المندوبين':'➕ إضافة مندوب'));
  return box;
}

// ---------- صفحة المندوبين ----------
function cuForm(x){
  const k=x?x.id:'new';if(S.cuD?.k!==k)S.cuD={k,name:x?.name||'',phone:x?.phone||'',note:x?.note||'',rests:[...(x?.rests||[])]};
  const d=S.cuD,inp=(f,t,o={})=>[el('label',{for:'cu-'+f},t),el('input',{id:'cu-'+f,type:'text',value:d[f],oninput:e=>{d[f]=e.target.value},...o})];
  const err=el('p',{class:'cuerr',role:'alert',hidden:true}),say=(m,f)=>{err.textContent=m;err.hidden=false;document.getElementById('cu-'+f)?.focus()};
  const shut=()=>{S.cuEd=null;S.cuD=null;render()};
  const save=el('button',{class:'btn pri',onclick:async()=>{
    if(!d.name.trim())return say('اكتب اسم المندوب','name');
    if(!/^\+?\d{6,15}$/.test(nd(d.phone).replace(/[\s()\-.]/g,'')))return say('رقم الهاتف غير صالح','phone');
    err.hidden=true;save.disabled=true;
    if(await cuDo('saveCourier',{id:x?.id||'',name:d.name,phone:nd(d.phone),note:d.note,rests:d.rests},'تم الحفظ ✓'))shut();else save.disabled=false}},'حفظ');
  let armed=0;
  const del=x?el('button',{class:'btn danger',onclick:async()=>{if(!armed){armed=1;del.textContent='اضغط مرة أخرى للتأكيد';setTimeout(()=>{armed=0;del.textContent='حذف المندوب'},3000);return}
    del.disabled=true;if(await cuDo('delCourier',{id:x.id},'تم الحذف'))shut();else del.disabled=false}},'حذف المندوب'):null;
  return el('div',{class:'card cuform',id:'cuform'},el('h2',{},x?'تعديل المندوب':'مندوب جديد'),...inp('name','الاسم',{maxlength:60}),...inp('phone','رقم الهاتف',{type:'tel',dir:'ltr',maxlength:24,placeholder:'0912 345 678'}),
    el('label',{},'المطاعم (اختياري)'),el('div',{class:'cuchips'},...[...S.rest].sort((a,b)=>a.name.localeCompare(b.name,'ar')).map(r=>el('button',{type:'button',class:'chip'+(d.rests.includes(r.id)?' on':''),'aria-pressed':String(d.rests.includes(r.id)),onclick:e=>{
      const on=!d.rests.includes(r.id);d.rests=on?[...d.rests,r.id]:d.rests.filter(i=>i!==r.id);e.currentTarget.classList.toggle('on',on);e.currentTarget.setAttribute('aria-pressed',String(on))}},r.name))),
    el('p',{class:'mut'},'اتركها بلا اختيار إذا كان يعمل مع أي مطعم.'),...inp('note','ملاحظة (اختياري)',{maxlength:200}),err,el('div',{class:'cuacts'},save,el('button',{class:'btn',onclick:shut},'إلغاء'),del));
}
function rCouriers(){
  if(!S.cu&&!S.cuErr)cuLoad();
  const c=el('div');
  if(!S.cu){c.append(el('p',{class:'mut'},S.cuErr||'جارٍ التحميل…'));if(S.cuErr)c.append(el('button',{class:'btn',onclick:()=>{S.cuErr='';render()}},'إعادة المحاولة'));return c}
  const edit=id=>{S.cuEd=id;S.cuD=null;render();scrollToId('cuform')};
  c.append(S.cuEd==='new'?cuForm(null):el('button',{class:'btn pri cunew',onclick:()=>edit('new')},'➕ إضافة مندوب'));
  const L=[...S.cu].sort((a,b)=>a.name.localeCompare(b.name,'ar'));
  if(!L.length)c.append(el('p',{class:'mut'},'لا يوجد مندوبون بعد.'));
  const cards=L.map(x=>{
    if(S.cuEd===x.id)return cuForm(x);
    const r=cuRests(x),n=el('div',{class:'card cucard'},el('div',{class:'cuhead'},el('div',{},el('h2',{},x.name),el('div',{class:'mut'},r.length?r.join('، '):'يعمل مع أي مطعم')),el('button',{class:'iepen','aria-label':'تعديل',title:'تعديل',onclick:()=>edit(x.id)},navIcon('pen'))),...cuInfo(x),crSum(x),cuActs(x));
    n.dataset.q=(x.name+' '+r.join(' ')+' '+x.phone).toLowerCase();return n});
  if(L.length>6){
    const none=el('p',{class:'mut',hidden:true},'لا توجد نتائج.'),go=()=>{const q=nd(S.cuQ||'').trim().toLowerCase();let n=0;cards.forEach(x=>{if(x.dataset.q===undefined)return;x.hidden=!!q&&!x.dataset.q.includes(q);if(!x.hidden)n++});none.hidden=n>0||!q};
    c.append(el('input',{type:'search',class:'cufind',placeholder:'ابحث بالاسم أو المطعم أو الرقم',value:S.cuQ||'',oninput:e=>{S.cuQ=e.target.value;go()}}),none);go();
  }
  c.append(...cards,el('p',{class:'mut'},'هذه الأرقام يراها المسؤولون. ومستلم الطلبية يرى مندوب اليوم فقط.'),wgCard(),ofCard(),tsCard());
  return c;
}
