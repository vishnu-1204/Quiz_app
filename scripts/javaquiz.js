const quizData = [
    {
        question: "Who is the creator of Java?",
        answers: ["James Gosling", "Bjarne Stroustrup", "Guido van Rossum", "Dennis Ritchie"],
        correct: "James Gosling"
    },
    {
        question: "Which of the following is the correct file extension for Java files?",
        answers: [".java", ".jav", ".class", ".js"],
        correct: ".java"
    },
    {
        question: "Which keyword is used to define a constant variable in Java?",
        answers: ["final", "const", "static", "var"],
        correct: "final"
    },
    {
        question: "Which of the following is NOT a primitive data type in Java?",
        answers: ["int", "float", "String", "double"],
        correct: "String"
    },
    {
        question: "Which function is used to take input from the user in Java?",
        answers: ["input()", "scan()", "Scanner.next()", "cin"],
        correct: "Scanner.next()"
    },
    {
        question: "Which of the following is NOT a Java access modifier?",
        answers: ["private", "protected", "public", "global"],
        correct: "global"
    },
    {
        question: "Which of the following loops is guaranteed to execute at least once in Java?",
        answers: ["for", "while", "do-while", "None"],
        correct: "do-while"
    },
    {
        question: "Which keyword is used to inherit a class in Java?",
        answers: ["extends", "implements", "inherits", "super"],
        correct: "extends"
    },
    {
        question: "Which package is automatically imported in every Java program?",
        answers: ["java.io", "java.net", "java.lang", "java.util"],
        correct: "java.lang"
    },
    {
        question: "Which of the following is NOT a feature of Java?",
        answers: ["Platform-independent", "Object-oriented", "Multi-threaded", "Low-level memory management"],
        correct: "Low-level memory management"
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
