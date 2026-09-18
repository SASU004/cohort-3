import { quizData } from "./data.js";
const question = document.querySelector(".question")
const options = document.querySelectorAll(".option")

for(let i=0;i<quizData.length;i++){
    question.innerHTML=quizData[i].question;
    console.log(question.innerHTML)
    options[0].innerHTML=quizData[i].a;
    console.log(options[0]);
    options[1].innerHTML=quizData[i].b;
    console.log(options[0]);
    options[2].innerHTML=quizData[i].c;
    console.log(options[0]);
    options[3].innerHTML=quizData[i].d;
    console.log(options[0]);
}