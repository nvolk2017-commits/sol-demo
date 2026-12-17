'use strict';
/* SÕL · демо-стенд кабинета тренера по макету. Данные демонстрационные, хранятся в браузере. Деньги не списываются. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const N=n=>Math.round(n).toLocaleString('ru-RU'),R=n=>N(n)+' руб.';
const vib=(ms=8)=>{try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const sv=(p,w=1.6)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const ic={
 bell:sv('<path d="M6 9a6 6 0 1 1 12 0c0 6.5 2.5 8 2.5 8h-17S6 15.5 6 9"/><path d="M10.2 20.5a2 2 0 0 0 3.6 0"/>'),
 qr:sv('<rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1.6"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1.6"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1.6"/><path d="M14 14h2.5v2.5M20.5 14v.01M17 20.5h3.5V17M14 18.5v2"/>'),
 chev:sv('<path d="m6 9 6 6 6-6"/>',1.8),left:sv('<path d="m15 5-7 7 7 7"/>',1.8),right:sv('<path d="m9 5 7 7-7 7"/>',1.8),
 arrow:sv('<path d="M4 12h16M14 6l6 6-6 6"/>'),x:sv('<path d="M6 6l12 12M18 6 6 18"/>',1.8),
 home:sv('<path d="M3.5 10.2 12 3.5l8.5 6.7V19a1.5 1.5 0 0 1-1.5 1.5h-4.2v-6.2H9.2v6.2H5A1.5 1.5 0 0 1 3.5 19z"/>'),
 cal:sv('<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 9.8h17M8 3v3.6M16 3v3.6"/><circle cx="8.2" cy="13.6" r=".4" fill="currentColor"/><circle cx="12" cy="13.6" r=".4" fill="currentColor"/><circle cx="15.8" cy="13.6" r=".4" fill="currentColor"/><circle cx="8.2" cy="17" r=".4" fill="currentColor"/><circle cx="12" cy="17" r=".4" fill="currentColor"/>'),
 plus:sv('<path d="M12 4.5v15M4.5 12h15"/>',1.8),
 chat:sv('<path d="M12 3.8c4.8 0 8.6 3.4 8.6 7.6S16.8 19 12 19c-1 0-2-.1-2.9-.4L4.6 20.4l1.3-3.7C4.3 15.3 3.4 13.5 3.4 11.4c0-4.2 3.8-7.6 8.6-7.6Z"/><path d="M8 11.8c1.3-1.5 2.6-1.5 4 0s2.7 1.5 4 0"/>'),
 user:sv('<circle cx="12" cy="8" r="4.2"/><path d="M4 20.5c1.3-3.8 4.3-5.6 8-5.6s6.7 1.8 8 5.6"/>'),
 check:sv('<path d="m5 12.5 4.5 4.5L19 7.5"/>',2),clock:sv('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',1.7),
 send:sv('<path d="M12 19V5M6 11l6-6 6 6"/>',2),card:sv('<rect x="3" y="5.5" width="18" height="13" rx="3"/><path d="M3 10h18M7 15h4"/>'),
 door:sv('<path d="M5 20.5V4.5A1 1 0 0 1 6 3.5h9a1 1 0 0 1 1 1v16M3 20.5h18M16 6.5h2.5a1 1 0 0 1 1 1v13"/>'),
 hour:sv('<path d="M6.5 3.5h11M6.5 20.5h11M7.5 3.5c0 5 4.5 5.5 4.5 8.5s-4.5 3.5-4.5 8.5M16.5 3.5c0 5-4.5 5.5-4.5 8.5s4.5 3.5 4.5 8.5"/>'),
 reset:sv('<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5"/>'),
};
const flake=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round"><path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M12 2l-2 2M12 2l2 2M12 22l-2-2M12 22l2-2M3.3 7l2.7-.7M3.3 7l.7 2.7M20.7 17l-2.7.7M20.7 17l-.7-2.7M3.3 17l.7-2.7M3.3 17l2.7.7M20.7 7l-.7 2.7M20.7 7l-2.7-.7"/></svg>`;

/* ---------- залы и прайс (из приложения SÕL) ---------- */
const ROOMS={MAT_1:{n:'MAT 1',img:'mat1',max:3,grp:'MAT',mat:1,p30:500},MAT_2:{n:'MAT 2',img:'mat2',max:5,grp:'MAT',mat:1,p30:500},
 REFORMER_1:{n:'REFORMER 1',img:'reformer1',max:1,grp:'REFORMER_1',p30:850},SPLIT_REFORMER:{n:'SPLIT REFORMER',img:'split_reformer',max:2,grp:'SPLIT_REFORMER',p30:1100}};
const RK=['MAT_1','MAT_2','REFORMER_1','SPLIT_REFORMER'],CAR=['REFORMER_1','SPLIT_REFORMER','MAT_2','MAT_1'];
const price=(c,dur,cl)=>{const r=ROOMS[c];return (r.mat?r.p30+100*(cl-1):r.p30)*dur/30};
const clw=n=>n==1?'клиент':n<5?'клиента':'клиентов';
const capt=c=>{const r=ROOMS[c];return '1 тренер + '+(r.max==1?'1 клиент':'1–'+r.max+' '+clw(r.max))};
const GRP={MAT:{n:'MAT',cls:'dark',base:1,rooms:['MAT_1','MAT_2'],p:[[4,3900],[8,7500],[10,9000],[12,10700],[15,13300]]},
 REFORMER_1:{n:'REFORMER 1',cls:'light',base:1,rooms:['REFORMER_1'],p:[[4,6600],[8,12800],[10,15300],[12,18200],[15,22600]]},
 SPLIT_REFORMER:{n:'SPLIT REFORMER',cls:'burg',base:2,rooms:['SPLIT_REFORMER'],p:[[4,8500],[8,16500],[10,19800],[12,23500],[15,29300]]}};
const hw=h=>h%10==1&&h%100!=11?'час':[2,3,4].includes(h%10)&&![12,13,14].includes(h%100)?'часа':'часов';
const DUR=[30,60,90,120],durT=m=>m<60?m+' мин':m%60?Math.floor(m/60)+' ч '+m%60+' мин':m/60+' ч',durS=m=>m<60?m+' мин.':m%60?Math.floor(m/60)+' ч. '+m%60+' мин.':m/60+' ч.';

/* ---------- время ---------- */
const MON=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const MONN=['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];
const WD=['вс','пн','вт','ср','чт','пт','сб'],WDF=['воскресенье','понедельник','вторник','среда','четверг','пятница','суббота'];
const today=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const dk=k=>{const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d)};
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const hm=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
const hours=d=>{const w=d.getDay();return w==0||w==6?[9*60,21*60]:[10*60,22*60]};
const nowMin=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()};
const dayW=k=>{const df=Math.round((dk(k)-today())/864e5);return df==0?'Сегодня':df==1?'Завтра':WDF[dk(k).getDay()][0].toUpperCase()+WDF[dk(k).getDay()].slice(1)};
const dLong=k=>dk(k).getDate()+' '+MON[dk(k).getMonth()],dYear=k=>dLong(k)+' '+dk(k).getFullYear()+' г.';
const at=b=>{const d=dk(b.d);d.setMinutes(b.s);return d};

/* ---------- состояние ---------- */
const SK='sol-demo-v2';let S;
function seed(){const t=today(),k=n=>key(addD(t,n));
 let s0=Math.ceil((nowMin()+90)/60)*60,d0=0;const [o,c]=hours(t);if(s0<o)s0=o+4*60;if(s0+60>c){d0=1;s0=hours(addD(t,1))[0]+4*60}
 const id=()=>[8,4,4,4,12].map(n=>Array.from({length:n},()=>'0123456789abcdef'[Math.random()*16|0]).join('')).join('-');
 const B=(room,d,s,dur,cl,pay,st='ok',paid=0,via='')=>({id:id(),room,d,s,dur,cl,pay,st,paid,via,clients:[],hist:[{t:Date.now()-864e5*3,x:'Бронь создана'}]});
 return {v:2,name:'Алина',dep:0,cb:0,rays:1240,notif:true,seen:[],
  subs:[{id:'s1',g:'MAT',h:10,left:240,until:k(38),st:'active'}],
  bk:[B('SPLIT_REFORMER',k(d0),s0,60,1,'unpaid'),B('MAT_1',k(2),19*60,60,1,'paid','ok',0,'sub'),B('REFORMER_1',k(4),12*60,60,1,'unpaid'),
   B('MAT_1','2026-11-09',18*60,60,1,'paid','ok',1000),B('REFORMER_1','2026-10-16',10*60,60,1,'paid','ok',1700),B('MAT_2','2026-10-09',21*60,60,1,'paid','ok',1000)],
  wl:[],chat:[{me:0,t:Date.now()-36e5*20,x:'Алина, добрый день! Если есть вопросы по аренде — пишите сюда.'}]};
}
function load(){try{S=JSON.parse(localStorage.getItem(SK))}catch(e){}if(!S||S.v!==2)S=seed()}
const save=()=>{try{localStorage.setItem(SK,JSON.stringify(S))}catch(e){}};load();

function busy(c,k){const d=dk(k),[o,cl]=hours(d),set=new Set(),ri=RK.indexOf(c);
 for(let m=o;m<cl;m+=30){const h=m/60,wk=d.getDay()%6!=0;const p=wk?(h>=18&&h<21?.7:h>=12&&h<14?.42:h<12?.2:.3):(h>=10&&h<15?.55:.28);
  const r=Math.abs(Math.sin((d.getDate()*31+d.getMonth()*7+ri*13)*9.7+m*.37)*1e4)%1;if(r<p)set.add(m)}return set}
const upcoming=()=>S.bk.filter(b=>b.st=='ok'&&at(b).getTime()+b.dur*6e4>Date.now()).sort((a,b)=>at(a)-at(b));
const past=()=>S.bk.filter(b=>b.st=='ok'&&at(b).getTime()+b.dur*6e4<=Date.now()).sort((a,b)=>at(b)-at(a));
function isFree(c,k,s,dur,skip){const [o,cl]=hours(dk(k));if(s<o||s+dur>cl)return false;if(k==key(today())&&s<nowMin()+15)return false;
 const b=busy(c,k);for(let m=s;m<s+dur;m+=30)if(b.has(m))return false;return !S.bk.some(x=>x.id!==skip&&x.st=='ok'&&x.room==c&&x.d==k&&x.s<s+dur&&s<x.s+x.dur)}
const freeStarts=(c,k,dur,skip)=>{const [o,cl]=hours(dk(k)),out=[];for(let m=o;m+dur<=cl;m+=30)if(isFree(c,k,m,dur,skip))out.push(m);return out};
const activeSub=g=>S.subs.find(s=>s.g==g&&s.st=='active'&&s.left>0);
const subCover=b=>price(b.room,b.dur,Math.min(b.cl,GRP[ROOMS[b.room].grp].base));
const remain=b=>Math.max(0,price(b.room,b.dur,b.cl)-b.paid-(b.via=='sub'?subCover(b):0));
const payTxt=b=>b.st=='cancel'?['st-mute',ic.x,'Отменено']:remain(b)==0?['st-ok',ic.check,'Оплачено']:b.pay=='studio'?['st-wait',ic.clock,'Оплата в студии']:['st-wait',ic.clock,'Ожидает оплаты'];

/* ---------- навигация: страницы, шторки, жесты ---------- */
const app=$('#app'),view=$('#view'),nav=$('#nav');let stack=[],tab='home',ignorePop=0;const sheets=[];
const flakes=`<div class="flakes" aria-hidden="true"><i style="left:58%;top:-14px;width:64px">${flake}</i><i style="left:30%;top:58px;width:34px">${flake}</i><i style="right:-18px;top:96px;width:58px">${flake}</i><i style="left:86%;top:-4px;width:22px;opacity:.5">${flake}</i><b style="left:44%;top:20px">✦</b><b style="left:76%;top:120px">✦</b></div>`;
const head=(title,back)=>flakes+`<header class="hdr"><img class="logo" src="img/sol-logo.svg" alt="SÕL" width="94" height="48"><button class="addr" data-act="studio">Пятницкая, 46 <i>${ic.chev}</i></button><button class="ib" data-act="notifs" aria-label="Уведомления">${ic.bell}</button><button class="ib" data-act="qr" aria-label="QR">${ic.qr}</button></header>`+(title?`<div class="ttl">${back?`<button class="back" data-act="back" aria-label="Назад">${ic.left}</button>`:''}<h1>${title}</h1></div>`:'');
const PAGES={};
function mk(name,p){const el=document.createElement('section');el.className='page';el.dataset.name=name;el._p=p||{};return el}
function paint(el){el.innerHTML=PAGES[el.dataset.name](el._p,stack.indexOf(el)>0);const f=PAGES[el.dataset.name].after;f&&f(el,el._p);$$('.seg',el).forEach(segInd)}
function rerender(){const top=stack[stack.length-1];if(top){const y=top.scrollTop;paint(top);top.scrollTop=y}sheets.forEach(s=>s._r&&s._r())}
const DT=420,EASE='cubic-bezier(.2,.8,.2,1)';
function go(name,p){vib();const el=mk(name,p),prev=stack[stack.length-1];stack.push(el);view.appendChild(el);paint(el);history.pushState({d:stack.length},'');
 el.animate([{transform:'translateX(100%)'},{transform:'none'}],{duration:DT,easing:EASE});
 if(prev){prev.classList.add('under');prev.animate([{transform:'none',filter:'brightness(1)'},{transform:'translateX(-28%)',filter:'brightness(.93)'}],{duration:DT,easing:EASE,fill:'forwards'})}setNav()}
function back(fromPop){if(stack.length<2)return;if(!fromPop){ignorePop++;history.back()}vib();const el=stack.pop(),prev=stack[stack.length-1];prev.classList.remove('under');
 prev.getAnimations().forEach(a=>a.cancel());prev.animate([{transform:'translateX(-28%)',filter:'brightness(.93)'},{transform:'none',filter:'brightness(1)'}],{duration:DT*.85,easing:EASE});
 el.animate([{transform:el.style.transform||'none'},{transform:'translateX(100%)'}],{duration:DT*.85,easing:EASE,fill:'forwards'}).onfinish=()=>el.remove();rerender();setNav()}
function switchTab(t,p){if(t===tab&&stack.length==1&&!p){stack[0].scrollTo({top:0,behavior:'smooth'});return}vib();tab=t;const old=[...stack];const el=mk(t,p);stack=[el];view.appendChild(el);paint(el);
 el.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:320,easing:EASE});old.forEach(o=>o.animate([{opacity:1},{opacity:0}],{duration:200,fill:'forwards'}).onfinish=()=>o.remove());setNav();nav.classList.remove('mini')}
function setNav(){$$('.nav a').forEach(a=>{const on=a.dataset.tab==tab;a.classList.toggle('on',on);a.classList.toggle('active',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});setNavHl();$('.composer')&&$('.composer').remove();if(stack[stack.length-1]?.dataset.name=='chat')composer()}
function setNavHl(){const on=$('.nav a.on'),hl=$('.nav .hl');if(!hl)return;if(on){hl.style.opacity=1;hl.style.width=on.offsetWidth+'px';hl.style.transform=`translateX(${on.offsetLeft}px)`}else hl.style.opacity=0}
function segInd(seg){const on=$('button.on',seg),ind=$('.ind',seg);if(on&&ind){ind.style.width=on.offsetWidth+'px';ind.style.transform=`translateX(${on.offsetLeft}px)`}}
const veil=$('#veil');
function sheet(render,opt={}){vib();const el=document.createElement('div');el.className='sheet float';
 el._r=()=>{const sc=$('.sc',el),y=sc?sc.scrollTop:0;el.innerHTML='<div class="grab"><i></i></div><div class="sc">'+render(el)+'</div>';$('.sc',el).scrollTop=y;opt.after&&opt.after(el)};
 el._r();app.appendChild(el);sheets.push(el);veil.classList.add('on');veil.style.zIndex=29+sheets.length*2;el.style.zIndex=30+sheets.length*2;history.pushState({s:1},'');
 el.animate([{transform:'translateY(110%)'},{transform:'none'}],{duration:500,easing:'cubic-bezier(.16,1,.3,1)',fill:'forwards'});drag(el);return el}
function close(fromPop){const el=sheets.pop();if(!el)return;if(!fromPop){ignorePop++;history.back()}const cur=getComputedStyle(el).transform;el.getAnimations().forEach(a=>a.cancel());
 el.animate([{transform:cur=='none'?'none':cur},{transform:'translateY(115%)'}],{duration:320,easing:'cubic-bezier(.4,0,.8,.6)',fill:'forwards'}).onfinish=()=>el.remove();
 if(!sheets.length)veil.classList.remove('on');else veil.style.zIndex=29+sheets.length*2}
const closeAll=()=>{while(sheets.length)close()};
function drag(el){let y0=null,t0=0,dy=0,on=false;
 el.addEventListener('pointerdown',e=>{const sc=$('.sc',el);if(e.target.closest('input'))return;if(!e.target.closest('.grab')&&sc&&sc.scrollTop>0)return;y0=e.clientY;t0=performance.now();dy=0;on=false},{passive:true});
 el.addEventListener('pointermove',e=>{if(y0==null)return;dy=e.clientY-y0;if(!on&&dy>8){on=true;el.getAnimations().forEach(a=>{a.commitStyles?.();a.cancel()})}if(on){el.style.transform=`translateY(${Math.max(0,dy)}px)`;veil.style.opacity=Math.max(0,1-dy/420)}},{passive:true});
 const end=()=>{if(y0==null)return;const v=dy/(performance.now()-t0);y0=null;veil.style.opacity='';if(!on)return;if(dy>130||v>.55)close();else el.animate([{transform:`translateY(${dy}px)`},{transform:'none'}],{duration:380,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'}).onfinish=()=>{el.style.transform=''}};
 el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end)}
veil.addEventListener('click',()=>close());
window.addEventListener('popstate',()=>{if(ignorePop){ignorePop--;return}if($('#sv').classList.contains('on'))return closeStory();if(sheets.length)close(true);else if(stack.length>1)back(true)});
(function(){let x0=null,el,prev,dx=0,t0=0;
 view.addEventListener('touchstart',e=>{const t=e.touches[0];if(stack.length<2||t.clientX-app.getBoundingClientRect().left>26)return;x0=t.clientX;dx=0;t0=performance.now();el=stack[stack.length-1];prev=stack[stack.length-2];prev.getAnimations().forEach(a=>a.cancel());prev.style.transform='translateX(-28%)'},{passive:true});
 view.addEventListener('touchmove',e=>{if(x0==null)return;dx=Math.max(0,e.touches[0].clientX-x0);const k=dx/app.offsetWidth;el.style.transform=`translateX(${dx}px)`;prev.style.transform=`translateX(${-28*(1-k)}%)`},{passive:true});
 view.addEventListener('touchend',()=>{if(x0==null)return;const v=dx/(performance.now()-t0);x0=null;if(dx>app.offsetWidth*.33||v>.6){prev.style.transform='';back()}else{el.animate([{transform:`translateX(${dx}px)`},{transform:'none'}],{duration:260,easing:EASE}).onfinish=()=>{el.style.transform=''};prev.style.transform='';prev.animate([{transform:'translateX(-20%)'},{transform:'translateX(-28%)'}],{duration:260,fill:'forwards'})}})})();
let lastY=0;document.addEventListener('scroll',e=>{const p=e.target;if(!p.classList||!p.classList.contains('page'))return;const y=p.scrollTop;if(Math.abs(y-lastY)<6)return;lastY=y},true);
nav.addEventListener('transitionend',setNavHl);
app.addEventListener('pointerdown',e=>{const b=e.target.closest('button,.pressable,a');if(b){b.classList.add('pressed');const up=()=>{b.classList.remove('pressed');removeEventListener('pointerup',up);removeEventListener('pointercancel',up)};addEventListener('pointerup',up);addEventListener('pointercancel',up)}},{passive:true});
let toastT;function toast(t){const el=$('#toast');el.innerHTML=ic.check+'<span>'+t+'</span>';el.classList.add('on');vib(14);clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('on'),2600)}

/* ---------- ГЛАВНАЯ (по макету) ---------- */
const STORIES=[{t:'Диски',img:'s-disc',ph:'mat2',h:'Новые диски для баланса',p:'В залах MAT появились балансировочные диски — берите на занятие, после возвращайте на полку.'},
 {t:'Для двоих',img:'s-two',ph:'st-trainer',h:'SPLIT REFORMER для двоих',p:'Два реформера в одном зале — для парных тренировок. От 1 100 руб. за 30 минут, один или два клиента.'},
 {t:'Утро в SÕL',img:'s-morning',ph:'st-flowers',h:'Утро в SÕL',p:'Студия открывается в 10:00 по будням и в 9:00 по выходным. Утренние часы — самые свободные.'},
 {t:'Студия',img:'s-studio',ph:'st-chair',h:'Пространство для тренеров',p:'Тренер не работает на SÕL. Тренер работает на себя в SÕL — со своими клиентами, подходом и графиком.'},
 {t:'Реформер',img:'reformer1',ph:'reformer1',h:'REFORMER 1',p:'Индивидуальный зал с реформером: 1 тренер и 1 клиент. От 850 руб. за 30 минут.'}];
const swoosh=`<svg class="swoosh" viewBox="0 0 200 160" fill="none" aria-hidden="true"><path d="M10 40C60 -5 95 70 135 55S185 15 205 40" stroke="url(#sw1)" stroke-width="7" stroke-linecap="round"/><path d="M40 170C70 115 140 100 210 120" stroke="url(#sw1)" stroke-width="9" stroke-linecap="round"/><defs><linearGradient id="sw1" x1="0" x2="1"><stop offset="0" stop-color="#c9c7c4" stop-opacity="0"/><stop offset=".5" stop-color="#bdbab6"/><stop offset="1" stop-color="#d8d6d3" stop-opacity=".3"/></linearGradient></defs></svg>`;
function ring(k){const r=27,c=2*Math.PI*r;return `<svg class="ring" viewBox="0 0 66 66"><circle cx="33" cy="33" r="${r}" stroke="rgba(255,255,255,.18)"/><circle cx="33" cy="33" r="${r}" stroke="#fff" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-k)}" transform="rotate(-90 33 33)"/></svg>`}
PAGES.home=()=>{const b=upcoming()[0],sub=S.subs.find(s=>s.st=='active'),h=new Date().getHours();
 return head('')+`<div class="sh" style="margin-top:6px"><h3>Новости студии</h3><button data-act="story" data-i="0">Все ${ic.arrow}</button></div>
 <div class="stories">${STORIES.map((s,i)=>`<button class="st ${S.seen.includes(i)?'seen':''}" data-act="story" data-i="${i}"><i><b style="background-image:url(img/${s.img}.webp)"></b></i>${s.t}</button>`).join('')}</div>
 <section class="hello"><h1>${h<5?'Доброй ночи':h<12?'Доброе утро':h<18?'Добрый день':'Добрый вечер'},<br>${esc(S.name)}</h1><img class="mlean" src="img/m-lean.webp" alt="SÕLUMI" width="190" height="160"></section>
 ${b?`<article class="card next pressable" data-act="bk" data-id="${b.id}">${swoosh}<div class="kick">Ближайшая аренда</div><h2>${ROOMS[b.room].n}</h2><div class="when">${dayW(b.d)} · ${hm(b.s)}–${hm(b.s+b.dur)}</div><i class="go">${ic.arrow}</i></article>`
  :`<article class="card next pressable" data-act="new">${swoosh}<div class="kick">Ближайшая аренда</div><h2>Аренд пока нет</h2><div class="when">Записаться — кнопка «+»</div><i class="go">${ic.arrow}</i></article>`}
 ${sub?`<article class="card dark rays subc pressable" data-act="go" data-p="subs"><div style="position:relative;z-index:1"><div class="kick">Абонемент</div><h3>${GRP[sub.g].n}</h3><p>Осталось ${N(sub.left/60)} из ${sub.h} ${hw(sub.h)}</p></div>${ring(sub.left/(sub.h*60))}</article>`
  :`<article class="card dark rays subc"><div style="position:relative;z-index:1"><div class="kick">Абонемент</div><p style="margin:12px 0 16px;font-size:17px;line-height:1.35">Действующих<br>абонементов пока нет</p><button class="btn sm glassbtn" data-act="go" data-p="subs">Подробнее ${ic.arrow}</button></div></article>`}
 <section class="sec"><div class="sh"><h3>Залы студии</h3><button data-act="go" data-p="rooms">Подробнее ${ic.arrow}</button></div>
 <div class="car">${CAR.map(c=>`<button class="carc pressable" data-act="go" data-p="room" data-r="${c}"><img src="img/${ROOMS[c].img}.webp" alt="" loading="lazy"><span>${ROOMS[c].n}</span></button>`).join('')}</div></section>
 <article class="card rays-card pressable" data-act="rays"><div><h3>Собирай лучи —<br>получай подарки</h3><p>${N(S.rays)} лучей · В каталог ${ic.arrow}</p></div><img src="img/gift.webp" alt="" width="120" height="126"></article>`};

/* ---------- КАЛЕНДАРЬ ---------- */
let CM={y:today().getFullYear(),m:today().getMonth(),sel:key(today())};
const bkCard=b=>{const [c,i,t]=payTxt(b);return `<button class="card bkcard pressable" data-act="bk" data-id="${b.id}"><div class="m"><h4>${ROOMS[b.room].n}</h4><p>${dYear(b.d)}<br>${hm(b.s)}–${hm(b.s+b.dur)}</p><div class="st2 ${c}">${i}${t}</div></div><img src="img/${ROOMS[b.room].img}.webp" alt="" loading="lazy"></button>`};
PAGES.cal=()=>{const first=new Date(CM.y,CM.m,1),off=(first.getDay()+6)%7,dim=new Date(CM.y,CM.m+1,0).getDate(),tk=key(today());
 const has={};S.bk.filter(b=>b.st=='ok').forEach(b=>{has[b.d]=(has[b.d]||0)+1});
 let cells='';for(let i=0;i<off;i++)cells+='<span></span>';
 for(let d=1;d<=dim;d++){const k=key(new Date(CM.y,CM.m,d));cells+=`<button class="cd ${k==CM.sel?'on':''} ${k==tk?'today':''} ${k<tk?'past':''}" data-act="cday" data-k="${k}">${d}${has[k]?`<i>${'<b></b>'.repeat(Math.min(3,has[k]))}</i>`:''}</button>`}
 const L=S.bk.filter(b=>b.d==CM.sel&&b.st=='ok').sort((a,b)=>a.s-b.s),fut=CM.sel>=tk;
 return head('Календарь',false)+`<div class="card mcal"><div class="mh"><button class="mbtn" data-act="mon" data-v="-1" aria-label="Предыдущий месяц">${ic.left}</button><b>${MONN[CM.m]} ${CM.y}</b><button class="mbtn" data-act="mon" data-v="1" aria-label="Следующий месяц">${ic.right}</button></div>
 <div class="wd">${['пн','вт','ср','чт','пт','сб','вс'].map(w=>`<span>${w}</span>`).join('')}</div><div class="grid">${cells}</div></div>
 <h2 class="dayh">${dLong(CM.sel)}<span>${WDF[dk(CM.sel).getDay()]}</span></h2>
 <div class="fade-in">${L.map(bkCard).join('')||`<div class="card note" style="text-align:center;padding:30px 20px;color:var(--ink2)">${fut?'В этот день аренд нет.':'В этот день аренд не было.'}</div>`}
 ${fut?`<button class="btn w pri" style="margin-top:6px" data-act="new" data-k="${CM.sel}">Записаться на ${dLong(CM.sel)}</button>`:''}</div>`};

/* ---------- НОВАЯ ЗАПИСЬ (кнопка «+») ---------- */
let NB={room:'SPLIT_REFORMER',k:key(today()),dur:60,cl:1,s:null,edit:null};
PAGES.newb=(p)=>{if(p.init){Object.assign(NB,{s:null,edit:null},p.init);p.init=null}const r=ROOMS[NB.room];NB.cl=Math.min(NB.cl,r.max);
 const fs=freeStarts(NB.room,NB.k,NB.dur,NB.edit);if(NB.s!=null&&!fs.includes(NB.s))NB.s=null;const [o,c]=hours(dk(NB.k)),all=[];for(let m=o;m+NB.dur<=c;m+=30)all.push(m);
 const days=[];for(let i=0;i<21;i++)days.push(addD(today(),i));const e=NB.edit&&S.bk.find(x=>x.id==NB.edit);
 return head(e?'Изменить запись':'Новая запись',true)+`<div class="lbl2">Зал</div><div class="rpick">${RK.map(x=>`<button class="rp ${x==NB.room?'on':''}" data-act="nroom" data-r="${x}"><img src="img/${ROOMS[x].img}.webp" alt=""><span>${ROOMS[x].n}</span></button>`).join('')}</div>
 <div class="lbl2">Дата</div><div class="days">${days.map(d=>{const k=key(d);return `<button class="day ${k==NB.k?'on':''}" data-act="nday" data-k="${k}"><small>${WD[d.getDay()]}</small><b>${d.getDate()}</b><small>${MON[d.getMonth()].slice(0,3)}</small></button>`}).join('')}</div>
 <div class="lbl2">Длительность</div><div class="chips">${DUR.map(d=>`<button class="chip ${d==NB.dur?'on':''}" data-act="ndur" data-d="${d}">${durT(d)}</button>`).join('')}</div>
 ${r.max>1?`<div class="card kv" style="margin-bottom:6px"><div><span>Клиентов</span><div class="stp"><button data-act="ncl" data-v="-1" ${NB.cl<=1?'disabled':''}>−</button><b>${NB.cl}</b><button data-act="ncl" data-v="1" ${NB.cl>=r.max?'disabled':''}>+</button></div></div></div>`:''}
 <div class="lbl2">Время <span>${hm(o)}–${hm(c)}</span></div><div class="slots">${all.map(m=>`<button class="slot ${fs.includes(m)?'':'dis'} ${m===NB.s?'on':''}" data-act="nslot" data-m="${m}">${hm(m)}</button>`).join('')}</div>
 ${fs.length?'':`<p class="demo" style="margin-top:14px">Свободного времени нет. <button class="linkb" data-act="wladd">Встать в лист ожидания</button></p>`}
 <ul class="bul"><li>Бесплатная отмена — не позднее чем за 1 ч до начала, позже удерживается 20% стоимости.</li><li>Окончание аренды не позже закрытия студии.</li></ul>
 <button class="btn w pri" data-act="nbook" ${NB.s==null?'disabled':''}>${NB.s==null?'Выберите время':e?'Перенести на '+hm(NB.s):'Забронировать · '+R(price(NB.room,NB.dur,NB.cl))}</button>`};
PAGES.newb.after=el=>{$$('.days,.rpick,.chips',el).forEach(s=>{const on=$('.on',s);on&&s.scrollTo({left:on.offsetLeft-60})})};
function doBook(){const {room,k,s,dur,cl,edit}=NB;
 if(edit){const b=S.bk.find(x=>x.id==edit),was=`${ROOMS[b.room].n}, ${dLong(b.d)} ${hm(b.s)}`;Object.assign(b,{room,d:k,s,dur,cl});b.hist.push({t:Date.now(),x:'Изменено, было: '+was});save();NB.edit=null;back();setTimeout(()=>{toast('Запись изменена');bkSheet(b.id)},380);return}
 const b={id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),room,d:k,s,dur,cl,pay:'unpaid',st:'ok',paid:0,via:'',clients:[],hist:[{t:Date.now(),x:'Бронь создана'}]};S.bk.push(b);save();
 back();setTimeout(()=>{toast('Забронировано: '+ROOMS[room].n+', '+dayW(k).toLowerCase()+' '+hm(s));bkSheet(b.id)},380)}

/* ---------- «Ваша аренда» ---------- */
function bkSheet(id){sheet(()=>{const b=S.bk.find(x=>x.id==id);if(!b)return '';const r=ROOMS[b.room],tot=price(b.room,b.dur,b.cl),rem=remain(b),[c,,t]=payTxt(b),fut=at(b)>Date.now(),canc=b.st=='cancel';
 return `<div class="sht"><h3>Ваша аренда</h3><button class="x r" data-act="close">${ic.x}</button></div>
 <div class="card light rays bkhead"><div class="kick">${r.n}</div><div style="margin-top:10px;font-size:16px;position:relative;z-index:1">${dYear(b.d)}</div><div class="t">${hm(b.s)}–${hm(b.s+b.dur)}</div><div style="display:flex;gap:8px;position:relative;z-index:1"><span class="pill" style="background:#fff">${canc?'Отменено':'Подтверждено'}</span>${canc?'':`<span class="pill ${c=='st-ok'?'ok':'acc'}" style="background:#fff">${t}</span>`}</div></div>
 <div class="card note">Время бронирования включает 5 минут на техническую проверку зала администратором. Пожалуйста, освобождайте зал за 5 минут до окончания бронирования.</div><div class="gap"></div>
 <div class="card kv"><div><span>Тренер</span><b>${esc(S.name)}</b></div><div><span>Длительность</span><b>${durS(b.dur)}</b></div><div><span>Клиентов</span><b>${b.cl}</b></div><div><span>Стоимость аренды</span><b>${R(tot)}</b></div>
  ${b.via=='sub'?`<div><span>Списано с абонемента</span><b>${durS(b.dur)}</b></div>`:''}<div><span>Получено с учетом возвратов</span><b>${R(b.paid)}</b></div>${canc?'':`<div class="big"><span>Осталось оплатить</span><b>${R(rem)}</b></div>`}</div><div class="gap"></div>
 ${canc?'':`<div class="card pad"><div style="font-size:16px">Клиенты на занятии · ${b.clients.length} из ${b.cl}</div><button class="btn sm acc" style="margin-top:14px" data-act="clients" data-id="${b.id}">${b.clients.length?'Изменить':'Указать клиентов'}</button><p style="color:var(--ink2);margin:12px 0 0;font-size:14.5px">${b.clients.length?b.clients.map(esc).join(', '):'Клиенты не указаны.'}</p></div>`}
 ${canc||!fut?'':`<div class="acts2"><button class="btn" data-act="move" data-id="${b.id}">Изменить</button><button class="btn acc" data-act="cancel" data-id="${b.id}">Отменить</button>${rem>0?`<button class="btn pri" data-act="pay" data-id="${b.id}">Оплатить ${R(rem)}</button>`:''}<button class="btn" data-act="write" data-id="${b.id}">Написать студии</button></div>`}
 <details class="hist"><summary>История изменений ${ic.chev}</summary><ul style="padding-left:18px">${b.hist.map(h=>`<li>${new Date(h.t).toLocaleString('ru-RU',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})} — ${esc(h.x)}</li>`).join('')}</ul></details>
 <div class="num">Номер ${b.id}</div>`})}
function cancelSheet(id){const b=S.bk.find(x=>x.id==id),late=(at(b)-Date.now())/6e4<60,pen=late?Math.round(price(b.room,b.dur,b.cl)*.2):0;
 sheet(()=>`<div class="sht"><h3>Отменить аренду?</h3><button class="x" data-act="close">${ic.x}</button></div><p class="sub2">${ROOMS[b.room].n} · ${dLong(b.d)}, ${hm(b.s)}–${hm(b.s+b.dur)}</p>
 <div class="card kv">${late?`<div><span>До начала меньше 1 ч</span><b>удержание 20%</b></div><div class="big"><span>Удержим</span><b>${R(pen)}</b></div>`:`<div><span>Отмена</span><b>бесплатно</b></div>`}${b.via=='sub'?`<div><span>Вернём на абонемент</span><b>${durS(b.dur)}</b></div>`:''}${b.paid?`<div><span>Вернём на депозит</span><b>${R(Math.max(0,b.paid-pen))}</b></div>`:''}</div>
 <div class="gap"></div><button class="btn w pri" data-act="docancel" data-id="${id}" data-pen="${pen}">Отменить аренду</button><button class="link" data-act="close">Не отменять</button>`)}
function clientsSheet(id){const b=S.bk.find(x=>x.id==id);sheet(()=>`<div class="sht"><h3>Клиенты</h3><button class="x" data-act="close">${ic.x}</button></div>
 ${Array.from({length:b.cl},(_,i)=>`<input class="inp" data-cli placeholder="Клиент ${i+1}" value="${esc(b.clients[i]||'')}" autocomplete="off">`).join('')}<div class="gap"></div><button class="btn w pri" data-act="saveclients" data-id="${id}">Сохранить</button>`)}

/* ---------- оплата (по макету «Оплата абонемента») ---------- */
function payBooking(id){const b=S.bk.find(x=>x.id==id),sub=b.via?null:activeSub(ROOMS[b.room].grp);
 paySheet({title:'Оплата аренды',cls:'light',kick:ROOMS[b.room].n+' · '+durT(b.dur),amount:remain(b),sub:sub&&sub.left>=b.dur?{s:sub,cover:subCover(b)}:null,onDone:r=>{
  if(r.subUsed){r.subUsed.s.left-=b.dur;b.via='sub'}b.paid+=r.dep+r.cb+r.online;S.dep-=r.dep;S.cb-=r.cb;b.pay=remain(b)==0?'paid':r.cash?'studio':'unpaid';b.hist.push({t:Date.now(),x:'Оплата: '+r.line});save();rerender();toast(remain(b)==0?'Оплачено':'Оплата в студии')}})}
function paySheet(o){const sel={sub:false,dep:false,cb:false,online:false,cash:false};let wait=false;
 const calc=()=>{let left=o.amount;const r={dep:0,cb:0,online:0,cash:0,parts:[]};
  if(sel.sub&&o.sub){const v=Math.min(o.sub.cover,left);left-=v;r.parts.push('Абонемент · '+R(v));r.subUsed=o.sub}
  if(sel.cb){r.cb=Math.min(S.cb,left);left-=r.cb;r.cb&&r.parts.push('Кэшбэк · '+R(r.cb))}if(sel.dep){r.dep=Math.min(S.dep,left);left-=r.dep;r.dep&&r.parts.push('Депозит · '+R(r.dep))}
  if(sel.online&&left>0){r.online=left;r.parts.push('Онлайн · '+R(left));left=0}if(sel.cash&&left>0){r.cash=left;r.parts.push('Наличными · '+R(left));left=0}
  r.left=left;r.line=left>0?`Осталось оплатить ${R(left)} — выберите онлайн или наличными.`:r.parts.join(' + ');return r};
 const opt=(k,t,s,dis)=>`<button class="card opt ${sel[k]?'on':''} ${dis?'dis':''}" data-o="${k}"><span class="cb">${ic.check}</span><div><b>${t}</b><span>${s}</span></div></button>`;
 sheet(()=>{const c=calc();return `<div class="sht"><h3>${o.title}</h3><button class="x" data-act="close">${ic.x}</button></div>
 <div class="card ${o.cls} rays" style="padding:22px 24px;margin-bottom:18px"><div class="kick" style="${o.cls=='light'?'color:var(--ink)':''}">${o.kick}</div><div style="font-size:38px;font-weight:500;margin-top:10px;position:relative;z-index:1">${R(o.amount)}</div></div>
 <p style="margin:0 2px 16px;font-size:15.5px;line-height:1.55">Можно выбрать несколько способов. Кэшбэк и депозит спишутся первыми, остаток — онлайн или наличными.</p>
 ${o.sub?opt('sub','Абонемент '+GRP[o.sub.s.g].n,'Осталось · '+N(o.sub.s.left/60)+' ч',false):''}${opt('online','Онлайн','Карта, СБП, SberPay',false)}${opt('dep','Депозит','Остаток · '+R(S.dep),S.dep<=0)}${opt('cb','Кэшбэк','Накоплено · '+R(S.cb),S.cb<=0)}${opt('cash','Наличными','Оплата администратору в студии',false)}
 <div class="card sum"><div class="l">${c.line}</div><div class="tot"><span>К оплате</span><b>${R(c.online+c.cash)}</b></div></div>
 <button class="btn w pri" data-p="go" ${c.left>0?'disabled':''}>${wait?'<i class="spin"></i>':'Оформить'}</button>${o.hrs?`<button class="link" data-act="chhours" data-g="${o.hrs}">Изменить количество часов</button>`:''}<div class="demo">Деморежим · Деньги не списываются</div>`},
 {after:el=>{$$('[data-o]',el).forEach(b=>b.onclick=()=>{vib();const k=b.dataset.o;sel[k]=!sel[k];if(k=='online'&&sel.online)sel.cash=false;if(k=='cash'&&sel.cash)sel.online=false;el._r()});
  const g=$('[data-p=go]',el);g&&(g.onclick=()=>{const c=calc();wait=true;el._r();setTimeout(()=>{close();o.onDone(c)},c.online?1100:450)})}})}

/* ---------- ЗАЛЫ И ЦЕНЫ ---------- */
PAGES.rooms=(p,back)=>head('Залы и цены',back)+`<div class="card note" style="margin-bottom:12px;overflow:hidden">${swoosh}<p style="margin:0 0 10px;position:relative;max-width:80%">Время бронирования включает 5 минут на техническую проверку зала администратором.</p><p style="margin:0;position:relative;max-width:80%">Пожалуйста, освобождайте зал за 5 минут до окончания бронирования.</p></div>
 <p style="color:var(--ink2);font-size:14px;margin:0 4px 18px">Окончание аренды не позже закрытия студии.</p>
 ${RK.map(c=>`<button class="card roomc pressable" data-act="go" data-p="room" data-r="${c}"><img src="img/${ROOMS[c].img}.webp" alt="" loading="lazy"><div class="cap"><div><b>${ROOMS[c].n}</b><span>от ${N(ROOMS[c].p30)} руб. · 30 мин.</span></div><i>${ic.right}</i></div></button>`).join('')}`;
PAGES.room=p=>{const c=p.r,r=ROOMS[c];p.dur=p.dur||30;p.cl=p.cl||1;const cols=Array.from({length:r.max},(_,i)=>i+1),dense=cols.length>3,same=!r.mat;
 const gt=dense?`80px repeat(${cols.length},1fr)`:`104px repeat(${cols.length},1fr)`;
 return head('',false)+`<div class="hero"><img src="img/${r.img}.webp" alt="" id="heroImg"><button class="back" data-act="back" aria-label="Назад">${ic.left}</button></div><h1 class="rname">${r.n}</h1><p class="rsub">${capt(c)}</p>
 <div class="card ptab ${dense?'dense':''}"><div class="th"><b>Стоимость аренды, руб.</b><span>${dense?'Число клиентов':'Выберите тариф'}</span></div>
 <div class="prow h" style="grid-template-columns:${gt}"><span>Время</span>${cols.map(n=>`<div class="cell ${n==p.cl?'on':''}">${dense?n:n+' '+clw(n)}</div>`).join('')}</div>
 ${DUR.map(d=>`<div class="prow ${d==p.dur?'on':''}" style="grid-template-columns:${gt}"><span>${durT(d)}</span>${cols.map(n=>`<button class="cell ${d==p.dur&&n==p.cl?'on':''}" data-act="cell" data-d="${d}" data-n="${n}">${N(price(c,d,same?1:n))}</button>`).join('')}</div>`).join('')}</div>
 <ul class="bul"><li>После аренды 0 минут на подготовку зала.</li><li>Бесплатная отмена — не позднее чем за 1 ч до начала, позже удерживается 20% стоимости.</li><li>Оплата в студии, депозитом, кэшбэком или абонементом.</li></ul>
 <button class="btn w pri" data-act="roombook">Забронировать · ${R(price(c,p.dur,same?1:p.cl))}</button>`};
PAGES.room.after=el=>{const img=$('#heroImg',el);try{window.LiquidGlass&&LiquidGlass.glass($('.hero .back',el),{type:'clear',source:img})}catch(e){}el.addEventListener('scroll',()=>{img.style.transform=`translateY(${el.scrollTop*.3}px)`},{passive:true})};

/* ---------- МОИ БРОНИРОВАНИЯ ---------- */
PAGES.bookings=(p,back)=>{p.t=p.t||'up';const L=p.t=='up'?upcoming():p.t=='past'?past():S.bk.filter(b=>b.st=='cancel').sort((a,b)=>at(b)-at(a));
 return head('Мои бронирования',back)+`<button class="card wlbtn pressable" data-act="go" data-p="waitlist"><span class="hg">${ic.hour}</span>Лист ожидания</button>
 <div class="card seg"><i class="ind"></i>${[['up','Предстоящие'],['past','Прошедшие'],['cancel','Отмененные']].map(([k,t])=>`<button class="${p.t==k?'on':''}" data-act="btab" data-t="${k}">${t}</button>`).join('')}</div>
 <div class="fade-in">${L.map(bkCard).join('')||`<div class="card note" style="text-align:center;padding:40px 20px;color:var(--ink2);font-size:16px">${p.t=='up'?'Предстоящих бронирований пока нет.':p.t=='past'?'Прошедших бронирований пока нет.':'Отмененных бронирований пока нет.'}</div>`}</div>`};
PAGES.waitlist=(p,back)=>head('Лист ожидания',back)+`<div class="card note" style="margin-bottom:16px;color:var(--ink2)">Когда нужное время освободится, придёт уведомление.</div>
 ${S.wl.map(w=>`<div class="card bkcard"><div class="m"><h4>${ROOMS[w.room].n}</h4><p>${dYear(w.d)}<br>${durT(w.dur)}</p><div class="st2 st-wait">${ic.clock}Ждём</div><button class="btn sm" style="margin-top:12px" data-act="wldel" data-id="${w.id}">Убрать</button></div><img src="img/${ROOMS[w.room].img}.webp" alt=""></div>`).join('')||'<div class="card note" style="text-align:center;color:var(--ink2);padding:36px 20px">Лист ожидания пуст.</div>'}`;

/* ---------- АБОНЕМЕНТЫ ---------- */
const NOTE='<div class="card note" style="margin-bottom:16px">Стоимость абонемента рассчитана на занятия с 1 клиентом. Каждый дополнительный клиент оплачивается отдельно по действующему прайсу SÕL.</div>';
const subCard=g=>`<div class="card ${GRP[g].cls} rays subbig"><div class="kick" style="${GRP[g].cls=='light'?'color:var(--ink)':''}">Абонемент</div><h3>${GRP[g].n}</h3><button class="sel" data-act="hours" data-g="${g}">Выбрать ${GRP[g].n} ${ic.right}</button></div>`;
const COND=`<div class="card pad cond"><h4>Условия использования абонемента</h4><b>Списание времени</b><p>Время аренды списывается в соответствии с длительностью бронирования. Последние 5 минут включены в аренду и предусмотрены для освобождения зала и технической проверки.</p><b>Срок действия — 60 дней</b><p>С момента первого посещения.</p><b>Заморозка — 7 дней</b><p>С продлением срока действия абонемента на период заморозки.</p></div>`;
PAGES.subs=(p,back)=>{const act=S.subs.filter(s=>s.st!='done');if(!act.length)return head('Абонементы',back)+`<div class="card empty-sub"><img src="img/icon.webp" alt="">У вас пока нет абонемента</div><h2 class="h2">Купить абонемент</h2>${subCard('MAT')}${NOTE}${subCard('REFORMER_1')}${subCard('SPLIT_REFORMER')}${COND}`;
 const s=act[0],cl=GRP[s.g].cls;return head('Абонементы',back)+`<div class="card ${cl} rays subbig"><div class="kick" style="${cl=='light'?'color:var(--ink)':''}">Абонемент</div><h3>${GRP[s.g].n}</h3><div class="prog"><span>Осталось ${N(s.left/60)} из ${s.h} ${hw(s.h)}</span><div class="b" style="${cl=='light'?'background:rgba(0,0,0,.1)':''}"><i style="width:${s.left/(s.h*60)*100}%;${cl=='light'?'background:var(--acc)':''}"></i></div></div></div>${NOTE}
 ${s.st=='pending'?`<p style="margin:0 4px 16px;line-height:1.6;font-size:16px">Ожидает оплаты в студии · ${R(s.price)}<br>Пользоваться можно после оплаты.</p><div class="row2"><button class="btn acc" data-act="subcancel" data-id="${s.id}">Отменить заявку</button><button class="btn" data-act="subhist" data-id="${s.id}">История</button></div>`
 :`<div class="row2"><button class="btn acc" data-act="subroom" data-g="${s.g}">Выбрать зал</button><button class="btn" data-act="subhist" data-id="${s.id}">История</button></div>`}<div class="gap"></div><button class="btn w pri" data-act="go" data-p="subsBuy">Купить абонемент</button>`};
PAGES.subsBuy=(p,back)=>head('Купить абонемент',back)+subCard('MAT')+NOTE+subCard('REFORMER_1')+subCard('SPLIT_REFORMER')+COND;
function hoursSheet(g){sheet(()=>`<div class="sht"><h3>Абонемент ${GRP[g].n}</h3><button class="x" data-act="close">${ic.x}</button></div><p style="margin:-4px 2px 16px;font-size:16px">Выберите количество часов.</p>${NOTE}
 <div class="hrs">${GRP[g].p.map(([h,pr])=>`<button class="card opt ${h==10?'pop':''}" data-act="buysub" data-g="${g}" data-h="${h}" data-p="${pr}"><div><b>${h} ${hw(h)}</b>${h==10?'<small>Самый популярный</small>':''}</div><b style="font-weight:500">${N(pr)} руб.</b></button>`).join('')}</div>`)}
function buySub(g,h,pr){close();setTimeout(()=>paySheet({title:'Оплата абонемента',cls:GRP[g].cls,kick:GRP[g].n+' · '+h+' '+hw(h),amount:pr,hrs:g,onDone:r=>{
 S.dep-=r.dep;S.cb-=r.cb;S.subs=S.subs.filter(s=>s.st=='active');S.subs.unshift({id:'s'+Date.now(),g,h,left:h*60,until:key(addD(today(),60)),price:pr,st:r.cash?'pending':'active'});if(!r.cash)S.subs=S.subs.slice(0,1);save();
 if(stack[stack.length-1].dataset.name=='subsBuy')back();setTimeout(()=>{rerender();toast(r.cash?'Заявка создана — оплатите в студии':'Абонемент оформлен')},150)}}),320)}

/* ---------- ПРОФИЛЬ ---------- */
PAGES.profile=()=>{const sub=S.subs.find(s=>s.st=='active'),n=upcoming().length;return head('Профиль',false)+`<div class="card prof"><div class="ava">${esc(S.name[0])}</div><div><b>${esc(S.name)}</b><span>Тренер · Пятницкая, 46</span></div><button class="mbtn" data-act="name" aria-label="Изменить имя" style="margin-left:auto">${ic.right}</button></div>
 <div class="card dark rays balc"><div class="kick">Баланс</div><div class="bal2"><div><span>Депозит</span><b>${R(S.dep)}</b></div><div><span>Кэшбэк</span><b>${R(S.cb)}</b></div></div></div>
 <div class="card menu">${[['bookings',ic.cal,'Мои бронирования',n?n+' впереди':''],['subs',ic.card,'Абонементы',sub?'осталось '+N(sub.left/60)+' ч':'нет'],['waitlist',ic.hour,'Лист ожидания',S.wl.length||''],['rooms',ic.door,'Залы и цены','']].map(([pg,i,t,e])=>`<button class="mi" data-act="go" data-p="${pg}">${i}${t}<em>${e}</em><i class="chev">${ic.right}</i></button>`).join('')}</div><div class="gap"></div>
 <div class="card menu"><button class="mi" data-act="tgl">${ic.bell}Уведомления<span class="tg ${S.notif?'on':''}"></span></button><button class="mi" data-act="tab" data-t="chat">${ic.chat}Написать студии<em></em><i class="chev">${ic.right}</i></button><button class="mi" data-act="reset">${ic.reset}Сбросить демо-данные</button></div>
 <p class="demo" style="margin-top:20px">Деморежим · данные хранятся только на этом устройстве</p>`};

/* ---------- ЧАТ ---------- */
PAGES.chat=()=>head('Чат со студией',false)+`<div class="chat" id="chatbox">${S.chat.map(m=>`<div class="msg ${m.me?'me':'them'}">${esc(m.x)}<small>${new Date(m.t).toLocaleString('ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</small></div>`).join('')}</div>`;
PAGES.chat.after=el=>{el.scrollTop=el.scrollHeight};
function composer(){const c=document.createElement('form');c.className='composer';c.innerHTML=`<input placeholder="Сообщение" enterkeyhint="send" aria-label="Сообщение"><button aria-label="Отправить">${ic.send}</button>`;app.appendChild(c);
 c.onsubmit=e=>{e.preventDefault();const i=$('input',c);if(i.value.trim()){sendMsg(i.value.trim());i.value=''}}}
function sendMsg(x){S.chat.push({me:1,t:Date.now(),x});save();const box=$('#chatbox');if(!box)return;box.insertAdjacentHTML('beforeend',`<div class="msg me">${esc(x)}<small>сейчас</small></div><div class="msg them" id="typing"><span class="typing"><i></i><i></i><i></i></span></div>`);const pg=box.closest('.page');pg.scrollTo({top:pg.scrollHeight,behavior:'smooth'});vib();
 setTimeout(()=>{const a='Спасибо! Администратор ответит в ближайшее время. (Деморежим — ответ автоматический.)';S.chat.push({me:0,t:Date.now(),x:a});save();const t=$('#typing');if(t){t.outerHTML=`<div class="msg them">${a}<small>сейчас</small></div>`;pg.scrollTo({top:pg.scrollHeight,behavior:'smooth'})}},1300)}

/* ---------- истории ---------- */
let svI=0,svT;
function openStory(i){svI=i;$('#sv').classList.add('on');$('#svBars').innerHTML=STORIES.map(()=>'<i><b></b></i>').join('');history.pushState({sv:1},'');showStory()}
function showStory(){const s=STORIES[svI];if(!S.seen.includes(svI)){S.seen.push(svI);save()}$('#svPh').style.backgroundImage=`url(img/${s.ph}.webp)`;$('#svK').textContent='Новости студии';$('#svH').textContent=s.h;$('#svP').textContent=s.p;
 [...$('#svBars').children].forEach((x,k)=>{const b=x.firstChild;b.getAnimations().forEach(a=>a.cancel());b.style.width=k<svI?'100%':'0'});
 svT=$('#svBars').children[svI].firstChild.animate([{width:'0%'},{width:'100%'}],{duration:5200,fill:'forwards'});svT.onfinish=nextStory}
function nextStory(){if(svI<STORIES.length-1){svI++;showStory()}else closeStory(false)}
function closeStory(fromPop=true){svT&&svT.cancel();$('#sv').classList.remove('on');if(fromPop===false){ignorePop++;history.back()}$$('.st').forEach(e=>e.classList.toggle('seen',S.seen.includes(+e.dataset.i)))}
$('#sv').addEventListener('click',e=>{if(e.target.closest('.cl'))return closeStory(false);const x=e.clientX-$('#sv').getBoundingClientRect().left;if(x<$('#sv').offsetWidth/3){if(svI>0){svI--;showStory()}}else nextStory()});
(()=>{let y0=null;$('#sv').addEventListener('pointerdown',e=>{y0=e.clientY;svT&&svT.pause()});$('#sv').addEventListener('pointerup',e=>{svT&&svT.playState=='paused'&&svT.play();if(y0!=null&&e.clientY-y0>90)closeStory(false);y0=null})})();

/* ---------- действия ---------- */
const newBooking=init=>{closeAll();go('newb',{init:init||{}})};
const A={
 back:()=>back(),close:()=>close(),go:d=>{closeAll();go(d.p,{r:d.r})},tab:d=>{closeAll();switchTab(d.t)},story:d=>openStory(+d.i),
 new:d=>newBooking(d.k?{k:d.k}:{}),
 bk:d=>bkSheet(d.id),pay:d=>payBooking(d.id),cancel:d=>cancelSheet(d.id),clients:d=>clientsSheet(d.id),
 docancel:d=>{const b=S.bk.find(x=>x.id==d.id),pen=+d.pen;b.st='cancel';if(b.via=='sub'){const s=S.subs.find(s=>s.g==ROOMS[b.room].grp&&s.st=='active');s&&(s.left+=b.dur)}
  const ref=Math.max(0,b.paid-pen);S.dep+=ref;b.paid=pen;b.hist.push({t:Date.now(),x:'Отменено'+(pen?', удержано '+R(pen):'')});save();closeAll();rerender();toast('Аренда отменена'+(ref?' · '+R(ref)+' на депозите':''))},
 saveclients:(d,el)=>{const b=S.bk.find(x=>x.id==d.id);b.clients=$$('[data-cli]',el.closest('.sheet')).map(i=>i.value.trim()).filter(Boolean);b.hist.push({t:Date.now(),x:'Указаны клиенты'});save();close();rerender();toast('Клиенты сохранены')},
 move:d=>{const b=S.bk.find(x=>x.id==d.id);newBooking({room:b.room,k:b.d,dur:b.dur,cl:b.cl,edit:b.id,s:b.s})},
 write:d=>{const b=S.bk.find(x=>x.id==d.id);closeAll();switchTab('chat');setTimeout(()=>{const i=$('.composer input');i&&(i.value=`По аренде ${ROOMS[b.room].n}, ${dLong(b.d)} ${hm(b.s)}: `)},350)},
 nroom:d=>{NB.room=d.r;rerender();vib()},nday:d=>{NB.k=d.k;rerender();vib()},ndur:d=>{NB.dur=+d.d;rerender();vib()},ncl:d=>{NB.cl+= +d.v;rerender();vib()},
 nslot:d=>{NB.s=+d.m;vib();rerender()},nbook:()=>doBook(),
 wladd:()=>{S.wl.push({id:'w'+Date.now(),room:NB.room,d:NB.k,dur:NB.dur});save();toast('Добавили в лист ожидания')},wldel:d=>{S.wl=S.wl.filter(w=>w.id!=d.id);save();rerender()},
 cday:d=>{CM.sel=d.k;vib();rerender()},mon:d=>{let m=CM.m+ +d.v,y=CM.y;if(m<0){m=11;y--}if(m>11){m=0;y++}CM.m=m;CM.y=y;vib();rerender()},
 btab:(d,el)=>{const pg=stack[stack.length-1];pg._p.t=d.t;const seg=el.closest('.seg');$$('button',seg).forEach(b=>b.classList.toggle('on',b==el));segInd(seg);vib();setTimeout(()=>{const y=pg.scrollTop;paint(pg);pg.scrollTop=y},180)},
 cell:d=>{const pg=stack[stack.length-1];pg._p.dur=+d.d;pg._p.cl=+d.n;vib();rerender()},
 roombook:()=>{const p=stack[stack.length-1]._p;newBooking({room:p.r,dur:p.dur,cl:p.cl})},
 hours:d=>hoursSheet(d.g),buysub:d=>buySub(d.g,+d.h,+d.p),chhours:d=>{close();setTimeout(()=>hoursSheet(d.g),320)},
 subcancel:d=>{S.subs=S.subs.filter(s=>s.id!=d.id);save();rerender();toast('Заявка отменена')},
 subhist:d=>{const s=S.subs.find(x=>x.id==d.id),used=S.bk.filter(b=>b.via=='sub'&&ROOMS[b.room].grp==s.g&&b.st=='ok');sheet(()=>`<div class="sht"><h3>История</h3><button class="x" data-act="close">${ic.x}</button></div><p class="sub2">Абонемент ${GRP[s.g].n} · ${s.h} ${hw(s.h)}</p><div class="card kv">${used.map(b=>`<div><span>${dLong(b.d)} · ${ROOMS[b.room].n}</span><b>−${durS(b.dur)}</b></div>`).join('')}<div><span>${s.st=='pending'?'Заявка':'Оформлен'}</span><b>${s.h} ${hw(s.h)}</b></div></div>`)},
 subroom:d=>{const rs=GRP[d.g].rooms;if(rs.length==1)return newBooking({room:rs[0]});sheet(()=>`<div class="sht"><h3>Выберите зал</h3><button class="x" data-act="close">${ic.x}</button></div>${rs.map(c=>`<button class="card bkcard pressable" data-act="subgo" data-r="${c}" style="align-items:center"><div class="m"><h4>${ROOMS[c].n}</h4><p style="font-size:14px">${capt(c)}</p></div><img src="img/${ROOMS[c].img}.webp" alt="" style="width:84px;height:84px"></button>`).join('')}`)},
 subgo:d=>newBooking({room:d.r}),
 notifs:()=>sheet(()=>`<div class="sht"><h3>Уведомления</h3><button class="x" data-act="close">${ic.x}</button></div><div class="card note" style="text-align:center;color:var(--ink2);padding:30px 20px">Новых уведомлений нет.</div>`),
 qr:()=>toast('Сканер QR — в деморежиме не подключён'),
 studio:()=>sheet(()=>`<div class="sht"><h3>Студия</h3><button class="x" data-act="close">${ic.x}</button></div><button class="card opt on"><span class="cb">${ic.check}</span><div><b>Пятницкая, 46</b><span>Будни 10:00–22:00 · выходные 9:00–21:00</span></div></button>`),
 rays:()=>toast('Каталог подарков — в деморежиме не подключён'),
 tgl:()=>{S.notif=!S.notif;save();rerender();vib()},
 name:()=>sheet(()=>`<div class="sht"><h3>Имя</h3><button class="x" data-act="close">${ic.x}</button></div><input class="inp" id="nm" value="${esc(S.name)}" maxlength="20" autocomplete="off"><div class="gap"></div><button class="btn w pri" data-act="savename">Сохранить</button>`),
 savename:()=>{const v=$('#nm').value.trim();if(v){S.name=v;save()}close();rerender()},
 reset:()=>{if(confirm('Вернуть демо-данные к началу?')){localStorage.removeItem(SK);load();closeAll();switchTab('home',{});toast('Демо-данные сброшены')}},
};
app.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(!t)return;e.preventDefault();const f=A[t.dataset.act];f&&f(t.dataset,t)});
nav.addEventListener('click',e=>{const a=e.target.closest('a');if(a){e.preventDefault();e.stopPropagation();closeAll();switchTab(a.dataset.tab)}});
$('#plus').addEventListener('click',e=>{e.stopPropagation();vib();newBooking()});

history.replaceState({d:1},'');
(function(){const el=mk('home');stack=[el];view.appendChild(el);paint(el);
 $$('.sh,.stories,.hello,.next,.subc,.sec,.rays-card',el).forEach((x,i)=>x.animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:600,delay:60+i*60,easing:EASE,fill:'backwards'}))})();
addEventListener('resize',()=>{setNavHl();$$('.seg').forEach(segInd)});
