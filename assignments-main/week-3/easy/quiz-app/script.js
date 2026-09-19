import { quizData } from "./data.js";
const question = document.querySelector(".question")
const options = document.querySelectorAll(".option")

let questionNumber =0;
let selectedAnswer= null;
function loadQuestion(){
    const currentQuestion= quizData[questionNumber];
    question.innerHTML= currentQuestion.question;
    options[0].innerHTML=currentQuestion.a;
    options[1].innerHTML=currentQuestion.b;
    options[2].innerHTML=currentQuestion.c;
    options[3].innerHTML=currentQuestion.d;
}

loadQuestion();