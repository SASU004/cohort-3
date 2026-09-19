import { quizData } from "./data.js";
const question = document.querySelector(".question")
const options = document.querySelectorAll(".option")
const submit = document.querySelector(".submit");
const result = document.querySelector(".result");

let questionNumber = 0;
let selectedAnswer = null;
let score = 0;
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



submit.addEventListener("click", () => {
    const currentQuestion = quizData[questionNumber];

    if (currentQuestion.correct === selectedAnswer) {
        score++;
        console.log("Correct");
    } else {
        console.log("Wrong");
    }

    console.log("Score:", score);

    questionNumber++;
    selectedAnswer = null;

    options.forEach((option) => {
        option.classList.remove("selected");
    });

    if (questionNumber < quizData.length) {
        loadQuestion();
    } else {
       question.style.display = "none";

        options.forEach((option) => {
            option.style.display = "none";
        });

        submit.style.display = "none";

        result.innerHTML = `Your score is ${score}/${quizData.length}`;
    }
});

loadQuestion();