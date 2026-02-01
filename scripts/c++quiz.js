const quizData = [
    {
        question: "Who created C++?",
        answers: ["Dennis Ritchie", "Bjarne Stroustrup", "James Gosling", "Guido van Rossum"],
        correct: "Bjarne Stroustrup"
    },
    {
        question: "Which of the following is the correct extension for C++ files?", 
        answers: [".c", ".cpp", ".java", ".hpp"],
        correct: ".cpp"
    },
    {
        question: "Which of the following is NOT a valid C++ keyword?",
        answers: ["new", "delete", "malloc", "friend"],
        correct: "malloc"
    },
    {
        question: "Which operator is used for dynamic memory allocation in C++?",
        answers: ["malloc", "new", "alloc", "calloc"],
        correct: "new"
    },
    {
        question: "Which of the following is NOT a feature of C++?",
        answers: ["Object-oriented programming", "Platform independence", "Polymorphism", "Encapsulation"],
        correct: "Platform independence"
    },
    {
        question: "Which function is used to get input from the user in C++?",
        answers: ["input()", "cin", "scanf()", "read()"],
        correct: "cin"
    },
    {
        question: "What is the default access specifier for members of a class in C++?",
        answers: ["public", "private", "protected", "None"],
        correct: "private"
    },
    {
        question: "Which of the following loops is guaranteed to execute at least once?",
        answers: ["for", "while", "do-while", "None"],
        correct: "do-while"
    },
    {
        question: "Which of the following concepts allows multiple functions to have the same name in C++?",
        answers: ["Encapsulation", "Inheritance", "Polymorphism", "Function Overloading"],
        correct: "Function Overloading"
    },
    {
        question: "Which of the following is NOT a valid C++ data type?",
        answers: ["int", "char", "float", "string"],
        correct: "string"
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
