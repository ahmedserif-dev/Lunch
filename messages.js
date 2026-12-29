// صفحة الرسائل للإدارة: المجموعات، الإرسال، والمتابعة. وبطاقة الرسائل التي تنتظر تأكيد الموظف
// (تعتمد على دوال index.html و pages.js)
// القوالب تطابق EN في messages.js بالخادم
const MSG_TPL=[['الغداء وصل','تفضل باستلام طلبك.'],['تذكير بالسداد','عليك مستحقات غداء، يرجى السداد في أقرب وقت.'],['لم تطلب بعد','سيُغلق الطلب قريباً، أرسل طلبك الآن.'],['تأخر الغداء','سيتأخر الطلب اليوم، نعتذر عن ذلك.']];
const MSG_AUTO={noorder:'لم يطلبوا اليوم',novote:'لم يصوّتوا اليوم',ordered:'طلبوا اليوم',dues:'عليهم مستحقات',admins:'المسؤولون'};
const isTpl=t=>MSG_TPL.some(x=>x.includes(t));
// نص كتبه المسؤول يبقى كما هو دون ترجمة، عدا القوالب
const rawText=(t,tag='span',a={})=>{const e=el(tag,a);e.textContent=t;if(!isTpl(t))e.setAttribute('data-raw','');e.dir='auto';return e};
const newId=p=>p+[...crypto.getRandomValues(new Uint8Array(8))].map(x=>x.toString(16).padStart(2,'0')).join('');
const msgFail=e=>toast((e&&e.message)||'خطأ');
const newDraft=()=>({id:newId('m'),all:false,auto:[],groups:[],ids:[],title:'',body:'',ack:false,later:false,at:''});
const msgTime=t=>new Date(t).toLocaleString(LOC,{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
async function loadMsgs(){
  if(S.mgBusy)return;S.mgBusy=true;
  try{S.mg=await call('msgData')}catch(e){S.mg={groups:[],msgs:[],err:(e&&e.message)||'خطأ'}}
  S.mgBusy=false;if(S.tab==='msgs')refresh();
}
// قائمة موظفين مع بحث. box.ids تتغير مباشرة دون إعادة رسم الصفحة
function staffPick(box,done){
  const n=el('span',{class:'mut'}),show=()=>{n.textContent=TR('المحدد: '+box.ids.length)},on=new Set(box.ids);
  const rows=S.staff.map(s=>{const l=el('label',{class:'vck mrow'},el('input',{type:'checkbox',checked:on.has(s.id),onchange:e=>{e.target.checked?on.add(s.id):on.delete(s.id);box.ids=[...on];show();done?.()}}),el('span',{},s.name));l._t=(s.name+' '+(s.en||'')+' '+TR(s.name)).toLowerCase();return l});
  const q=el('input',{type:'search',placeholder:'ابحث عن موظف','aria-label':'ابحث عن موظف',oninput:e=>{const t=e.target.value.trim().toLowerCase();rows.forEach(r=>r.hidden=!r._t.includes(t))}});
  show();return el('div',{class:'mpick'},q,el('div',{class:'mlist'},...rows),n);
}
const targetNames=t=>[t.all?el('span',{},'الجميع'):null,...t.auto.map(k=>el('span',{},MSG_AUTO[k])),...t.groups.map(i=>{const g=S.mg.groups.find(x=>x.id===i);return g?rawText(g.name):el('span',{},'مجموعة محذوفة')}),t.ids.length?el('span',{},'موظفون محددون ('+t.ids.length+')'):null].filter(Boolean).flatMap((x,i)=>i?['، ',x]:[x]);
function sentToast(r){toast(!r?'حُفظت الرسالة وستُرسل في موعدها ✓':r.warn?'وصلت الرسالة إلى جرس التطبيق، وتعذر إشعار الهاتف':'أُرسلت الرسالة إلى '+r.n+' ✓')}
async function previewMsg(btn){
  const f=S.md,title=f.title.trim(),body=f.body.trim(),target={all:f.all,auto:f.auto,groups:f.groups,ids:f.ids};
  if(!f.all&&!f.auto.length&&!f.groups.length&&!f.ids.length)return toast('اختر المستلمين');
  if(!title||!body)return toast('اكتب العنوان ونص الرسالة');
  const at=f.later?new Date(f.at).getTime():0;
  if(f.later&&!(at>Date.now()))return toast('اختر موعداً لاحقاً');
  btn.disabled=true;
  let ids;try{ids=(await call('msgPreview',{target})).ids}catch(e){btn.disabled=false;return msgFail(e)}
  btn.disabled=false;
  if(!ids.length&&!at)return toast('لا يوجد مستلمون الآن');
  const names=ids.map(i=>S.staff.find(s=>s.id===i)?.name).filter(Boolean);
  const go=el('button',{class:'btn pri',style:'width:100%',onclick:async()=>{
    go.disabled=true;
    try{const d=await call('msgSend',{id:f.id,title,body,target,ack:f.ack,at});S.mg=d;S.md=null;S.op.mpick=false;ov.remove();sentToast(d.sent);render();if(!at)reload(true).catch(()=>{})}
    catch(e){go.disabled=false;msgFail(e)}
  }},at?'تأكيد الموعد':'إرسال الآن');
  const ov=modal(el('h2',{},'مراجعة الرسالة'),el('div',{class:'mshow'},rawText(title,'b'),rawText(body,'p')),
    f.ack?el('div',{class:'mut'},'يُطلب من المستلم الضغط على «تم».'):null,
    at?el('div',{class:'banner note'},el('span',{},'موعد الإرسال'),': ',msgTime(at)):null,
    el('div',{class:'line'},el('b',{},'عدد المستلمين: '+ids.length)),
    at&&(f.auto.length||f.groups.length||f.all)?el('div',{class:'mut'},'هذه هي القائمة الآن، وتُحسب من جديد وقت الإرسال.'):null,
    el('div',{class:'mnames'},...names.map(n=>el('span',{},n))),go);
}
function msgForm(){
  const f=S.md??=newDraft(),chip=(on,n,fn)=>el('button',{class:'chip'+(on?' on':''),'aria-pressed':String(on),onclick:()=>{fn();render()}},n),flip=(k,v)=>()=>{f.all=false;f[k]=f[k].includes(v)?f[k].filter(x=>x!==v):[...f[k],v]};
  const box={get ids(){return f.ids},set ids(v){f.ids=v;if(v.length)f.all=false}};
  const left=el('div',{class:'mut'}),cnt=()=>{left.textContent=f.body.length+' / 500'};cnt();
  const send=el('button',{class:'btn pri',onclick:()=>previewMsg(send)},'مراجعة ثم إرسال');
  return el('div',{class:'card',id:'msgnew'},el('h2',{},'📣 رسالة جديدة'),
    el('label',{},'إلى'),el('div',{class:'row'},chip(f.all,'الجميع',()=>{f.all=!f.all;if(f.all){f.auto=[];f.groups=[];f.ids=[]}}),...S.mg.groups.map(g=>{const b=chip(f.groups.includes(g.id),'',flip('groups',g.id));b.append(rawText(g.name),el('span',{},' ('+g.members.filter(i=>S.staff.some(s=>s.id===i)).length+')'));return b})),
    el('label',{},'مجموعات تلقائية'),el('div',{class:'row'},...Object.entries(MSG_AUTO).map(([k,n])=>chip(f.auto.includes(k),n,flip('auto',k)))),
    el('details',{class:'vedit',open:S.op.mpick||false,ontoggle:e=>{if((S.op.mpick||false)===e.target.open)return;S.op.mpick=e.target.open;render()}},el('summary',{},'اختيار موظفين بالاسم'+(f.ids.length?' ('+f.ids.length+')':'')),S.op.mpick?staffPick(box):null),
    el('label',{},'قوالب جاهزة'),el('div',{class:'row'},...MSG_TPL.map(([t,b])=>chip(f.title===t&&f.body===b,t,()=>{f.title=t;f.body=b}))),
    el('label',{for:'mtitle'},'العنوان'),el('input',{id:'mtitle',type:'text',maxlength:60,value:f.title,oninput:e=>{f.title=e.target.value}}),
    el('label',{for:'mbody'},'نص الرسالة'),el('textarea',{id:'mbody',rows:4,maxlength:500,value:f.body,oninput:e=>{f.body=e.target.value;cnt()}}),left,
    el('label',{class:'vck'},el('input',{type:'checkbox',checked:f.ack,onchange:e=>{f.ack=e.target.checked}}),'اطلب من المستلم الضغط على «تم»'),
    el('label',{},'موعد الإرسال'),el('div',{class:'row'},chip(!f.later,'الآن',()=>{f.later=false}),chip(f.later,'في وقت لاحق',()=>{f.later=true})),
    f.later?el('input',{type:'datetime-local','aria-label':'موعد الإرسال',style:'margin-top:8px',value:f.at,onchange:e=>{f.at=e.target.value}}):null,
    f.later?el('div',{class:'mut',style:'margin-top:6px'},'بتوقيت جهازك، وقد يتأخر الإرسال حتى 5 دقائق.'):null,send);
}
function groupCard(){
  const e=S.mge,c=el('div',{class:'card',id:'msggroups'},el('h2',{},'👥 المجموعات'));
  const save=async(a,p,msg)=>{try{S.mg=await call(a,p);if(S.md)S.md.groups=S.md.groups.filter(i=>S.mg.groups.some(g=>g.id===i));S.mge=null;toast(msg);render()}catch(x){msgFail(x)}};
  if(e){
    c.append(el('label',{for:'gname'},'اسم المجموعة'),el('input',{id:'gname',type:'text',maxlength:40,value:e.name,oninput:x=>{e.name=x.target.value}}),el('label',{},'الأعضاء'),staffPick(e),
      el('div',{class:'row vbtns'},el('button',{class:'btn pri',onclick:async x=>{if(!e.name.trim())return toast('اكتب اسم المجموعة');if(!e.ids.length)return toast('اختر عضواً واحداً على الأقل');const b=x.currentTarget;b.disabled=true;await save('saveGroup',{id:e.id,name:e.name,members:e.ids},'حُفظت المجموعة ✓');b.disabled=false}},'حفظ المجموعة'),el('button',{class:'btn',onclick:()=>{S.mge=null;render()}},'إلغاء')));
    return c;
  }
  if(!S.mg.groups.length)c.append(el('p',{class:'mut'},S.boss?'لا توجد مجموعات بعد. أنشئ مجموعة لترسل إليها كلما احتجت.':'لا توجد مجموعات بعد. ينشئها المسؤول الرئيسي.'));
  for(const g of S.mg.groups){
    const names=g.members.map(i=>S.staff.find(s=>s.id===i)?.name).filter(Boolean);
    c.append(el('div',{class:'mgroup'},el('details',{},el('summary',{},rawText(g.name,'b'),el('span',{class:'mut'},' ('+names.length+')')),el('div',{class:'mnames'},...names.map(n=>el('span',{},n)))),
      S.boss?el('div',{class:'row vbtns'},el('button',{class:'btn sm',onclick:()=>{S.mge={id:g.id,name:g.name,ids:g.members.filter(i=>S.staff.some(s=>s.id===i))};render();scrollToId('msggroups')}},'✏️ تعديل'),el('button',{class:'btn sm',onclick:()=>confirm('حذف هذه المجموعة؟ الرسائل السابقة تبقى في السجل.')&&save('delGroup',{id:g.id},'حُذفت المجموعة ✓')},'🗑️ حذف')):null));
  }
  if(S.boss)c.append(el('button',{class:'btn',style:'margin-top:12px',onclick:()=>{S.mge={id:newId('g'),name:'',ids:[]};render()}},'➕ مجموعة جديدة'));
  return c;
}
function msgLog(){
  const c=el('div',{class:'card',id:'msglog'},el('h2',{},'الرسائل السابقة')),L=S.mg.msgs;S.mo??={};
  if(!L.length)c.append(el('p',{class:'mut'},'لا توجد رسائل بعد.'));
  for(const m of L){
    const st=m.status==='wait'?'بانتظار الموعد':m.status==='cancel'?'أُلغيت':m.ack?'أكّد '+m.acked+' من '+m.total:'قرأ '+m.seen+' من '+m.total,o=S.mo[m.id],left=m.ack?m.total-m.acked:m.total-m.seen;
    const act=async(a,ok)=>{try{const d=await call(a,{id:m.id});S.mg=d;delete S.mo[m.id];ok?toast(ok):sentToast(d.sent);render()}catch(e){msgFail(e)}};
    const d=el('details',{class:'mmsg',open:!!o,ontoggle:async e=>{
      if(e.target.open===!!S.mo[m.id])return;
      if(!e.target.open){delete S.mo[m.id];return}
      S.mo[m.id]={};if(m.status==='sent')try{S.mo[m.id].list=await call('msgOpen',{id:m.id})}catch(x){delete S.mo[m.id];return msgFail(x)}
      render();
    }},el('summary',{},rawText(m.title,'b'),el('span',{class:'pchip '+(m.status==='wait'?'p-wait':m.status==='sent'&&!left?'p-ok':'')},st)));
    if(o){
      d.append(rawText(m.body,'p',{class:'mbody'}),el('div',{class:'mut'},el('span',{},'إلى'),': ',...targetNames(m.target)),el('div',{class:'mut'},el('span',{},'المرسل'),': ',el('span',{},m.by)),el('div',{class:'mut'},msgTime(m.status==='wait'?m.at:m.sentAt||m.ts)));
      if(o.list){
        const nm=x=>S.staff.find(s=>s.id===x.id)?.name||'موظف سابق',grp=(t,l)=>l.length?el('div',{},el('b',{},t+' ('+l.length+')'),el('div',{class:'mnames'},...l.map(x=>el('span',{},nm(x))))):null;
        d.append(...[m.ack?grp('ضغطوا «تم»',o.list.filter(x=>x.ack)):null,grp(m.ack?'قرؤوا دون تأكيد':'قرؤوا',o.list.filter(x=>x.seen&&!x.ack)),grp('لم يقرؤوا',o.list.filter(x=>!x.seen))].filter(Boolean));
        if(left)d.append(el('button',{class:'btn sm mre',onclick:()=>act('msgResend')},m.ack?'🔔 إعادة الإرسال لمن لم يؤكد':'🔔 إعادة الإرسال لمن لم يقرأ'));
      }
      if(m.status==='wait')d.append(el('button',{class:'btn sm mre',onclick:()=>confirm('إلغاء هذه الرسالة المجدولة؟')&&act('msgCancel','أُلغيت الرسالة ✓')},'إلغاء الموعد'));
    }
    c.append(d);
  }
  return c;
}
function rMsgs(){
  if(!S.mg){loadMsgs();return el('p',{class:'mut'},'جارٍ التحميل…')}
  if(S.mg.err)return el('div',{},el('div',{class:'banner bad'},/no such table/.test(S.mg.err)?'شغّل ملف schema-messages.sql في قاعدة البيانات أولاً.':S.mg.err),el('button',{class:'btn',onclick:()=>{S.mg=null;render()}},'🔄 تحديث'));
  return el('div',{},fr('new',msgForm()),fr('groups',groupCard()),fr('log',msgLog()));
}
// ---------- الموظف ----------
async function ackMsg(n,who){await call('msgAck',{...who,id:n.id});n.read=n.acked=true;updateBell()}
// رسائل تنتظر الضغط على «تم»، أعلى الرئيسية
function askCards(){
  if(!S.auth||S.behalf)return[];
  const who={staffId:S.auth.id,pin:S.auth.pin};
  return (S.notifs||[]).filter(n=>n.ack&&!n.acked).slice(0,3).map(n=>el('div',{class:'card mask'},el('h2',{},'📣 ',rawText(n.title)),rawText(n.body,'p',{class:'mbody'}),el('div',{class:'mut'},msgTime(n.ts)),
    el('button',{class:'btn pri',onclick:async e=>{const b=e.currentTarget;b.disabled=true;try{await ackMsg(n,who);toast('وصل تأكيدك ✓');render()}catch(x){b.disabled=false;msgFail(x)}}},'✅ تم')));
}
