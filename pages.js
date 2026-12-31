// القائمة والشريط السفلي، وصفحات: طلب اليوم، الطلبات السابقة، حسابي المالي، الإحصاءات، إعداداتي، وأقسام الإدارة
// (تعتمد على دوال index.html)
const PI=p=>'<svg class="i" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="'+p+'"/></svg>';
const NAV_ICONS={
  office:PI('M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z'),
  shield:PI('M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z'),
  money:PI('M21 18v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v1h-9a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h9Zm-9-2h10V8H12v8Zm4-2.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z'),
  me:PI('M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0 2c-2.7 0-8 1.3-8 4v2h16v-2c0-2.7-5.300-4-8-4Z'),
  pay:PI('M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 14H4v-6h16v6Zm0-10H4V6h16v2Z'),
  mrest:PI('M20 4H4v2h16V4Zm1 10v-2l-1-5H4l-1 5v2h1v6h10v-6h4v6h2v-6h1Zm-9 4H6v-4h6v4Z'),
  people:PI('M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm0 2c-2.300 0-7 1.200-7 3.500V19h14v-2.500C15 14.200 10.300 13 8 13Zm8 0-1 .1a4.200 4.200 0 0 1 2 3.400V19h6v-2.500c0-2.300-4.700-3.500-7-3.500Z'),
  msgs:PI('M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2Zm-2 12H6v-2h12v2Zm0-3H6V9h12v2Zm0-3H6V6h12v2Z'),
  plus:PI('M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2Z'),check:PI('M9 16.200 4.800 12l-1.400 1.400L9 19 21 7l-1.400-1.400L9 16.200Z'),lock:PI('M18 8h-1V6A5 5 0 0 0 7 6v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2ZM9 6a3 3 0 0 1 6 0v2H9V6Zm3 11a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z'),
  pen:PI('M3 17.250V21h3.750L17.810 9.940l-3.750-3.750L3 17.250ZM20.710 7.040a1 1 0 0 0 0-1.410l-2.340-2.340a1 1 0 0 0-1.410 0l-1.830 1.830 3.750 3.750 1.830-1.830Z'),
  up:PI('M1 21h4V9H1v12Zm22-11a2 2 0 0 0-2-2h-6.310l.950-4.570.030-.320a1.500 1.500 0 0 0-.440-1.060L14.170 1 7.590 7.590A2 2 0 0 0 7 9v10a2 2 0 0 0 2 2h9a2 2 0 0 0 1.840-1.220l3.020-7.050A2 2 0 0 0 23 12v-2Z'),down:PI('M23 3h-4v12h4V3ZM1 14a2 2 0 0 0 2 2h6.310l-.950 4.570-.030.320c0 .410.170.790.440 1.060L9.830 23l6.590-6.590A2 2 0 0 0 17 15V5a2 2 0 0 0-2-2H6a2 2 0 0 0-1.840 1.220l-3.020 7.050A2 2 0 0 0 1 12v2Z'),pin:PI('M12 2a7 7 0 0 0-7 7c0 5.250 7 13 7 13s7-7.750 7-13a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z'),office:PI('M12 7V3H2v18h20V7H12ZM6 19H4v-2h2v2Zm0-4H4v-2h2v2Zm0-4H4V9h2v2Zm0-4H4V5h2v2Zm4 12H8v-2h2v2Zm0-4H8v-2h2v2Zm0-4H8V9h2v2Zm0-4H8V5h2v2Zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10Zm-2-8h-2v2h2v-2Zm0 4h-2v2h2v-2Z'),no:PI('M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm5 13.590L15.590 17 12 13.410 8.410 17 7 15.590 10.590 12 7 8.410 8.410 7 12 10.590 15.590 7 17 8.410 13.410 12 17 15.590Z'),send:PI('M2 21 23 12 2 3v7l15 2-15 2v7Z'),link:PI('M3.900 12A3.100 3.100 0 0 1 7 8.900h4V7H7a5 5 0 0 0 0 10h4v-1.900H7A3.100 3.100 0 0 1 3.900 12ZM8 13h8v-2H8v2Zm9-6h-4v1.900h4a3.100 3.100 0 0 1 0 6.200h-4V17h4a5 5 0 0 0 0-10Z'),
  couriers:PI('M20 8h-3V4H3a2 2 0 0 0-2 2v11h2a3 3 0 0 0 6 0h6a3 3 0 0 0 6 0h2v-5l-3-4ZM6 18.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm13.5-9 1.960 2.500H17V9.500h2.500ZM18 18.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z'),
  more:PI('M3 18h18v-2H3v2Zm0-5h18v-2H3v2Zm0-7v2h18V6H3Z')};
// [المفتاح، الاسم، الأيقونة، لمن: '' للجميع، acct لصاحب حساب، adm للمسؤول]
const NAV=[['home','الرئيسية','home',''],['order','تقديم الطلب','order',''],['today','طلب اليوم','sum',''],['past','الطلبات السابقة','log',''],['money','حسابي المالي','money','acct'],['dir','المطاعم','dir',''],['stats','الإحصاءات','stats',''],['me','إعداداتي','me',''],
  ['pay','المدفوعات','pay','adm','pay'],['mrest','إدارة المطاعم','mrest','adm','rests'],['couriers','المندوبون','couriers','adm','deliver'],['people','الأشخاص','people','adm','staff'],['msgs','الرسائل','msgs','adm','msgs'],['admins','المسؤولون والمفوضون','shield','adm'],['system','إعدادات النظام','admin','adm','setup'],['offices','مكاتبي','office','adm','own']]; // الأخير: الصلاحية المطلوبة، وبدونها للمسؤول الرئيسي فقط
const BAR=[['home','الرئيسية'],['today','طلب اليوم'],['order','اطلب'],['money','المستحقات']];
const canTab=k=>{const n=NAV.find(x=>x[0]===k);return !!n&&(n[4]==='own'?!!(top_()||S.mine):S.far&&k==='me'?false:n[3]==='adm'?mgr()&&(n[4]?canDo(n[4]):frBoss()):n[3]==='acct'?!!S.auth:true)};
const navIcon=k=>{const n=NAV.find(x=>x[0]===k),x=document.createElement('span');x.setAttribute('aria-hidden','true');x.innerHTML=NAV_ICONS[n?n[2]:k]||TAB_ICONS[n?n[2]:k];return x};
// أيام غير مسدّدة لم يُبلَّغ بها، لصاحب الحساب نفسه
const unpaidDays=()=>{const x=S.dues;return x&&!x.err&&S.auth&&x.me===S.auth.id?x.O.filter(o=>(o.date!==key||!openL(o).length)&&!o.claim).length:0};
const navCount=k=>{const w=mgr()&&S.home?.wait;return k==='money'?unpaidDays():!w?0:k==='pay'?w.pay:k==='people'?w.acc+w.pin:0};
const navBtn=(k,n,cls)=>{const c=navCount(k),b=el('button',{class:cls+(S.tab===k?' on':''),title:n,'aria-current':S.tab===k?'page':'false',onclick:()=>{goTab(k);window.scrollTo(0,0)}},navIcon(k),el('span',{},n));if(c)b.append(el('em',{class:'nb'},String(c)));return b};
// زر الطلب البارز في منتصف الشريط: + قبل الطلب، ✓ بعد حفظه، وقفل عند الإغلاق
function ordBtn(){
  const has=S.me&&S.orders.some(o=>o.staffId===S.me&&o.date===key&&lns(o).length),st=has?'check':closed()?'lock':'plus',on=S.tab==='order',n=has?'طلبي':'اطلب';
  return el('button',{class:'bb ord '+st+(on?' on':''),title:n,'aria-current':on?'page':'false',onclick:()=>{goTab('order');window.scrollTo(0,0)}},el('span',{class:'fab','aria-hidden':'true'},navIcon(st)),el('span',{},n));
}
function paintNav(){
  const all=NAV.filter(x=>canTab(x[0])),a=all.filter(x=>x[3]!=='adm'),m=all.filter(x=>x[3]==='adm');
  $('#tabs').replaceChildren(...a.map(x=>navBtn(x[0],x[1],'tab')),...(m.length?[el('div',{class:'nsep'},el('span',{},'الإدارة')),...m.map(x=>navBtn(x[0],x[1],'tab'))]:[]));
  let b=$('#bbar');
  if(!b){b=el('nav',{id:'bbar','aria-label':'التنقل السريع'});document.body.append(b)}
  b.hidden=locked();
  const bar=BAR.filter(x=>canTab(x[0]));
  const more=el('button',{class:'bb'+(bar.some(x=>x[0]===S.tab)?'':' on'),'aria-label':'المزيد',onclick:()=>sideSet('open')},navIcon('more'),el('span',{},'المزيد'));
  if(!bar.some(x=>x[0]==='money'))more.style.gridColumn='span 2'; // يبقى زر الطلب في المنتصف
  if(m.some(x=>navCount(x[0])))more.append(el('em',{class:'nb dot'}));
  b.replaceChildren(...bar.map(x=>x[0]==='order'?ordBtn():navBtn(x[0],x[0]==='today'&&document.documentElement.lang==='en'?'Today':x[1],'bb')),more);
}
const pageOf=()=>({home:rHome,order:rOrder,today:rToday,past:rPast,money:rMoney,dir:rDir,stats:rStats,me:rMe,pay:rPay,mrest:rMRest,couriers:rCouriers,people:rPeople,msgs:rMsgs,admins:rAdmins,system:rSystem,offices:rOffices})[S.tab];
function paintPage(a){
  if(S.fl&&(S.fl.page!==S.tab||!frBoss()))S.fl=null;
  const n=NAV.find(x=>x[0]===S.tab);
  a.replaceChildren(...(S.tab==='home'?[]:[el('h1',{class:'ptitle'},n[1])]),S.fl?frEditor():frPage(pageOf()()));
}

// ---------- حالة الدفع: لون واحد لكل حالة في كل الصفحات ----------
const isPaid=(o,due)=>o.paid!=null&&+o.paid>=due-0.005;
const payState=(o,due)=>isPaid(o,due)?'ok':o.claim?'wait':'due';
const PAY_NAME={ok:'مسدّد',wait:'قيد التأكيد',due:'غير مسدّد'};
const payChip=s=>el('span',{class:'pchip p-'+s},PAY_NAME[s]);
const needHome=()=>{if(S.homeFor!==S.me||Date.now()-(S.homeAt||0)>30000){S.homeFor=S.me;S.homeAt=Date.now();hsend({})}};
const dayName=d=>new Date(d+'T12:00').toLocaleDateString(LOC,{weekday:'long',day:'numeric',month:'long',year:'numeric'});

// ---------- طلب اليوم ----------
const STEPS=[['before','التصويت'],['during','الطلب'],['after','الوصول'],['finish','الإنهاء'],['pay','السداد']];
function dayStep(){
  const O=S.orders,open=O.some(o=>openL(o).length),C=openCnt(O),F={[key]:fee()};
  if(S.early||voting()||tied())return'before';
  if(O.length&&!open&&S.admin&&!canDo('pay'))return'over'; // لا يرى حالة السداد
  if(O.length&&!open)return O.some(o=>{const v=dueOf(o,F,C);return v>0&&!isPaid(o,v)})?'pay':'done';
  if(open&&S.home?.arrived)return'finish';
  return closed()&&open?'after':'during';
}
const openSec=(k,id)=>{S.op['t'+k]=true;render();scrollToId(id)};
function stepBar(cur){
  const at=cur==='done'?5:cur==='over'?4:STEPS.findIndex(x=>x[0]===cur);
  const H={before:S.early?['يفتح التصويت تلقائياً الساعة '+S.early]:tied()?['تعادل في التصويت، اختر المطعم المعتمد']:[S.cfg.voteEnd?'التصويت جارٍ، ويُعتمد الفائز تلقائياً الساعة '+S.cfg.voteEnd:'التصويت جارٍ. أنهِ التصويت عندما يكتمل'],
    during:S.none?['لا يوجد غداء اليوم']:S.weekend&&closed()?['اليوم عطلة. لفتح الطلب اختر قرار اليوم']:closed()?['الطلبات مغلقة ولا توجد طلبات','إعادة فتح الطلبات',()=>saveCfg({closed:false,openDay:key})]:['استقبال الطلبات مفتوح','إغلاق الطلبات',()=>saveCfg({closed:true})],
    after:['أغلقت الطلبات. أبلغ الموظفين عند وصول الطعام','📣 وصل الطلب',sendArrived],
    finish:['وصل الطلب. راجع رسوم التوصيل والأسعار ثم أنهِ الطلبية','مراجعة وإنهاء',()=>openSec('after','fin')],
    pay:['أُنهيت الطلبية. سجّل المبالغ المستلمة','تسجيل السداد',()=>openSec('pay','tpay')],done:['اكتمل اليوم، كل الطلبات مسدّدة'],over:['أُنهيت طلبية اليوم']}[cur],may=canDo({during:'time',after:'deliver',finish:'day',pay:'pay'}[cur]);
  return el('div',{class:'card steps'},el('ol',{},...STEPS.map(([k,n],i)=>el('li',{class:i<at?'past':i===at?'cur':'','aria-current':i===at?'step':null},el('i',{},i<at?'✓':String(i+1)),el('span',{},n)))),
    el('div',{class:'snext'},el('span',{},H[0]),H[1]&&may?el('button',{class:'btn pri sm',onclick:H[2]},H[1]):null));
}
async function sendArrived(){await notify('arrived');await hsend({})}
function section(k,title,def,kids){
  const id='t'+k,open=S.op[id]??def;
  return el('details',{class:'card sec',id:'sec-'+k,open,ontoggle:e=>{const o=e.target.open;if((S.op[id]??def)===o)return;S.op[id]=o;render()}},el('summary',{},title),...(open?kids().filter(Boolean).map(x=>foldCard(k,x)):[]));
}
// ---------- تعديل صنف أو حذفه من إطار المطعم (للمسؤول) ----------
const ieKey=l=>[l.rid,l.item,l.note||''].join('|');
function ieOpen(l,w){
  const k=ieKey(l);
  S.ie=S.ie&&S.ie.k===k&&S.ie.w===w?null:{k,rid:l.rid,item:l.item,note:l.note||'',w,to:l.item,n:l.note||'',q:null}; // إعادة الضغط تغلق
  render();
}
function ieForm(g){
  const E=S.ie,ppl=[...new Map(g.map(l=>[l.staffId,l.staffName]))],all=E.w==='*',ids=all?ppl.map(x=>x[0]):[E.w],mine=g.filter(l=>ids.includes(l.staffId));
  const menu=S.rest.find(r=>r.id===E.rid)?.items||[],p0=g[0].price||0,priceOf=n=>n===E.item?p0:menu.find(i=>i.n===n)?.p||0;
  E.q??=Math.min(20,mine.reduce((a,l)=>a+(l.qty||1),0));
  const list=el('div',{class:'ieopts',role:'listbox'}),fill=()=>{
    const f=(E.find||'').trim(),names=[...new Set([E.item,...menu.map(i=>i.n)])].filter(n=>!f||n.includes(f));
    list.replaceChildren(...names.map(n=>{const off=isOff(E.rid,n)&&n!==E.item;return el('button',{type:'button',role:'option','aria-selected':String(n===E.to),disabled:off,onclick:()=>{E.to=n;E.drop=false;E.find='';render();$('#ieItem')?.focus()}},el('span',{},n),el('span',{class:'mut'},off?'نفد اليوم':money(priceOf(n))||'—'))}));
    if(!names.length)list.append(el('p',{class:'mut'},'لا يوجد صنف بهذا الاسم'));
  };
  if(E.drop)fill();
  const orders=S.orders.filter(o=>o.date===key&&ids.includes(o.staffId)),paid=orders.filter(o=>o.paid!=null||o.claim).map(o=>o.staffName);
  const only=orders.filter(o=>lns(o).every(l=>!l.done&&ieKey(l)===E.k)).map(o=>o.staffName),names=ppl.filter(x=>ids.includes(x[0])).map(x=>x[1]);
  const run=async(b,p,msg)=>{b.disabled=true;if(await W('editLine',{rid:E.rid,item:E.item,note:E.note,ids,...p},msg)){S.ie=null;S.logO=undefined;render()}else b.disabled=false};
  return el('div',{class:'iebox'},
    el('label',{},'لمن',el('select',{id:'ieWho',onchange:e=>{E.w=e.target.value;E.q=null;E.sure=false;render();$('#ieWho')?.focus()}},el('option',{value:'*',selected:all},'الجميع ('+ppl.length+')'),...ppl.map(([id,n])=>el('option',{value:id,selected:id===E.w},n)))),
    el('div',{class:'iefld'},el('span',{},'الصنف'),
      el('button',{type:'button',class:'iesel',id:'ieItem','aria-haspopup':'listbox','aria-expanded':String(!!E.drop),onclick:()=>{E.drop=!E.drop;E.find='';render();$(E.drop&&menu.length>15?'#ieFind':'#ieItem')?.focus()}},el('span',{},E.to),el('span',{class:'mut'},money(priceOf(E.to)),' ▾')),
      E.drop?el('div',{class:'iepop'},menu.length>15?el('input',{id:'ieFind',type:'search','aria-label':'ابحث عن صنف',placeholder:'ابحث عن صنف',value:E.find||'',oninput:e=>{E.find=e.target.value;fill()}}):null,list):null),
    all?el('div',{class:'mut'},'تبقى كمية كل موظف وملاحظته كما هي.'):el('div',{class:'ietwo'},
      el('label',{},'الكمية',el('select',{onchange:e=>{E.q=+e.target.value}},...Array.from({length:20},(_,i)=>el('option',{value:i+1,selected:i+1===E.q},String(i+1))))),
      el('label',{},'ملاحظة',el('input',{value:E.n,maxlength:120,placeholder:'مثال: مع حد',oninput:e=>{E.n=e.target.value}}))),
    paid.length?el('div',{class:'banner bad'},el('span',{},'⚠️ الطلب مسجّل السداد أو أُبلغ بسداده:'),' ',paid.join('، ')):null,
    E.sure?el('div',{class:'banner bad'},el('span',{},'سيُحذف الصنف من طلب:'),' ',names.join('، '),only.length?el('div',{},el('span',{},'وهو الصنف الوحيد، فيُلغى الطلب كاملاً:'),' ',only.join('، ')):null):null,
    el('div',{class:'ieact'},
      el('button',{class:'btn pri',onclick:e=>{const n=E.n.trim();if(E.to===E.item&&(all||(n===E.note&&E.q===mine.reduce((a,l)=>a+(l.qty||1),0))))return toast('لم تغيّر شيئاً');run(e.currentTarget,{to:E.to,...(all?{}:{qty:E.q,newNote:n})},'حُفظ التعديل ✓')}},'حفظ'),
      el('button',{class:'btn danger',onclick:e=>{if(!E.sure){E.sure=true;return render()}run(e.currentTarget,{del:true},'حُذف الصنف ✓')}},E.sure?'تأكيد الحذف':'حذف الصنف'),
      el('button',{class:'btn',onclick:()=>{S.ie=null;render()}},'إلغاء')));
}
// ملخص كل مطعم، والنص الجاهز للإرسال إليه
function restSummary(O){
  const ed=S.admin&&canDo('day'),by={},out=[];let txt='';
  for(const o of O)for(const l of openL(o))(by[l.rn]??=[]).push({...l,staffName:o.staffName,staffId:o.staffId});
  for(const[name,os]of Object.entries(by)){
    const g={};for(const o of os){const k=o.item+'|'+(o.note||'');g[k]??={item:o.item,note:o.note,q:0};g[k].q+=o.qty||1}
    const rt=os.reduce((a,o)=>a+(o.price||0)*(o.qty||1),0);
    txt+=name+'\n'+Object.values(g).map(x=>'• '+x.q+' × '+x.item+(x.note?' ('+x.note+')':'')).join('\n')+'\n\n';
    out.push(el('div',{class:'card'},el('h2',{},name+(rt?' — '+money(rt):'')),
      el('div',{class:'thead tsum'},el('span',{},'الصنف'),el('span',{},'الكمية'),el('span',{},'من طلب')),
      ed?el('div',{class:'mut iehint'},'اضغط اسم موظف لتعديل صنفه أو حذفه، أو القلم للجميع.'):null,
      ...Object.entries(g).flatMap(([k,x])=>{
        const ls=os.filter(o=>o.item+'|'+(o.note||'')===k),nm=x.item+(x.note?' ('+x.note+')':''),q=o=>(o.qty||1)>1?' ×'+o.qty:null;
        if(!ed)return[el('div',{class:'line tsum'},el('span',{},nm),el('b',{},'× '+x.q),el('span',{class:'wc'},...ls.map(o=>el('i',{},o.staffName,q(o)))))];
        const on=S.ie?.k===ieKey(ls[0]);
        return[el('div',{class:'line tsum ie'},el('span',{class:'ienm'},el('button',{class:'iepen','aria-label':'تعديل للجميع: '+nm,title:'تعديل للجميع','aria-expanded':String(on&&S.ie.w==='*'),onclick:()=>ieOpen(ls[0],'*')},navIcon('pen')),el('span',{},nm)),el('b',{},'× '+x.q),
          el('span',{class:'wc'},...ls.map(o=>el('button',{class:'iechip'+(on&&S.ie.w===o.staffId?' on':''),'aria-expanded':String(on&&S.ie.w===o.staffId),onclick:()=>ieOpen(o,o.staffId)},o.staffName,q(o))))),on?ieForm(ls):null];
      }),
      el('details',{style:'margin-top:8px'},el('summary',{class:'mut'},'من طلب ماذا'),...[...os].sort((a,b)=>a.staffName.localeCompare(b.staffName,'ar')).map(o=>el('div',{class:'line'},el('span',{},o.staffName),el('span',{class:'mut'},o.qty+' × '+o.item+(o.note?' — '+o.note:'')))))));
  }
  if(ed)for(const[name,os]of Object.entries(by)){const card=contactCard(name,os);if(card)out.push(card)}
  if(txt){const ta=el('textarea',{readonly:true,value:txt.trim()});out.push(el('div',{class:'card'},el('h2',{},'نص جاهز للإرسال للمطعم'),ta,el('button',{class:'btn',style:'margin-top:8px',onclick:()=>share(ta.value)},'📤 مشاركة / نسخ')))}
  return out;
}
function missCard(cur_){
  if(!S.staff.length)return null;
  const miss=S.staff.filter(s=>!cur_.some(o=>o.staffId===s.id)).map(s=>s.name).sort((a,b)=>a.localeCompare(b,'ar'));
  return el('details',{class:'card',open:S.op.miss||false,ontoggle:e=>{S.op.miss=e.target.open}},el('summary',{},'لم يطلبوا بعد ('+miss.length+')'),el('div',{class:'mut',style:'margin-top:8px'},miss.join('، ')||'الجميع طلب 🎉'));
}
const offHit=O=>{const hit=[];for(const o of O)for(const l of openL(o))if(isOff(l.rid,l.item))hit.push(o.staffName+': '+l.item);return hit.length?el('div',{class:'banner bad'},'⚠️ طلبات تحوي أصنافاً نفدت: '+hit.join('، ')):null};
const feeCard=O=>el('div',{class:'card'},el('label',{style:'margin-top:0'},'رسوم التوصيل الإجمالية'+cur()),el('input',{type:'number',min:0,step:'any',value:fee()||'',placeholder:'0',onchange:e=>saveCfg({fee:Math.max(0,parseFloat(nd(e.target.value))||0)})}),openCnt(O)[key]&&fee()?el('div',{class:'mut',style:'margin-top:6px'},'تخص الطلبية الحالية فقط، وتُوزَّع على '+openCnt(O)[key]+' موظف: '+money(fee()/openCnt(O)[key])+' لكل واحد'):null);
function finishBtn(O){
  if(!O.some(o=>openL(o).length))return O.length?el('div',{class:'banner note',id:'fin'},'✅ تم استلام طلبية اليوم'):null;
  let armed=0;const lbl='✅ تأكيد استلام الطلبية وإنهاؤها';
  const fb=el('button',{class:'btn pri',id:'fin',style:'margin:0 0 14px',onclick:async()=>{
    if(!armed){armed=1;fb.textContent='اضغط للتأكيد — التوصيل: '+(money(fee())||'0')+' (لا يمكن التراجع)';setTimeout(()=>{armed=0;fb.replaceChildren(ic(lbl))},4000);return}
    fb.disabled=true;
    if(await W('finishDay',{},'تم إنهاء الطلبية ✓')){S.op.tpay=true;S.op.tafter=false;await saveCfg({closed:true})}else fb.disabled=false}},lbl);
  return fb;
}
function priceCard(O){
  const g={};for(const o of O)for(const l of lns(o)){const k=l.rn+'|'+l.item;(g[k]??={item:l.item,rn:l.rn,p:l.price||0,q:0}).q+=l.qty||1}
  const ins={};
  const prow=Object.entries(g).map(([k,x])=>{const i=el('input',{type:'number',min:0,step:'any',value:S.pd[k]??x.p,style:'width:110px',oninput:e=>{S.pd[k]=e.target.value}});ins[k]=i;return el('div',{class:'line'},el('span',{},x.item+' — '+x.rn+' (×'+x.q+')'),i)});
  return el('details',{class:'card',open:S.op.pr||false,ontoggle:e=>{S.op.pr=e.target.open}},el('summary',{},'✏️ تعديل الأسعار الفعلية بعد الشراء'),el('p',{class:'mut'},'غيّر سعر أي صنف تغيّر عند المطعم، وتُعاد حساب مبالغ كل من طلبه. لا يتغير سعر الصنف في المنيو.'),...prow,el('button',{class:'btn pri',onclick:()=>{const np={};for(const[k,i]of Object.entries(ins))np[k]=Math.max(0,parseFloat(nd(i.value))||0);W('prices',{np},'تم تحديث الأسعار ✓').then(ok=>{if(ok){S.pd={};render()}})}},'حفظ الأسعار'));
}
const amountsBox=dt=>el('div',{class:'card amt'},el('h2',{},'المبالغ المستحقة على الموظفين'),el('textarea',{readonly:true,rows:dt.split('\n').length+1,style:'height:auto;min-height:0;field-sizing:content',value:dt}),el('button',{class:'btn',style:'margin-top:8px',onclick:()=>share(dt)},'📤 مشاركة / نسخ للمجموعة'));
// نص واحد لإطار «بعد الوصول» وإطار السداد. بعد الإنهاء تُقرأ رسوم التوصيل من الأصناف نفسها
function amountsText(O){
  const F={[key]:fee()},oc=openCnt(O),L=O.map(o=>({o,v:dueOf(o,F,oc)})).filter(x=>x.v>0||openL(x.o).length).sort((a,b)=>a.o.staffName.localeCompare(b.o.staffName,'ar'));
  if(!L.length)return'';
  const open=L.some(x=>openL(x.o).length),tot=L.reduce((a,x)=>a+x.v,0),
    fees=L.map(({o})=>r2(lns(o).filter(l=>l.done).reduce((a,l)=>a+(+l.fee||0),0)+(openL(o).length&&oc[key]?fee()/oc[key]:0))),same=fees.every(f=>Math.abs(f-fees[0])<0.011);
  return '💰 المبالغ المستحقة — '+key+'\n\n'+L.map(({o,v})=>(v>0&&isPaid(o,v)?'✅ ':'• ')+o.staffName+' — '+(money(v)||'—')).join('\n')+'\n\nالإجمالي: '+(money(tot)||'—')
    +(fees.some(f=>f>0)?(same?'\nشامل توصيل '+money(fees[0])+' على كل شخص':'\nشامل رسوم التوصيل'):open?'\n'+EST:'')+(RN?'\n'+RN:'');
}
// تسجيل سداد طلبات اليوم. بعد الإنهاء فقط، لأن حصة التوصيل والأسعار قد تتغير قبله
function payToday(O){
  const C=openCnt(O),F={[key]:fee()},due=o=>dueOf(o,F,C),L=[...O].filter(o=>due(o)>0).sort((a,b)=>a.staffName.localeCompare(b.staffName,'ar'));
  const go=async os=>{S.lsel??=new Set();await paySend(os.map(o=>({o,v:due(o)})));await reload(true).catch(()=>{});render()};
  const ready=L.filter(o=>!openL(o).length),left=ready.filter(o=>!isPaid(o,due(o))),box=el('div',{id:'tpay'});
  box.append(el('button',{class:'btn',style:'width:100%;margin-bottom:8px',onclick:remindPay},'💰 تذكير بالدفع'));
  if(S.lmsg)box.append(payMsg(S.lmsg));
  const at=amountsText(O);if(at)box.append(amountsBox(at));
  if(L.length>ready.length)box.append(el('p',{class:'mut'},'يُسجَّل السداد بعد إنهاء الطلبية، لأن رسوم التوصيل والأسعار قد تتغير قبلها.'));
  if(!ready.length){if(!L.length)box.append(el('p',{class:'mut'},'لا توجد طلبات اليوم.'));return box}
  if(left.length>1)box.append(el('button',{class:'btn pri',style:'margin:0 0 8px',disabled:S.lbusy,onclick:()=>go(left)},'✅ تسجيل سداد الجميع — '+left.length));
  ready.forEach(o=>{const v=due(o),s=payState(o,v);
    box.append(el('div',{class:'line prow'},el('div',{class:'ph'},el('b',{},o.staffName),payChip(s),el('b',{class:'pa'},money(v))),
      s==='ok'?el('button',{class:'btn sm',style:'width:auto;margin:0',disabled:S.lbusy,onclick:async()=>{if(confirm('إلغاء تسجيل هذا الدفع؟')){await unpay(o.id);render()}}},'إلغاء التسجيل')
        :payRow(o,r2(v-(+o.paid||0)),el('button',{class:'btn sm pri',style:'width:auto;margin:0',disabled:S.lbusy,onclick:()=>go([o])},s==='wait'?'تأكيد الاستلام':'تسجيل دفع'))))});
  return box;
}
const payMsg=m=>el('div',{class:'banner '+(m.failed.length?'bad':'note')},el('b',{},m.n===null?'لم يصل رد الخادم، راجع السجل قبل إعادة المحاولة':'✅ تم تأكيد '+m.n+' دفعة'+(m.failed.length?'، وفشلت '+m.failed.length:'')),...m.failed.map(t=>el('div',{},t)));
function rToday(){
  needHome();
  const c=el('div'),O=S.orders,cur_=O.filter(o=>openL(o).length),tot=cur_.reduce((a,o)=>a+ordTotal({lines:openL(o)}),0),run=S.home?.runner;
  const stats=()=>el('div',{class:'stats'},el('div',{class:'stat'},el('b',{},cur_.length+' / '+S.staff.length),'طلبوا'),el('div',{class:'stat'},el('b',{},money(tot)||'—'),'الإجمالي (تقديري)'));
  const who=run?el('div',{class:'banner note'},'🙋 مستلم طلبية اليوم: '+run.name):null,lv=fr('lv',lastVoteCard());
  if(!S.admin){
    const mine=O.find(o=>o.staffId===S.me);
    c.append(...[trCard(),cuToday(O),crCard()].filter(Boolean),fr('stats',stats()),...[mine?fr('mine',statusCard(mine)):null,who,O.length&&!cur_.length?el('div',{class:'banner note'},'✅ تم استلام طلبية اليوم'):null,closed()?el('div',{class:'banner'},'الطلبات مغلقة'):null,offHit(O)].filter(Boolean),
      ...restSummary(O).map(x=>fr('sum',foldCard('emp',x))),...[cur_.length||O.length?null:fr('sum',el('p',{class:'mut'},'لا توجد طلبات حتى الآن.')),fr('miss',missCard(cur_)),lv].filter(Boolean));
    return c;
  }
  const step=dayStep(),T=canDo('time'),Y=canDo('day'),V=canDo('deliver'),M=canDo('pay');
  c.append(stepBar(step),...[trCard(),cuToday(O),crCard()].filter(Boolean),...[Y?fr('mode',voteCenter()):null,
    Y||T?section('before','⏰ قبل الطلب: الإغلاق والأصناف وسجل التصويت',false,()=>[T?closeCard():null,T&&!Y?extendBtn():null,Y?stockAdmin():null,lv,Y?auditCard():null]):null,
    section('during','🧺 أثناء الطلب: الحالات والملخص',step==='during',()=>[
      T?el('button',{class:'btn',style:'margin-bottom:12px',onclick:()=>closed()?saveCfg({closed:false,openDay:key}):saveCfg({closed:true})},closed()?'🔓 إعادة فتح الطلبات':'🔒 إغلاق الطلبات'):null,
      Y?statusBoard():null,...restSummary(O),O.length&&V?cuPick(O):null,cur_.length?null:el('p',{class:'mut'},'لا توجد طلبات حتى الآن.'),missCard(cur_),cur_.length&&Y?delCard(cur_):null]),
    Y||V?section('after','🍽️ بعد الوصول: التوصيل والأسعار والإنهاء',step==='after'||step==='finish',()=>[
      O.length&&V?el('button',{class:'btn',style:'width:100%;margin-bottom:12px',onclick:sendArrived},'📣 وصل الطلب'):null,V?pickupCard():null,Y?feeCard(O):null,O.length&&Y?priceCard(O):null,cur_.length&&Y?amountsBox(amountsText(O)):null,Y?finishBtn(O):null]):null,
    M||(V&&fareCard(O))?section('pay','💳 السداد',step==='pay',()=>[V?fareCard(O):null,M?payToday(O):null]):null].filter(Boolean).map(x=>x.dataset.f?x:fr('steps',x)),...[who,offHit(O)].filter(Boolean),M?fr('dash',dashCard()):'');
  return c;
}

// ---------- التصويت ----------
const voteLeft=()=>{const m=/^(\d{2}):(\d{2})/.exec(S.cfg.voteEnd||'');if(!m)return'';const n=new Date(),x=Math.ceil((new Date(n.getFullYear(),n.getMonth(),n.getDate(),+m[1],+m[2])-n)/6e4);if(x<=0)return'ينتهي الآن';const h=Math.floor(x/60),r=x%60;return 'متبقٍ '+(h?h+' ساعة'+(r?' و':''):'')+(r||!h?r+' دقيقة':'')};
// عند وصول الموعد يُطلب من الخادم اعتماد النتيجة
setInterval(()=>{if(document.hidden||locked()||!voting()||voteLeft()!=='ينتهي الآن'||Date.now()-(S.rolled||0)<60000)return;S.rolled=Date.now();reload(true).catch(()=>{})},15000);
const voteHead=()=>S.cfg.voteEnd?el('div',{class:'banner note vtime'},tabIcon('clock'),el('span',{},'ينتهي التصويت الساعة '+S.cfg.voteEnd),el('b',{id:'vcd'},voteLeft())):null;
const tallyBar=(n,max)=>el('div',{class:'bar'},el('i',{style:'width:'+(max?Math.round(n/max*100):0)+'%'}));
function voteCard(){
  const t=voteTally(),mine=S.votes.find(v=>v.staffId===S.me),L=voteRests(),max=Math.max(0,...L.map(r=>t[r.id]||0));S.vopen??={};
  return el('div',{class:'card',id:'vote',style:'margin-top:14px'},el('h2',{},'🗳️ صوّت على مطعم اليوم'),voteHead(),
    el('p',{class:'mut'},'يُعتمد المطعم الأكثر أصواتاً، ثم يُفتح الطلب. اضغط اسم المطعم لترى أصنافه.'),
    ...L.map(r=>{const on=!!mine&&mine.rid===r.id,n=t[r.id]||0,open=!!S.vopen[r.id];
      return el('div',{class:'vrow'+(on?' on':'')},el('div',{class:'ph'},el('button',{class:'vname','aria-expanded':String(open),onclick:()=>{S.vopen[r.id]=!open;render()}},el('b',{},r.name),el('span',{class:'mut'},n+' صوت'),el('span',{class:'mut','aria-hidden':'true'},open?'▴':'▾')),
        el('button',{class:'btn sm'+(on?' pri':''),'aria-pressed':String(on),onclick:()=>castVote(on?'':r.id)},on?'✓ صوتك':'صوّت')),tallyBar(n,max),
        open?el('div',{class:'vitems'},...((r.items||[]).length?r.items.map(i=>el('div',{class:'line'},el('span',{},i.n),el('span',{class:'mut'},money(i.p)||'—'))):[el('p',{class:'mut'},'لا توجد أصناف لهذا المطعم.')])):null)}),
    el('div',{class:'mut',style:'margin-top:8px'},'عدد المصوّتين: '+S.votes.length+' / '+S.staff.length),
    mine?el('div',{class:'mut'},'يمكنك تغيير صوتك أو سحبه حتى ينتهي التصويت.'):null);
}
const tomorrow=()=>{const d=new Date(D);d.setDate(d.getDate()+1);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const MODES={vote:'🗳️ تصويت',rest:'🍴 مطعم محدد',all:'🏪 كل المطاعم',none:'🚫 لا يوجد غداء'};
const weekName=d=>new Date(d+'T12:00').toLocaleDateString(LOC,{weekday:'long'});
async function sendPlan(p,msg){
  try{
    let d=await call('dayPlan',p);
    if(d&&d.warn){
      if(!confirm('يوجد '+d.warn+' طلب اليوم لا يناسب هذا القرار. الطلبات لا تُحذف، ويصل إشعار لأصحابها. هل تريد المتابعة؟'))return false;
      d=await call('dayPlan',{...p,force:true});
    }
    toast(msg);S.vp=null;apply(d);render();return true;
  }catch(e){fail(e);return false}
}
// تمديد وقت الطلب لليوم فقط، أو إعادة فتحه 10 دقائق بعد الإغلاق. لا يظهر بعد إنهاء الطلبية
function extendBtn(){
  if(S.none||S.weekend||S.early||!S.cfg.closeAt||(S.cfg.openDay===key&&!manual()))return null;
  if(S.orders.length&&!S.orders.some(o=>openL(o).length))return null;
  return el('button',{class:'btn sm',onclick:async e=>{const b=e.currentTarget;b.disabled=true;await W('extendClose',{from:S.cfg.closeAt},'مُدّد وقت الطلب ✓');b.disabled=false;render()}},closed()?'إعادة فتح الطلب 10 دقائق':'تمديد وقت الطلب 10 دقائق');
}
const voteCtl=(op,msg)=>W('voteCtl',{op},msg).then(()=>render());
// بطاقة مطعم اليوم للمسؤول: الحالة الآن، ثم قرار اليوم أو الغد
function voteCenter(){
  const s=S.sch||{},c=el('div',{class:'card',id:'mode'},el('h2',{},'🏪 مطعم اليوم')),t=voteTally(),L=voteRests(),max=Math.max(0,...L.map(r=>t[r.id]||0));
  const row=(...k)=>el('div',{class:'row vbtns'},...k.filter(Boolean)),b=(n,f,cls='btn sm')=>el('button',{class:cls,onclick:f},n),again=b('تمديد 10 دقائق',()=>voteCtl('extend','مُدّد التصويت ✓'));
  const bars=()=>[...L].sort((a,b)=>(t[b.id]||0)-(t[a.id]||0)).map(r=>el('div',{class:'vrow'},el('div',{class:'ph'},el('b',{},r.name),el('span',{class:'mut'},(t[r.id]||0)+' صوت')),tallyBar(t[r.id]||0,max)));
  if(S.none)c.append(el('div',{class:'vnow'},'🚫 لا يوجد غداء اليوم'));
  else if(voting())c.append(voteHead()||el('div',{class:'banner note'},'التصويت جارٍ دون وقت انتهاء'),...bars(),el('div',{class:'mut'},'المصوّتون: '+S.votes.length+' / '+S.staff.length),
    row(b('إنهاء الآن',()=>confirm('إنهاء التصويت واعتماد النتيجة الآن؟')&&voteCtl('end','انتهى التصويت ✓'),'btn sm pri'),again));
  else if(tied())c.append(...[el('div',{class:'banner bad'},'⚖️ تعادل، اختر المطعم المعتمد:'),...topRests().map(r=>b('✅ اعتماد '+r.name,()=>sendPlan({day:key,mode:'rest',rest:r.id,ex:S.vote.ex||[]},'اعتُمد المطعم ✓'),'btn pri')),
    s.tie?el('div',{class:'mut',style:'margin-top:8px'},'إن لم تختر حتى '+addMin(S.cfg.voteEnd,s.tie)+' يُعتمد الأقدم اختياراً.'):null,row(again)].filter(Boolean));
  else if(only())c.append(...[el('div',{class:'vnow'},'✅ '+restName(only())),S.cfg.voteDay===key?el('div',{class:'mut'},'المصوّتون: '+S.votes.length+' / '+S.staff.length):null,S.cfg.voteDay===key&&!S.orders.length?row(b('إعادة فتح التصويت 10 دقائق',()=>voteCtl('extend','أُعيد فتح التصويت ✓'))):null].filter(Boolean));
  else if(S.early)c.append(el('div',{class:'vnow'},'🕒 يفتح التصويت الساعة '+S.early),el('div',{class:'mut'},'ينتهي '+s.end+'، ويُغلق الطلب '+s.close));
  else if(S.weekend)c.append(el('div',{class:'vnow'},'اليوم عطلة'),el('div',{class:'mut'},'لا يفتح التصويت تلقائياً في أيام العطلة.'));
  else c.append(el('div',{class:'vnow'},'كل المطاعم متاحة'));
  if(S.cfg.closeAt&&!closed())c.append(el('div',{class:'mut',style:'margin-top:6px'},'يُغلق الطلب الساعة '+S.cfg.closeAt));
  if(canDo('time')&&!voting()&&!tied()){const x=extendBtn();if(x)c.append(row(x))}
  const tm=S.plan?.[tomorrow()];
  if(tm)c.append(el('div',{class:'banner note vplan'},el('span',{},el('span',{},'المحفوظ للغد'),': ',el('span',{},MODES[tm.mode]),tm.rest?' · '+restName(tm.rest):''),b('إلغاء',()=>sendPlan({day:tomorrow(),mode:'auto'},'يعمل الغد بالجدول المعتاد ✓'))));
  c.append(el('details',{class:'vedit',open:S.op.vp||false,ontoggle:e=>{if(S.op.vp===e.target.open)return;S.op.vp=e.target.open;render()}},el('summary',{},'✏️ تغيير قرار اليوم أو تجهيز الغد'),S.op.vp?planForm():null));
  return c;
}
function planForm(){
  const now=d=>{const p=S.plan?.[d];return{day:d,mode:p?.mode||'vote',rest:p?.rest||(d===key?only():''),ex:[...(p?.ex||[])]}};
  const f=S.vp??=now(key),today=f.day===key,chip=(on,n,fn)=>el('button',{class:'chip'+(on?' on':''),'aria-pressed':String(on),onclick:fn},n);
  const c=el('div',{},el('div',{class:'row',style:'margin-top:10px'},...[[key,'اليوم'],[tomorrow(),'الغد']].map(([d,n])=>{const x=chip(f.day===d,n+' ('+weekName(d)+')',()=>{S.vp=now(d);render()});x.style.flex='1';return x})),
    el('div',{class:'vmodes'},...Object.entries(MODES).map(([k,n])=>chip(f.mode===k,n,()=>{f.mode=k;render()}))));
  if(f.mode==='rest')c.append(el('label',{},'اختر المطعم'),el('select',{onchange:e=>{f.rest=e.target.value}},el('option',{value:''},'— اختر مطعماً —'),...S.rest.map(r=>el('option',{value:r.id,selected:r.id===f.rest},r.name))));
  if(f.mode==='vote'||f.mode==='all')c.append(el('label',{},'مطاعم مغلقة في هذا اليوم'),el('div',{class:'row'},...S.rest.map(r=>chip(f.ex.includes(r.id),(f.ex.includes(r.id)?'🚫 ':'')+r.name,()=>{f.ex=f.ex.includes(r.id)?f.ex.filter(x=>x!==r.id):[...f.ex,r.id];render()}))),el('div',{class:'mut',style:'margin-top:6px'},'اضغط المطعم المغلق، فلا يظهر في التصويت ولا في الطلب.'));
  if(f.mode==='vote'&&today&&S.votes.length)c.append(el('label',{class:'vck'},el('input',{type:'checkbox',checked:!!f.clear,onchange:e=>{f.clear=e.target.checked}}),'مسح الأصوات الحالية والبدء من جديد'));
  c.append(el('button',{class:'btn pri',onclick:async e=>{
    if(f.mode==='rest'&&!f.rest)return toast('اختر المطعم');
    const x=e.currentTarget;x.disabled=true;
    if(!await sendPlan({day:f.day,mode:f.mode,rest:f.rest,ex:f.ex,clear:!!f.clear},today?'طُبّق على اليوم ✓':'حُفظ للغد ✓'))x.disabled=false;
  }},today?'تطبيق على اليوم الآن':'حفظ للغد'),el('div',{class:'mut',style:'margin-top:8px'},today?'يُطبّق فوراً، ويصل إشعار للموظفين.':'يُطبّق تلقائياً صباح الغد في موعد الفتح.'));
  return c;
}
// الجدول الثابت (إعدادات النظام)
function scheduleCard(){
  if(!S.sch)return null;
  const f=S.vs??=structuredClone(S.sch),N=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],chip=(on,n,fn)=>el('button',{class:'chip'+(on?' on':''),'aria-pressed':String(on),onclick:()=>{fn();render()}},n);
  const flip=(k,v)=>()=>{f[k]=f[k].includes(v)?f[k].filter(x=>x!==v):[...f[k],v]},time=(k,n)=>el('div',{},el('label',{},n),el('input',{type:'time',value:f[k],onchange:e=>{f[k]=e.target.value}})),num=(k,n)=>el('div',{},el('label',{},n),el('input',{type:'number',min:0,max:120,step:5,inputmode:'numeric',value:f[k],onchange:e=>{f[k]=nd(e.target.value)}}));
  const dirty=JSON.stringify(f)!==JSON.stringify(S.sch);
  return el('div',{class:'card',id:'sched'},el('h2',{},'🗳️ جدول التصويت'),el('div',{class:'row'},...[[1,'تلقائي كل يوم عمل'],[0,'متوقف']].map(([v,n])=>{const x=chip(!!f.on===!!v,n,()=>{f.on=v});x.style.flex='1';return x})),
    f.on?null:el('div',{class:'mut',style:'margin-top:8px'},'لا يفتح التصويت وحده، وتحدد قرار كل يوم من «طلب اليوم».'),
    el('label',{},'أيام العمل'),el('div',{class:'row'},...N.map((n,i)=>chip(f.days.includes(i),n,flip('days',i)))),
    el('div',{class:'pgrid v3'},time('open','يفتح التصويت'),time('end','ينتهي التصويت'),time('close','يُغلق الطلب')),
    el('div',{class:'mut',style:'margin-top:6px'},'الأوقات بتوقيت دمشق.'),
    el('details',{open:S.op.vs||false,ontoggle:e=>{S.op.vs=e.target.open}},el('summary',{},'خيارات إضافية'),
      el('div',{class:'pgrid v2'},num('rv','تذكير بالتصويت قبل نهايته (دقيقة)'),num('ro','تذكير بالطلب قبل إغلاقه (دقيقة)'),num('tie','مهلة اختيارك عند التعادل (دقيقة)'),num('gap','أقل وقت للطلب بعد الاعتماد (دقيقة)')),
      el('div',{class:'mut',style:'margin-top:6px'},'اكتب 0 لإيقاف التذكير، أو لانتظار اختيارك دائماً عند التعادل.'),
      el('label',{class:'vck'},el('input',{type:'checkbox',checked:!!f.yest,onchange:e=>{f.yest=e.target.checked?1:0}}),'استبعاد مطعم آخر يوم من التصويت'),
      el('label',{},'المطاعم المشاركة في التصويت'),el('div',{class:'row'},...S.rest.map(r=>chip(!f.ex.includes(r.id),r.name,flip('ex',r.id))))),
    el('button',{class:'btn pri',onclick:async()=>{if(await W('saveSchedule',{sch:f},'حُفظ الجدول ✓')){S.vs=null;render()}}},'حفظ الجدول'),
    dirty?el('div',{class:'banner',style:'margin-top:8px'},'لديك تغييرات غير محفوظة.'):null,
    el('div',{class:'mut',style:'margin-top:8px'},'يعمل من أول يوم لم يُفتح تصويته بعد. لتغيير اليوم نفسه استخدم «طلب اليوم».'));
}

// ---------- الطلبات السابقة ----------
const monthEnd=m=>{const[y,x]=m.split('-').map(Number);return m+'-'+String(new Date(y,x,0).getDate()).padStart(2,'0')};
const pf0=()=>({mode:'month',month:key.slice(0,7),from:key.slice(0,8)+'01',to:key,rest:'',st:'',pay:'',emp:'',q:''});
const pfRange=()=>{const f=S.pf;return f.mode==='month'?[f.month+'-01',monthEnd(f.month)]:[f.from,f.to]};
const histRow=r=>({id:r.id,date:r.date,month:r.date.slice(0,7),staffId:r.staffId,staffName:r.staffName,lines:JSON.parse(r.lines||'[]'),ts:+r.ts||0,paid:r.paid==null||r.paid===''?null:+r.paid||0,claim:+r.claim||0,st:JSON.parse(r.status||'[]')});
const getHist=async(from,to)=>{const d=await call('history',{from,to});return{O:d.rows.map(histRow),F:d.fees||{},C:d.count||{}}};
async function loadPast(){
  const q=S.pq={},[from,to]=pfRange();
  try{const d=await getHist(from,to);if(S.pq!==q)return;S.logO=d.O;S.logF=d.F;S.logC=d.C;S.perr=''}
  catch(e){if(S.pq!==q)return;S.logO=[];S.logF={};S.logC={};S.perr=(e&&e.message)||'خطأ'}
  render();
}
const pDue=o=>dueOf(o,S.logF||{},S.logC||{});
function pastList(){
  const f=S.pf,q=norm(f.q);
  return S.logO.filter(o=>(!f.emp||o.staffId===f.emp)&&(!f.rest||lns(o).some(l=>l.rn===f.rest))&&(f.st===''||stOf(o)===+f.st)&&(!f.pay||payState(o,pDue(o))===f.pay)&&(!q||lns(o).some(l=>norm(l.item).includes(q))));
}
function rPast(){
  S.pf??=pf0();S.lsel??=new Set();
  const f=S.pf,c=el('div',{id:'past'}),out=el('div');
  if(S.logO===undefined){S.logO=null;loadPast()}
  const redo=()=>{S.logO=undefined;S.lsel.clear();S.lmsg=null;render()},draw=()=>out.replaceChildren(...pastOut(redo));
  const sel=(k,label,opts)=>el('div',{},el('label',{},label),el('select',{onchange:e=>{f[k]=e.target.value;S.lsel.clear();draw()}},el('option',{value:''},'الكل'),...opts.map(([v,n])=>el('option',{value:v,selected:f[k]===v},n))));
  const date=(k,label)=>el('div',{},el('label',{},label),el('input',{type:'date',value:f[k],max:key,onchange:e=>{if(!e.target.value)return;f[k]=e.target.value;if(f.from>f.to)f[k==='from'?'to':'from']=f[k];e.target.blur();redo()}}));
  const O=S.logO||[],rests=[...new Set(O.flatMap(o=>lns(o).map(l=>l.rn)).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ar')),emps=[...new Map(O.map(o=>[o.staffId,o.staffName]))].sort((a,b)=>a[1].localeCompare(b[1],'ar'));
  const on=[f.rest,f.st,f.pay,f.emp,f.q].filter(x=>x!=='').length;
  c.append(el('div',{class:'card pfil'},
    el('div',{class:'row'},...[['month','شهر'],['range','من تاريخ إلى تاريخ']].map(([k,n])=>el('button',{class:'chip'+(f.mode===k?' on':''),'aria-pressed':String(f.mode===k),style:'flex:1',onclick:()=>{if(f.mode===k)return;if(k==='range'){f.from=f.month+'-01';f.to=monthEnd(f.month)>key?key:monthEnd(f.month)}else f.month=f.to.slice(0,7);f.mode=k;redo()}},n))),
    f.mode==='month'?el('input',{type:'month','aria-label':'الشهر',value:f.month,max:key.slice(0,7),style:'margin-top:10px',onchange:e=>{if(!e.target.value)return;f.month=e.target.value;e.target.blur();redo()}}):el('div',{class:'pgrid'},date('from','من تاريخ'),date('to','إلى تاريخ')),
    el('details',{open:S.op.pf??false,ontoggle:e=>{S.op.pf=e.target.open}},el('summary',{},'🔍 فلاتر إضافية',on?el('em',{class:'nb in'},String(on)):null),
      el('input',{type:'search',placeholder:'بحث باسم الصنف','aria-label':'بحث باسم الصنف',value:f.q,style:'margin-top:10px',oninput:e=>{f.q=e.target.value;S.lsel.clear();draw()}}),
      el('div',{class:'pgrid'},sel('rest','المطعم',rests.map(r=>[r,r])),sel('pay','حالة الدفع',Object.entries(PAY_NAME)),sel('st','حالة الطلب',STATUS.map((n,i)=>[String(i),n])),S.admin?sel('emp','الموظف',emps):null)),
    el('button',{class:'btn sm',style:'margin-top:10px',onclick:()=>{S.pf=pf0();redo()}},'✕ مسح الفلاتر')),out);
  draw();
  return c;
}
function pastOut(redo){
  if(S.logO===null)return[el('p',{class:'mut'},'جارٍ التحميل…')];
  if(S.perr)return[el('div',{class:'banner bad'},S.perr),el('button',{class:'btn',onclick:redo},'🔄 تحديث')];
  const L=pastList(),d=r2(L.reduce((a,o)=>a+pDue(o),0)),p=r2(L.reduce((a,o)=>a+(+o.paid||0),0)),left=r2(L.reduce((a,o)=>a+Math.max(0,pDue(o)-(+o.paid||0)),0)),stat=(v,l)=>el('div',{class:'stat'},el('b',{},v),l);
  if(!L.length)return[el('p',{class:'mut'},'لا توجد طلبات مطابقة.')];
  return[el('div',{class:'stats pst'},stat(String(L.length),'طلبات'),stat(money(d)||'—','الإجمالي'),stat(money(p)||'—','المسدّد'),stat(money(left)||'—','المتبقي')),
    RN?el('div',{class:'mut',style:'margin:0 2px 10px'},RN):null,
    ...(S.admin?pastAdmin(L):[...L].sort((a,b)=>a.date<b.date?1:-1).map(pastCard)),
    el('button',{class:'btn',style:'width:100%;margin-top:4px',onclick:()=>exportXlsx(L)},'⬇️ تصدير النتائج إلى Excel')].filter(Boolean);
}
const stChip=o=>{const s=stOf(o);return el('span',{class:'pill s'+s},STATUS[s])};
function pastCard(o){
  const v=pDue(o),names=[...new Set(lns(o).map(l=>l.rn).filter(Boolean))].join('، ');
  return el('div',{class:'card pcard'},el('div',{class:'ph'},el('b',{},dayName(o.date)),payChip(payState(o,v))),el('div',{class:'mut'},names),
    ...lns(o).map(l=>el('div',{class:'line'},el('span',{},lineTxt(l)),el('span',{class:'mut'},money((l.price||0)*(l.qty||1))||'—'))),
    el('div',{class:'ph pf'},el('b',{},el('span',{},'المبلغ'),': '+(money(v)||'—')),stChip(o)),
    el('button',{class:'btn sm',onclick:()=>repeatPast(o)},'🔁 كرّر هذا الطلب'));
}
function repeatPast(o){
  const l0=lns(o)[0],r=l0&&(S.rest.find(x=>x.id===l0.rid)||S.rest.find(x=>x.name===l0.rn));
  if(!r)return toast('هذا المطعم لم يعد في القائمة');
  if(closed())return toast('الطلبات مغلقة');
  if(S.early||voting()||tied())return toast('لم يُعتمد مطعم اليوم بعد');
  if(only()?only()!==r.id:shut(r.id))return toast('هذا المطعم غير متاح اليوم');
  const mine=S.orders.find(x=>x.staffId===S.me);
  S.tab='order';
  if(mine&&openL(mine).length){render();return toast('لديك طلب اليوم، عدّله من هنا')}
  S.sel.r=r.id;repeatLast(r,{lines:lns(o).filter(l=>l.rid===l0.rid)});
}
// المسؤول: قائمة مجمّعة حسب الموظف مع تسجيل السداد
function pastAdmin(L){
  const due=pDue,pd=o=>+o.paid||0,full=o=>isPaid(o,due(o)),by={},c=[];
  const tot=os=>({d:r2(os.reduce((a,o)=>a+due(o),0)),p:r2(os.reduce((a,o)=>a+pd(o),0))}),rem=os=>r2(os.reduce((a,o)=>a+Math.max(0,due(o)-pd(o)),0));
  for(const o of L)(by[o.staffId]??={id:o.staffId,name:o.staffName||'—',os:[]}).os.push(o);
  const list=Object.values(by).map(e=>({...e,t:tot(e.os),m:rem(e.os),pend:e.os.filter(o=>o.claim&&!full(o))})).sort((a,b)=>(b.pend.length>0)-(a.pend.length>0)||a.name.localeCompare(b.name,'ar'));
  const item=o=>({o,v:due(o)}),todo=os=>os.filter(o=>!full(o)&&due(o)>0);
  const box=(os,label)=>{const k=os.filter(o=>S.lsel.has(o.id)).length;const i=el('input',{type:'checkbox','aria-label':label,style:'width:auto;margin:0 0 0 8px',checked:os.length>0&&k===os.length,disabled:S.lbusy||!os.length,onclick:ev=>ev.stopPropagation(),onchange:ev=>{os.forEach(o=>ev.target.checked?S.lsel.add(o.id):S.lsel.delete(o.id));render()}});i.indeterminate=k>0&&k<os.length;return i};
  if(S.lmsg)c.push(payMsg(S.lmsg));
  const all=todo(L),sel=all.filter(o=>S.lsel.has(o.id));
  if(all.length)c.push(el('div',{class:'card'},el('label',{style:'display:flex;align-items:center;margin-top:0'},box(all,'تحديد الكل'),'تحديد الكل'),
    el('button',{class:'btn pri',style:'width:100%',disabled:S.lbusy||!sel.length,onclick:()=>paySend(sel.map(item))},S.lbusy?'جارٍ التأكيد…':'تأكيد المدفوعات المحددة — '+sel.length)));
  c.push(el('div',{class:'thead tlog'},el('span',{},'الاسم'),el('span',{},'الأيام'),el('span',{},'الإجمالي'),el('span',{},'المسدّد'),el('span',{},'المتبقي')));
  const row=o=>{const v=due(o),s=payState(o,v);return el('div',{class:'line prow'},el('div',{class:'ph'},s!=='ok'&&v>0?box([o],'تحديد '+o.date):null,el('span',{style:'flex:1'},o.date+' — '+lns(o).map(lineTxt).join('، ')+(v?' · '+money(v):'')),payChip(s)),
    s==='ok'?el('button',{class:'btn sm',disabled:S.lbusy,onclick:()=>{if(confirm('إلغاء تسجيل هذا الدفع؟'))unpay(o.id)}},'إلغاء التسجيل'):payRow(o,r2(v-pd(o)),el('button',{class:'btn sm pri',disabled:S.lbusy,onclick:()=>paySend([item(o)])},s==='wait'?'🔔 تأكيد الدفع':'تسجيل دفع')))};
  for(const e of list)c.push(el('details',{class:'emp',open:S.op[e.id]||false,ontoggle:ev=>{S.op[e.id]=ev.target.open}},
    el('summary',{},box(todo(e.os),'تحديد '+e.name),el('span',{class:'en'},e.name,el('small',{class:'mut'},' · '+e.os.length+' يوم')),
      el('span',{class:'tc'},String(e.os.length)),el('span',{class:'tc'},money(e.t.d)||'—'),el('span',{class:'tc'},money(e.t.p)||'—'),
      el('span',{class:'er'},e.pend.length?el('button',{class:'btn pri sm',onclick:ev=>{ev.preventDefault();ev.stopPropagation();paySend(e.pend.map(item))}},'🔔 تأكيد'):null,el('b',{class:'am '+(e.m>0.005?'due':'ok')},e.t.d?(e.m>0.005?money(e.m):'✅ مسدّد'):'—'))),
    el('div',{class:'eb'},e.m>0.005&&e.t.p?el('div',{class:'mut',style:'margin:8px 0'},'مسدّد '+money(e.t.p)+' من '+money(e.t.d)):null,
      e.m>0.005?el('button',{class:'btn sm',style:'margin:8px 0;width:100%',onclick:()=>paySend(todo(e.os).map(item))},'✅ تسجيل سداد كل الأيام'):null,...e.os.sort((a,b)=>a.date<b.date?-1:1).map(row))));
  const line=e=>!e.t.d?'• '+e.name+' — —':e.m>0.005?'• '+e.name+' — '+money(e.m)+(e.t.p?' (من أصل '+money(e.t.d)+')':''):'✅ '+e.name+' — مسدّد',[a,b]=pfRange();
  const mt='💰 المستحقات — '+(S.pf.mode==='month'?S.pf.month:a+' ← '+b)+'\n\n'+list.map(line).join('\n')+'\n\nالمتبقي: '+(money(rem(L))||'—')+(RN?'\n'+RN:''),ids=list.filter(e=>e.m>0.005).map(e=>e.id);
  c.push(el('details',{class:'card',open:S.op.ptx||false,ontoggle:e=>{S.op.ptx=e.target.open}},el('summary',{},'📤 مشاركة / نسخ المستحقات'),el('textarea',{readonly:true,value:mt,style:'margin-top:8px'}),el('button',{class:'btn',style:'margin-top:8px',onclick:()=>share(mt)},'📤 مشاركة / نسخ المستحقات')));
  if(ids.length)c.push(el('button',{class:'btn',style:'width:100%;margin-bottom:12px',onclick:async e=>{const x=e.currentTarget;x.disabled=true;await notify('pay',{ids});x.disabled=false}},'💰 تذكير بالدفع'));
  return c;
}

// ---------- حسابي المالي ----------
async function loadMoney(more){
  const q=more?S.mm:(S.mm={list:S.mm?.list||[],next:0,at:Date.now()});
  if(q.busy)return;
  q.busy=true;
  try{const d=await call('myMoney',more?{before:q.next}:{});q.list=more?q.list.concat(d.list):d.list;q.next=d.next;if(!more)q.bal=d.bal;q.ok=true;q.err=''}catch(e){q.err=(e&&e.message)||'خطأ'}
  q.busy=false;if(S.mm===q&&S.tab==='money')render();
}
const signed=v=>el('b',{dir:'ltr',class:v<0?'neg':'pos'},(v>0?'+':v<0?'−':'')+(money(Math.abs(v))||'0'));
function rMoney(){
  const c=el('div');
  if(!S.auth||S.me!==S.auth.id)return el('p',{class:'mut'},'جارٍ التحميل…');
  if(S.duesFor!==S.me)loadDues();
  if(!S.mm||Date.now()-S.mm.at>60000)loadMoney();
  const x=S.dues,m=S.mm,due=o=>dueOf(o,x.F,x.C),bal=x&&!x.err?x.B||0:0;
  if(x&&!x.err){
    const L=x.O.filter(o=>o.date!==key||!openL(o).length),sum=r2(L.reduce((a,o)=>a+due(o)-(+o.paid||0),0));
    c.append(fr('stats',el('div',{class:'stats'},el('div',{class:'stat'},el('b',{},money(sum)||'0'),'المستحق عليك'),el('div',{class:'stat'},el('b',{},money(Math.abs(bal))||'0'),bal>0?'رصيد لك':bal<0?'دين عليك':'الرصيد'))));
    const d=duesCard();if(d)c.append(fr('dues',d));
    if(L.length)c.append(fr('days',el('div',{class:'card'},el('h2',{},'أيام غير مسدّدة'),...[...L].sort((a,b)=>a.date<b.date?1:-1).map(o=>el('div',{class:'line prow'},el('div',{class:'ph'},el('span',{style:'flex:1'},dayName(o.date),el('div',{class:'mut'},lns(o).map(lineTxt).join('، '))),payChip(payState(o,due(o))),el('b',{class:'pa'},money(r2(due(o)-(+o.paid||0))))))))));
    else c.append(fr('days',el('div',{class:'banner note'},'✅ لا توجد طلبات غير مسدّدة')));
  }else c.append(x?duesCard():el('p',{class:'mut'},'جارٍ التحميل…'));
  const t=el('div',{class:'card'},el('h2',{},'📒 حركاتي المالية'));
  if(m.err)t.append(el('div',{class:'banner bad'},m.err));
  m.list.forEach(r=>t.append(el('div',{class:'line prow'},el('div',{class:'ph'},el('span',{style:'flex:1'},el('b',{},r.type),el('div',{class:'mut'},[r.ts.slice(0,16),r.method,r.ref&&'مرجع: '+r.ref,r.orderDate&&'طلب '+r.orderDate].filter(Boolean).join(' · '))),
    el('span',{style:'text-align:end'},+r.amount?signed(+r.amount):null,+r.bal?el('div',{class:'mut'},el('span',{},'أثرها على الرصيد'),' ',signed(+r.bal)):null)))));
  if(m.ok&&!m.list.length)t.append(el('p',{class:'mut'},'لا توجد حركات بعد.'));
  if(!m.ok&&!m.err)t.append(el('p',{class:'mut'},'جارٍ التحميل…'));
  if(m.next)t.append(el('button',{class:'btn',onclick:()=>loadMoney(true)},'تحميل الأقدم'));
  S.sm??=key.slice(0,7);
  c.append(fr('txns',t),fr('stmt',el('div',{class:'card'},el('h2',{},'⬇️ كشف حساب شهري'),el('p',{class:'mut'},'ملف Excel فيه طلباتك وحركاتك ورصيدك أول الشهر وآخره.'),el('input',{type:'month','aria-label':'الشهر',value:S.sm,max:key.slice(0,7),onchange:e=>{if(e.target.value)S.sm=e.target.value}}),
    el('button',{class:'btn pri',onclick:async e=>{const b=e.currentTarget;b.disabled=true;await statement(S.sm);b.disabled=false}},'تحميل الكشف'))));
  return c;
}
async function statement(month){
  try{
    const[h,t]=await Promise.all([getHist(month+'-01',monthEnd(month)),call('myMoney',{month})]),due=o=>dueOf(o,h.F,h.C),O=h.O.sort((a,b)=>a.date<b.date?-1:1);
    if(!O.length&&!t.list.length)return toast('لا توجد بيانات في هذا الشهر');
    const d=r2(O.reduce((a,o)=>a+due(o),0)),p=r2(O.reduce((a,o)=>a+(+o.paid||0),0)),left=r2(O.reduce((a,o)=>a+Math.max(0,due(o)-(+o.paid||0)),0));
    saveXlsx([{name:'الخلاصة',w:[30,16],rows:[['كشف حساب شهري',month],['الموظف',S.staff.find(s=>s.id===S.auth.id)?.name||''],['عدد الطلبات',O.length],['قيمة الطلبات مع التوصيل',d],['المسدّد',p],['المتبقي',left],['الرصيد أول الشهر',t.open],['الرصيد آخر الشهر',t.close]]},
      {name:'الطلبات',w:[12,18,40,14,12,14],rows:[['التاريخ','المطعم','الأصناف','المبلغ','المسدّد','حالة الدفع'],...O.map(o=>[o.date,[...new Set(lns(o).map(l=>l.rn))].join('، '),lns(o).map(lineTxt).join('، '),due(o),+o.paid||0,PAY_NAME[payState(o,due(o))]])]},
      {name:'الحركات',w:[20,18,12,16,18,12],rows:[['الوقت','النوع','المبلغ','طريقة الدفع','المرجع','أثرها على الرصيد'],...t.list.map(r=>[r.ts,r.type,+r.amount||0,r.method||'',r.ref||'',+r.bal||0])]}],'lamma-'+month+'.xlsx');
  }catch(e){toast((e&&e.message)||'خطأ')}
}

// ---------- الإحصاءات (مجاميع يحسبها الخادم) ----------
async function loadStats(){
  const q=S.stat={month:S.month};
  try{q.d=await call('stats',{month:S.month})}catch(e){q.err=(e&&e.message)||'خطأ'}
  if(S.stat===q&&S.tab==='stats')render();
}
function rStats(){
  const c=el('div');
  c.append(el('label',{},'الشهر'),el('input',{type:'month',value:S.month,max:key.slice(0,7),onchange:e=>{if(e.target.value){S.month=e.target.value;S.stat=null;e.target.blur();render()}}}));
  if(!S.stat)loadStats();
  const d=S.stat.d;
  if(S.stat.err){c.append(el('div',{class:'banner bad',style:'margin-top:12px'},S.stat.err));return c}
  if(!d){c.append(el('p',{class:'mut'},'جارٍ التحميل…'));return c}
  if(!d.orders){c.append(el('p',{class:'mut'},'لا توجد طلبات في هذا الشهر.'));return c}
  const st=(v,l)=>el('div',{class:'stat'},el('b',{},v),l),max=(l,f)=>Math.max(...l.map(f),1);
  c.append(fr('nums',el('div',{class:'stats',style:'margin-top:12px'},st(d.days,'أيام فيها طلبات'),st(d.orders,'عدد الطلبات'),st(money(d.spend)||'—','قيمة الطلبات'),st(money(d.fees)||'—','رسوم التوصيل'))));
  const rm=max(d.rests,x=>x.v||x.q),tm=max(d.top,x=>x.q),mm=max(d.mine,x=>x.q);
  c.append(fr('rests',el('div',{class:'card'},el('h2',{},'🏪 المطاعم'),...d.rests.map(x=>barRow(x.name,(x.v?money(r2(x.v))+' · ':'')+x.days+' يوم · '+x.q+' صنف',(x.v||x.q)/rm*100)))),
    fr('top',el('div',{class:'card'},el('h2',{},'🔥 أكثر الأصناف طلباً'),...d.top.map(x=>barRow(x.name+' — '+x.rn,'× '+x.q+(x.v?' · '+money(r2(x.v)):''),x.q/tm*100)))));
  if(d.mine.length)c.append(fr('mine',el('div',{class:'card'},el('h2',{},'⭐ أصنافك الأكثر طلباً'),...d.mine.map(x=>barRow(x.name+' — '+x.rn,'× '+x.q,x.q/mm*100)))));
  return c;
}

// ---------- إعداداتي ----------
function rMe(){
  const c=el('div'),me=S.auth&&S.staff.find(s=>s.id===S.auth.id);
  if(me){
    const nm=el('input',{type:'text',maxlength:60,value:S.nmd??me.name,'aria-label':'الاسم بالعربية',oninput:e=>{S.nmd=e.target.value}});
    c.append(fr('acct',el('div',{class:'card'},el('h2',{},'👤 حسابي'),el('label',{style:'margin-top:0'},'اسم المستخدم'),el('div',{class:'ro',dir:'ltr','data-raw':''},S.meInfo?.user||'—'),el('div',{class:'mut'},'لتغيير اسم المستخدم راجع المسؤول.'),
      el('label',{},'الاسم بالعربية'),nm,el('button',{class:'btn',style:'margin-top:8px',onclick:async e=>{
        const b=e.currentTarget,v=nm.value.trim().replace(/\s+/g,' ');
        if(v===me.name)return toast('لم يتغيّر الاسم');
        if(v.length<2||!/[\u0621-\u064A]/.test(v))return toast('اكتب اسمك بالعربية');
        if(!confirm('تغيير اسمك إلى «'+v+'»؟ سيظهر الاسم الجديد في كل طلباتك، ويصل إشعار للمسؤول.'))return;
        b.disabled=true;
        try{await call('setName',{name:v});S.nmd=undefined;toast('تم تغيير الاسم ✓');await reload(true);render()}catch(x){b.disabled=false;fail(x)}
      }},'حفظ الاسم بالعربية'),el('label',{},'الاسم بالإنجليزية'),enRow(me.id))));
    S.pw??=['','','']; // في الذاكرة فقط، حتى لا يمسحها تحديث الصفحة أثناء الكتابة
    const f=(ph,i)=>el('input',{type:'password',inputmode:'numeric',maxlength:6,placeholder:ph,'aria-label':ph,value:S.pw[i],style:'margin-top:8px',oninput:e=>{S.pw[i]=e.target.value}}),o=f('كلمة السر الحالية',0),a=f('كلمة السر الجديدة (6 أرقام)',1),b=f('أعد كتابة كلمة السر الجديدة',2);
    o.autocomplete='current-password';a.autocomplete=b.autocomplete='new-password';
    c.append(fr('pw',el('div',{class:'card'},el('h2',{},'🔑 تغيير كلمة السر'),o,a,b,el('button',{class:'btn pri',onclick:async e=>{
      const btn=e.currentTarget,old=nd(o.value.trim()),v=nd(a.value.trim());
      if(!old)return toast('اكتب كلمة السر الحالية');
      if(!/^\d{6}$/.test(v))return toast('كلمة السر الجديدة 6 أرقام');
      if(v!==nd(b.value.trim()))return toast('كلمتا السر غير متطابقتين');
      btn.disabled=true;
      try{await call('changePin',{id:S.auth.id,oldPin:old,newPin:v});S.pw=null;await enter(S.auth.id,v,S.auth.of);toast('تم تغيير كلمة السر ✓')}catch(x){btn.disabled=false;toast((x&&x.message)||'خطأ')}
    }},'تغيير كلمة السر'),el('div',{class:'mut',style:'margin-top:8px'},'ستحتاج إلى الدخول من جديد على أجهزتك الأخرى.'))));
    const nc=notifCard(),on=OS&&OS.User.PushSubscription.optedIn;
    c.append(fr('notif',nc||el('div',{class:'card'},el('h2',{},'🔔 الإشعارات'),el('p',{class:'mut'},TEST?'الإشعارات لا تعمل في النسخة المحلية.':on?'✅ الإشعارات مفعّلة على هذا الجهاز.':askLater?'الإشعارات غير مفعّلة.':'⏳ جارٍ تجهيز الإشعارات…'),askLater&&!on?el('button',{class:'btn',onclick:()=>{askLater=false;render()}},'تفعيل الإشعارات'):null,on?el('button',{class:'btn',style:'margin-top:8px',onclick:e=>testPush(e.currentTarget)},'إرسال إشعار تجريبي'):null)));
  }
  const en=document.documentElement.lang==='en',inst=$('#inst');
  c.append(fr('app',el('div',{class:'card'},el('h2',{},'⚙️ التطبيق'),
    el('div',{class:'line'},el('span',{},'اللغة'),el('button',{class:'btn sm','data-raw':'',style:'width:auto;margin:0',onclick:()=>$('#lang').click()},en?'العربية':'English')),
    el('div',{class:'line'},el('span',{},'المظهر'),el('div',{class:'row',style:'gap:6px;justify-content:flex-end'},...[['light','فاتح'],['auto','تلقائي'],['dark','داكن']].map(([k,n])=>el('button',{class:'chip'+(THEME.get()===k?' on':''),'aria-pressed':String(THEME.get()===k),onclick:()=>{THEME.set(k);render()}},n)))),
    el('div',{class:'mut',style:'margin-bottom:10px'},'التلقائي يتبع إعداد الهاتف. يُحفظ على هذا الجهاز.'),
    inst&&!inst.hidden?el('div',{class:'line'},el('span',{},'التطبيق على الجهاز'),inst.disabled?el('span',{class:'mut'},'✅ التطبيق مثبّت'):el('button',{class:'btn sm',style:'width:auto;margin:0',onclick:()=>inst.click()},'📲 تنزيل التطبيق')):null)));
  if(S.code)c.append(fr('_',el('button',{class:'btn',style:'width:100%;margin-bottom:12px',onclick:leaveAdmin},S.auth?'إنهاء دخول الطوارئ':'🚪 تسجيل الخروج')));
  if(S.auth)c.append(fr('_',el('button',{class:'btn danger',style:'width:100%',onclick:logout},'🚪 تسجيل الخروج')));
  return c;
}

// ---------- الإدارة ----------
const rPay=()=>el('div',{},fr('claims',claimsCard()),fr('bal',balCard()),fr('txn',txnCard()),fr('wallet',walletCard()));
const rMRest=()=>el('div',{},fr('list',el('h2',{},'المطاعم والأصناف')),fr('list',el('p',{class:'mut'},'اكتب كل صنف في سطر بهذا الشكل: اسم الصنف | السعر')),...[...S.rest].sort((a,b)=>a.name.localeCompare(b.name,'ar')).map(r=>fr('list',rc(r))),fr('new',rc(null)),fr('sug',sugAdmin()));
// المسؤولون والمفوضون: مالك التطبيق يعيّن المسؤول الرئيسي، والمسؤول الرئيسي يعيّن المفوضين وصلاحياتهم
function rAdmins(){
  const by=id=>S.staff.find(s=>s.id===id),own=by(S.owner),mn=by(S.mainId),D=S.staff.filter(s=>s.admin&&s.id!==S.owner&&s.id!==S.mainId).sort((a,b)=>a.name.localeCompare(b.name,'ar')),
    rest=S.staff.filter(s=>!s.admin).sort((a,b)=>a.name.localeCompare(b.name,'ar')),c=el('div'),opt=s=>el('option',{value:s.id},s.name);
  const run=async(b,a,p,msg,after)=>{b.disabled=true;try{await call(a,p);after?.();await reload(true);toast(msg);render()}catch(e){b.disabled=false;fail(e)}};
  const far=!own&&!!S.office&&S.office.id!=='1',top=el('div',{class:'card'},own||far?el('div',{class:'adrow'},el('b',{},own?own.name:'أنت'),el('span',{class:'mut'},mn?'مالك التطبيق':'مالك التطبيق، والمسؤول الرئيسي لهذا المكتب')):null,mn?el('div',{class:'adrow'},el('b',{},mn.name),el('span',{class:'mut'},'المسؤول الرئيسي لهذا المكتب')):null);
  if(isOwner()&&(own||far)){
    const sel=el('select',{'aria-label':'المسؤول الرئيسي الجديد'},el('option',{value:''},'— اختر —'),...(mn?[el('option',{value:own?own.id:'me'},'تعيين نفسي')]:[]),...S.staff.filter(s=>s.id!==S.owner&&s.id!==S.mainId).sort((a,b)=>a.name.localeCompare(b.name,'ar')).map(opt));
    top.append(el('details',{class:'adchg'},el('summary',{},'تغيير المسؤول الرئيسي'),sel,mn?el('p',{class:'mut'},'يبقى المسؤول السابق مفوَّضاً بكل الصلاحيات، ويمكنك تعديلها بعد ذلك.'):null,
      el('button',{class:'btn pri',onclick:e=>{if(!sel.value)return toast('اختر الموظف');if(confirm('تغيير المسؤول الرئيسي لهذا المكتب؟'))run(e.currentTarget,'setMain',{id:sel.value==='me'?'':sel.value},'تم التغيير ✓',()=>{S.adP=null})}},'حفظ')));
  }
  c.append(top);
  let P=S.adP;if(P&&(!by(P.id)||P.id===S.owner||P.id===S.mainId))P=S.adP=null;
  if(!P&&D.length)P=S.adP={id:D[0].id};
  const box=el('div',{class:'card'},el('h2',{},'المفوضون'));
  if(D.length)box.append(el('div',{class:'adtabs'},...D.map(s=>el('button',{class:'chip'+(P?.id===s.id?' on':''),'aria-pressed':String(P?.id===s.id),onclick:()=>{S.adP={id:s.id};render()}},el('b',{},s.name),el('span',{class:'mut'},(s.perms||PERMS).length+' / '+PERMS.length)))));
  else if(!P)box.append(el('p',{class:'mut'},'لا يوجد مفوضون بعد. يدير المسؤول الرئيسي كل شيء.'));
  if(P){
    const s=by(P.id),was=s.admin?s.perms||PERMS.map(x=>x[0]):[],L=P.list??=[...was],dirty=!s.admin||PERMS.some(([k])=>L.includes(k)!==was.includes(k));
    box.append(el('h3',{class:'adh'},el('span',{},s.admin?'صلاحيات':'تفويض'),' ',el('span',{},s.name)),...PERMS.map(([k,n,d])=>{const on=L.includes(k);
      return el('button',{class:'swrow',role:'switch','aria-checked':String(on),id:'sw-'+k,onclick:()=>{P.list=on?L.filter(x=>x!==k):[...L,k];render();document.getElementById('sw-'+k)?.focus({preventScroll:true})}},el('span',{},el('b',{},n),el('span',{class:'mut'},d)),el('i',{class:'swt','aria-hidden':'true'}))}));
    if(!s.hasPin)box.append(el('div',{class:'banner bad'},'ليس لهذا الموظف كلمة سر. عيّنها من «الأشخاص» ليتمكن من الدخول.'));
    box.append(el('button',{class:'btn pri',disabled:!dirty,onclick:e=>L.length?run(e.currentTarget,'setAdmin',{id:s.id,on:true,perms:L},'حُفظت الصلاحيات ✓',()=>{S.adP={id:s.id}}):toast('اختر صلاحية واحدة على الأقل')},'حفظ الصلاحيات'),
      s.admin?el('button',{class:'btn danger',onclick:e=>confirm('إلغاء تفويض هذا الموظف؟ يعود موظفاً عادياً.')&&run(e.currentTarget,'setAdmin',{id:s.id,on:false},'أُلغي التفويض ✓',()=>{S.adP=null})},'إلغاء التفويض'):el('button',{class:'btn',onclick:()=>{S.adP=null;render()}},'إلغاء'));
  }
  c.append(box);
  if(rest.length&&(!P||by(P.id).admin))c.append(el('div',{class:'card'},el('h2',{},'إضافة مفوض'),el('select',{'aria-label':'اختر الموظف',onchange:e=>{if(e.target.value){S.adP={id:e.target.value};render()}}},el('option',{value:''},'— اختر الموظف —'),...rest.map(opt))));
  c.append(el('p',{class:'mut'},'المسؤول الرئيسي يعيّن المفوضين وصلاحياتهم. ومالك التطبيق وحده يعيّن المسؤول الرئيسي.'));
  return c;
}
const rPeople=()=>el('div',{},fr('req',reqCard()),fr('staff',el('div',{id:'staff'},rStaff())),boss()?fr('visits',visitsCard()):null);
function alertsCard(){
  const D=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],g=S.cfg;
  return el('div',{class:'card'},el('h2',{},'🔔 التنبيهات التلقائية'),
    el('label',{style:'margin-top:0'},'تذكير أسبوعي بالدفع'),el('select',{onchange:e=>saveCfg({dueDay:e.target.value,...(e.target.value&&!g.dueAt?{dueAt:'10:00'}:{})})},el('option',{value:''},'معطّل'),...D.map((n,i)=>el('option',{value:String(i),selected:g.dueDay===String(i)},'كل يوم '+n))),
    g.dueDay?el('div',{style:'margin-top:8px'},timePick(g.dueAt||'10:00',v=>saveCfg(v?{dueAt:v}:{dueDay:'',dueAt:''}))):null,
    el('div',{class:'mut',style:'margin-top:6px'},'يصل فقط لمن عليه مستحقات لم يبلّغ بسدادها. بتوقيت دمشق.'),
    el('label',{},'تنبيه المسؤولين إذا كانت الطلبات أقل من'),el('input',{type:'number',min:0,max:500,step:1,inputmode:'numeric',placeholder:'معطّل',value:g.lowMin||'',onchange:e=>saveCfg({lowMin:nd(e.target.value)})}),
    el('div',{class:'mut',style:'margin-top:6px'},'يصل قبل الإغلاق التلقائي بنحو 20 دقيقة. اتركه فارغاً لتعطيله.'));
}
function rSystem(){
  const c=el('div');
  const first=(S.office?.id||'1')==='1'; // الملكية وكلمة سر الإدارة من المكتب الأول فقط
  if(S.code&&!S.owner&&first)c.append(fr('owner',ownerCard()));
  c.append(fr('cur',el('div',{class:'card'},el('h2',{},'العملة'),el('label',{style:'margin-top:0'},'رمز العملة (اختياري)'),el('input',{type:'text',maxlength:8,placeholder:'₺',value:S.cfg.cur||'',onchange:e=>saveCfg({cur:e.target.value.trim()})}),el('div',{class:'mut',style:'margin-top:6px'},'يظهر بجانب كل المبالغ في التطبيق.'))),
    fr('sched',scheduleCard())||'',fr('alerts',alertsCard()),fr('qs',section('qs','😄 أسئلة اليوم',false,()=>[rQs()])));
  if(isOwner()&&first){if(S.owner)c.append(fr('owner',ownerCard()));c.append(fr('code',codeCard()))}
  if(boss())c.append(fr('alog',auditLogCard()));
  return c;
}
