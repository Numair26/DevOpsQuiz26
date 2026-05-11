const quizData = [

{
question: "What does CI stand for?",

options: [
"Continuous Integration",
"Code Inspection",
"Central Infrastructure",
"Continuous Internet"
],

answer: 0
},

{
question: "Which tool is used for containerization?",

options: [
"Git",
"Docker",
"Jenkins",
"Ansible"
],

answer: 1
},

{
question: "Which tool is used for automation?",

options: [
"Ansible",
"HTML",
"CSS",
"MySQL"
],

answer: 0
},

{
question: "Which command is used to clone a Git repository?",

options: [
"git push",
"git clone",
"git init",
"git commit"
],

answer: 1
},

{
question: "Which platform is commonly used for CI/CD?",

options: [
"Photoshop",
"Jenkins",
"MS Word",
"Excel"
],

answer: 1
}

];

let currentQuestion = 0;

let score = 0;

const questionEl =
document.getElementById("question");

const optionEls =
document.querySelectorAll(".option");

loadQuestion();

function loadQuestion(){

const currentQuiz =
quizData[currentQuestion];

questionEl.innerText =
currentQuiz.question;

optionEls.forEach((btn,index)=>{

btn.innerText =
currentQuiz.options[index];

});

}

function checkAnswer(index){

if(index ===
quizData[currentQuestion].answer){

score++;

}

currentQuestion++;

if(currentQuestion < quizData.length){

loadQuestion();

}

else{

localStorage.setItem("score",score);

window.location.href =
"result.html";

}

}