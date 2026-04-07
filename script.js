
const questions={

"What is HTML?":
"HTML is used to structure web pages.",

"What is CSS?":
"CSS is used to style web pages.",

"What is JavaScript?":
"JavaScript adds interactivity to websites.",

"What is Python?":
"Python is a popular programming language.",

"What is a variable?":
"A variable stores data values.",

"What is a function?":
"A function is reusable block of code.",

"What is an array?":
"Array stores multiple values in one variable.",

"What is loop?":
"Loop runs code repeatedly.",

"What is if statement?":
"If statement checks condition.",

"What is Boolean?":
"Boolean has true or false value.",

"What is API?":
"API allows software communication.",

"What is Git?":
"Git tracks code changes.",

"What is GitHub?":
"GitHub hosts code online.",

"What is IDE?":
"IDE is software for coding.",

"What is syntax?":
"Syntax is coding rules.",

"What is debugging?":
"Debugging means fixing errors.",

"What is frontend?":
"Frontend is visible part of website.",

"What is backend?":
"Backend handles logic and database.",

"What is database?":
"Database stores information.",

"What is SQL?":
"SQL manages databases.",

"What is JSON?":
"JSON stores structured data.",

"What is DOM?":
"DOM represents webpage structure.",

"What is event in JS?":
"Event is user action like click.",

"What is class?":
"Class is blueprint for objects.",

"What is object?":
"Object is instance of class.",

"What is inheritance?":
"Inheritance allows reuse of code.",

"What is framework?":
"Framework helps build apps faster.",

"What is library?":
"Library gives ready functions.",

"What is compiler?":
"Compiler converts code to machine language.",

"What is interpreter?":
"Interpreter executes code line by line.",

"What is localhost?":
"Localhost means your computer server.",

"What is responsive design?":
"Responsive design adapts to screen size.",

"What is Bootstrap?":
"Bootstrap is CSS framework.",

"What is React?":
"React is JS library for UI.",

"What is Node.js?":
"Node.js runs JS on server.",

"What is npm?":
"npm installs packages.",

"What is version control?":
"Version control tracks file changes.",

"What is open source?":
"Open source code is public.",

"What is Stack Overflow?":
"Stack Overflow helps programmers.",

"What is comment in code?":
"Comment explains code.",

"What is string?":
"String is text data.",

"What is integer?":
"Integer is whole number.",

"What is float?":
"Float is decimal number.",

"What is operator?":
"Operator performs operations.",

"What does == mean?":
"== checks equality.",

"What does != mean?":
"!= checks not equal.",

"What does && mean?":
"&& means AND condition.",

"What does || mean?":
"|| means OR condition.",

"What is null?":
"Null means empty value.",

"What is undefined?":
"Undefined means no value assigned."

};

const qBox=document.getElementById("question-box");
const chat=document.getElementById("chat-box");

for(let q in questions){

let btn=document.createElement("button");
btn.innerText=q;

btn.onclick=()=>{

let qMsg=document.createElement("div");
qMsg.className="msg";
qMsg.innerText="👨‍💻 "+q;

let aMsg=document.createElement("div");
aMsg.className="msg";
aMsg.innerText="🤖 "+questions[q];

chat.appendChild(qMsg);
chat.appendChild(aMsg);

chat.scrollTop=chat.scrollHeight;

};

qBox.appendChild(btn);

}