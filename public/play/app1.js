
const HDR={'stdio.h':{lines:815},'stdlib.h':{lines:1301},'math.h':{lines:1096},'string.h':{lines:373}};
const LEVELS_C=[
{t:'Say hello',kind:'build',icon:'\u{1F528}',intro:'Hi, I am Bolt! I only know what you teach me. Teach me to say Hello.',
 goal:'Make the screen show <code>Hello, World!</code>. <code>printf</code> means "print formatted" and it lives in a library book. Each line ends with <code>;</code>.',
 start:'// type your program here\n',ans:'#include <stdio.h>\nint main(void) {\n  printf("Hello, World!\\n");\n  return 0;\n}\n',expect:'Hello, World!\n',
 hints:['Start with the book: #include <stdio.h>','Then open main: int main(void) {','Inside main: printf("Hello, World!\\n"); and return 0; then }'],
 learn:'#include borrows a library book. printf shouts text. A ; ends every sentence.'},
{t:'Predict: coins',kind:'predict',icon:'\u{1F52E}',intro:'Read my code first. Guess what I will shout. No peeking!',
 goal:'Read the program, pick what the robot will print, then watch it run to check your guess.',
 start:'#include <stdio.h>\nint main(void) {\n  int coins = 5;\n  coins = coins + 3;\n  printf("%d\\n", coins);\n  return 0;\n}\n',ans:null,expect:'8\n',
 q:'What does the robot print?',opts:['8','5','53'],correct:'8',
 hints:['Start with the variable value, then follow each line.','The variable starts at 5. Line 4 adds 3.','5 + 3 = 8'],
 learn:'= means "put into the variable". coins = coins + 3 takes the old value, adds 3, and stores the new value.'},
{t:'Make a variable',kind:'build',icon:'\u{1F528}',intro:'A variable holds one value. Name it, fill it, shout it.',
 goal:'Make a variable <code>age</code> holding 25 and shout <code>Age is 25</code>. <code>int age = 25;</code> makes a whole-number variable: a named box (like a labelled jar) holding one value. <code>%d</code> is the hole where the variable value goes.',
 start:'#include <stdio.h>\nint main(void) {\n  // make the variable, then shout it\n  return 0;\n}\n',ans:'#include <stdio.h>\nint main(void) {\n  int age = 25;\n  printf("Age is %d\\n", age);\n  return 0;\n}\n',expect:'Age is 25\n',
 hints:['Make the variable: int age = 25;','Shout it: printf("Age is %d\\n", age);','Both go between the { } of main.'],
 learn:'int makes a whole-number variable: a named box (like a labelled jar) holding one value. %d inside printf is a hole filled by the variable value.'},
{t:'Bug hunt: ;',kind:'bug',icon:'\u{1F41E}',intro:'Uh oh, my code has a bug and I refuse to start! Find it.',
 goal:'This program will not run. Find the mistake and fix it so the screen shows <code>Bug fixed!</code>. Hint: compilers are picky about punctuation.',
 start:'#include <stdio.h>\nint main(void) {\n  printf("Bug fixed!\\n")\n  return 0;\n}\n',ans:'#include <stdio.h>\nint main(void) {\n  printf("Bug fixed!\\n");\n  return 0;\n}\n',expect:'Bug fixed!\n',
 hints:['Read the red error message. It names the line.','Line 3 is missing something at the end.','Add ; after the closing )'],
 learn:'A missing ; stops the whole compile. The robot never starts, just like in real C.'},
{t:'Change the variable',kind:'build',icon:'\u{1F528}',intro:'Variables can change. The old number is thrown away.',
 goal:'age starts at 25, becomes one more, and the screen shows <code>Age is 25</code> then <code>Next year: 26</code>. <code>age = age + 1;</code> takes the variable value, adds 1 and puts it back.',
 start:'#include <stdio.h>\nint main(void) {\n  int age = 25;\n  printf("Age is %d\\n", age);\n  // add 1 to the variable, then shout again\n  return 0;\n}\n',
 ans:'#include <stdio.h>\nint main(void) {\n  int age = 25;\n  printf("Age is %d\\n", age);\n  age = age + 1;\n  printf("Next year: %d\\n", age);\n  return 0;\n}\n',expect:'Age is 25\nNext year: 26\n',
 hints:['One new line changes the variable: age = age + 1;','Then print again with printf.','Put both lines after the first printf.'],
 learn:'age = age + 1; means: read the variable, add 1, store it back. The variable always holds only the newest value.'},
{t:'Predict: double',kind:'predict',icon:'\u{1F52E}',intro:'Careful. Order matters!',
 goal:'Follow every line in order. Pick the printed number.',
 start:'#include <stdio.h>\nint main(void) {\n  int x = 3;\n  x = x * 2;\n  x = x + 1;\n  printf("%d\\n", x);\n  return 0;\n}\n',ans:null,expect:'7\n',
 q:'What does the robot print?',opts:['7','6','10'],correct:'7',
 hints:['Trace x line by line.','x starts at 3, then x * 2.','3 * 2 = 6, then 6 + 1 = 7'],
 learn:'Run lines top to bottom and update the variable after each one. * means multiply.'},
{t:'Bug hunt: names',kind:'bug',icon:'\u{1F41E}',intro:'This one looks right to me but the robot says a variable is missing...',
 goal:'Fix the program so the screen shows <code>Score: 10</code>. Variable names must match exactly, letter by letter.',
 start:'#include <stdio.h>\nint main(void) {\n  int score = 10;\n  printf("Score: %d\\n", scor);\n  return 0;\n}\n',ans:'#include <stdio.h>\nint main(void) {\n  int score = 10;\n  printf("Score: %d\\n", score);\n  return 0;\n}\n',expect:'Score: 10\n',
 hints:['Read the error: which variable does not exist?','Compare the name in printf with the variable name.','scor should be score'],
 learn:'A variable name must match exactly. One missing letter means a different (unknown) variable.'},
{t:'Mini boss: two variables',kind:'build',icon:'\u{1F451}',intro:'Boss level! Two variables, three answers.',
 goal:'Make variables <code>a = 10</code> and <code>b = 4</code>. Print three lines: <code>Sum: 14</code>, <code>Difference: 6</code>, <code>Product: 40</code>. You can do maths right inside printf, like <code>a + b</code>.',
 start:'#include <stdio.h>\nint main(void) {\n  // make a and b, then print three lines\n  return 0;\n}\n',
 ans:'#include <stdio.h>\nint main(void) {\n  int a = 10;\n  int b = 4;\n  printf("Sum: %d\\n", a + b);\n  printf("Difference: %d\\n", a - b);\n  printf("Product: %d\\n", a * b);\n  return 0;\n}\n',expect:'Sum: 14\nDifference: 6\nProduct: 40\n',
 hints:['Make two variables: int a = 10; and int b = 4;','printf("Sum: %d\\n", a + b);','Use a - b and a * b for the other two lines.'],
 learn:'You can put a sum straight into printf. + - * / % all work on variables.'}
,{t:'Bug hunt: the book',kind:'bug',icon:'\u{1F41E}',intro:'I want to print but I do not know how. Something is missing at the top!',
 goal:'This program will not run. Fix it so the screen shows <code>Book needed!</code>. Hint: <code>printf</code> lives in a library book. A book is borrowed with <code>#include</code> at the very top.',
 start:'int main(void) {\n  printf("Book needed!\\n");\n  return 0;\n}\n',ans:'#include <stdio.h>\nint main(void) {\n  printf("Book needed!\\n");\n  return 0;\n}\n',expect:'Book needed!\n',
 hints:['Read the red error: which word does the robot not know?','printf comes from the stdio.h book.','Add #include <stdio.h> as the very first line.'],
 learn:'Tools like printf come from library books. No #include means the compiler does not know the tool.'},
{t:'Boss: rectangle',kind:'build',icon:'\u{1F451}',intro:'Big boss! Use everything you learned.',
 goal:'Make <code>width = 6</code> and <code>height = 4</code>. Print <code>Area: 24</code> (width * height) and <code>Perimeter: 20</code> (2 * (width + height)). Brackets make the maths inside happen first.',
 start:'#include <stdio.h>\nint main(void) {\n  // make width and height, then print Area and Perimeter\n  return 0;\n}\n',
 ans:'#include <stdio.h>\nint main(void) {\n  int width = 6;\n  int height = 4;\n  printf("Area: %d\\n", width * height);\n  printf("Perimeter: %d\\n", 2 * (width + height));\n  return 0;\n}\n',expect:'Area: 24\nPerimeter: 20\n',
 hints:['Make two variables: int width = 6; and int height = 4;','printf("Area: %d\\n", width * height);','printf("Perimeter: %d\\n", 2 * (width + height));'],
 learn:'Variables, maths and printf together make a real program. Brackets decide what is calculated first.'}
,{t:'Swap two',kind:'build',icon:'\u{1F528}',intro:'Two jars, two values. How do you swap them without losing one?',
 goal:'Swap the values so <code>a</code> becomes 7 and <code>b</code> becomes 3, then print <code>a=7 b=3</code>. Trick: a third jar <code>int temp = a;</code> holds one value safely while you swap.',
 start:'#include <stdio.h>\nint main(void) {\n  int a = 3;\n  int b = 7;\n  // swap a and b using temp, then print them\n  return 0;\n}\n',
 ans:'#include <stdio.h>\nint main(void) {\n  int a = 3;\n  int b = 7;\n  int temp = a;\n  a = b;\n  b = temp;\n  printf("a=%d b=%d\\n", a, b);\n  return 0;\n}\n',expect:'a=7 b=3\n',
 hints:['Make a third jar: int temp = a;','Now copy: a = b; then b = temp;','Print with printf("a=%d b=%d\\n", a, b);'],
 learn:'To swap two variables you need a third one (temp) so no value is lost.'},
{t:'Predict: divide',kind:'predict',icon:'\u{1F52E}',intro:'Whole numbers have a surprise when you divide. Guess first!',
 goal:'Read the program and pick what the robot prints.',
 start:'#include <stdio.h>\nint main(void) {\n  int x = 7;\n  printf("%d\\n", x / 2);\n  return 0;\n}\n',ans:null,expect:'3\n',
 q:'What does the robot print?',opts:['3','3.5','4'],correct:'3',
 hints:['int holds only whole numbers.','7 divided by 2 is 3.5, but a whole-number jar cannot keep the .5','The decimals are thrown away, so the answer is 3.'],
 learn:'Whole-number division throws the decimals away: 7 / 2 is 3, not 3.5.'},
{t:'Bug hunt: the hole',kind:'bug',icon:'\u{1F41E}',intro:'My sentence has a hole but nothing to fill it. Help!',
 goal:'This program will not run. Fix it so the screen shows <code>Sum: 11</code>. Each <code>%d</code> hole needs a value after the text.',
 start:'#include <stdio.h>\nint main(void) {\n  int a = 2;\n  int b = 9;\n  printf("Sum: %d\\n");\n  return 0;\n}\n',ans:'#include <stdio.h>\nint main(void) {\n  int a = 2;\n  int b = 9;\n  printf("Sum: %d\\n", a + b);\n  return 0;\n}\n',expect:'Sum: 11\n',
 hints:['Read the red error: it counts the holes.','The text has one %d but no value follows it.','Add , a + b after the text.'],
 learn:'Every %d hole needs a value after the text. Holes and values must match in number.'},
{t:'Total and average',kind:'build',icon:'\u{1F528}',intro:'Three prices to add up. Then share the total equally!',
 goal:'Three items cost <code>a = 12</code>, <code>b = 8</code>, <code>c = 5</code>. Make <code>total</code> by adding them. Print <code>Total: 25</code> and <code>Average: 8</code> (total / 3; whole numbers drop the decimals).',
 start:'#include <stdio.h>\nint main(void) {\n  int a = 12;\n  int b = 8;\n  int c = 5;\n  // make total, then print Total and Average\n  return 0;\n}\n',
 ans:'#include <stdio.h>\nint main(void) {\n  int a = 12;\n  int b = 8;\n  int c = 5;\n  int total = a + b + c;\n  printf("Total: %d\\n", total);\n  printf("Average: %d\\n", total / 3);\n  return 0;\n}\n',expect:'Total: 25\nAverage: 8\n',
 hints:['Make the total: int total = a + b + c;','Print it: printf("Total: %d\\n", total);','Average is total / 3 inside a second printf.'],
 learn:'Store a result in a variable, then reuse it. 25 / 3 is 8 because whole-number division drops the decimals.'},
{t:'Predict: remainder',kind:'predict',icon:'\u{1F52E}',intro:'The % sign is not about percent here. Guess what it does!',
 goal:'Follow every line in order. Pick the printed number. Hint: <code>%</code> gives what is left over after dividing.',
 start:'#include <stdio.h>\nint main(void) {\n  int x = 17;\n  x = x % 5;\n  x = x * 3;\n  printf("%d\\n", x);\n  return 0;\n}\n',ans:null,expect:'6\n',
 q:'What does the robot print?',opts:['6','51','10'],correct:'6',
 hints:['Trace x line by line.','17 % 5: 5 fits 3 times (15). What is left over?','Left over is 2. Then 2 * 3 = 6.'],
 learn:'% gives the remainder after dividing. 17 % 5 is 2 because 5 fits 3 times (15) and 2 is left over.'},
{t:'Boss: temperature',kind:'build',icon:'\u{1F451}',intro:'Another boss, and this time you write it from scratch!',
 goal:'Make <code>celsius = 100</code> and <code>fahr = celsius * 9 / 5 + 32</code>. Print <code>100 C = 212 F</code>. Multiply and divide happen before the plus. No starter code this time: write the whole program yourself.',
 start:'// write the whole program from scratch\n',
 ans:'#include <stdio.h>\nint main(void) {\n  int celsius = 100;\n  int fahr = celsius * 9 / 5 + 32;\n  printf("%d C = %d F\\n", celsius, fahr);\n  return 0;\n}\n',expect:'100 C = 212 F\n',
 hints:['Make int celsius = 100;','int fahr = celsius * 9 / 5 + 32;','printf("%d C = %d F\\n", celsius, fahr);'],
 learn:'Order matters: multiply and divide first, then add. This is how real programs convert units.'},
{t:'Seconds in a day',kind:'build',icon:'\u{1F451}',intro:'Now you write it all. No starter code, just you and the compiler!',
 goal:'Write the <b>whole program from scratch</b>. Make <code>hours = 24</code> and <code>seconds = hours * 60 * 60</code>. Print <code>Seconds: 86400</code>. No starter code this time.',
 start:'// write the whole program from scratch\n',ans:'#include <stdio.h>\nint main(void) {\n  int hours = 24;\n  int seconds = hours * 60 * 60;\n  printf("Seconds: %d\\n", seconds);\n  return 0;\n}\n',expect:'Seconds: 86400\n',
 hints:['Start the same way every time: #include <stdio.h> then int main(void) {','Inside: int hours = 24; and int seconds = hours * 60 * 60;','printf("Seconds: %d\\n", seconds); then return 0; and }'],
 learn:'A real program is the same skeleton every time: book, main, your lines, return. You can now write that skeleton yourself.'},
{t:'Shopping bill',kind:'build',icon:'\u{1F528}',intro:'A shop needs a bill. Write it from scratch!',
 goal:'Write the whole program. Make <code>price = 50</code> and <code>qty = 3</code>. Make <code>total = price * qty</code>, then <code>pay = total - 10</code> (a 10 discount). Print <code>Total: 150</code> and <code>To pay: 140</code>.',
 start:'// write the whole program from scratch\n',ans:'#include <stdio.h>\nint main(void) {\n  int price = 50;\n  int qty = 3;\n  int total = price * qty;\n  int pay = total - 10;\n  printf("Total: %d\\n", total);\n  printf("To pay: %d\\n", pay);\n  return 0;\n}\n',expect:'Total: 150\nTo pay: 140\n',
 hints:['Skeleton first: #include <stdio.h>, int main(void) {, and the closing }','Four variables: price, qty, total (price * qty) and pay (total - 10).','Two printf lines: "Total: %d" and "To pay: %d".'],
 learn:'Variables can be built from other variables. total uses price and qty, and pay uses total.'},
{t:'Predict: order of maths',kind:'predict',icon:'\u{1F52E}',intro:'Does 2 + 3 * 4 give 20 or 14? Think like a computer!',
 goal:'Follow the maths rules: multiply and divide go before plus and minus. Pick the printed number.',
 start:'#include <stdio.h>\nint main(void) {\n  int x = 2 + 3 * 4;\n  printf("%d\\n", x);\n  return 0;\n}\n',ans:null,expect:'14\n',
 q:'What does the robot print?',opts:['14','20','24'],correct:'14',
 hints:['Which part happens first: the + or the * ?','3 * 4 is done first, that is 12.','Then 2 + 12 = 14.'],
 learn:'Multiply and divide happen before plus and minus. Use brackets to change the order: (2 + 3) * 4 is 20.'},
{t:'Final boss: digit puzzle',kind:'build',icon:'\u{1F451}',intro:'The last boss has no recipe. Think first, then code!',
 goal:'Open puzzle, no recipe this time. Start with <code>n = 472</code>. Show its three digits on one line with spaces between them (<code>4 7 2</code>), then on the next line the sum of the digits (<code>Sum: 13</code>). <b>You choose the variables and the steps.</b><br><b>Think first:</b> what do you need? A way to get the hundreds digit, the tens digit, the ones digit, and a total. Which of <code>+ - * / %</code> chops the end off a whole number? Which one keeps only the end?',
 start:'// write the whole program from scratch\n',ans:'#include <stdio.h>\nint main(void) {\n  int n = 472;\n  int hundreds = n / 100;\n  int tens = n / 10 % 10;\n  int ones = n % 10;\n  printf("%d %d %d\\n", hundreds, tens, ones);\n  printf("Sum: %d\\n", hundreds + tens + ones);\n  return 0;\n}\n',expect:'4 7 2\nSum: 13\n',
 hints:['Ask yourself: what is 472 / 100 with whole numbers? Where did the 72 go?','The ones digit is what is left over after dividing by 10. Which sign gives a leftover?','Tens: first chop off the ones (n / 10 gives 47), then keep only its last digit (47 % 10).','Make three variables for the digits, print them with spaces, then print their sum on a second printf.'],
 learn:'/ chops the end off a number and % keeps only the end. With those two you can take any number apart, digit by digit. Planning the steps first is what real programmers do.'}
,{t:'Ask a question (if)',kind:'build',icon:'\u{1F6A6}',intro:'Time to teach me to decide! I only act when the answer is yes.',
 goal:'<code>age</code> is 20. Use <code>if</code> to ask a yes/no question: <code>if (age &gt;= 18) { ... }</code>. The block inside <code>{ }</code> runs only when the answer is YES. Print <code>Adult</code>. The sign <code>&gt;=</code> means "bigger than or equal to".',
 start:'#include <stdio.h>\nint main(void) {\n  int age = 20;\n  // ask: is age 18 or more? If yes, print Adult\n  return 0;\n}\n',
 ans:'#include <stdio.h>\nint main(void) {\n  int age = 20;\n  if (age >= 18) {\n    printf("Adult\\n");\n  }\n  return 0;\n}\n',expect:'Adult\n',
 hints:['Make the question: if (age >= 18) {','Put printf("Adult\\n"); between the { }','Close the block with }. Age is 20, so the answer is YES and it runs.'],
 learn:'if asks a yes/no question. The block { } runs only when the answer is yes. >= means bigger than or equal to.'},
{t:'Predict: which path',kind:'predict',icon:'\u{1F52E}',intro:'Two paths, one question. Which path will I take?',
 goal:'Follow the question. <code>else</code> is the "otherwise" path: it runs when the answer is NO. Pick the printed word.',
 start:'#include <stdio.h>\nint main(void) {\n  int x = 7;\n  if (x > 10) {\n    printf("big\\n");\n  } else {\n    printf("small\\n");\n  }\n  return 0;\n}\n',ans:null,expect:'small\n',
 q:'What does the robot print?',opts:['small','big','big and small'],correct:'small',
 hints:['Ask the question with x = 7: is 7 greater than 10?','The answer is NO, so the if block is skipped.','NO means the else path runs, so it prints small.'],
 learn:'if runs its block on YES. else is the otherwise path and runs on NO. Never both.'},
{t:'Even or odd',kind:'build',icon:'\u{1F6A6}',intro:'Every number is even or odd. Let me ask the computer!',
 goal:'Print <code>Even</code> if <code>n</code> is even, otherwise <code>Odd</code>. An even number leaves remainder 0 when divided by 2, so ask <code>n % 2 == 0</code>. Two equal signs <code>==</code> ask "is it equal?" (one <code>=</code> puts a value into a variable). Use <code>if</code> ... <code>} else {</code> ... <code>}</code>. Here n is 7.',
 start:'#include <stdio.h>\nint main(void) {\n  int n = 7;\n  // print Even or Odd\n  return 0;\n}\n',
 ans:'#include <stdio.h>\nint main(void) {\n  int n = 7;\n  if (n % 2 == 0) {\n    printf("Even\\n");\n  } else {\n    printf("Odd\\n");\n  }\n  return 0;\n}\n',expect:'Odd\n',
 hints:['The question is: if (n % 2 == 0) {','Inside print Even. Then close with } else {','Inside else print Odd, then close with }'],
 learn:'== asks "is it equal?". n % 2 == 0 asks "is the remainder 0 after dividing by 2?", which is true for even numbers.'},
{t:'Bug hunt: = or ==',kind:'bug',icon:'\u{1F41E}',intro:'My question looks right but the compiler is upset about an equal sign...',
 goal:'This program will not run. Fix it so the screen shows <code>Five!</code>. One <code>=</code> puts a value into a variable. To ask "is it equal?" you need two: <code>==</code>.',
 start:'#include <stdio.h>\nint main(void) {\n  int x = 5;\n  if (x = 5) {\n    printf("Five!\\n");\n  }\n  return 0;\n}\n',
 ans:'#include <stdio.h>\nint main(void) {\n  int x = 5;\n  if (x == 5) {\n    printf("Five!\\n");\n  }\n  return 0;\n}\n',expect:'Five!\n',
 hints:['Read the red error. It talks about equal signs.','Look at line 4, inside the ( ).','Change = to == so it asks a question instead of changing x.'],
 learn:'One = stores a value. Two == compare. Mixing them up is one of the most famous bugs in C.'},
{t:'Grade chooser (else if)',kind:'build',icon:'\u{1F6A6}',intro:'More than two paths? Chain the questions!',
 goal:'<code>score</code> is 72. Print <code>Grade: A</code> if score is 90 or more, <code>Grade: B</code> if 60 or more, otherwise <code>Grade: C</code>. Add another question with <code>} else if (...) {</code>. Only the FIRST path whose answer is YES runs.',
 start:'#include <stdio.h>\nint main(void) {\n  int score = 72;\n  // choose A, B or C\n  return 0;\n}\n',
 ans:'#include <stdio.h>\nint main(void) {\n  int score = 72;\n  if (score >= 90) {\n    printf("Grade: A\\n");\n  } else if (score >= 60) {\n    printf("Grade: B\\n");\n  } else {\n    printf("Grade: C\\n");\n  }\n  return 0;\n}\n',expect:'Grade: B\n',
 hints:['First question: if (score >= 90) { ... }','Second question: } else if (score >= 60) { ... }','Last path: } else { ... } prints Grade: C'],
 learn:'else if chains questions. Bolt asks them top to bottom and takes the first YES, then skips the rest.'},
{t:'Boss: FizzBuzz',kind:'build',icon:'\u{1F451}',intro:'A famous puzzle! No recipe, you plan it.',
 goal:'Start with <code>n = 15</code>. If n divides by 3 <b>and</b> by 5, print <code>FizzBuzz</code>. Else if it divides by 3, print <code>Fizz</code>. Else if it divides by 5, print <code>Buzz</code>. Otherwise print n itself. <code>&amp;&amp;</code> means AND: both questions must be YES. n divides by 3 when <code>n % 3 == 0</code>. <b>Which question must you ask first, and why?</b>',
 start:'// write the whole program from scratch\n',
 ans:'#include <stdio.h>\nint main(void) {\n  int n = 15;\n  if (n % 3 == 0 && n % 5 == 0) {\n    printf("FizzBuzz\\n");\n  } else if (n % 3 == 0) {\n    printf("Fizz\\n");\n  } else if (n % 5 == 0) {\n    printf("Buzz\\n");\n  } else {\n    printf("%d\\n", n);\n  }\n  return 0;\n}\n',expect:'FizzBuzz\n',
 hints:['15 divides by 3 AND by 5. If you ask "divides by 3?" first, would you ever reach FizzBuzz?','Ask the strictest question first: if (n % 3 == 0 && n % 5 == 0) {','Then } else if (n % 3 == 0) { and } else if (n % 5 == 0) {','The last } else { prints n itself: printf("%d\\n", n);'],
 learn:'Order matters: ask the most specific question first. && joins two questions and needs both to be YES.'},
{t:'Count with while',kind:'build',icon:'\u{1F501}',intro:'Now teach me to repeat things without typing them again and again!',
 goal:'A <code>while</code> loop repeats its block as long as the question is YES. Print the numbers <code>1</code> to <code>5</code>, one per line. Start with <code>i = 1</code>. Inside the loop print <code>i</code>, then add 1 to it with <code>i = i + 1;</code>. Without that line the loop would never stop!',
 start:'#include <stdio.h>\nint main(void) {\n  int i = 1;\n  // while i is 5 or less: print i, then add 1 to i\n  return 0;\n}\n',
 ans:'#include <stdio.h>\nint main(void) {\n  int i = 1;\n  while (i <= 5) {\n    printf("%d\\n", i);\n    i = i + 1;\n  }\n  return 0;\n}\n',expect:'1\n2\n3\n4\n5\n',
 hints:['The question: while (i <= 5) {','Inside: printf("%d\\n", i); then i = i + 1;','Close the loop with }'],
 learn:'while asks its question before every round. YES means go round again, NO means leave. Something inside must change the variable or it loops forever.'},
{t:'Predict: loop sum',kind:'predict',icon:'\u{1F52E}',intro:'Follow every round of the loop. Keep a running total in your head!',
 goal:'<code>i++</code> is a short way to write <code>i = i + 1</code>. Follow each round and pick the printed number.',
 start:'#include <stdio.h>\nint main(void) {\n  int sum = 0;\n  int i = 1;\n  while (i <= 4) {\n    sum = sum + i;\n    i++;\n  }\n  printf("%d\\n", sum);\n  return 0;\n}\n',ans:null,expect:'10\n',
 q:'What does the robot print?',opts:['10','4','24'],correct:'10',
 hints:['Write sum and i for every round.','Round 1: sum 0+1 = 1. Round 2: 1+2 = 3.','Round 3: 3+3 = 6. Round 4: 6+4 = 10. Then i is 5 and the loop stops.'],
 learn:'A loop can build up a total round by round. i++ adds 1 to i.'},
{t:'for loop: Hi x3',kind:'build',icon:'\u{1F501}',intro:'A for loop is a while loop with everything packed in one line.',
 goal:'A <code>for</code> loop packs the counter into one line: <code>for (int i = 0; i &lt; 3; i++) { ... }</code>. Three parts split by <code>;</code>: the start (<code>int i = 0</code>), the question (<code>i &lt; 3</code>) and the step (<code>i++</code>). Print <code>Hi</code> three times, one per line.',
 start:'#include <stdio.h>\nint main(void) {\n  // loop 3 times and print Hi each time\n  return 0;\n}\n',
 ans:'#include <stdio.h>\nint main(void) {\n  for (int i = 0; i < 3; i++) {\n    printf("Hi\\n");\n  }\n  return 0;\n}\n',expect:'Hi\nHi\nHi\n',
 hints:['Write: for (int i = 0; i < 3; i++) {','Inside print: printf("Hi\\n");','Close with }. The counter goes 0, 1, 2 so it runs 3 times.'],
 learn:'for (start; question; step) puts the counter work in one line. Counting from 0 and asking i < 3 runs the block 3 times.'},
{t:'Bug hunt: endless loop',kind:'bug',icon:'\u{1F41E}',intro:'My loop never stops! Help me escape!',
 goal:'This loop never ends, so Bolt gives up after 60 steps. Fix it so the screen shows <code>1</code>, <code>2</code>, <code>3</code>. Something inside the loop must change <code>i</code>, otherwise the question is YES forever.',
 start:'#include <stdio.h>\nint main(void) {\n  int i = 1;\n  while (i <= 3) {\n    printf("%d\\n", i);\n  }\n  return 0;\n}\n',
 ans:'#include <stdio.h>\nint main(void) {\n  int i = 1;\n  while (i <= 3) {\n    printf("%d\\n", i);\n    i++;\n  }\n  return 0;\n}\n',expect:'1\n2\n3\n',
 hints:['Press Run and watch: does i ever change?','The question i <= 3 stays YES forever if i never grows.','Add i++; inside the loop, after the printf.'],
 learn:'Every loop needs something that eventually makes the question NO. Forgetting the step is the classic endless loop.'},
{t:'Sum 1 to 5',kind:'build',icon:'\u{1F501}',intro:'Use a loop to add up numbers, like a running total!',
 goal:'Add 1 + 2 + 3 + 4 + 5 with a loop. Keep a running total in <code>sum</code> (start 0). Each round add the counter to it: <code>sum = sum + i;</code>. After the loop print <code>Sum: 15</code>. Use <code>while</code> or <code>for</code>, your choice.',
 start:'#include <stdio.h>\nint main(void) {\n  int sum = 0;\n  // loop i from 1 to 5, adding i to sum\n  // after the loop print Sum: 15\n  return 0;\n}\n',
 ans:'#include <stdio.h>\nint main(void) {\n  int sum = 0;\n  for (int i = 1; i <= 5; i++) {\n    sum = sum + i;\n  }\n  printf("Sum: %d\\n", sum);\n  return 0;\n}\n',expect:'Sum: 15\n',
 hints:['Make the loop: for (int i = 1; i <= 5; i++) {','Inside: sum = sum + i;','After the closing }, print: printf("Sum: %d\\n", sum);'],
 learn:'A loop plus a running total (an accumulator) adds up any list of numbers. Print after the loop, not inside it.'},
{t:'Final boss: factorial',kind:'build',icon:'\u{1F451}',intro:'The last boss of this part. No recipe, just your plan!',
 goal:'The factorial of 5 is 5 x 4 x 3 x 2 x 1. Print <code>Factorial: 120</code>. <b>You choose the variables and the loop.</b> <b>Think first:</b> you need a running answer that you <i>multiply</i> instead of add. What should it start at? (Starting at 0 would stay 0 forever.) Which counter goes from 1 up to 5?',
 start:'// write the whole program from scratch\n',
 ans:'#include <stdio.h>\nint main(void) {\n  int result = 1;\n  for (int i = 1; i <= 5; i++) {\n    result = result * i;\n  }\n  printf("Factorial: %d\\n", result);\n  return 0;\n}\n',expect:'Factorial: 120\n',
 hints:['What number can you multiply by without changing anything? Start the running answer there.','Make int result = 1; then loop i from 1 to 5.','Inside the loop: result = result * i;','After the loop: printf("Factorial: %d\\n", result);'],
 learn:'Like a running total, but multiplying: start at 1 and multiply by each counter. Real programs use this pattern for products, powers and factorials.'}
];
// ---------- shared pieces of the two tiny compilers ----------
const truthy=v=>v===true||(typeof v==='number'&&v!==0);
function unesc(s){return s.replace(/\\n/g,'\n').replace(/\\t/g,'\t').replace(/\\"/g,'"').replace(/\\\\/g,'\\').replace(/%%/g,'%')}
function jun(s){return s.replace(/\\(.)/g,(m,c)=>c==='n'?'\n':c==='t'?'\t':c)}
function mkCtx(lang,errs){const C={lang,errs,scopes:[{}]};C.E=(i,m)=>errs.push({line:i+1,msg:m});
 C.look=n=>{for(let k=C.scopes.length-1;k>=0;k--)if(n in C.scopes[k])return C.scopes[k][n];return undefined};
 C.put=(n,t)=>{C.scopes[C.scopes.length-1][n]=t};return C}
// expression parser: + - * / %  < > <= >= == !=  && || !   returns {ty,fn} or null (error already recorded)
function parseExpr(str,i,C){
 const J=C.lang==='java',t=str.match(/"(?:[^"\\]|\\.)*"|&&|\|\||==|!=|<=|>=|\d+|[A-Za-z_]\w*|[()+\-*\/%<>!=]|\S/g)||[];let p=0,bad=false;
 const R=J?(b=>b):(b=>b?1:0),BT=J?'boolean':'int';
 const fail=m=>{if(!bad)C.E(i,m);bad=true;return {ty:'int',fn:()=>0}};
 function prim(){const k=t[p++];
  if(k===undefined)return fail(J?'The line stops in the middle of an expression.':'The line stops in the middle of a sum.');
  if(k[0]==='"'){if(!J)return fail('Text in quotes cannot be used inside a calculation here.');const v=jun(k.slice(1,-1));return {ty:'String',fn:()=>v}}
  if(/^\d+$/.test(k)){const v=+k;return {ty:'int',fn:()=>v}}
  if(k==='('){const e=or();if(t[p++]!==')')return fail('A ( was opened but never closed with ).');return e}
  if(/^[A-Za-z_]/.test(k)){const ty=C.look(k);if(ty===undefined)return fail(J?`Cannot find symbol: the variable "${k}" does not exist. Declare it first, for example: int ${k} = 0;`:`The variable "${k}" does not exist yet. Make it first, for example: int ${k} = 0;`);if(ty!=='int[]')return {ty,fn:env=>env[k]};
   if(t[p++]!=='[')return fail(`"${k}" is a list of numbers. Say which box you want, for example: ${k}[0]`);
   const at=or();if(t[p++]!==']')return fail('A [ was opened but never closed with ].');if(J&&at.ty!=='int')return fail('The box number inside [ ] must be a whole number.');
   return {ty:'int',fn:env=>{const a=env[k],n=at.fn(env);if(n<0||n>=a.length)throw new Error(`There is no box ${n} in ${k}. Its boxes are 0 to ${a.length-1}.`);return a[n]}}}
  return fail(`I did not expect "${k}" here.`)}
 function un(){
  if(t[p]==='-'){p++;const e=un();if(J&&e.ty!=='int')return fail('The minus sign only works on numbers.');return {ty:'int',fn:env=>-e.fn(env)}}
  if(t[p]==='!'){p++;const e=un();if(J&&e.ty!=='boolean')return fail('! flips a yes/no answer, so it needs a yes/no question after it.');return {ty:BT,fn:env=>R(!truthy(e.fn(env)))}}
  return prim()}
 function mul(){let a=un();while(['*','/','%'].includes(t[p])){const o=t[p++],b=un(),x=a;if(J&&(x.ty!=='int'||b.ty!=='int'))fail(`The operator ${o} only works on numbers, not text.`);
  a={ty:'int',fn:env=>{const l=x.fn(env),r=b.fn(env);if(o!=='*'&&r===0)throw new Error(J?'ArithmeticException: / by zero':'Divide by zero');return o==='*'?(l*r)|0:o==='/'?(l/r)|0:l%r}}}return a}
 function add(){let a=mul();while(t[p]==='+'||t[p]==='-'){const o=t[p++],b=mul(),x=a;
  if(o==='+'){const ty=(x.ty==='String'||b.ty==='String')?'String':'int';if(J&&ty==='int'&&(x.ty!=='int'||b.ty!=='int'))fail('The operator + only works on numbers or text.');a={ty,fn:env=>ty==='String'?String(x.fn(env))+String(b.fn(env)):(x.fn(env)+b.fn(env))|0}}
  else{if(J&&(x.ty!=='int'||b.ty!=='int'))fail('The operator - only works on numbers, not text.');a={ty:'int',fn:env=>(x.fn(env)-b.fn(env))|0}}}return a}
 function rel(){let a=add();while(['<','>','<=','>='].includes(t[p])){const o=t[p++],b=add(),x=a;if(J&&(x.ty!=='int'||b.ty!=='int'))fail(`${o} compares numbers, but one side is not a number.`);
  a={ty:BT,fn:env=>{const l=x.fn(env),r=b.fn(env);return R(o==='<'?l<r:o==='>'?l>r:o==='<='?l<=r:l>=r)}}}return a}
 function eq(){let a=rel();while(t[p]==='=='||t[p]==='!='){const o=t[p++],b=rel(),x=a;if(J&&(x.ty!==b.ty||x.ty==='String'))fail(x.ty==='String'?'Text cannot be compared with == in this lab. Compare numbers.':'Both sides of '+o+' must be the same kind of thing.');
  a={ty:BT,fn:env=>{const l=x.fn(env),r=b.fn(env);return R(o==='=='?l===r:l!==r)}}}return a}
 function and(){let a=eq();while(t[p]==='&&'){p++;const b=eq(),x=a;if(J&&(x.ty!=='boolean'||b.ty!=='boolean'))fail('&& joins two yes/no questions, like a > 1 && b < 5.');a={ty:BT,fn:env=>R(truthy(x.fn(env))&&truthy(b.fn(env)))}}return a}
 function or(){let a=and();while(t[p]==='||'){p++;const b=and(),x=a;if(J&&(x.ty!=='boolean'||b.ty!=='boolean'))fail('|| joins two yes/no questions, like a > 1 || b < 5.');a={ty:BT,fn:env=>R(truthy(x.fn(env))||truthy(b.fn(env)))}}return a}
 const e=or();
 if(!bad&&p<t.length){if(t[p]==='=')fail('A single = puts a value into a variable. To ask "are these equal?" write == (two equal signs).');else fail(`I did not expect "${t[p]}" here. `+(J?'Did you forget a + between the parts?':'Did you forget an operator like + or -?'))}
 return bad?null:e}
// {1, 2, 3} on a declaration line: returns the declare step, or null (error already recorded)
function declList(name,size,body,i,C){
 if(C.look(name)!==undefined){C.E(i,`The variable "${name}" already exists. Pick another name.`);return null}
 const items=body.split(',').map(x=>parseExpr(x.trim(),i,C));if(items.some(x=>!x))return null;
 if(items.some(x=>C.lang==='java'&&x.ty!=='int')){C.E(i,'Only whole numbers can go in an int list.');return null}
 if(size&&+size!==items.length){C.E(i,`You asked for ${size} boxes but gave ${items.length} numbers.`);return null}
 C.put(name,'int[]');return {line:i+1,type:'decl',name,fn:env=>items.map(x=>x.fn(env)),vtype:'int'}}
// x++  x--  x += e  x = e   (used for plain statements and for the last part of a for line)
function updStmt(str,i,C,loop){
 const J=C.lang==='java';let m;const E=C.E;
 const known=n=>{const ty=C.look(n);if(ty===undefined){E(i,J?`Cannot find symbol: the variable "${n}" does not exist. Declare it first, for example: int ${n} = 0;`:`The variable "${n}" does not exist yet. Make it first: int ${n} = 0;`);return null}return ty};
 if(m=str.match(/^([A-Za-z_]\w*)\s*(\+\+|--)$/)){const n=m[1],ty=known(n);if(ty===null)return null;if(ty!=='int'){E(i,m[2]+' only works on number variables.');return null}const d=m[2]==='++'?1:-1;return {line:i+1,type:'set',name:n,fn:env=>(env[n]+d)|0,loop}}
 if(m=str.match(/^([A-Za-z_]\w*)\s*([+\-*\/%]?)=(?!=)\s*(.+)$/)){const n=m[1],op=m[2],ty=known(n);if(ty===null)return null;
  const e=parseExpr(m[3],i,C);if(!e)return null;
  if(op){if(ty!=='int'){E(i,op+'= only works on number variables.');return null}if(J&&e.ty!=='int'){E(i,`Incompatible types: ${e.ty} cannot be converted to int.`);return null}
   return {line:i+1,type:'set',name:n,loop,fn:env=>{const l=env[n],r=e.fn(env);if((op==='/'||op==='%')&&r===0)throw new Error(J?'ArithmeticException: / by zero':'Divide by zero');return op==='+'?(l+r)|0:op==='-'?(l-r)|0:op==='*'?(l*r)|0:op==='/'?(l/r)|0:l%r}}}
  if(J&&e.ty!==ty){E(i,`Incompatible types: ${e.ty} cannot be converted to ${ty}.`);return null}
  return {line:i+1,type:'set',name:n,fn:e.fn,loop}}
 E(i,'The last part of a for line changes the counter, like i++ or i += 2');return null}
