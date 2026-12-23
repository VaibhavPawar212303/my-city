// Code Lab: the ATM street (level 21). The picture follows the steps of the learner's own code.
(function(){
const st=document.createElement('style');
st.textContent='@keyframes walkin{from{transform:translateX(-110px);opacity:0}to{transform:none;opacity:1}}.walkin{animation:walkin 1s ease-out}@keyframes cashout{0%{transform:translate(0,-16px);opacity:0}45%{opacity:1}100%{transform:none;opacity:1}}.cashout{animation:cashout .9s ease-out}@keyframes keyflash{50%{fill:#ffd978}}.keyflash{animation:keyflash .5s 3}@keyframes shakeh{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}.shakeh{animation:shakeh .4s 3}@keyframes screenon{from{opacity:.2}to{opacity:1}}.screenon{animation:screenon .5s}';
document.head.appendChild(st);
const W=2.6,D=0.9,H=2.5;
const F=(x,z)=>P(x,D,z);
const quad=(x1,z1,x2,z2,fill,extra)=>`<polygon points="${pts([F(x1,z1),F(x2,z1),F(x2,z2),F(x1,z2)])}" fill="${fill}" ${extra===undefined?'stroke="#15161a" stroke-width="2"':extra}/>`;
function person(x,y,o){const a=P(x,y,0),mouth=o.mood==='sad'?'M-5 -50q5 -5 10 0':'M-5 -53q5 6 10 0',arm=o.typing?`<path d="M8 -38 L34 -50" stroke="#15161a" stroke-width="7" stroke-linecap="round"/><path d="M8 -38 L34 -50" stroke="#f1c9a0" stroke-width="3.5" stroke-linecap="round"/>`:`<path d="M9 -38 L16 -20" stroke="#15161a" stroke-width="7" stroke-linecap="round"/><path d="M9 -38 L16 -20" stroke="#f1c9a0" stroke-width="3.5" stroke-linecap="round"/>`;
 return `<g transform="translate(${a[0]},${a[1]})"><g class="${o.cls||''}"><ellipse cx="0" cy="3" rx="17" ry="6" fill="#0002"/><rect x="-9" y="-17" width="7" height="18" rx="3" fill="#23252b"/><rect x="2" y="-17" width="7" height="18" rx="3" fill="#23252b"/><rect x="-12" y="-46" width="24" height="31" rx="9" fill="#4a7bd6" stroke="#15161a" stroke-width="2.5"/>${arm}<circle cx="0" cy="-60" r="13" fill="#f1c9a0" stroke="#15161a" stroke-width="2.5"/><path d="M-12 -63q12 -14 24 0" fill="#23252b"/><circle cx="-4" cy="-60" r="1.8" fill="#15161a"/><circle cx="5" cy="-60" r="1.8" fill="#15161a"/><path d="${mouth}" stroke="#15161a" stroke-width="2" fill="none" stroke-linecap="round"/></g></g>`}
function atmScene(s){
 const vars=s?s.vars:[],E=s?s.env:{},t=s?s.ev.type:'',out=s?s.out:'',cond=s?s.cond:null;
 const bn=vars.indexOf('balance')>=0?'balance':vars[0],rn=vars.indexOf('request')>=0?'request':vars[1];
 const bal=bn!==undefined?E[bn]:null,req=rn!==undefined?E[rn]:null;
 const paid=/Cash out/.test(out),declined=/Declined/.test(out),leftM=out.match(/Left: *(-?\d+)/),done=t==='return';
 let l1='WELCOME',l2='Insert your card',scr='#0f2a22',fg='#7be0b5',typing=false,cls='';
 if(vars.length>=1&&t==='decl'&&vars.length===1){l1='PIN  ●●●●  OK';l2='Account: '+bal;typing=true;cls='walkin'}
 else if(vars.length>=2&&cond===null&&!out){l1='Withdraw: '+req;l2='Account: '+bal;typing=t==='decl'}
 if(t==='cond'||(t==='else'&&!out)){l1='Checking...';l2=(s.ctext||'').slice(0,15)}
 if(paid){l1='Take your cash';l2=leftM?'Left: '+leftM[1]:'';scr='#0f2a22'}
 if(declined){l1='DECLINED';l2='Not enough money';scr='#3a1512';fg='#ff9a8a'}
 if(done){l1='Thank you!';l2=paid?'Have a nice day':'Come again'}
 const lamp=cond===true?'#2e9e6e':cond===false?'#e8624a':'#8a93a6';
 let g=cube(-1.6,-0.2,W+2.2,D+2.0,0.06,-0.06,'#d9cdb4',{top:'#efe6d2'})+cubeEnd;
 g+=cube(0,0,W,D,H,0,'#3b4252',{top:'#5a6377'})+cubeEnd;
 g+=`<polygon points="${pts([P(W,0,H),P(W,D,H),P(W,D,0),P(W,0,0)])}" fill="#2a3040" stroke="#15161a" stroke-width="2.5" stroke-linejoin="round"/>`;
 const lp=P(W/2,D/2,H+0.18);g+=`<circle cx="${lp[0]}" cy="${lp[1]}" r="7" fill="${lamp}" stroke="#15161a" stroke-width="2.5"/>`;
 g+=quad(0.15,2.16,W-0.15,2.4,'#e8624a')+faceText(0.95,D,2.2,'ATM',{fs:13,w:0.8});
 g+=`<g class="${s?'screenon':''}">`+quad(0.15,1.3,W-0.15,2.04,scr)+faceText(0.3,D,1.78,l1,{fs:12,w:W-0.6,fill:fg})+faceText(0.3,D,1.46,l2,{fs:11,w:W-0.6,fill:fg})+'</g>';
 for(let i=0;i<9;i++){const c=i%3,r=Math.floor(i/3),x=0.3+c*0.42,z=1.06-r*0.22,hot=typing&&i===(vars.length*4+1)%9;g+=`<polygon class="${hot?'keyflash':''}" points="${pts([F(x,z),F(x+0.32,z),F(x+0.32,z-0.14),F(x,z-0.14)])}" fill="#aab3c5" stroke="#15161a" stroke-width="1.5"/>`}
 g+=quad(1.7,1.08,W-0.2,1.18,'#15161a')+faceText(1.72,D,0.88,'CARD',{fs:9,w:0.6,fill:'#c9ced8'});
 g+=quad(0.3,0.16,W-0.3,0.4,'#15161a');
 if(paid){let n='';for(let i=0;i<3;i++){const x0=0.55+i*0.45,a=[P(x0,D,0.3),P(x0+0.95,D,0.3),P(x0+0.95,D+0.6,0.06),P(x0,D+0.6,0.06)],c=P(x0+0.47,D+0.3,0.18);n+=`<polygon points="${pts(a)}" fill="${i%2?'#9fdca4':'#86cf8c'}" stroke="#15161a" stroke-width="2"/><text x="${c[0]}" y="${c[1]+5}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="13" fill="#1f5a2b">₹</text>`}g+=`<g class="cashout">${n}</g>`}
 g+=person(-0.35,1.85,{mood:declined?'sad':'happy',typing,cls:cls||(declined?'shakeh':paid?'pop':'')});
 const pp=P(-0.35,1.85,0);
 if(typing&&t==='decl'&&vars.length===1)g+=pill(pp[0]-10,pp[1]-90,'PIN ●●●●',{bg:'#fff',fg:'#23252b',st:'#23252b'});
 else if(vars.length>=2&&!out&&cond===null&&t==='decl')g+=pill(pp[0]-10,pp[1]-90,'I want '+req,{bg:'#fff',fg:'#23252b',st:'#23252b'});
 else if(paid)g+=pill(pp[0]-10,pp[1]-90,'Wallet +'+req,{bg:'#2e9e6e',fg:'#fff'});
 else if(declined)g+=pill(pp[0]-10,pp[1]-90,'No cash today',{bg:'#e8624a',fg:'#fff'});
 const cx=285,cy=162,sc=1.3;
 let top='';
 if(cond!==null&&s){const txt=((s.ctext||'')+' ? '+(cond?'YES':'NO'));top=pill(270,26,txt,{bg:cond?'#2e9e6e':'#e8624a',fg:'#fff'})}
 else top=pill(270,26,s?'The ATM is waiting':'Press Run: walk up to the ATM',{bg:'#fff',fg:'#6a6559',st:'#e3dccf'});
 return `<g transform="translate(${cx},${cy}) scale(${sc}) translate(${-cx},${-cy})">`+at(cx,cy,g)+'</g>'+top}
if(typeof SCN!=='undefined'){SCN.c[20]='atm';SCN.java[20]='atm'}
const _sc=scene;
scene=function(s){if(LV===20&&((SCN[LANG]||SCN.c)[20]||'')==='atm')return atmScene(s);return _sc(s)};
})();
