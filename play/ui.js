// Code Lab UI polish: roomier editor, compact mission and debugger, cleaner sidebar
(function(){
const css=`
/* sidebar: one clean row per level */
#chap .ch{gap:7px;padding:6px 8px;min-height:36px;align-items:center}
#chap .ch .n{white-space:nowrap;flex:none;min-width:0;font-size:13px}
#chap .ch .t{min-width:0;font-size:13px;line-height:1.2}
#chap .ch small:empty{display:none}
/* mission: tighter, with a fold for the thinking prompts */
.mission{padding:8px 12px;gap:6px 16px}
.mission .mg{font-size:14px;line-height:1.45}
.mission .mg details{margin-top:3px}
.mission .mg summary{cursor:pointer;color:#9a6b00;font-weight:700;font-size:13px;list-style:none}
.mission .mg summary:before{content:"💡  "}
.mission .mg summary:after{content:"  ▾";color:#9a6b00}
.mission .mg details[open] summary:after{content:"  ▴"}
.mission .mg details>div{margin-top:3px}
.mission .me{flex:0 1 200px}
/* debugger: one slim bar, buttons on the right */
.dbgbody{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:14px;align-items:center;padding:6px 12px 8px}
.dbgbody h2{grid-column:1;font-size:14px;margin:0}
.dbgbody #stepText{grid-column:1;font-size:12.5px;line-height:1.4}
.dbgbody .note{grid-column:1;margin:4px 0 0;font-size:12px;padding:4px 8px}
.dbgbody .btns{grid-column:2;grid-row:1 / span 3;margin:0;flex-wrap:nowrap}
/* give the editor the room it needs */
@media(min-width:761px){
#side .ide-body{min-height:230px}
#side .console .rows,#side #term{min-height:80px;max-height:150px}
#side{gap:10px!important}
}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

// hide empty stars in the sidebar
const _hud=hud;
hud=function(){_hud();document.querySelectorAll('#chap .ch small').forEach(s=>{if(/^☆+$/.test(s.textContent))s.textContent=''});
 const c=document.getElementById('chap'),on=c.querySelector('.ch.on');if(on)c.scrollTop=Math.max(0,on.offsetTop-c.clientHeight/2+on.offsetHeight/2)};

// fold "Think first" inside the mission card
function tidy(){const mg=document.querySelector('#mission .mg');if(!mg||mg.dataset.t)return;mg.dataset.t='1';
 const parts=mg.innerHTML.split('<br>'),keep=[],fold=[];
 parts.forEach(p=>{(/^\s*<b>Think first/.test(p)?fold:keep).push(p)});
 if(fold.length)mg.innerHTML=keep.join('<br>')+'<details><summary>Think first</summary><div>'+fold.join('<br>')+'</div></details>'}
new MutationObserver(tidy).observe(document.getElementById('mission'),{childList:true,subtree:true});

// from chapter 2 on, the library shelf is old news: free the scene for the new picture
const _draw=draw;
draw=function(s){if(LV>=20&&s&&s.incs&&s.incs.length)s=Object.assign({},s,{incs:[]});return _draw(s)};

hud();tidy();
document.write('<scr'+'ipt src="/play/atm.js"></scr'+'ipt><scr'+'ipt src="/play/city.js"></scr'+'ipt>');
})();
