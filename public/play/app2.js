const IS_UPD=/^([A-Za-z_]\w*)\s*(\+\+|--|[+\-*\/%]?=(?!=))/;
// if / else if / else / while / for / closing brace.  Returns true when the line was consumed.
function ctrl(s,i,C,stack,root){
 const E=C.E,J=C.lang==='java',list=()=>stack.length?stack[stack.length-1].list:root;let m;
 const cond=txt=>{const e=parseExpr(txt,i,C);if(!e)return null;if(J&&e.ty!=='boolean'){E(i,'This needs a yes/no question such as x > 3 or n % 2 == 0. A plain number is not a question in Java.');return null}return e};
 if(s==='}'){if(!stack.length)return false;stack.pop();C.scopes.pop();return true}
 if(s==='{'){E(i,'Put { at the end of the line above instead of on its own line.');return true}
 if(m=s.match(/^\}\s*else\s*(if\s*\((.*)\))?\s*\{$/)){
  const top=stack[stack.length-1];
  if(!top||top.kind!=='branch'||top.node.elseBody){E(i,'This else has no matching if before it.');return true}
  stack.pop();C.scopes.pop();C.scopes.push({});
  if(m[1]!==undefined){const c=cond(m[2]);const b={fn:c?c.fn:()=>0,text:m[2].trim(),line:i+1,body:[]};top.node.branches.push(b);stack.push({kind:'branch',node:top.node,list:b.body})}
  else{top.node.elseLine=i+1;top.node.elseBody=[];stack.push({kind:'else',node:top.node,list:top.node.elseBody})}
  return true}
 if(/^else\b/.test(s)){E(i,'Write } else { on one line, joined to the closing brace of the if.');return true}
 if(m=s.match(/^if\s*\((.*)\)\s*\{$/)){const c=cond(m[1]);const node={type:'if',branches:[],elseBody:null,elseLine:0};const b={fn:c?c.fn:()=>0,text:m[1].trim(),line:i+1,body:[]};node.branches.push(b);list().push(node);C.scopes.push({});stack.push({kind:'branch',node,list:b.body});return true}
 if(m=s.match(/^while\s*\((.*)\)\s*\{$/)){const c=cond(m[1]);const node={type:'while',fn:c?c.fn:()=>0,text:m[1].trim(),line:i+1,body:[]};list().push(node);C.scopes.push({});stack.push({kind:'loop',node,list:node.body});return true}
 if(m=s.match(/^for\s*\((.*)\)\s*\{$/)){
  const parts=m[1].split(';');C.scopes.push({});
  const node={type:'for',line:i+1,text:'',body:[],init:null,fn:()=>0,upd:null};
  if(parts.length!==3)E(i,'A for line has three parts split by ; like this: for (int i = 0; i < 5; i++) {');
  else{const a=parts[0].trim(),b=parts[1].trim(),c3=parts[2].trim();let mm;
   if(mm=a.match(/^int\s+([A-Za-z_]\w*)\s*=\s*(.+)$/)){if(C.look(mm[1])!==undefined)E(i,`The variable "${mm[1]}" already exists. Pick another name for the counter.`);else{const e=parseExpr(mm[2],i,C);if(e){C.put(mm[1],'int');node.init={line:i+1,type:'decl',name:mm[1],fn:e.fn,vtype:'int'}}}}
   else if(mm=a.match(/^([A-Za-z_]\w*)\s*=\s*(.+)$/)){const u=updStmt(a,i,C,false);if(u)node.init=u}
   else E(i,'The first part of a for line makes the counter, like: int i = 0');
   const ce=cond(b);if(ce){node.fn=ce.fn;node.text=b}
   node.upd=updStmt(c3,i,C,true)}
  list().push(node);stack.push({kind:'loop',node,list:node.body});return true}
 if(/^(if|while|for)\b/.test(s)&&!/\{$/.test(s)){E(i,'Put the body inside { } braces: this line must end with { and the block closes with }.');return true}
 return false}
// ---------- compiler (tiny C subset): returns {errors:[{line,msg}], trace} ----------
function compileC(src){
  const L=src.split('\n'),errs=[],prog=[],inc=new Set(),C=mkCtx('c',errs),E=C.E,stack=[];
  let sawMain=false,closed=false,depth=0;
  function splitArgs(s){const a=[];let d=0,q=false,cur='';for(const ch of s){if(ch==='"')q=!q;if(!q&&ch==='(')d++;if(!q&&ch===')')d--;if(!q&&d===0&&ch===','){a.push(cur);cur=''}else cur+=ch}a.push(cur);return a}
  for(let i=0;i<L.length;i++){
    let s=L[i].replace(/\/\/.*$/,'').trim();if(!s)continue;let m;
    if(s[0]==='#'){
      if(!(m=s.match(/^#include\s*<([\w.]+)>$/)))E(i,'An include line looks like this: #include <stdio.h>');
      else if(!HDR[m[1]])E(i,`There is no book named "${m[1]}" on the shelf. Try stdio.h`);
      else{if(sawMain)E(i,'Books are borrowed at the top, before main.');inc.add(m[1]);prog.push({line:i+1,type:'include',name:m[1]})}continue}
    if(!sawMain){
      if(/^int\s+main\s*\(\s*(void)?\s*\)\s*\{?$/.test(s)){sawMain=true;if(s.endsWith('{'))depth=1;else{const nx=(L[i+1]||'').trim();if(nx!=='{')E(i,'main needs an opening { to start its body.');}continue}
      E(i,'Start with #include lines, then "int main(void) {". Everything else goes inside main.');continue}
    if(s==='{'&&depth===0){depth=1;continue}
    if(s==='}'&&!stack.length){if(depth===0)E(i,'This } closes something that was never opened.');else{depth=0;closed=true}continue}
    if(closed){E(i,'Code after the closing } of main is not allowed here.');continue}
    if(depth===0){E(i,'Open main with { first.');continue}
    if(ctrl(s,i,C,stack,prog))continue;
    if(!s.endsWith(';')){E(i,'This line is missing ; at the end. Meaning: ; is the full stop of a C sentence.');continue}
    const body=s.slice(0,-1).trim(),out=stack.length?stack[stack.length-1].list:prog;
    if(m=body.match(/^int\s+([A-Za-z_]\w*)\s*\[\s*(\d*)\s*\]\s*=\s*\{(.+)\}$/)){const d=declList(m[1],m[2],m[3],i,C);if(d)out.push(d);continue}
    if(m=body.match(/^int\s+([A-Za-z_]\w*)\s*(?:=\s*(.+))?$/)){
      const n=m[1];if(C.look(n)!==undefined){E(i,`The variable "${n}" already exists. Use ${n} = ...; to change it.`);continue}
      if(m[2]!==undefined){const e=parseExpr(m[2],i,C);if(!e)continue;C.put(n,'int');out.push({line:i+1,type:'decl',name:n,fn:e.fn})}
      else{C.put(n,'int');out.push({line:i+1,type:'decl',name:n,fn:()=>0,empty:true})}continue}
    if(IS_UPD.test(body)){const u=updStmt(body,i,C,false);if(u)out.push(u);continue}
    if(m=body.match(/^(printf|puts)\s*\((.*)\)$/)){
      if(!inc.has('stdio.h')){E(i,`The robot does not know "${m[1]}". Borrow the book first: #include <stdio.h> at the top.`);continue}
      const a=splitArgs(m[2]);const f=a[0].trim();
      if(!/^"([^"\\]|\\.)*"$/.test(f)){E(i,'The first thing inside ( ) must be text in double quotes "like this".');continue}
      const fmt=f.slice(1,-1);const holes=(fmt.replace(/%%/g,'').match(/%[a-z]/g)||[]);
      if(holes.some(h=>h!=='%d')){E(i,'Only %d (a whole number) is supported in this lab.');continue}
      if(m[1]==='printf'&&holes.length!==a.length-1){E(i,`The text has ${holes.length} %d hole(s) but you gave ${a.length-1} variable(s) or number(s).`);continue}
      const fns=a.slice(1).map(x=>parseExpr(x.trim(),i,C));if(fns.some(x=>!x))continue;
      out.push({line:i+1,type:'print',fmt,fns:fns.map(x=>x.fn),puts:m[1]==='puts'});continue}
    if(m=body.match(/^return\s+(.+)$/)){const e=parseExpr(m[1],i,C);if(e)out.push({line:i+1,type:'return',fn:e.fn});continue}
    const w=(body.match(/^([A-Za-z_]\w*)\s*\(/)||[])[1];
    E(i,w?`The robot does not know "${w}". Did you mean printf?`:`I cannot read this line: ${body}`)
  }
  if(!sawMain)E(L.length-1,'There is no main. Every C program starts at: int main(void) {');
  else if(!errs.length&&stack.length)E(L.length-1,'A { was opened but never closed with }.');
  else if(!closed&&!errs.length)E(L.length-1,'The closing } of main is missing at the end.');
  return {errors:errs,trace:prog};
}
const compile=src=>LANG==='c'?compileC(src):compileJ(src);
// run: walks the program and records one state per step (the debugger replays these)
function execute(prog){
  const env={},states=[],vars=[],out=[],incs=[],LIM=60;let lastCond=null,lastText='',iter=0,curEv=null;
  class Halt extends Error{}
  const snap=(ev,x)=>{if(states.length>=LIM){states.push({ev,env:{...env},vars:[...vars],out:out.join(''),incs:[...incs],cond:lastCond,ctext:lastText,iter,err:'This program ran more than '+LIM+' steps without finishing. Is a loop stuck forever? Check that something inside the loop changes the variable used in its question.'});throw new Halt('limit')}
    states.push(Object.assign({ev,env:{...env},vars:[...vars],out:out.join(''),incs:[...incs],cond:lastCond,ctext:lastText,iter,changed:ev.name||null},x||{}))};
  const test=(fn,line,text,loop)=>{const r=truthy(fn(env));lastCond=r;lastText=text;snap({type:'cond',line,text,result:r,loop:!!loop});return r};
  function simple(ev){curEv=ev;const before=env[ev.name];
    if(ev.type==='include')incs.push(ev.name);
    else if(ev.type==='decl'){env[ev.name]=ev.empty?0:ev.fn(env);if(!vars.includes(ev.name))vars.push(ev.name)}
    else if(ev.type==='set')env[ev.name]=ev.fn(env);
    else if(ev.type==='print'){let k=0;const txt=ev.fmt.replace(/%%/g,'\u0001').replace(/%d/g,()=>String(ev.fns[k++](env))).replace(/\u0001/g,'%');out.push(unesc(txt)+(ev.puts?'\n':''))}
    else if(ev.type==='return'){ev.code=ev.fn(env)}
    else if(ev.type==='class')incs.push(ev.name);
    else if(ev.type==='jprint'){out.push(String(ev.fn(env))+(ev.nl?'\n':''))}
    snap(ev,{old:ev.type==='set'?before:undefined})}
  function run(list){for(const ev of list)step(ev)}
  function step(ev){curEv=ev;
    if(ev.type==='if'){for(let k=0;k<ev.branches.length;k++){const b=ev.branches[k];if(test(b.fn,b.line,b.text,false)){run(b.body);return}}
      if(ev.elseBody){snap({type:'else',line:ev.elseLine});run(ev.elseBody)}return}
    if(ev.type==='while'){while(test(ev.fn,ev.line,ev.text,true)){iter++;run(ev.body)}return}
    if(ev.type==='for'){if(ev.init)simple(ev.init);while(test(ev.fn,ev.line,ev.text,true)){iter++;run(ev.body);if(ev.upd)simple(ev.upd)}return}
    simple(ev)}
  try{run(prog)}catch(e){if(!(e instanceof Halt))states.push({ev:curEv||{type:'return',line:1},env:{...env},vars:[...vars],out:out.join(''),incs:[...incs],cond:lastCond,ctext:lastText,iter,err:e.message})}
  return states}

// ---------- tiny Java subset compiler ----------
function compileJ(src){
  const L=src.split('\n'),errs=[],prog=[],C=mkCtx('java',errs),E=C.E,stack=[];
  let st=0,pending=null;
  for(let i=0;i<L.length;i++){
    const s=L[i].replace(/\/\/.*$/,'').trim();if(!s)continue;let m;
    if(pending){if(s==='{'){st=pending;pending=null;continue}else{E(i,'An opening { is expected here.');pending=null}}
    if(st===0){
      if(m=s.match(/^(?:public\s+)?class\s+([A-Za-z_]\w*)\s*(\{)?$/)){prog.push({line:i+1,type:'class',name:m[1]});if(m[2])st=1;else pending=1;continue}
      E(i,'Every Java program lives inside a class. Start with: public class Main {');continue}
    if(st===1){
      if(/^public\s+static\s+void\s+main\s*\(\s*String\s*(\[\]\s*\w+|\w+\s*\[\])\s*\)\s*(\{)?$/.test(s)){if(s.endsWith('{'))st=2;else pending=2;continue}
      E(i,'Inside the class you need the start point: public static void main(String[] args) {');continue}
    if(st===2){
      if(s==='}'&&!stack.length){st=3;continue}
      if(ctrl(s,i,C,stack,prog))continue;
      if(!s.endsWith(';')){E(i,'This line is missing ; at the end. Meaning: ; ends a Java statement.');continue}
      const body=s.slice(0,-1).trim(),out=stack.length?stack[stack.length-1].list:prog;
      if(m=body.match(/^int\s*\[\s*\]\s*([A-Za-z_]\w*)\s*=\s*\{(.+)\}$/)){const d=declList(m[1],'',m[2],i,C);if(d)out.push(d);continue}
      if(m=body.match(/^(int|String)\s+([A-Za-z_]\w*)\s*(?:=\s*(.+))?$/)){
        const ty=m[1],n=m[2];if(C.look(n)!==undefined){E(i,`The variable "${n}" is already defined. Use ${n} = ...; to change it.`);continue}
        if(m[3]===undefined){E(i,`Give "${n}" a starting value, for example: ${ty} ${n} = ${ty==='int'?'0':'""'};`);continue}
        const e=parseExpr(m[3],i,C);if(!e)continue;
        if(e.ty!==ty){E(i,`Incompatible types: ${e.ty} cannot be converted to ${ty}.`);continue}
        C.put(n,ty);out.push({line:i+1,type:'decl',name:n,fn:e.fn,vtype:ty});continue}
      if(/^(string|Int|INT|integer|Integer)\s+\w/.test(body)){E(i,'Java types are case-sensitive. Use int (all lowercase) or String (capital S).');continue}
      if(IS_UPD.test(body)){const u=updStmt(body,i,C,false);if(u)out.push(u);continue}
      if(m=body.match(/^System\.out\.(println|print)\s*\((.*)\)$/)){
        const nl=m[1]==='println';
        if(m[2].trim()===''){if(nl){out.push({line:i+1,type:'jprint',fn:()=>'',nl:true})}else E(i,'print needs something to print inside ( ).');continue}
        const e=parseExpr(m[2],i,C);if(!e)continue;out.push({line:i+1,type:'jprint',fn:e.fn,nl});continue}
      if(/^system\.out/i.test(body)&&!/^System\.out/.test(body)){E(i,'Java is case-sensitive. Write it exactly: System.out.println(...) with a capital S in System.');continue}
      if(m=body.match(/^System\.out\.(\w+)/)){E(i,`There is no method "${m[1]}" here. Did you mean println?`);continue}
      if(/^(printf|print|println|echo|console\.log)\b/.test(body)){E(i,'In Java, print with: System.out.println(...)');continue}
      if(body==='return'){continue}
      E(i,`I cannot read this line: ${body}`);continue}
    if(st===3){
      if(s==='}'){st=4;continue}
      E(i,'After main closes, only the final } of the class is allowed here.');continue}
    E(i,'Nothing is allowed after the closing } of the class.')
  }
  if(!errs.length){if(st===0)E(L.length-1,'There is no class. Every Java program starts with: public class Main {');else if(st===1)E(L.length-1,'The class has no main. Add: public static void main(String[] args) {');else if(st===2){if(stack.length)E(L.length-1,'A { was opened but never closed with }.');else E(L.length-1,'The closing } of main is missing.')}else if(st===3)E(L.length-1,'The closing } of the class is missing.')}
  return {errors:errs,trace:prog};
}

const LEVELS_J=[
{t:'Say hello',kind:'build',icon:'\u{1F528}',intro:'Hi, I am Bolt! In Java everything lives inside a class. Teach me to say Hello.',
 goal:'Make the screen show <code>Hello, World!</code>. Java code lives in a <code>class</code> (a container for code). The program starts at <code>main</code>. <code>System.out.println</code> prints a line. Each statement ends with <code>;</code>.',
 start:'// type your program here\n',ans:'public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello, World!");\n  }\n}\n',expect:'Hello, World!\n',
 hints:['Start with the class: public class Main {','Then the start point: public static void main(String[] args) {','Inside main: System.out.println("Hello, World!"); then close with } and }'],
 learn:'A Java program lives inside a class. main is where it starts. System.out.println prints a line.'},
{t:'Predict: coins',kind:'predict',icon:'\u{1F52E}',intro:'Read my code first. Guess what I will print. No peeking!',
 goal:'Read the program, pick what it prints, then watch it run to check your guess.',
 start:'public class Main {\n  public static void main(String[] args) {\n    int coins = 5;\n    coins = coins + 3;\n    System.out.println(coins);\n  }\n}\n',ans:null,expect:'8\n',
 q:'What does the program print?',opts:['8','5','53'],correct:'8',
 hints:['Start with the variable value, then follow each line.','The variable starts at 5. Line 4 adds 3.','5 + 3 = 8'],
 learn:'= means "put into the variable". coins = coins + 3 takes the old value, adds 3, and stores the new value.'},
{t:'Make a variable',kind:'build',icon:'\u{1F528}',intro:'A variable holds one value. Name it, fill it, print it.',
 goal:'Make a variable <code>age</code> holding 25 and print <code>Age is 25</code>. <code>int age = 25;</code> makes a whole-number variable: a named box (like a labelled jar) holding one value. <code>+</code> glues text and a variable together.',
 start:'public class Main {\n  public static void main(String[] args) {\n    // make the variable, then print it\n  }\n}\n',ans:'public class Main {\n  public static void main(String[] args) {\n    int age = 25;\n    System.out.println("Age is " + age);\n  }\n}\n',expect:'Age is 25\n',
 hints:['Make the variable: int age = 25;','Print it: System.out.println("Age is " + age);','Both go between the { } of main.'],
 learn:'int makes a whole-number variable. With text on the left, + glues the variable value onto the text.'},
{t:'Bug hunt: ;',kind:'bug',icon:'\u{1F41E}',intro:'Uh oh, my code has a bug and I refuse to start! Find it.',
 goal:'This program will not run. Find the mistake and fix it so the screen shows <code>Bug fixed!</code>. Hint: Java is picky about punctuation.',
 start:'public class Main {\n  public static void main(String[] args) {\n    System.out.println("Bug fixed!")\n  }\n}\n',ans:'public class Main {\n  public static void main(String[] args) {\n    System.out.println("Bug fixed!");\n  }\n}\n',expect:'Bug fixed!\n',
 hints:['Read the red error message. It names the line.','Line 3 is missing something at the end.','Add ; after the closing )'],
 learn:'A missing ; stops the whole compile. Nothing runs, just like in real Java.'},
{t:'Change the variable',kind:'build',icon:'\u{1F528}',intro:'Variables can change. The old value is thrown away.',
 goal:'age starts at 25, becomes one more, and the screen shows <code>Age is 25</code> then <code>Next year: 26</code>. <code>age = age + 1;</code> takes the variable value, adds 1 and puts it back.',
 start:'public class Main {\n  public static void main(String[] args) {\n    int age = 25;\n    System.out.println("Age is " + age);\n    // add 1 to the variable, then print again\n  }\n}\n',
 ans:'public class Main {\n  public static void main(String[] args) {\n    int age = 25;\n    System.out.println("Age is " + age);\n    age = age + 1;\n    System.out.println("Next year: " + age);\n  }\n}\n',expect:'Age is 25\nNext year: 26\n',
 hints:['One new line changes the variable: age = age + 1;','Then print again with System.out.println.','Put both lines after the first println.'],
 learn:'age = age + 1; means: read the variable, add 1, store it back. The variable always holds only the newest value.'},
{t:'Predict: glue',kind:'predict',icon:'\u{1F52E}',intro:'Careful. Text on the left changes what + does!',
 goal:'Follow the line from left to right. Pick the printed text.',
 start:'public class Main {\n  public static void main(String[] args) {\n    System.out.println("Sum: " + 10 + 4);\n  }\n}\n',ans:null,expect:'Sum: 104\n',
 q:'What does the program print?',opts:['Sum: 14','Sum: 104','Sum: 10'],correct:'Sum: 104',
 hints:['Work left to right.','"Sum: " + 10 first. What kind of thing is that?','"Sum: 10" is text, so + 4 glues a 4 on the end.'],
 learn:'Once text is on the left, every + glues. To add first, use brackets: "Sum: " + (10 + 4) prints Sum: 14.'},
{t:'Bug hunt: names',kind:'bug',icon:'\u{1F41E}',intro:'This looks right to me but the compiler cannot find a variable...',
 goal:'Fix the program so the screen shows <code>Score: 10</code>. Variable names must match exactly, letter by letter.',
 start:'public class Main {\n  public static void main(String[] args) {\n    int score = 10;\n    System.out.println("Score: " + scor);\n  }\n}\n',ans:'public class Main {\n  public static void main(String[] args) {\n    int score = 10;\n    System.out.println("Score: " + score);\n  }\n}\n',expect:'Score: 10\n',
 hints:['Read the error: which variable cannot be found?','Compare the name in println with the variable name.','scor should be score'],
 learn:'A variable name must match exactly. One missing letter means a different (unknown) variable.'},
{t:'Mini boss: text and number',kind:'build',icon:'\u{1F451}',intro:'Boss level! Text variable plus number variable.',
 goal:'Make <code>String name = "Ravi";</code> (a variable for text) and <code>int age = 25;</code>. Print <code>Ravi is 25</code>, then <code>Next year: 26</code> (use brackets: <code>(age + 1)</code>).',
 start:'public class Main {\n  public static void main(String[] args) {\n    // make name and age, then print two lines\n  }\n}\n',
 ans:'public class Main {\n  public static void main(String[] args) {\n    String name = "Ravi";\n    int age = 25;\n    System.out.println(name + " is " + age);\n    System.out.println("Next year: " + (age + 1));\n  }\n}\n',expect:'Ravi is 25\nNext year: 26\n',
 hints:['Make two variables: String name = "Ravi"; and int age = 25;','System.out.println(name + " is " + age);','System.out.println("Next year: " + (age + 1));'],
 learn:'String holds text and int holds whole numbers. + glues text; brackets make the maths happen first.'}
,{t:'Bug hunt: capital S',kind:'bug',icon:'\u{1F41E}',intro:'Java is picky about capital letters. Can you spot the wrong one?',
 goal:'This program will not run. Fix it so the screen shows <code>Capital S!</code>. Java is case-sensitive: <code>System</code> and <code>system</code> are different words.',
 start:'public class Main {\n  public static void main(String[] args) {\n    system.out.println("Capital S!");\n  }\n}\n',ans:'public class Main {\n  public static void main(String[] args) {\n    System.out.println("Capital S!");\n  }\n}\n',expect:'Capital S!\n',
 hints:['Read the red error. It talks about capital letters.','Look at the first word on line 3.','Change system to System (capital S).'],
 learn:'Java cares about upper and lower case. System and system are two different names.'},
{t:'Boss: rectangle',kind:'build',icon:'\u{1F451}',intro:'Big boss! Use everything you learned.',
 goal:'Make <code>int width = 6;</code> and <code>int height = 4;</code>. Print <code>Area: 24</code> and <code>Perimeter: 20</code>. Use brackets so the maths happens before the text is glued: <code>"Area: " + (width * height)</code>.',
 start:'public class Main {\n  public static void main(String[] args) {\n    // make width and height, then print Area and Perimeter\n  }\n}\n',
 ans:'public class Main {\n  public static void main(String[] args) {\n    int width = 6;\n    int height = 4;\n    System.out.println("Area: " + (width * height));\n    System.out.println("Perimeter: " + (2 * (width + height)));\n  }\n}\n',expect:'Area: 24\nPerimeter: 20\n',
 hints:['Make two variables: int width = 6; and int height = 4;','System.out.println("Area: " + (width * height));','System.out.println("Perimeter: " + (2 * (width + height)));'],
 learn:'Variables, maths and println together make a real program. Brackets decide what is calculated first.'}
,{t:'Swap two',kind:'build',icon:'\u{1F528}',intro:'Two jars, two values. How do you swap them without losing one?',
 goal:'Swap the values so <code>a</code> becomes 7 and <code>b</code> becomes 3, then print <code>a=7 b=3</code>. Trick: a third jar <code>int temp = a;</code> holds one value safely while you swap.',
 start:'public class Main {\n  public static void main(String[] args) {\n    int a = 3;\n    int b = 7;\n    // swap a and b using temp, then print them\n  }\n}\n',
 ans:'public class Main {\n  public static void main(String[] args) {\n    int a = 3;\n    int b = 7;\n    int temp = a;\n    a = b;\n    b = temp;\n    System.out.println("a=" + a + " b=" + b);\n  }\n}\n',expect:'a=7 b=3\n',
 hints:['Make a third jar: int temp = a;','Now copy: a = b; then b = temp;','Print with System.out.println("a=" + a + " b=" + b);'],
 learn:'To swap two variables you need a third one (temp) so no value is lost.'},
{t:'Predict: divide',kind:'predict',icon:'\u{1F52E}',intro:'Whole numbers have a surprise when you divide. Guess first!',
 goal:'Read the program and pick what it prints.',
 start:'public class Main {\n  public static void main(String[] args) {\n    int x = 7;\n    System.out.println(x / 2);\n  }\n}\n',ans:null,expect:'3\n',
 q:'What does the program print?',opts:['3','3.5','4'],correct:'3',
 hints:['int holds only whole numbers.','7 divided by 2 is 3.5, but a whole-number jar cannot keep the .5','The decimals are thrown away, so the answer is 3.'],
 learn:'Whole-number division throws the decimals away: 7 / 2 is 3, not 3.5.'},
{t:'Bug hunt: brackets',kind:'bug',icon:'\u{1F41E}',intro:'I opened a bracket and never closed it. Help!',
 goal:'This program will not run. Fix it so the screen shows <code>Sum: 11</code>. Brackets always come in pairs: every <code>(</code> needs a <code>)</code>.',
 start:'public class Main {\n  public static void main(String[] args) {\n    int a = 2;\n    int b = 9;\n    System.out.println("Sum: " + (a + b);\n  }\n}\n',ans:'public class Main {\n  public static void main(String[] args) {\n    int a = 2;\n    int b = 9;\n    System.out.println("Sum: " + (a + b));\n  }\n}\n',expect:'Sum: 11\n',
 hints:['Read the red error: it talks about a bracket.','Count the ( and ) on line 5.','Add one ) at the end of the sum.'],
 learn:'Every opening bracket needs a closing one. The compiler counts them.'},
{t:'Total and average',kind:'build',icon:'\u{1F528}',intro:'Three prices to add up. Then share the total equally!',
 goal:'Three items cost <code>a = 12</code>, <code>b = 8</code>, <code>c = 5</code>. Make <code>total</code> by adding them. Print <code>Total: 25</code> and <code>Average: 8</code> (total / 3; whole numbers drop the decimals).',
 start:'public class Main {\n  public static void main(String[] args) {\n    int a = 12;\n    int b = 8;\n    int c = 5;\n    // make total, then print Total and Average\n  }\n}\n',
 ans:'public class Main {\n  public static void main(String[] args) {\n    int a = 12;\n    int b = 8;\n    int c = 5;\n    int total = a + b + c;\n    System.out.println("Total: " + total);\n    System.out.println("Average: " + (total / 3));\n  }\n}\n',expect:'Total: 25\nAverage: 8\n',
 hints:['Make the total: int total = a + b + c;','Print it: System.out.println("Total: " + total);','Average is (total / 3) with brackets.'],
 learn:'Store a result in a variable, then reuse it. 25 / 3 is 8 because whole-number division drops the decimals.'},
{t:'Predict: remainder',kind:'predict',icon:'\u{1F52E}',intro:'The % sign is not about percent here. Guess what it does!',
 goal:'Follow every line in order. Pick the printed number. Hint: <code>%</code> gives what is left over after dividing.',
 start:'public class Main {\n  public static void main(String[] args) {\n    int x = 17;\n    x = x % 5;\n    x = x * 3;\n    System.out.println(x);\n  }\n}\n',ans:null,expect:'6\n',
 q:'What does the program print?',opts:['6','51','10'],correct:'6',
 hints:['Trace x line by line.','17 % 5: 5 fits 3 times (15). What is left over?','Left over is 2. Then 2 * 3 = 6.'],
 learn:'% gives the remainder after dividing. 17 % 5 is 2 because 5 fits 3 times (15) and 2 is left over.'},
{t:'Boss: temperature',kind:'build',icon:'\u{1F451}',intro:'Another boss, and this time you write it from scratch!',
 goal:'Make <code>int celsius = 100;</code> and <code>int fahr = celsius * 9 / 5 + 32;</code>. Print <code>100 C = 212 F</code>. Multiply and divide happen before the plus. No starter code this time: write the whole program yourself.',
 start:'// write the whole program from scratch\n',
 ans:'public class Main {\n  public static void main(String[] args) {\n    int celsius = 100;\n    int fahr = celsius * 9 / 5 + 32;\n    System.out.println(celsius + " C = " + fahr + " F");\n  }\n}\n',expect:'100 C = 212 F\n',
 hints:['Make int celsius = 100;','int fahr = celsius * 9 / 5 + 32;','System.out.println(celsius + " C = " + fahr + " F");'],
 learn:'Order matters: multiply and divide first, then add. This is how real programs convert units.'},
{t:'Seconds in a day',kind:'build',icon:'\u{1F451}',intro:'Now you write it all. No starter code, just you and the compiler!',
 goal:'Write the <b>whole program from scratch</b>. Make <code>int hours = 24;</code> and <code>int seconds = hours * 60 * 60;</code>. Print <code>Seconds: 86400</code>. No starter code this time.',
 start:'// write the whole program from scratch\n',ans:'public class Main {\n  public static void main(String[] args) {\n    int hours = 24;\n    int seconds = hours * 60 * 60;\n    System.out.println("Seconds: " + seconds);\n  }\n}\n',expect:'Seconds: 86400\n',
 hints:['Skeleton: public class Main {, then public static void main(String[] args) {','Inside: int hours = 24; and int seconds = hours * 60 * 60;','System.out.println("Seconds: " + seconds); then close with } and }'],
 learn:'A real program is the same skeleton every time: class, main, your lines. You can now write that skeleton yourself.'},
{t:'Shopping bill',kind:'build',icon:'\u{1F528}',intro:'A shop needs a bill. Write it from scratch!',
 goal:'Write the whole program. Make <code>price = 50</code> and <code>qty = 3</code>. Make <code>total = price * qty</code>, then <code>pay = total - 10</code> (a 10 discount). Print <code>Total: 150</code> and <code>To pay: 140</code>.',
 start:'// write the whole program from scratch\n',ans:'public class Main {\n  public static void main(String[] args) {\n    int price = 50;\n    int qty = 3;\n    int total = price * qty;\n    int pay = total - 10;\n    System.out.println("Total: " + total);\n    System.out.println("To pay: " + pay);\n  }\n}\n',expect:'Total: 150\nTo pay: 140\n',
 hints:['Skeleton first: the class, then main, then the closing } and }','Four variables: price, qty, total (price * qty) and pay (total - 10).','Two println lines: "Total: " + total and "To pay: " + pay.'],
 learn:'Variables can be built from other variables. total uses price and qty, and pay uses total.'},
{t:'Predict: order of maths',kind:'predict',icon:'\u{1F52E}',intro:'Does 2 + 3 * 4 give 20 or 14? Think like a computer!',
 goal:'Follow the maths rules: multiply and divide go before plus and minus. Pick the printed number.',
 start:'public class Main {\n  public static void main(String[] args) {\n    int x = 2 + 3 * 4;\n    System.out.println(x);\n  }\n}\n',ans:null,expect:'14\n',
 q:'What does the program print?',opts:['14','20','24'],correct:'14',
 hints:['Which part happens first: the + or the * ?','3 * 4 is done first, that is 12.','Then 2 + 12 = 14.'],
 learn:'Multiply and divide happen before plus and minus. Use brackets to change the order: (2 + 3) * 4 is 20.'},
{t:'Final boss: digit puzzle',kind:'build',icon:'\u{1F451}',intro:'The last boss has no recipe. Think first, then code!',
 goal:'Open puzzle, no recipe this time. Start with <code>n = 472</code>. Show its three digits on one line with spaces between them (<code>4 7 2</code>), then on the next line the sum of the digits (<code>Sum: 13</code>). <b>You choose the variables and the steps.</b><br><b>Think first:</b> what do you need? A way to get the hundreds digit, the tens digit, the ones digit, and a total. Which of <code>+ - * / %</code> chops the end off a whole number? Which one keeps only the end?',
 start:'// write the whole program from scratch\n',ans:'public class Main {\n  public static void main(String[] args) {\n    int n = 472;\n    int hundreds = n / 100;\n    int tens = n / 10 % 10;\n    int ones = n % 10;\n    System.out.println(hundreds + " " + tens + " " + ones);\n    System.out.println("Sum: " + (hundreds + tens + ones));\n  }\n}\n',expect:'4 7 2\nSum: 13\n',
 hints:['Ask yourself: what is 472 / 100 with whole numbers? Where did the 72 go?','The ones digit is what is left over after dividing by 10. Which sign gives a leftover?','Tens: first chop off the ones (n / 10 gives 47), then keep only its last digit (47 % 10).','Make three variables for the digits, print them with spaces, then print their sum on a second println (use brackets for the sum).'],
 learn:'/ chops the end off a number and % keeps only the end. With those two you can take any number apart, digit by digit. Planning the steps first is what real programmers do.'}
,{t:'Ask a question (if)',kind:'build',icon:'\u{1F6A6}',intro:'Time to teach me to decide! I only act when the answer is yes.',
 goal:'<code>age</code> is 20. Use <code>if</code> to ask a yes/no question: <code>if (age &gt;= 18) { ... }</code>. The block inside <code>{ }</code> runs only when the answer is YES. Print <code>Adult</code>. The sign <code>&gt;=</code> means "bigger than or equal to".',
 start:'public class Main {\n  public static void main(String[] args) {\n    int age = 20;\n    // ask: is age 18 or more? If yes, print Adult\n  }\n}\n',
 ans:'public class Main {\n  public static void main(String[] args) {\n    int age = 20;\n    if (age >= 18) {\n      System.out.println("Adult");\n    }\n  }\n}\n',expect:'Adult\n',
 hints:['Make the question: if (age >= 18) {','Put System.out.println("Adult"); between the { }','Close the block with }. Age is 20, so the answer is YES and it runs.'],
 learn:'if asks a yes/no question. The block { } runs only when the answer is yes. >= means bigger than or equal to.'},
{t:'Predict: which path',kind:'predict',icon:'\u{1F52E}',intro:'Two paths, one question. Which path will I take?',
 goal:'Follow the question. <code>else</code> is the "otherwise" path: it runs when the answer is NO. Pick the printed word.',
 start:'public class Main {\n  public static void main(String[] args) {\n    int x = 7;\n    if (x > 10) {\n      System.out.println("big");\n    } else {\n      System.out.println("small");\n    }\n  }\n}\n',ans:null,expect:'small\n',
 q:'What does the program print?',opts:['small','big','big and small'],correct:'small',
 hints:['Ask the question with x = 7: is 7 greater than 10?','The answer is NO, so the if block is skipped.','NO means the else path runs, so it prints small.'],
 learn:'if runs its block on YES. else is the otherwise path and runs on NO. Never both.'},
{t:'Even or odd',kind:'build',icon:'\u{1F6A6}',intro:'Every number is even or odd. Let me ask the computer!',
 goal:'Print <code>Even</code> if <code>n</code> is even, otherwise <code>Odd</code>. An even number leaves remainder 0 when divided by 2, so ask <code>n % 2 == 0</code>. Two equal signs <code>==</code> ask "is it equal?" (one <code>=</code> puts a value into a variable). Use <code>if</code> ... <code>} else {</code> ... <code>}</code>. Here n is 7.',
 start:'public class Main {\n  public static void main(String[] args) {\n    int n = 7;\n    // print Even or Odd\n  }\n}\n',
 ans:'public class Main {\n  public static void main(String[] args) {\n    int n = 7;\n    if (n % 2 == 0) {\n      System.out.println("Even");\n    } else {\n      System.out.println("Odd");\n    }\n  }\n}\n',expect:'Odd\n',
 hints:['The question is: if (n % 2 == 0) {','Inside print Even. Then close with } else {','Inside else print Odd, then close with }'],
 learn:'== asks "is it equal?". n % 2 == 0 asks "is the remainder 0 after dividing by 2?", which is true for even numbers.'},
{t:'Bug hunt: = or ==',kind:'bug',icon:'\u{1F41E}',intro:'My question looks right but the compiler is upset about an equal sign...',
 goal:'This program will not run. Fix it so the screen shows <code>Five!</code>. One <code>=</code> puts a value into a variable. To ask "is it equal?" you need two: <code>==</code>.',
 start:'public class Main {\n  public static void main(String[] args) {\n    int x = 5;\n    if (x = 5) {\n      System.out.println("Five!");\n    }\n  }\n}\n',
 ans:'public class Main {\n  public static void main(String[] args) {\n    int x = 5;\n    if (x == 5) {\n      System.out.println("Five!");\n    }\n  }\n}\n',expect:'Five!\n',
 hints:['Read the red error. It talks about equal signs.','Look at line 4, inside the ( ).','Change = to == so it asks a question instead of changing x.'],
 learn:'One = stores a value. Two == compare. In Java the compiler stops you, in C it silently does the wrong thing.'},
{t:'Grade chooser (else if)',kind:'build',icon:'\u{1F6A6}',intro:'More than two paths? Chain the questions!',
 goal:'<code>score</code> is 72. Print <code>Grade: A</code> if score is 90 or more, <code>Grade: B</code> if 60 or more, otherwise <code>Grade: C</code>. Add another question with <code>} else if (...) {</code>. Only the FIRST path whose answer is YES runs.',
 start:'public class Main {\n  public static void main(String[] args) {\n    int score = 72;\n    // choose A, B or C\n  }\n}\n',
 ans:'public class Main {\n  public static void main(String[] args) {\n    int score = 72;\n    if (score >= 90) {\n      System.out.println("Grade: A");\n    } else if (score >= 60) {\n      System.out.println("Grade: B");\n    } else {\n      System.out.println("Grade: C");\n    }\n  }\n}\n',expect:'Grade: B\n',
 hints:['First question: if (score >= 90) { ... }','Second question: } else if (score >= 60) { ... }','Last path: } else { ... } prints Grade: C'],
 learn:'else if chains questions. Bolt asks them top to bottom and takes the first YES, then skips the rest.'},
{t:'Boss: FizzBuzz',kind:'build',icon:'\u{1F451}',intro:'A famous puzzle! No recipe, you plan it.',
 goal:'Start with <code>n = 15</code>. If n divides by 3 <b>and</b> by 5, print <code>FizzBuzz</code>. Else if it divides by 3, print <code>Fizz</code>. Else if it divides by 5, print <code>Buzz</code>. Otherwise print n itself. <code>&amp;&amp;</code> means AND: both questions must be YES. n divides by 3 when <code>n % 3 == 0</code>. <b>Which question must you ask first, and why?</b>',
 start:'// write the whole program from scratch\n',
 ans:'public class Main {\n  public static void main(String[] args) {\n    int n = 15;\n    if (n % 3 == 0 && n % 5 == 0) {\n      System.out.println("FizzBuzz");\n    } else if (n % 3 == 0) {\n      System.out.println("Fizz");\n    } else if (n % 5 == 0) {\n      System.out.println("Buzz");\n    } else {\n      System.out.println(n);\n    }\n  }\n}\n',expect:'FizzBuzz\n',
 hints:['15 divides by 3 AND by 5. If you ask "divides by 3?" first, would you ever reach FizzBuzz?','Ask the strictest question first: if (n % 3 == 0 && n % 5 == 0) {','Then } else if (n % 3 == 0) { and } else if (n % 5 == 0) {','The last } else { prints n itself: System.out.println(n);'],
 learn:'Order matters: ask the most specific question first. && joins two questions and needs both to be YES.'},
{t:'Count with while',kind:'build',icon:'\u{1F501}',intro:'Now teach me to repeat things without typing them again and again!',
 goal:'A <code>while</code> loop repeats its block as long as the question is YES. Print the numbers <code>1</code> to <code>5</code>, one per line. Start with <code>i = 1</code>. Inside the loop print <code>i</code>, then add 1 to it with <code>i = i + 1;</code>. Without that line the loop would never stop!',
 start:'public class Main {\n  public static void main(String[] args) {\n    int i = 1;\n    // while i is 5 or less: print i, then add 1 to i\n  }\n}\n',
 ans:'public class Main {\n  public static void main(String[] args) {\n    int i = 1;\n    while (i <= 5) {\n      System.out.println(i);\n      i = i + 1;\n    }\n  }\n}\n',expect:'1\n2\n3\n4\n5\n',
 hints:['The question: while (i <= 5) {','Inside: System.out.println(i); then i = i + 1;','Close the loop with }'],
 learn:'while asks its question before every round. YES means go round again, NO means leave. Something inside must change the variable or it loops forever.'},
{t:'Predict: loop sum',kind:'predict',icon:'\u{1F52E}',intro:'Follow every round of the loop. Keep a running total in your head!',
 goal:'<code>i++</code> is a short way to write <code>i = i + 1</code>. Follow each round and pick the printed number.',
 start:'public class Main {\n  public static void main(String[] args) {\n    int sum = 0;\n    int i = 1;\n    while (i <= 4) {\n      sum = sum + i;\n      i++;\n    }\n    System.out.println(sum);\n  }\n}\n',ans:null,expect:'10\n',
 q:'What does the program print?',opts:['10','4','24'],correct:'10',
 hints:['Write sum and i for every round.','Round 1: sum 0+1 = 1. Round 2: 1+2 = 3.','Round 3: 3+3 = 6. Round 4: 6+4 = 10. Then i is 5 and the loop stops.'],
 learn:'A loop can build up a total round by round. i++ adds 1 to i.'},
{t:'for loop: Hi x3',kind:'build',icon:'\u{1F501}',intro:'A for loop is a while loop with everything packed in one line.',
 goal:'A <code>for</code> loop packs the counter into one line: <code>for (int i = 0; i &lt; 3; i++) { ... }</code>. Three parts split by <code>;</code>: the start (<code>int i = 0</code>), the question (<code>i &lt; 3</code>) and the step (<code>i++</code>). Print <code>Hi</code> three times, one per line.',
 start:'public class Main {\n  public static void main(String[] args) {\n    // loop 3 times and print Hi each time\n  }\n}\n',
 ans:'public class Main {\n  public static void main(String[] args) {\n    for (int i = 0; i < 3; i++) {\n      System.out.println("Hi");\n    }\n  }\n}\n',expect:'Hi\nHi\nHi\n',
 hints:['Write: for (int i = 0; i < 3; i++) {','Inside print: System.out.println("Hi");','Close with }. The counter goes 0, 1, 2 so it runs 3 times.'],
 learn:'for (start; question; step) puts the counter work in one line. Counting from 0 and asking i < 3 runs the block 3 times.'},
{t:'Bug hunt: endless loop',kind:'bug',icon:'\u{1F41E}',intro:'My loop never stops! Help me escape!',
 goal:'This loop never ends, so Bolt gives up after 60 steps. Fix it so the screen shows <code>1</code>, <code>2</code>, <code>3</code>. Something inside the loop must change <code>i</code>, otherwise the question is YES forever.',
 start:'public class Main {\n  public static void main(String[] args) {\n    int i = 1;\n    while (i <= 3) {\n      System.out.println(i);\n    }\n  }\n}\n',
 ans:'public class Main {\n  public static void main(String[] args) {\n    int i = 1;\n    while (i <= 3) {\n      System.out.println(i);\n      i++;\n    }\n  }\n}\n',expect:'1\n2\n3\n',
 hints:['Press Run and watch: does i ever change?','The question i <= 3 stays YES forever if i never grows.','Add i++; inside the loop, after the println.'],
 learn:'Every loop needs something that eventually makes the question NO. Forgetting the step is the classic endless loop.'},
{t:'Sum 1 to 5',kind:'build',icon:'\u{1F501}',intro:'Use a loop to add up numbers, like a running total!',
 goal:'Add 1 + 2 + 3 + 4 + 5 with a loop. Keep a running total in <code>sum</code> (start 0). Each round add the counter to it: <code>sum = sum + i;</code>. After the loop print <code>Sum: 15</code>. Use <code>while</code> or <code>for</code>, your choice.',
 start:'public class Main {\n  public static void main(String[] args) {\n    int sum = 0;\n    // loop i from 1 to 5, adding i to sum\n    // after the loop print Sum: 15\n  }\n}\n',
 ans:'public class Main {\n  public static void main(String[] args) {\n    int sum = 0;\n    for (int i = 1; i <= 5; i++) {\n      sum = sum + i;\n    }\n    System.out.println("Sum: " + sum);\n  }\n}\n',expect:'Sum: 15\n',
 hints:['Make the loop: for (int i = 1; i <= 5; i++) {','Inside: sum = sum + i;','After the closing }, print: System.out.println("Sum: " + sum);'],
 learn:'A loop plus a running total (an accumulator) adds up any list of numbers. Print after the loop, not inside it.'},
{t:'Final boss: factorial',kind:'build',icon:'\u{1F451}',intro:'The last boss of this part. No recipe, just your plan!',
 goal:'The factorial of 5 is 5 x 4 x 3 x 2 x 1. Print <code>Factorial: 120</code>. <b>You choose the variables and the loop.</b> <b>Think first:</b> you need a running answer that you <i>multiply</i> instead of add. What should it start at? (Starting at 0 would stay 0 forever.) Which counter goes from 1 up to 5?',
 start:'// write the whole program from scratch\n',
 ans:'public class Main {\n  public static void main(String[] args) {\n    int result = 1;\n    for (int i = 1; i <= 5; i++) {\n      result = result * i;\n    }\n    System.out.println("Factorial: " + result);\n  }\n}\n',expect:'Factorial: 120\n',
 hints:['What number can you multiply by without changing anything? Start the running answer there.','Make int result = 1; then loop i from 1 to 5.','Inside the loop: result = result * i;','After the loop: System.out.println("Factorial: " + result);'],
 learn:'Like a running total, but multiplying: start at 1 and multiply by each counter. Real programs use this pattern for products, powers and factorials.'}
];

let LANG='c',LEVELS=LEVELS_C;

// ---------- state ----------
let LV=0,trace=[],K=-1,ok=false,timer=null,state='write',attempts=0,hintsUsed=0,usedAnswer=false,predicted=false,sound=false,wrongGuess=0,done=false;
