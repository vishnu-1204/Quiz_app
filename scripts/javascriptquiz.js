const quizData = [
    {
        question: "Who created JavaScript?",
        answers: ["Brendan Eich", "James Gosling", "Guido van Rossum", "Dennis Ritchie"],
        correct: "Brendan Eich"
    },
    {
        question: "Which of the following is the correct extension for JavaScript files?", 
        answers: [".java", ".js", ".script", ".jsx"],
        correct: ".js"
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        answers: ["var", "let", "const", "All of the above"],
        correct: "All of the above"
    },
    {
        question: "What will be the output of console.log(typeof null);?",
        answers: ["null", "undefined", "object", "string"],
        correct: "object"
    },
    {
        question: "Which function is used to display data in the console?",
        answers: ["print()", "console.log()", "display()", "write()"],
        correct: "console.log()"
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        answers: ["//", "/* */", "#", "--"],
        correct: "//"
    },
    {
        question: "What will `Boolean(\"false\")` return?",
        answers: ["true", "false", '"false"', "Error"],
        correct: "true"
    },
    {
        question: "Which of the following methods is used to remove the last element from an array?",
        answers: ["shift()", "pop()", "slice()", "remove()"],
        correct: "pop()"
    },
    {
        question: "What is the purpose of the `this` keyword in JavaScript?",
        answers: ["Refers to the global object", "Refers to the current object", "Refers to the parent object", "Refers to the previous object"],
        correct: "Refers to the current object"
    },
    {
        question: "Which JavaScript method is used to call a function after a specific time interval?",
        answers: ["setTimeout()", "setInterval()", "delay()", "wait()"],
        correct: "setTimeout()"
    }
];
let currentQuestionIndex = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");
const resultContainer = document.getElementById("result-container");
const resultText = document.getElementById("result-text");
const restartBtn = document.getElementById("restart-btn");

function loadQuestion() {
    clearState();
    const currentQuestion = quizData[currentQuestionIndex];
    questionEl.textContent = currentQuestion.question;
    
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer;
        button.classList.add("block", "w-full", "text-left", "py-2", "px-4", "border", "rounded", "hover:bg-gray-200");
        button.addEventListener("click", () => selectAnswer(answer, button));
        answersEl.appendChild(button);
    });
}

function selectAnswer(answer, button) {
    const correct = quizData[currentQuestionIndex].correct;
    
    if (answer === correct) {
        button.classList.add("bg-green-500", "text-white");
        score++;
    } else {
        button.classList.add("bg-red-500", "text-white");
    }
    
    document.querySelectorAll("#answers button").forEach(btn => btn.disabled = true);
    nextBtn.classList.remove("hidden");
}

function clearState() {
    answersEl.innerHTML = "";
    nextBtn.classList.add("hidden");
}

nextBtn.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    document.getElementById("quiz-container").classList.add("hidden");
    resultContainer.classList.remove("hidden");
    resultText.textContent = `You scored ${score} out of ${quizData.length}!`;
}

restartBtn.addEventListener("click", () => {
    currentQuestionIndex = 0;
    score = 0;
    resultContainer.classList.add("hidden");
    document.getElementById("quiz-container").classList.remove("hidden");
    loadQuestion();
});

loadQuestion();
