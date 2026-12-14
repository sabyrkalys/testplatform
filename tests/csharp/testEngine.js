let selectedQuestions = [];
let currentIndex = 0;
let totalScore = 0;
let maxScore = 0;
let timerInterval;
let timeLeft = 1800;
let topicStats = {};
let answersLog = [];

const attemptLimit = AttemptLimit.attach("csharp", {
    buttons: [document.getElementById("startButton"), document.getElementById("restartButton")],
    statuses: [document.getElementById("attemptStatus"), document.getElementById("resultAttemptStatus")]
});

async function startTest() {
    if (!await attemptLimit.begin()) return;
    clearInterval(timerInterval);
    currentIndex = 0;
    totalScore = 0;
    timeLeft = 1800;
    topicStats = {};
    answersLog = [];
    document.getElementById("timer").textContent = "30:00";
    document.getElementById("resultScreen").classList.add("hidden");
    document.getElementById("startScreen").classList.add("hidden");
    document.getElementById("testScreen").classList.remove("hidden");

    selectedQuestions = shuffle(questionsBank).slice(0, 30);
    maxScore = selectedQuestions.reduce((sum, q) => sum + q.difficulty, 0);

    initializeTopicStats();
    updateProgress();
    startTimer();
    showQuestion();
}

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function initializeTopicStats() {
    topicStats = {};
    selectedQuestions.forEach(q => {
        if (!topicStats[q.topic]) {
            topicStats[q.topic] = { correct: 0, total: 0 };
        }
        topicStats[q.topic].total++;
    });
}

function showQuestion() {
    const container = document.getElementById("questionContainer");
    const q = selectedQuestions[currentIndex];

    container.innerHTML = `<h3>${currentIndex + 1}. ${q.question}</h3>`;

    q.options.forEach((opt, index) => {
        container.innerHTML += `
            <div class="option">
                <input type="radio" name="option" value="${index}">
                ${opt}
            </div>`;
    });
}

function nextQuestion() {
    const selected = document.querySelector('input[name="option"]:checked');
    if (!selected) {
        alert("Выберите вариант ответа.");
        return;
    }

    const currentQuestion = selectedQuestions[currentIndex];
    const selectedValue = parseInt(selected.value);

    const isCorrect = selectedValue === currentQuestion.correct;

    if (isCorrect) {
        totalScore += currentQuestion.difficulty;
        topicStats[currentQuestion.topic].correct++;
    }

    answersLog.push({
        question: currentQuestion.question,
        topic: currentQuestion.topic,
        correct: isCorrect,
        difficulty: currentQuestion.difficulty
    });

    currentIndex++;
    updateProgress();

    if (currentIndex < selectedQuestions.length) {
        showQuestion();
    } else {
        endTest();
    }
}

function updateProgress() {
    const progressPercent = (currentIndex / selectedQuestions.length) * 100;
    document.getElementById("progressFill").style.width = progressPercent + "%";
    document.getElementById("progressText").textContent =
        `Вопрос ${currentIndex} из ${selectedQuestions.length}`;
}

function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;

        document.getElementById("timer").textContent =
            `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

        if (timeLeft <= 0) {
            endTest();
        }
    }, 1000);
}

function endTest() {
    clearInterval(timerInterval);

    document.getElementById("testScreen").classList.add("hidden");
    document.getElementById("resultScreen").classList.remove("hidden");

    const percent = Math.round((totalScore / maxScore) * 100);

    const resultHTML = `
        <div class="result-card">
            <p><strong>Баллы:</strong> ${totalScore} из ${maxScore}</p>
            <p><strong>Процент:</strong> ${percent}%</p>
            <p><strong>Оценка:</strong> ${getGrade(percent)}</p>
        </div>
        <div class="result-card">
            ${generateTopicReport()}
        </div>
    `;

    document.getElementById("score").innerHTML = resultHTML;

    saveResult(percent);
}

function getGrade(percent) {
    if (percent >= 85) return "Отлично";
    if (percent >= 70) return "Хорошо";
    if (percent >= 50) return "Удовлетворительно";
    return "Неудовлетворительно";
}

function generateTopicReport() {
    let report = "<h3>Разбор по темам:</h3><ul>";

    for (let topic in topicStats) {
        const data = topicStats[topic];
        const topicPercent = Math.round((data.correct / data.total) * 100);
        report += `<li>${topic}: ${data.correct}/${data.total} (${topicPercent}%)</li>`;
    }

    report += "</ul>";
    return report;
}

function saveResult(percent) {
    const resultData = {
        date: new Date().toISOString(),
        score: totalScore,
        maxScore: maxScore,
        percent: percent,
        grade: getGrade(percent),
        topics: topicStats,
        answers: answersLog
    };

    localStorage.setItem("csharp_test_result", JSON.stringify(resultData));
}

function exportResult() {
    const data = localStorage.getItem("csharp_test_result");
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "csharp_test_result.json";
    a.click();

    URL.revokeObjectURL(url);
}
