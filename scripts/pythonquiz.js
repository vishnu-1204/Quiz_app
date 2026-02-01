const quizData = [
    {
        question: "Who created Python?",
        answers: ["Dennis Ritchie", "James Gosling", "Guido van Rossum", "Bjarne Stroustrup"],
        correct: "Guido van Rossum"
    },
    {
        question: "What is the correct file extension for Python files?", 
        answers: [".py", ".python", ".pyt", ".pt"],
        correct: ".py"
    },
    {
        question: "Which of the following is used to take input from the user in Python?",
        answers: ["input()", "scan()", "cin", "read()"],
        correct: "input()"
    },
    {
        question: "What will be the output of print(type(10)) in Python?",
        answers: ["int", "float", "str", "bool"],
        correct: "int"
    },
    {
        question: "Which symbol is used for single-line comments in Python?",
        answers: ["//", "#", "<!-- -->", "--"],
        correct: "#"
    },
    {
        question: "What is the output of bool([]) in Python?",
        answers: ["True", "False", "None", "Error"],
        correct: "False"
    },
    {
        question: "Which of the following is NOT a valid variable name in Python?",
        answers: ["my_var", "2var", "_var", "var2"],
        correct: "2var"
    },
    {
        question: "Which keyword is used to define a function in Python?",
        answers: ["define", "def", "func", "function"],
        correct: "def"
    },
    {
        question: "Which of the following is a mutable data type in Python?",
        answers: ["tuple", "string", "list", "int"],
        correct: "list"
    },
    {
        question: "What will print(\"Hello\"[-1]) output?",
        answers: ["H", "e", "o", "Error"],
        correct: "o"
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
