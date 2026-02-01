const quizData = [
    {
        question: "What does HTML stand for?",
        answers: ["Hyper Text Markup Language", "Hyperlinks and Text Markup Language", "Home Tool Markup Language", "High Text Machine Language"],
        correct: "Hyper Text Markup Language"
    },
    {
        question: "Which HTML tag is used to define an internal style sheet?",
        answers: ["<script>", "<style>", "<css>", "<stylesheet>"],
        correct: "<style>"
    },
    {
        question: "Which tag is used to create a hyperlink in HTML?",
        answers: ["<a>", "<link>", "<href>", "<hyperlink>"],
        correct: "<a>"
    },
    {
        question: "Which attribute is used to specify an image source in the <img> tag?",
        answers: ["href", "src", "alt", "link"],
        correct: "src"
    },
    {
        question: "Which HTML tag is used for creating a numbered list?",
        answers: ["<ol>", "<ul>", "<li>", "<list>"],
        correct: "<ol>"
    },
    {
        question: "Which tag is used to create a table in HTML?",
        answers: ["<table>", "<tr>", "<td>", "<tab>"],
        correct: "<table>"
    },
    {
        question: "What is the correct way to add a background color in HTML?",
        answers: ["<body bg='blue'>", "<body style='background-color:blue;'>", "<background>blue</background>", "<body color='blue'>"],
        correct: "<body style='background-color:blue;'>"
    },
    {
        question: "Which tag is used to define the largest heading in HTML?",
        answers: ["<h1>", "<h6>", "<head>", "<header>"],
        correct: "<h1>"
    },
    {
        question: "Which of the following is used to create a line break in HTML?",
        answers: ["<br>", "<break>", "<lb>", "<newline>"],
        correct: "<br>"
    },
    {
        question: "Which doctype declaration is correct for HTML5?",
        answers: ["<!DOCTYPE html>", "<!DOCTYPE HTML5>", "<!DOCTYPE html PUBLIC>", "<DOCTYPE html5>"],
        correct: "<!DOCTYPE html>"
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
