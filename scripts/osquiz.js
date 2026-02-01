const quizData = [
    {
        question: "Which of the following is an example of an operating system?",
        answers: ["Windows", "Microsoft Office", "Google Chrome", "Intel"],
        correct: "Windows"
    },
    {
        question: "Which of the following is NOT a type of operating system?",
        answers: ["Real-time OS", "Batch OS", "Multi-threaded OS", "Dual-core OS"],
        correct: "Dual-core OS"
    },
    {
        question: "Which part of the operating system interacts directly with hardware?",
        answers: ["Kernel", "Shell", "Application software", "Device driver"],
        correct: "Kernel"
    },
    {
        question: "Which scheduling algorithm selects the process with the shortest remaining time?",
        answers: ["FCFS", "Round Robin", "SJF", "Priority Scheduling"],
        correct: "SJF"
    },
    {
        question: "Which memory management technique reduces fragmentation by shifting processes?",
        answers: ["Paging", "Segmentation", "Compaction", "Swapping"],
        correct: "Compaction"
    },
    {
        question: "Which of the following is NOT a process state?",
        answers: ["New", "Waiting", "Executing", "Ready"],
        correct: "Executing"
    },
    {
        question: "Which mechanism prevents deadlock in an operating system?",
        answers: ["Mutual Exclusion", "Circular Wait", "Hold and Wait", "Resource Allocation Graph"],
        correct: "Resource Allocation Graph"
    },
    {
        question: "Which file system is used by Windows operating systems?",
        answers: ["EXT4", "HFS+", "NTFS", "APFS"],
        correct: "NTFS"
    },
    {
        question: "Which operating system is open-source?",
        answers: ["Windows", "Linux", "macOS", "iOS"],
        correct: "Linux"
    },
    {
        question: "What is the main purpose of an operating system?",
        answers: ["To manage hardware and software resources", "To create documents", "To browse the internet", "To compile programs"],
        correct: "To manage hardware and software resources"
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
