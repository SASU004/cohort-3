import { quizData } from "./data.js";
const question = document.querySelector(".question")
const options = document.querySelectorAll(".option")

let questionNumber = 0;
let selectedAnswer = null;

function loadQuestion() {
    const currentQuestion = quizData[questionNumber];

    question.innerHTML = currentQuestion.question;

    options[0].innerHTML = currentQuestion.a;
    options[1].innerHTML = currentQuestion.b;
    options[2].innerHTML = currentQuestion.c;
    options[3].innerHTML = currentQuestion.d;
}

options.forEach((option) => {
    option.addEventListener("click", () => {

        // 2. for first pass this doesnt work 
        options.forEach((option) => {
            //remove the selected class cause we are clicking on other option 
            option.classList.remove("selected");
        });

        // 1. First pass comes striaght here 
        //basically add a class called selected to the option clicked in its 
        // html classes already present invoked using classList built in  
        option.classList.add("selected");

        selectedAnswer = option.classList[0];
            
        console.log(selectedAnswer);
    });
});

loadQuestion();