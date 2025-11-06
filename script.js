const questions = [
    { id: 1, text: "Tên viết tắt của Công ty Cổ phần Đầu tư Phát triển Máy Việt Nam là gì?", options: { A: "VIVID", B: "VIMID", C: "VIMEX", D: "VINIM" }, correct: "B" },
    { id: 2, text: "VIMID được thành lập vào năm nào?", options: { A: "2008", B: "2009", C: "2010", D: "2011" }, correct: "C" },
    { id: 3, text: "Mã chứng khoán của công ty là gì?", options: { A: "VMD", B: "VVS", C: "VID", D: "VMI" }, correct: "B" },
    { id: 5, text: "VIMID là đại diện độc quyền chính thức của hãng xe nào tại Việt Nam?", options: { A: "Hino", B: "Hyundai", C: "Howo", D: "Isuzu" }, correct: "C" },
    { id: 9, text: "Mục tiêu đến năm 2025 của VIMID là gì?", options: { A: "Top 1 thị phần xe tải hạng nhẹ", B: "Top 3 thị phần xe tải Việt Nam", C: "Top 1 xe du lịch Việt Nam", D: "Top 5 hãng xe tải lớn nhất thế giới" }, correct: "B" },
    { id: 18, text: "Từ “VIMERS” trong giá trị cốt lõi thể hiện điều gì?", options: { A: "Văn hóa nội bộ gồm 6 giá trị", B: "Slogan quảng cáo", C: "Tên sản phẩm", D: "Tên một dự án" }, correct: "A" }
];

let currentQuestionId = 1;
let answeredQuestions = new Set();
let disabledOptions = new Set();
let hintTimeout = null;

// Elements
const quizPage = document.getElementById('quiz-page');
const correctPage = document.getElementById('correct-page');
const completePage = document.getElementById('complete-page');
const questionText = document.getElementById('question-text');
const optionA = document.getElementById('option-a');
const optionB = document.getElementById('option-b');
const optionC = document.getElementById('option-c');
const optionD = document.getElementById('option-d');
const answerHint = document.getElementById('answer-hint');
const switchBtn = document.getElementById('switch-question-btn');
const questionList = document.getElementById('question-list');
const nextBtn = document.getElementById('next-question-btn');
const restartBtn = document.getElementById('restart-btn');

const optionBtns = { A: optionA, B: optionB, C: optionC, D: optionD };

// Confetti
function lightConfetti() {
    confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 }, colors: ['#28a745', '#ffc107'] });
}

function victoryConfetti() {
    setTimeout(() => confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } }), 0);
    setTimeout(() => confetti({ particleCount: 80, spread: 100, origin: { y: 0.6 } }), 300);
    setTimeout(() => confetti({ particleCount: 120, spread: 120, origin: { y: 0.6 } }), 600);
}

// Show page
function showPage(page) {
    const pages = [quizPage, correctPage, completePage];
    pages.forEach(p => p.classList.remove('active'));
    requestAnimationFrame(() => {
        page.classList.add('active');
    });
}

// Load question
function loadQuestion(id) {
    const q = questions.find(q => q.id === id);
    if (!q) return;

    currentQuestionId = id;
    questionText.innerHTML = `<i class="fas fa-question-circle"></i> <strong>Câu ${q.id}:</strong> ${q.text}`;
    
    ['A', 'B', 'C', 'D'].forEach(opt => {
        const btn = optionBtns[opt];
        btn.innerHTML = `<span class="opt-label">${opt}:</span> ${q.options[opt]}`;
        btn.classList.remove('wrong', 'correct', 'disabled');
        btn.disabled = false;
    });

    if (hintTimeout) clearTimeout(hintTimeout);
    answerHint.classList.add('hidden');
    answerHint.textContent = '';
    disabledOptions.clear();

    if (answeredQuestions.has(id)) {
        highlightCorrectAnswer(q.correct);
        disableAllOptions();
    }

    showPage(quizPage);
    updateQuestionList();
}

function highlightCorrectAnswer(correct) {
    const btn = optionBtns[correct];
    btn.classList.add('correct');
    btn.innerHTML += ' <i class="fas fa-check-circle"></i>';
}

function disableAllOptions() {
    ['A', 'B', 'C', 'D'].forEach(opt => {
        const btn = optionBtns[opt];
        btn.disabled = true;
        btn.classList.add('disabled');
    });
}

function goToNextQuestion() {
    const next = questions.find(q => !answeredQuestions.has(q.id));
    if (next) {
        loadQuestion(next.id);
    } else {
        setTimeout(() => {
            showPage(completePage);
            victoryConfetti();
        }, 500);
    }
}

function showWrongHint() {
    answerHint.innerHTML = '<i class="fas fa-times-circle"></i> Đáp án sai. Vui lòng chọn đáp án khác.';
    answerHint.classList.remove('hidden');

    if (hintTimeout) clearTimeout(hintTimeout);
    hintTimeout = setTimeout(() => {
        answerHint.classList.add('hidden');
    }, 2000);
}

function checkAnswer(selected) {
    if (answeredQuestions.has(currentQuestionId) || disabledOptions.has(selected)) return;

    const q = questions.find(q => q.id === currentQuestionId);
    const selectedBtn = optionBtns[selected];

    if (selected === q.correct) {
        answeredQuestions.add(currentQuestionId);
        highlightCorrectAnswer(q.correct);
        lightConfetti();
        disableAllOptions();
        updateQuestionList();
        showPage(correctPage);
        setTimeout(goToNextQuestion, 3000);
    } else {
        selectedBtn.classList.add('wrong');
        selectedBtn.disabled = true;
        selectedBtn.classList.add('disabled');
        selectedBtn.innerHTML += ' <i class="fas fa-times-circle"></i>';
        disabledOptions.add(selected);
        showWrongHint();
    }
}

// Events
optionA.onclick = () => checkAnswer('A');
optionB.onclick = () => checkAnswer('B');
optionC.onclick = () => checkAnswer('C');
optionD.onclick = () => checkAnswer('D');

nextBtn.onclick = goToNextQuestion;

switchBtn.onclick = () => {
    questionList.classList.toggle('hidden');
    if (!questionList.classList.contains('hidden')) {
        updateQuestionList();
    }
};

// Tạo nút danh sách câu hỏi
questions.forEach(q => {
    const btn = document.createElement('button');
    btn.innerHTML = `<i class="fas fa-list-ol"></i> Câu ${q.id}`;
    btn.className = 'question-btn';
    btn.onclick = () => {
        if (!answeredQuestions.has(q.id)) {
            loadQuestion(q.id);
            questionList.classList.add('hidden');
        }
    };
    questionList.appendChild(btn);
});

function updateQuestionList() {
    questionList.querySelectorAll('.question-btn').forEach(btn => {
        const id = parseInt(btn.textContent.match(/\d+/)[0]);
        const isDone = answeredQuestions.has(id);
        btn.classList.toggle('answered', isDone);
        btn.style.pointerEvents = isDone ? 'none' : 'auto';
    });
}

restartBtn.onclick = () => {
    answeredQuestions.clear();
    disabledOptions.clear();
    if (hintTimeout) clearTimeout(hintTimeout);
    updateQuestionList();
    loadQuestion(1);
};

// Khởi tạo
loadQuestion(1);
updateQuestionList();