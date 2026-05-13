const questions = [
    {
        question: "1. 파이썬에서 if문의 조건식 끝에 반드시 들어가야 하는 기호는 무엇일까요?",
        code: null,
        options: [
            "; (세미콜론)",
            ": (콜론)",
            ", (쉼표)",
            ". (마침표)"
        ],
        answer: 1
    },
    {
        question: "2. 다음 코드의 실행 결과로 화면에 출력되는 것은 무엇일까요?",
        code: `x = 5\nif x > 3:\n    print("크다")\nelse:\n    print("작다")`,
        options: [
            "크다",
            "작다",
            "에러 발생",
            "아무것도 출력되지 않음"
        ],
        answer: 0
    },
    {
        question: "3. 파이썬에서 조건이 3개 이상일 때, 중간 조건을 처리하기 위해 사용하는 다중 선택문 키워드는 무엇인가요?",
        code: null,
        options: [
            "else if",
            "elseif",
            "elif",
            "if else"
        ],
        answer: 2
    },
    {
        question: "4. 파이썬에서 조건문(if) 안에 포함되어 실행될 문장들을 묶어주기(구분하기) 위해 사용하는 방법은?",
        code: null,
        options: [
            "{ } 중괄호로 묶기",
            "들여쓰기(Indentation)",
            "end 키워드 사용",
            "괄호로 묶기"
        ],
        answer: 1
    },
    {
        question: "5. 다음 코드를 실행했을 때 최종적으로 화면에 출력되는 등급은?",
        code: `score = 85\nif score >= 90:\n    print("A등급")\nelif score >= 80:\n    print("B등급")\nelse:\n    print("C등급")`,
        options: [
            "A등급",
            "B등급",
            "C등급",
            "D등급"
        ],
        answer: 1
    }
];

let currentQuestionIndex = 0;
let score = 0;

// DOM Elements
const startScreen = document.getElementById('startScreen');
const quizScreen = document.getElementById('quizScreen');
const resultScreen = document.getElementById('resultScreen');

const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');

const progressText = document.getElementById('progressText');
const progressFill = document.getElementById('progressFill');
const questionText = document.getElementById('questionText');
const codeSnippet = document.getElementById('codeSnippet');
const codeText = document.getElementById('codeText');
const optionsContainer = document.getElementById('optionsContainer');

const finalScore = document.getElementById('finalScore');
const resultMessage = document.getElementById('resultMessage');

// Event Listeners
startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click', startQuiz);

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    showScreen(quizScreen);
    loadQuestion();
}

function showScreen(screenEl) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    screenEl.classList.add('active');
}

function loadQuestion() {
    const currentQ = questions[currentQuestionIndex];
    
    // Update progress
    progressText.textContent = `${currentQuestionIndex + 1} / ${questions.length} 문제`;
    progressFill.style.width = `${((currentQuestionIndex + 1) / questions.length) * 100}%`;
    
    // Update text
    questionText.textContent = currentQ.question;
    
    if (currentQ.code) {
        codeSnippet.classList.remove('hidden');
        codeText.textContent = currentQ.code;
    } else {
        codeSnippet.classList.add('hidden');
    }
    
    // Render options
    optionsContainer.innerHTML = '';
    currentQ.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = opt;
        btn.onclick = () => selectOption(index, btn);
        optionsContainer.appendChild(btn);
    });
}

function selectOption(selectedIndex, btnElement) {
    // Disable all options to prevent multiple clicks
    const allOptions = optionsContainer.querySelectorAll('.option-btn');
    allOptions.forEach(btn => btn.disabled = true);
    
    const currentQ = questions[currentQuestionIndex];
    
    if (selectedIndex === currentQ.answer) {
        // Correct Answer
        btnElement.classList.add('correct');
        score++;
    } else {
        // Wrong Answer
        btnElement.classList.add('wrong');
        // Highlight the correct answer for learning
        allOptions[currentQ.answer].classList.add('correct');
    }
    
    // Wait for 1.5 seconds then go to next question or result
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            loadQuestion();
        } else {
            showResult();
        }
    }, 1500);
}

function showResult() {
    showScreen(resultScreen);
    finalScore.textContent = score;
    
    if (score === questions.length) {
        resultMessage.textContent = "완벽해요! 파이썬 마스터! 🏆";
    } else if (score >= 3) {
        resultMessage.textContent = "참 잘했어요! 조금만 더 복습해볼까요? 😊";
    } else {
        resultMessage.textContent = "포기하지 마세요! 다시 한번 도전해봐요! 💪";
    }
}
