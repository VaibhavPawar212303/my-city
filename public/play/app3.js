let SAVE={xp:0,c:{stars:{}},java:{stars:{}},lang:'c'};try{const j=localStorage.getItem('cl_save');if(j){const o=JSON.parse(j);if(o.stars){SAVE.c.stars=o.stars;SAVE.xp=o.xp||0}else{SAVE=Object.assign(SAVE,o);SAVE.c=SAVE.c||{stars:{}};SAVE.java=SAVE.java||{stars:{}}}}}catch(e){}
const STARS=()=>SAVE[LANG].stars;const FILE=()=>LANG==='c'?'hello.c':'Main.java';
const $=id=>document.getElementById(id);
const persist=()=>{try{localStorage.setItem('cl_save',JSON.stringify(SAVE))}catch(e){}};
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');
// ---------- sound ----------
let AC=null;function beep(f,d=.12,t='sine',v=.07,when=0){if(!sound)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=t;o.frequency.value=f;g.gain.value=v;o.connect(g);g.connect(AC.destination);const t0=AC.currentTime+when;o.start(t0);g.gain.exponentialRampToValueAtTime(.0001,t0+d);o.stop(t0+d)}catch(e){}}
const sfx={step:()=>beep(520,.08),ok:()=>[523,659,784,1046].forEach((f,i)=>beep(f,.18,'triangle',.08,i*.09)),bad:()=>{beep(140,.25,'sawtooth',.06);beep(110,.3,'sawtooth',.06,.12)},book:()=>{beep(330,.1);beep(440,.1,'sine',.07,.1)}};
$('snd').onclick=()=>{sound=!sound;$('snd').textContent='Sound: '+(sound?'on':'off');if(sound)sfx.step()};
// ---------- Bolt ----------
function bolt(mood){const eyes={idle:'<circle cx="32" cy="36" r="6" fill="#7be0b5"/><circle cx="54" cy="36" r="6" fill="#7be0b5"/>',happy:'<path d="M26 40q6-12 12 0M48 40q6-12 12 0" stroke="#7be0b5" stroke-width="4" fill="none" stroke-linecap="round"/>',sad:'<path d="M27 32l10 10M37 32l-10 10M49 32l10 10M59 32l-10 10" stroke="#ff8a78" stroke-width="4" stroke-linecap="round"/>',think:'<circle cx="32" cy="36" r="6" fill="#7be0b5"/><circle cx="54" cy="36" r="3" fill="#7be0b5"/>'}[mood];
 const mouth={idle:'<path d="M34 56q9 5 18 0" stroke="#7be0b5" stroke-width="3" fill="none" stroke-linecap="round"/>',happy:'<path d="M30 52q13 16 26 0z" fill="#7be0b5"/>',sad:'<path d="M34 60q9-6 18 0" stroke="#ff8a78" stroke-width="3" fill="none" stroke-linecap="round"/>',think:'<path d="M36 58h14" stroke="#7be0b5" stroke-width="3" stroke-linecap="round"/>'}[mood];
 $('boltsvg').innerHTML=`<line x1="43" y1="6" x2="43" y2="16" stroke="#23252b" stroke-width="3"/><circle cx="43" cy="6" r="5" fill="${mood==='sad'?'#ff8a78':'#e8624a'}"/><rect x="13" y="16" width="60" height="54" rx="16" fill="#23252b" stroke="#15161a" stroke-width="3"/><rect x="20" y="24" width="46" height="40" rx="10" fill="#15161a"/>${eyes}${mouth}<rect x="22" y="72" width="42" height="18" rx="6" fill="#e8624a" stroke="#15161a" stroke-width="3"/>`;
 $('bolt').className=mood==='happy'?'happy':mood==='sad'?'sad':''}
function say(html,mood='idle',cls=''){bolt(mood);const b=$('bubble');b.className=cls;b.style.animation='none';void b.offsetWidth;b.style.animation='';b.innerHTML=html}
function sayErr(e){say('<b>Line '+e.line+':</b> '+esc(e.msg),'sad','bad')}
function confetti(){const cols=['#e8624a','#f2b134','#2e9e6e','#4a7bd6','#b05bd6'];for(let i=0;i<70;i++){const d=document.createElement('div');d.className='conf';d.style.left=Math.random()*100+'vw';d.style.background=cols[i%5];d.style.animationDuration=(1.6+Math.random()*1.6)+'s';d.style.animationDelay=Math.random()*.4+'s';d.style.width=(6+Math.random()*7)+'px';document.body.appendChild(d);setTimeout(()=>d.remove(),4000)}}
// ---------- explanations ----------
const EXPL=s=>{const e=s.ev;
 if(s.err)return['Run stopped',`I hit a problem: ${s.err}.`,'Meaning: the code was valid but one step is impossible. Example: dividing by 0.',`Oops: ${s.err}`];
 if(e.type==='cond'){const tx=esc(e.text),mn='Meaning: if asks a yes/no question. YES runs its block, NO skips it. Example: if (age >= 18) runs its block only for adults.',ml='Meaning: a loop asks its question before every round. YES means go round again, NO means leave the loop. Example: while (i <= 5) asks "is i still 5 or less?" each time.';
  if(e.loop)return e.result?['Go round again?',`Question: <b>${tx}</b>. The answer is <b>YES</b>, so the block runs again.`,ml,`${tx}? YES, again!`]:['Leave the loop',`Question: <b>${tx}</b>. The answer is <b>NO</b>, so the loop is finished.`,ml,`${tx}? NO, I am done.`];
  return e.result?['Ask a question',`Bolt asks: <b>${tx}</b>. The answer is <b>YES</b>, so the block runs.`,mn,`${tx}? YES!`]:['Ask a question',`Bolt asks: <b>${tx}</b>. The answer is <b>NO</b>, so Bolt skips this block.`,mn,`${tx}? NO, skip.`]}
 if(e.type==='else')return['Take the else path','Every question above was NO, so Bolt takes the else path.','Meaning: else is the "otherwise" path. It runs only when every question above it was NO.','Otherwise path!'];
 if(e.type==='class')return['Make the class',`Java puts your whole program inside a class named <b>${e.name}</b>. The program starts at <b>main</b>.`,'Meaning: a class is a container for code. Example: public class Main { ... } holds everything.',`Class ${e.name} is ready. I start at main.`];
 if(e.type==='jprint'){const last=s.out.split('\n').filter(Boolean).slice(-1)[0]||'';return['Bolt prints',`The screen shows: <b>${esc(last)}</b>`,'Meaning: System.out.println prints text and moves to a new line. Example: System.out.println("Hi"); shows Hi.',esc(last)]}
 if(e.type==='include')return['Borrow the book',`The compiler pastes <b>${e.name}</b> into your file (${HDR[e.name].lines} lines).`,'Meaning: #include pastes another file here. Example: stdio.h teaches me how to call printf.',`Thanks! Now I know the printf tool.`];
 if(e.type==='decl')return['Make a variable',`A variable named <b>${e.name}</b> is made and <b>${s.env[e.name]}</b> is put inside.`,(e.vtype==='String'?'Meaning: String = a variable for text. Example: String name = "Ravi"; makes a variable name holding Ravi.':'Meaning: int = a variable for whole numbers. Example: int age = 25; makes a variable age holding 25.'),`New variable: <b>${e.name}</b> = ${s.env[e.name]}`];
 if(e.type==='set')return['Change the variable',`The variable <b>${e.name}</b> was ${s.old} and now holds <b>${s.env[e.name]}</b>.`,'Meaning: = means "put into the variable", not "is equal to". Example: age = age + 1; adds one.',`${e.name}: ${s.old} → ${s.env[e.name]}`];
 if(e.type==='print')return['Bolt shouts',`The screen shows: <b>${esc(s.out.split('\n').filter(Boolean).slice(-1)[0]||'')}</b>`,'Meaning: printf sends text to the screen; %d is a hole filled by a variable value.',`${esc(s.out.split('\n').filter(Boolean).slice(-1)[0]||'')}`];
 return['Finished','main returns '+(e.code??0)+', so I stop. 0 means everything went fine.','Meaning: return gives a result back to whoever started the program.','All done!']};
// ---------- isometric drawing ----------
const ox=190,oy=120,TW=46,TH=23,TZ=40;
const P=(x,y,z=0)=>[ox+(x-y)*TW,oy+(x+y)*TH-z*TZ];
const pts=a=>a.map(p=>p.join(',')).join(' ');
function cube(x,y,w,d,h,z0,fill,opt={}){
 const top=[P(x,y,z0+h),P(x+w,y,z0+h),P(x+w,y+d,z0+h),P(x,y+d,z0+h)],l=[P(x,y+d,z0+h),P(x+w,y+d,z0+h),P(x+w,y+d,z0),P(x,y+d,z0)],r=[P(x+w,y,z0+h),P(x+w,y+d,z0+h),P(x+w,y+d,z0),P(x+w,y,z0)];
 return `<g class="${opt.cls||''}"><polygon points="${pts(l)}" fill="${fill}" stroke="#15161a" stroke-width="2.5" stroke-linejoin="round"/><polygon points="${pts(r)}" fill="${opt.hatch?'url(#hatch)':fill}" stroke="#15161a" stroke-width="2.5" stroke-linejoin="round"/><polygon points="${pts(top)}" fill="${opt.top||'#fffdf8'}" stroke="#15161a" stroke-width="2.5" stroke-linejoin="round"/>`}
const cubeEnd='</g>';
function pill(x,y,t,o={}){const w=String(t).length*9.2+26;return `<g class="${o.cls||''}"><rect x="${x-w/2}" y="${y-16}" width="${w}" height="32" rx="9" fill="${o.bg||'#23252b'}" stroke="${o.st||'none'}" stroke-width="2"/><text x="${x}" y="${y+5.5}" text-anchor="middle" fill="${o.fg||'#fff'}" font-family="Inter,system-ui" font-weight="600" font-size="16">${esc(t)}</text></g>`}
function faceText(x,y,z,t,o={}){const a=P(x,y,z),fs=o.fs||14,nat=String(t).length*fs*0.62,tl=o.w?Math.min(nat,o.w*TW):nat;return `<text transform="translate(${a[0]},${a[1]}) skewY(26.565)" font-family="ui-monospace,Menlo,monospace" font-size="${fs}" font-weight="700" fill="${o.fill||'#fff'}" textLength="${tl}" lengthAdjust="spacingAndGlyphs">${esc(t)}</text>`}
// ---------- themed scene per level (what the code is about) ----------
const SCN={
 c:['sign','coins','cake','sign','cake','stack:x','stack:score','bars:a,b','sign','rect','swap','stack:x','bars:a,b','bars:a,b,c,total','stack:x','thermo','clock','crates','stack:x','digits','fork','fork','fork','fork','fork','fork','track','track:sum','track','track','track:sum','track'],
 java:['sign','coins','cake','sign','cake','sign','stack:score','sign','sign','rect','swap','stack:x','bars:a,b','bars:a,b,c,total','stack:x','thermo','clock','crates','stack:x','digits','fork','fork','fork','fork','fork','fork','track','track:sum','track','track','track:sum','track']};
const at=(px,py,inner)=>`<g transform="translate(${px-ox},${py-oy})">${inner}</g>`;
function base(x,y,w,d){return cube(x,y,w,d,0.07,-0.07,'#d9cdb4',{top:'#efe6d2'})+cubeEnd}
function blocks(x,y,n,col,top,fresh,w){n=Math.max(0,Math.min(12,n|0));w=w||0.55;let g='';for(let i=0;i<n;i++)g+=cube(x,y,w,w,0.2,i*0.2,col,{top,cls:fresh&&i===n-1?'drop':''})+cubeEnd;return g}
function tag(x,y,z,txt,o){const q=P(x,y,z);return pill(q[0],q[1]-22,txt,o||{})}
function scene(s){
 const lv=LEVELS[LV];if(!lv)return '';const key=(SCN[LANG]||SCN.c)[LV]||'';if(!key)return '';
 const E=s?s.env:{},has=k=>k in E,val=k=>has(k)?E[k]:0,ch=k=>!!s&&s.changed===k,out=s?s.out:'';
 const [kind,arg]=key.split(':');const G='#f2b134',GT='#ffd978';
 if(kind==='sign'){const last=out.split('\n').filter(Boolean).slice(-1)[0]||'...';
  return at(330,112,cube(-0.2,0,0.12,0.12,1.1,0,'#8a6a45')+cubeEnd+cube(1.9,0,0.12,0.12,1.1,0,'#8a6a45')+cubeEnd+cube(-0.35,0,2.5,0.14,0.75,0.8,'#23252b',{top:'#fffdf8',cls:s&&s.ev.type!=='return'&&out?'pop':''})+faceText(-0.25,0.14,1.15,last.slice(0,18),{fs:13,w:2.3,fill:out?'#7be0b5':'#6a6559'})+cubeEnd)}
 if(kind==='coins'){const n=val('coins');return at(345,150,base(-0.15,-0.15,0.85,0.85)+blocks(0,0,n,G,GT,ch('coins'),0.55).replace(/#f2b134/g,G)+tag(0.28,0.28,Math.min(12,n)*0.2,has('coins')?n+' coins':'coins',{bg:'#fff',fg:'#23252b',st:'#23252b'}))}
 if(kind==='cake'){const v=has('age')?val('age'):null;return at(345,150,base(-0.3,-0.3,1.5,1.5)+cube(0,0,1.2,1.2,0.45,0,'#e8d3b0',{top:'#fff1d6'})+cubeEnd+cube(0.2,0.2,0.8,0.8,0.4,0.45,'#e8624a',{top:'#fbe3dc',cls:ch('age')?'pop':''})+cubeEnd+cube(0.55,0.55,0.1,0.1,0.35,0.85,'#fff',{top:'#fff'})+cubeEnd+tag(0.6,0.6,1.55,v===null?'birthday':'age '+v,{bg:ch('age')?'#e8624a':'#fff',fg:ch('age')?'#fff':'#23252b',st:'#23252b'})+(function(){const q=P(0.6,0.6,1.3);return `<ellipse cx="${q[0]}" cy="${q[1]-2}" rx="4" ry="6" fill="#f2b134" stroke="#15161a" stroke-width="1.5"/>`})())}
 if(kind==='stack'){const n=val(arg);return at(345,150,base(-0.15,-0.15,0.85,0.85)+blocks(0,0,n,'#2b9d8f','#8fe0d4',ch(arg))+tag(0.28,0.28,Math.min(12,n)*0.2,has(arg)?arg+' = '+n:arg,{bg:ch(arg)?'#e8624a':'#fff',fg:ch(arg)?'#fff':'#23252b',st:'#23252b'}))}
 if(kind==='bars'){const names=arg.split(',');let g=base(-0.2,-0.2,names.length*0.9+0.3,0.9),pal=[['#e8624a','#fbe3dc'],['#4a7bd6','#cfe0fb'],['#2e9e6e','#c9efdc'],['#b05bd6','#ecd4f7']];
  names.forEach((n,i)=>{const v=val(n),big=n==='total';g+=blocks(i*0.9,0,big?Math.ceil(v/3):v,pal[i%4][0],pal[i%4][1],ch(n))+tag(i*0.9+0.28,0.28,Math.min(12,big?Math.ceil(v/3):v)*0.2+(i%2)*0.75,has(n)?n+' '+v:n,{bg:ch(n)?'#e8624a':'#fff',fg:ch(n)?'#fff':'#23252b',st:'#23252b'})});
  return at(325,125,g)}
 if(kind==='swap'){const a=val('a'),b=val('b');return at(320,125,base(-0.2,-0.2,2.1,0.9)+blocks(0,0,a,'#e8624a','#fbe3dc',ch('a'))+blocks(0.95,0,b,'#4a7bd6','#cfe0fb',ch('b'))+tag(0.28,0.28,Math.min(12,a)*0.2,has('a')?'a '+a:'a',{bg:'#e8624a',fg:'#fff'})+tag(1.23,0.28,Math.min(12,b)*0.2+0.75,has('b')?'b '+b:'b',{bg:'#4a7bd6',fg:'#fff'}))}
 if(kind==='rect'){const w=val('width'),h=val('height');const W=Math.max(0.4,w*0.38),D=Math.max(0.4,h*0.38);let g=cube(0,0,W,D,0.14,0,'#2b9d8f',{top:'#8fe0d4',cls:(ch('width')||ch('height'))?'pop':''})+cubeEnd;
  for(let i=1;i<w;i++){const a=P(i*0.38,0,0.14),b=P(i*0.38,D,0.14);g+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#15161a" stroke-opacity=".25"/>`}
  for(let j=1;j<h;j++){const a=P(0,j*0.38,0.14),b=P(W,j*0.38,0.14);g+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#15161a" stroke-opacity=".25"/>`}
  g+=tag(W/2,D+0.1,0.14,has('width')?'width '+w:'width',{bg:'#fff',fg:'#23252b',st:'#23252b'});if(has('height')){const q=P(W+0.15,D/2,0.14);g+=pill(q[0]+34,q[1]-4,'height '+h,{bg:'#fff',fg:'#23252b',st:'#23252b'})}
  if(has('width')&&has('height'))g+=tag(W/2,D/2,0.5,'area '+(w*h),{bg:'#e8624a'});
  return at(335,62,g)}
 if(kind==='thermo'){const c=val('celsius'),f=has('fahr')?val('fahr'):null,fill=Math.max(0.05,Math.min(2.1,c/100*2.1));
  return at(405,175,base(-0.25,-0.25,0.9,0.9)+cube(0,0,0.4,0.4,2.3,0,'#e9f0f2',{top:'#fff'})+cubeEnd+cube(0.08,0.08,0.24,0.24,fill,0.05,'#e8624a',{top:'#ff9a86',cls:ch('celsius')||ch('fahr')?'pop':''})+cubeEnd+tag(0.2,0.2,2.3,has('celsius')?c+' C':'celsius',{bg:'#fff',fg:'#23252b',st:'#23252b'})+(f!==null?(function(){const q=P(0.2,0.2,1.2);return pill(q[0]+62,q[1],f+' F',{bg:'#e8624a'})})():''))}
 if(kind==='clock'){const h=val('hours'),sec=val('seconds'),cx=ox,cy=oy;let g=`<ellipse cx="${cx}" cy="${cy+12}" rx="66" ry="33" fill="#23252b"/><rect x="${cx-66}" y="${cy}" width="132" height="12" fill="#23252b"/><ellipse cx="${cx}" cy="${cy}" rx="66" ry="33" fill="#fffdf8" stroke="#15161a" stroke-width="3"/>`;
  for(let k=0;k<24;k++){const an=k/24*Math.PI*2-Math.PI/2,c=Math.cos(an),sn=Math.sin(an);g+=`<line x1="${cx+c*54}" y1="${cy+sn*27}" x2="${cx+c*61}" y2="${cy+sn*30.5}" stroke="${k<h?'#e8624a':'#cfc6b4'}" stroke-width="${k<h?4:2.5}" stroke-linecap="round"/>`}
  g+=`<g transform="translate(${cx},${cy}) scale(1,.5)"><line x1="0" y1="0" x2="0" y2="-38" stroke="#23252b" stroke-width="5" stroke-linecap="round"/><g>${has('seconds')?'<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="4s" repeatCount="indefinite"/>':''}<line x1="0" y1="0" x2="0" y2="-54" stroke="#e8624a" stroke-width="3" stroke-linecap="round"/></g></g><circle cx="${cx}" cy="${cy}" r="4" fill="#15161a"/>`;
  g+=pill(cx,cy-62,has('hours')?h+' hours in a day':'a day',{bg:'#fff',fg:'#23252b',st:'#23252b'});if(has('seconds'))g+=pill(cx,cy+50,sec+' seconds',{bg:'#e8624a'});
  return at(405,105,g)}
 if(kind==='crates'){const q=val('qty'),p=val('price');let g=base(-0.2,-0.2,Math.max(1,Math.min(5,q))*0.8+0.3,0.9);
  for(let i=0;i<Math.min(5,q);i++)g+=cube(i*0.8,0,0.7,0.7,0.55,0,'#b98a5a',{top:'#dcb98a',cls:ch('qty')&&i===Math.min(5,q)-1?'drop':''})+faceText(i*0.8+0.05,0.7,0.2,'$'+p,{fs:12,w:0.6})+cubeEnd;
  g+=pill(262,20,has('qty')?'qty '+q+' x $'+p:'cart',{bg:'#fff',fg:'#23252b',st:'#23252b'});
  if(has('total'))g+=pill(262,56,'total '+val('total'),{bg:'#2e9e6e'});if(has('pay'))g+=pill(262,92,'to pay '+val('pay'),{bg:'#e8624a'});
  return at(325,125,g)}
 if(kind==='digits'){const D=[['100s'],['10s'],['1s']];const first=out.split('\n')[0].trim().split(/\s+/),got=/^\d \d \d$/.test(out.split('\n')[0].trim());let g=base(-0.25,-0.2,3.2,0.9);
  D.forEach(([l],i)=>{const v=got?first[i]:'?';g+=cube(i*1.0,0,0.8,0.18,1.2,0,'#23252b',{top:'#fffdf8',cls:got&&s.ev.type!=='return'&&out.split('\n').length<=2?'pop':''})+faceText(i*1.0+0.18,0.18,0.35,String(v),{fs:46,w:0.5,fill:got?'#7be0b5':'#6a6559'})+cubeEnd+tag(i*1.0+0.4,0.1,1.2+(i%2)*0.95,l,{bg:'#fff',fg:'#23252b',st:'#23252b'})});
  return at(345,130,g)}
 if(kind==='fork'){const c=s?s.cond:null,yes=c===true,no=c===false,txt=(s&&s.ctext?s.ctext:'').slice(0,28);
  let g=cube(0,0,1.0,1.6,0.12,0,yes?'#2e9e6e':'#d9cdb4',{top:yes?'#9be6c0':'#efe6d2',cls:yes?'pop':''})+cubeEnd+cube(1.3,0,1.0,1.6,0.12,0,no?'#e8624a':'#d9cdb4',{top:no?'#ffb7a8':'#efe6d2',cls:no?'pop':''})+cubeEnd;
  g+=cube(0.65,-0.95,1.0,0.6,0.12,0,'#23252b',{top:'#fffdf8'})+cubeEnd;
  g+=tag(0.5,0.8,0.12,'YES',{bg:yes?'#2e9e6e':'#fff',fg:yes?'#fff':'#23252b',st:'#23252b'})+tag(1.8,0.8,0.12,'NO',{bg:no?'#e8624a':'#fff',fg:no?'#fff':'#23252b',st:'#23252b'});
  if(c!==null)g+=cube(yes?0.3:1.6,0.6,0.4,0.4,0.4,0.12,'#23252b',{top:'#7be0b5',cls:'drop'})+cubeEnd;
  return at(415,265,g)+pill(300,38,c===null?'Bolt will ask a yes/no question':txt+'  ?  '+(c?'YES':'NO'),{bg:c===null?'#fff':c?'#2e9e6e':'#e8624a',fg:c===null?'#6a6559':'#fff',st:c===null?'#e3dccf':'none'})}
 if(kind==='track'){const n=s?s.iter:0;let g='';
  for(let k=0;k<10;k++){const x=(k%5)*0.62,y=Math.floor(k/5)*0.62,lit=k<n;g+=cube(x,y,0.52,0.52,0.14,0,lit?'#4a7bd6':'#d9cdb4',{top:lit?'#cfe0fb':'#efe6d2',cls:lit&&k===n-1?'pop':''})+cubeEnd}
  let p=pill(390,60,n===0?'no rounds yet':'round '+Math.min(n,99),{bg:n===0?'#fff':'#4a7bd6',fg:n===0?'#6a6559':'#fff',st:n===0?'#e3dccf':'none'});
  if(arg&&has(arg))p+=pill(390,98,arg+' = '+val(arg),{bg:'#e8624a'});
  return at(395,270,g)+p}
 return ''}
function draw(s){
 let g=`<defs><pattern id="hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="9" fill="#fbe3dc"/><rect width="4" height="9" fill="#e8624a"/></pattern></defs>`;
 for(let i=-1;i<=9;i++){g+=`<polyline points="${pts([P(i,-1),P(i,9)])}" stroke="#eadfcc" fill="none"/><polyline points="${pts([P(-1,i),P(9,i)])}" stroke="#eadfcc" fill="none"/>`}
 g+=scene(s);
 const vars=s?s.vars:[],incs=s?s.incs:[],J0=[3.7,3.7];
 if(incs.length&&LANG==='java'){g+=cube(-0.2,0,2.4,1.1,0.25,0,'#b98a5a',{top:'#dcb98a'})+cubeEnd;const fresh=s&&s.ev.type==='class';g+=cube(0.05,0.1,1.9,0.9,1.7,0.25,'#e8624a',{top:'#fbe3dc',cls:fresh?'drop':''})+faceText(0.15,1.0,1.3,'class '+incs[0],{fs:15,w:1.7})+faceText(0.15,1.0,0.6,'main()',{fs:12,w:1.2})+cubeEnd;const q=P(2.6,0.4,0.2);g+=pill(q[0]+30,q[1]+48,'class ready',{bg:'#e8624a'})}
 else if(incs.length){const W=Math.max(1.6,incs.length*1.4+0.2);g+=cube(-0.2,0,W,1.1,0.25,0,'#b98a5a',{top:'#dcb98a'})+cubeEnd;
  incs.forEach((n,i)=>{const h=1.3+HDR[n].lines/2200,x=0.05+i*1.4,fresh=s&&s.ev.type==='include'&&s.ev.name===n;
   g+=cube(x,0.1,1.3,0.9,h,0.25,'#e8624a',{top:'#fbe3dc',cls:fresh?'drop':''})+faceText(x+0.1,1.0,0.25+h-0.4,n,{fs:15,w:1.1})+faceText(x+0.1,1.0,0.43,HDR[n].lines+' lines',{fs:11,w:1.1})+cubeEnd});
  const tot=incs.reduce((a,n)=>a+HDR[n].lines,0),q=P(W+0.4,0.4,0.2);g+=pill(q[0]+70,q[1]+48,`+${tot} lines pasted`,{bg:'#e8624a'})}
 vars.forEach((n,i)=>{const v=s.env[n],ch=s.changed===n,NC=vars.length>4?6:4,col=i%NC,row=Math.floor(i/NC),nr=Math.min(NC,vars.length-row*NC),Dd=(col-(nr-1)/2)*(NC===4?2.4:1.7)+1.64,Cc=8.8+row*3.4,x=(Cc+Dd)/2,y=(Cc-Dd)/2,created=ch&&s.ev.type==='decl';
  g+=cube(x,y,1.3,1.1,1.2,0,'#23252b',{hatch:true,cls:created?'pop':''})+faceText(x+0.1,y+1.1,0.55,n,{fs:15,w:1.1})+cubeEnd;
  const t=P(x+0.65,y+0.55,1.2),txt=ch&&s.ev.type==='set'&&s.old!==undefined&&s.old!==v?`${s.old} → ${v}`:String(v);
  g+=`<line x1="${t[0]}" y1="${t[1]-4}" x2="${t[0]}" y2="${t[1]-22}" stroke="#23252b" stroke-width="2.5"/>`+pill(t[0],t[1]-38,txt,{bg:ch?'#e8624a':'#fff',fg:ch?'#fff':'#23252b',st:'#23252b',cls:ch?'blink':''})});
 if(state==='error')g+=`<rect x="40" y="170" width="460" height="170" rx="16" fill="#fffdf8f2" stroke="#e8624a" stroke-width="3"/><text x="270" y="235" text-anchor="middle" font-size="26" font-weight="700" fill="#e8624a" font-family="Georgia,serif">Mistake in the code</text><text x="270" y="275" text-anchor="middle" font-size="18" fill="#23252b" font-family="Inter,system-ui">The compiler stopped.</text><text x="270" y="305" text-anchor="middle" font-size="18" fill="#23252b" font-family="Inter,system-ui">Bolt never started, so nothing moved.</text>`;
 else if(!s&&state==='write'&&LEVELS[LV].kind!=='predict')g+=pill(270,405,'Write code, then press Run',{bg:'#fff',fg:'#6a6559',st:'#e3dccf'});
 $('svg').innerHTML=g}
// ---------- UI ----------
function totalStars(){return Object.values(STARS()).reduce((a,b)=>a+b,0)}
const TIERS=[{n:'Beginner',from:0,to:7,c:'#2e9e6e',d:'Variables and printing'},{n:'Intermediate',from:8,to:14,c:'#e8a41c',d:'Maths, swaps and bugs'},{n:'Advanced',from:15,to:19,c:'#e8624a',d:'Write it from scratch'}];
const CHAPS=[{no:1,name:'Programming basics',from:0,to:19},{no:2,name:'Decisions',d:'if, else, and, or',from:20,to:25},{no:3,name:'Loops',d:'while and for',from:26,to:31},{no:4,name:'LeetCode practice',d:'real interview questions',from:32,to:32}];
const tierOf=i=>TIERS.find(t=>i>=t.from&&i<=t.to)||TIERS[0];
const chapOf=i=>CHAPS.find(c=>i>=c.from&&i<=c.to)||CHAPS[0];
const labOf=i=>{const c=chapOf(i);return c.no===1?'DSA 1 · '+tierOf(i).n:'DSA '+c.no+' · '+c.name};
function hud(){$('xp').textContent='XP '+SAVE.xp;$('stars').textContent=totalStars()+' / '+LEVELS.length*3+' stars';
 const btn=(l,i)=>{const s=STARS()[i]||0;return `<button class="ch ${i===LV?'on':''} ${s?'done':''}" data-i="${i}" title="${l.t}"><span class="n">${l.icon} ${i+1}</span><span class="t">${l.t}</span><small>${'★'.repeat(s)}${'☆'.repeat(3-s)}</small></button>`};
 const sum=(a,b)=>{let g=0,n=0;for(let i=a;i<=b&&i<LEVELS.length;i++){g+=STARS()[i]||0;n+=3}return [g,n]};
 const range=(a,b)=>{let h='';for(let i=a;i<=b&&i<LEVELS.length;i++)h+=btn(LEVELS[i],i);return h};
 $('chap').innerHTML='<div class="lab" style="margin-bottom:2px">DSA course ('+(LANG==='c'?'C':'Java')+')</div>'+CHAPS.map(c=>{const [g,n]=sum(c.from,c.to);let h=`<div class="dsa"><b>Chapter ${c.no}</b><span>${c.name} · ${g}/${n}★</span></div>`;
  if(c.no===1)h+=TIERS.map(T=>{const [tg,tn]=sum(T.from,T.to);return `<div class="tier" style="border-left:4px solid ${T.c}"><b style="color:${T.c}">${T.n}</b><span>${T.d} · ${tg}/${tn}★</span></div>`+range(T.from,T.to)}).join('');
  else h+=`<div class="tier" style="border-left:4px solid ${c.no===2?'#2b9d8f':'#4a7bd6'}"><span>${c.d}</span></div>`+range(c.from,c.to);
  return h}).join('')+'<div class="dsa soon"><b>Next chapters</b>'+['5 Functions','6 Arrays','7 Strings','8 Searching','9 Sorting','10 Recursion'].map(x=>'<span>🔒 '+x+' · coming soon</span>').join('')+'</div>';
 $('chap').prepend(LC);// the same element each time, so it stays open with its search
 document.querySelectorAll('.ch').forEach(b=>b.onclick=()=>setLevel(+b.dataset.i))}
const KW={c:new Set('int void return if else while for char float double long short unsigned signed const static struct sizeof break continue'.split(' ')),java:new Set('public class static void return if else while for new import package final private protected this'.split(' '))};
const TY=new Set(['int','String','boolean','char','double','float','long','byte','short','void']);
function hlLine(src){let out='';const RE=/(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*")|(#\s*include|#\s*\w+)|(<[A-Za-z_]+\.h>)|(\b\d+\b)|([A-Za-z_]\w*)|([\s\S])/g;let m;
 while((m=RE.exec(src))){const s=m[0],e=esc(s);
  if(m[1])out+='<span class="tk-c">'+e+'</span>';else if(m[2])out+='<span class="tk-s">'+e+'</span>';else if(m[3])out+='<span class="tk-p">'+e+'</span>';else if(m[4])out+='<span class="tk-h">'+e+'</span>';else if(m[5])out+='<span class="tk-n">'+e+'</span>';
  else if(m[6]){const nx=src.slice(RE.lastIndex).match(/^\s*\(/);if(KW[LANG].has(s)&&!['int','void'].includes(s)&&!TY.has(s))out+='<span class="tk-k">'+e+'</span>';else if(TY.has(s))out+='<span class="tk-t">'+e+'</span>';else if(nx)out+='<span class="tk-f">'+e+'</span>';else out+=e}
  else out+=e}
 return out}
let ERRL=[];
function hlAll(v){return v.split('\n').map((l,i)=>ERRL.includes(i+1)?'<span class="errline">'+(hlLine(l)||' ')+'</span>':hlLine(l)).join('\n')+'\n'}
function syncEd(){const v=$('ed').value;$('hl').innerHTML=hlAll(v);const n=v.split('\n').length;let g='';for(let i=1;i<=Math.max(n,10);i++)g+=i+'\n';$('gutin').textContent=g;syncScroll();cursorPos()}
function syncScroll(){const e=$('ed');$('hl').scrollTop=e.scrollTop;$('hl').scrollLeft=e.scrollLeft;$('gutin').style.transform='translateY('+(-e.scrollTop)+'px)'}
function cursorPos(){const e=$('ed'),p=e.selectionStart||0,b=e.value.slice(0,p).split('\n');$('pos').textContent='Ln '+b.length+', Col '+(b[b.length-1].length+1)}
const setCode=v=>{$('ed').value=v;syncEd()};
const BUILD=()=>LANG==='c'?['gcc hello.c -o hello','./hello']:['javac Main.java','java Main'];
function term(html){$('term').innerHTML=html;$('term').scrollTop=1e9}
const tl=(c,t)=>'<span class="'+c+'">'+esc(t)+'</span>\n';
function termIdle(){term(tl('dm','Ready. Press Run to compile.'))}
function termCompile(r){const f=FILE();let h=tl('pr','$ '+BUILD()[0]);
 if(r.errors.length){r.errors.slice(0,5).forEach(e=>{h+=tl('er',f+':'+e.line+': error: '+e.msg)});h+=tl('er',r.errors.length+' error'+(r.errors.length>1?'s':'')+(LANG==='c'?' generated.':''))+tl('wa','Build failed. Nothing was run.')}
 else{h+=tl('ok','Build succeeded: 0 errors, 0 warnings')+tl('pr','$ '+BUILD()[1])}
 term(h);window.__build=h}
function termRun(s,fin){let h=window.__build||'';if(s&&s.out)h+=esc(s.out);if(s&&s.err)h+=tl('er','Exception: '+s.err);if(fin&&!(s&&s.err))h+=tl('dm','\nProcess finished with exit code 0');term(h)}
function setLang(l){LANG=l;LEVELS=l==='c'?LEVELS_C:LEVELS_J;SAVE.lang=l;persist();document.querySelectorAll('.lg').forEach(b=>b.classList.toggle('on',b.dataset.l===l));setLevel(0)}
document.querySelectorAll('.lg').forEach(b=>b.onclick=()=>setLang(b.dataset.l));
function setLevel(i){ERRL=[];LV=i;const lv=LEVELS[i];stop();attempts=0;hintsUsed=0;usedAnswer=false;predicted=false;wrongGuess=0;done=false;
 $('title').textContent=lv.t;$('lessonLab').textContent=`${labOf(i)} · Level ${i+1} of ${LEVELS.length} - ${{build:'Build',bug:'Bug hunt',predict:'Predict'}[lv.kind]}`;$('goal').innerHTML=lv.goal;$('mission').innerHTML='<div class="mt"><div class="lab">Your mission · '+{build:'Build it',bug:'Find the bug',predict:'Predict'}[lv.kind]+'</div><div class="mg">'+lv.goal+'</div></div>'+(lv.kind==='predict'?'<div class="me"><div class="lab">Your job</div><div class="mo" style="color:#f2b134">Pick the answer first, then press Run to check it</div></div>':'<div class="me"><div class="lab">Output we want</div><div class="mo">'+esc(lv.expect)+'</div></div>');
 setCode(lv.start);$('ed').readOnly=lv.kind==='predict';$('codeLab').textContent=FILE();$('ibadge').textContent=(LANG==='c'?'C':'JAVA')+(lv.kind==='predict'?' · READ ONLY':'');$('slang').textContent=LANG==='c'?'C':'Java';
 $('hint').style.display=lv.kind==='predict'?'none':'inline-block';$('solve').style.display=lv.kind==='predict'?'none':'inline-block';
 const pc=$('predictCard');if(lv.kind==='predict'){pc.style.display='block';$('pq').textContent=lv.q;$('popts').innerHTML=lv.opts.map(o=>`<button class="opt" data-o="${o}">${o}</button>`).join('');
  document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>guess(b))}else pc.style.display='none';
 hud();backToEdit();say(lv.intro,'idle');
 if(lv.kind==='predict'){$('check').disabled=true;$('check').textContent='Answer first'}else{$('check').disabled=false;$('check').innerHTML='&#9654; Run'}}
function guess(b){const lv=LEVELS[LV];if(b.dataset.o===lv.correct){b.classList.add('right');predicted=true;sfx.ok();say('Yes! You read it like a computer. Press Run to watch.','happy');$('check').disabled=false;$('check').innerHTML='&#9654; Run';document.querySelectorAll('.opt').forEach(o=>o.disabled=true)}
 else{b.classList.add('wrong');b.disabled=true;wrongGuess++;sfx.bad();say('Not quite. Trace the variable line by line and try again.','sad')}}
function backToEdit(){closeModal();stop();termIdle();trace=[];K=-1;ok=false;state='write';$('view').style.display='none';$('edwrap').style.display='block';$('gut').style.display='block';$('edit').style.display='none';$('check').style.display='inline-block';$('msg').innerHTML='';$('winbox').innerHTML='';
 $('state').textContent=LEVELS[LV].kind==='predict'?'PREDICT':'WRITE';$('state').style.background='';$('stepLab').textContent='Step';$('stepTitle').textContent=LEVELS[LV].kind==='predict'?'Guess before you run':'Write your code';
 $('stepText').innerHTML=LEVELS[LV].kind==='predict'?'Read the code, then pick the printed output on the right.':'Type the code below, then press <b>Run</b>. If the code has a mistake, Bolt will not start.';$('note').style.display='none';
 ['back','next','auto'].forEach(i=>$(i).disabled=true);$('dots').innerHTML='<span class="goal">Steps appear here once your code compiles.</span>';$('rows').innerHTML='<div style="color:var(--mut)">Nothing yet.</div>';draw(null)}
function showCode(hl,badLine){const L=$('ed').value.split('\n');$('view').innerHTML=L.map((t,i)=>`<div class="${i+1===hl?'cur':''} ${i+1===badLine?'bad':''}"><b>${i+1}</b><span style="white-space:pre">${hlLine(t)||' '}</span></div>`).join('');const c=$('view').querySelector('.cur,.bad');if(c)c.scrollIntoView({block:'nearest'})}
$('check').onclick=()=>{
 const r=compile($('ed').value);stop();attempts++;termCompile(r);window.__errs=r.errors.map(e=>e.line);window.__err1=r.errors[0]||null;
 $('view').style.display='block';$('edwrap').style.display='none';$('gut').style.display='none';$('edit').style.display=LEVELS[LV].kind==='predict'?'none':'inline-block';$('check').style.display='none';$('winbox').innerHTML='';
 if(r.errors.length){ok=false;state='error';K=-1;const e=r.errors[0];showCode(0,e.line);sfx.bad();
  $('state').textContent='NOT RUN';$('state').style.background='#fde7e4';
  $('msg').innerHTML=`<div class="msg err"><b>Compile error on line ${e.line}</b><br>${e.msg}<br><span style="color:var(--mut)">Nothing ran. Press "Edit code", fix it, and check again.</span></div>`;
  $('stepLab').textContent='Stopped';$('stepTitle').textContent='Bolt never started';$('stepText').innerHTML=`The compiler found a mistake, so no step is performed.${r.errors.length>1?` (${r.errors.length} mistakes found; fix the first one first.)`:''}`;$('note').style.display='none';
  $('dots').innerHTML='';['back','next','auto'].forEach(i=>$(i).disabled=true);$('rows').innerHTML='<div style="color:var(--mut)">Nothing ran.</div>';draw(null);sayErr(e);return}
 ok=true;state='run';trace=execute(r.trace);K=-1;$('state').textContent='READY';$('state').style.background='';
 $('msg').innerHTML=`<div class="msg ok"><b>Compiled.</b> ${trace.length} steps. Press Next to run them one by one.</div>`;
 $('dots').innerHTML=trace.map((s,i)=>`<div class="dot" data-i="${i}">${i+1}</div>`).join('');document.querySelectorAll('.dot').forEach(d=>d.onclick=()=>go(+d.dataset.i));
 ['next','auto'].forEach(i=>$(i).disabled=false);$('back').disabled=true;showCode(0);go(-1);say('Compiled! Press Next and watch me work.','happy')};
function go(k){const prev=K;K=Math.max(-1,Math.min(trace.length-1,k));const s=K>=0?trace[K]:null;
 draw(s);showCode(s?s.ev.line:0);document.querySelectorAll('.dot').forEach((d,i)=>d.className='dot '+(i===K?'on':i<K?'past':''));
 $('back').disabled=K<0;$('next').disabled=K>=trace.length-1;
 if(!s){termRun(null,false);$('state').textContent='READY';$('stepLab').textContent='Step 0 / '+trace.length;$('stepTitle').textContent='Ready';$('stepText').textContent='Press Next to run the first line.';$('note').style.display='none';$('rows').innerHTML='<div style="color:var(--mut)">Nothing yet.</div>';return}
 const [t,body,note,speech]=EXPL(s);$('state').textContent=s.err?'ERROR':'RUNNING';$('stepLab').textContent=`Step ${K+1} / ${trace.length}`;$('stepTitle').textContent=t;$('stepText').innerHTML=body;$('note').innerHTML=note;$('note').style.display='block';
 $('rows').innerHTML=s.vars.map(n=>`<div class="vr"><span>variable ${n}</span><b>${s.env[n]}</b></div>`).join('')+`<div class="lab" style="margin-top:10px">Output on screen</div><div class="term">${esc(s.out)||'(nothing printed yet)'}</div>`;
 if(K!==prev){if(s.ev.type==='include')sfx.book();else sfx.step()}
 say(speech,s.err?'sad':s.ev.type==='print'?'happy':'think');termRun(s,K===trace.length-1);
 if(K===trace.length-1&&!done)finish(s)}
function finish(s){const lv=LEVELS[LV];if(s.err){say('I crashed. Fix the code and try again.','sad');return}
 if(s.out===lv.expect){if(window.GATE&&GATE())return;done=true;
  let st=usedAnswer?1:(attempts<=1&&hintsUsed===0&&wrongGuess===0?3:(attempts<=3&&hintsUsed<=1&&wrongGuess<=1?2:1));
  const old=STARS()[LV]||0,gain=Math.max(0,st-old);if(st>old)STARS()[LV]=st;SAVE.xp+=10*gain+(old?0:20);persist();hud();sfx.ok();confetti();say('YES! Goal reached!','happy');
  $('msg').innerHTML='';$('winbox').innerHTML='';$('mbox').innerHTML=`<div class="win"><div class="st">${'★'.repeat(st)}${'☆'.repeat(3-st)}</div><b>Level cleared! ${usedAnswer?'(answer shown, 1 star)':''}</b><div class="learn"><b>You learned:</b> ${lv.learn}</div><div class="row"><button id="stay">Stay here</button><button class="pri" id="nx">${LV<LEVELS.length-1?'Next level':'Play again from level 1'}</button></div></div>`;$('modal').style.display='grid';
  $('nx').onclick=()=>{closeModal();setLevel((LV+1)%LEVELS.length)};$('stay').onclick=closeModal}
 else{sfx.bad();say('It ran, but the screen is not the goal yet.','sad');$('msg').innerHTML=`<div class="msg err"><b>It ran, but it is not the goal yet.</b><br>Goal: <code>${esc(lv.expect).replace(/\n/g,' ⏎ ')}</code><br>Yours: <code>${esc(s.out).replace(/\n/g,' ⏎ ')||'(empty)'}</code></div>`}}
function closeModal(){$('modal').style.display='none';$('mbox').innerHTML=''}
$('modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});
function stop(){if(timer){clearInterval(timer);timer=null}$('auto').textContent='Play all'}
$('next').onclick=()=>go(K+1);$('back').onclick=()=>go(K-1);
$('auto').onclick=()=>{if(timer){stop();return}if(K>=trace.length-1)go(-1);$('auto').textContent='Pause';timer=setInterval(()=>{if(K>=trace.length-1){stop();return}go(K+1)},1300)};
$('edit').onclick=()=>{const v=$('ed').value,th=$('term').innerHTML,el=window.__errs||[];backToEdit();ERRL=el;setCode(v);if(el.length){term(th);$('stepTitle').textContent='Fix the red line';$('stepText').innerHTML='The compiler message is in the terminal below. The wrong line is marked red in your code.'}if(el.length&&window.__err1)sayErr(window.__err1);else say('Change it and press Run again.','think')};
$('solve').onclick=()=>{if(!confirm('Show the answer? You will only get 1 star for this level.'))return;usedAnswer=true;backToEdit();setCode(LEVELS[LV].ans);say('Here is the answer. Read it, then press Run.','think')};
$('hint').onclick=()=>{const lv=LEVELS[LV];const h=lv.hints[Math.min(hintsUsed,lv.hints.length-1)];hintsUsed++;say('Hint '+Math.min(hintsUsed,lv.hints.length)+': '+esc(h),'think')};
$('ed').addEventListener('input',()=>{ERRL=[];syncEd()});$('ed').addEventListener('scroll',syncScroll);['keyup','click'].forEach(ev=>$('ed').addEventListener(ev,cursorPos));
$('ed').addEventListener('keydown',e=>{if(e.key==='Tab'){e.preventDefault();const t=e.target,s=t.selectionStart;t.value=t.value.slice(0,s)+'  '+t.value.slice(t.selectionEnd);t.selectionStart=t.selectionEnd=s+2}});
window.__lab={compile,execute,setLevel,setLang,get LEVELS(){return LEVELS},guess:o=>document.querySelector(`.opt[data-o="${o}"]`).click(),save:()=>SAVE};
window.confirm=window.confirm;
const qp=new URLSearchParams(location.search).get('lang');setLang(qp==='java'||qp==='c'?qp:(SAVE.lang||'c'));

