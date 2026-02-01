const quizData = [
    {
        question: "Who created the R programming language?",
        answers: ["Ross Ihaka & Robert Gentleman", "Guido van Rossum", "Dennis Ritchie", "Bjarne Stroustrup"],
        correct: "Ross Ihaka & Robert Gentleman"
    },
    {
        question: "Which file extension is used for R script files?", 
        answers: [".r", ".R", ".rscript", ".Rscript"],
        correct: ".R"
    },
    {
        question: "Which function is used to print output in R?",
        answers: ["print()", "echo()", "display()", "show()"],
        correct: "print()"
    },
    {
        question: "Which of the following is NOT a valid data type in R?",
        answers: ["Integer", "Character", "Boolean", "Array"],
        correct: "Array"
    },
    {
        question: "Which function is used to read a CSV file in R?",
        answers: ["read.csv()", "load.csv()", "import.csv()", "csv.read()"],
        correct: "read.csv()"
    },
    {
        question: "Which symbol is used for assignment in R?",
        answers: ["=", "->", "<-", "=="],
        correct: "<-"
    },
    {
        question: "Which function is used to check the structure of a data frame in R?",
        answers: ["summary()", "str()", "info()", "describe()"],
        correct: "str()"
    },
    {
        question: "Which package is used for data visualization in R?",
        answers: ["dplyr", "ggplot2", "caret", "tidyverse"],
        correct: "ggplot2"
    },
    {
        question: "Which function is used to create a sequence of numbers in R?",
        answers: ["seq()", "range()", "sequence()", "generate()"],
        correct: "seq()"
    },
    {
        question: "What will `mean(c(2,4,6,8))` return in R?",
        answers: ["5", "4", "6", "None"],
        correct: "5"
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
