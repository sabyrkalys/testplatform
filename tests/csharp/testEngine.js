let selectedQuestions = [];
let currentIndex = 0;
let totalScore = 0;
let maxScore = 0;
let timerInterval;
let deadline = 0;
let topicStats = {};
let answersLog = [];
let active = false;

const attemptLimit = AttemptLimit.attach("csharp", {
    buttons: [document.getElementById("startButton"), document.getElementById("restartButton")],
    statuses: [document.getElementById("attemptStatus"), document.getElementById("resultAttemptStatus")]
});

const proctor = TestPlatformProctor.attach("csharp", {
    getState: () => active ? { selectedQuestions, currentIndex, totalScore, maxScore, topicStats, answersLog, deadline } : null,
    onResume: restoreSession,
    onFail: () => endTest("left_page")
});

function restoreSession(state) {
    if (!state || !Array.isArray(state.selectedQuestions) || !Array.isArray(state.answersLog) ||
        !Number.isFinite(state.deadline)) {
        proctor.finish();
        return;
    }
    selectedQuestions = state.selectedQuestions;
    currentIndex = state.currentIndex;
    totalScore = state.totalScore;
    maxScore = state.maxScore;
    topicStats = state.topicStats || {};
    answersLog = state.answersLog;
    deadline = state.deadline;
    active = true;
    document.getElementById("resultScreen").classList.add("hidden");
    document.getElementById("startScreen").classList.add("hidden");
    document.getElementById("testScreen").classList.remove("hidden");
    updateProgress();
    showQuestion();
    updateTimer();
    if (active) timerInterval = setInterval(updateTimer, 1000);
}

async function startTest() {
    if (active) return;
    if (!await attemptLimit.begin()) return;
    clearInterval(timerInterval);
    currentIndex = 0;
    totalScore = 0;
    maxScore = 0;
    topicStats = {};
    answersLog = [];
    selectedQuestions = shuffle(questionsBank).slice(0, 30);
    maxScore = selectedQuestions.reduce((sum, q) => sum + q.difficulty, 0);
    deadline = Date.now() + 30 * 60 * 1000;
    active = true;

    initializeTopicStats();
    document.getElementById("timer").textContent = "30:00";
    document.getElementById("resultScreen").classList.add("hidden");
    document.getElementById("startScreen").classList.add("hidden");
    document.getElementById("testScreen").classList.remove("hidden");

    updateProgress();
    proctor.start();
    showQuestion();
    updateTimer();
    timerInterval = setInterval(updateTimer, 1000);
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
    if (!active) return;
    if (Date.now() >= deadline) {
        endTest("timeout");
        return;
    }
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
    proctor.save();
    updateProgress();

    if (currentIndex < selectedQuestions.length) {
        showQuestion();
    } else {
        endTest("completed");
    }
}

function updateProgress() {
    const progressPercent = (currentIndex / selectedQuestions.length) * 100;
    document.getElementById("progressFill").style.width = progressPercent + "%";
    document.getElementById("progressText").textContent =
        `Вопрос ${Math.min(currentIndex + 1, selectedQuestions.length)} из ${selectedQuestions.length}`;
}

function updateTimer() {
    if (!active) return;
    const timeLeft = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    document.getElementById("timer").textContent =
        `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

    if (timeLeft <= 0) {
        endTest("timeout");
    }
}

function endTest(reason = "completed") {
    if (!active) return;
    active = false;
    proctor.finish();
    clearInterval(timerInterval);

    document.getElementById("testScreen").classList.add("hidden");
    document.getElementById("resultScreen").classList.remove("hidden");

    if (reason === "left_page") {
        totalScore = 0;
    }
    const percent = maxScore ? Math.round((totalScore / maxScore) * 100) : 0;
    const message = reason === "timeout"
        ? "Время истекло. Неотвеченные вопросы учтены как неверные."
        : reason === "left_page"
            ? "Тест завершён из-за ухода со страницы. Баллы обнулены, оценка — «Неудовлетворительно»."
            : "";

    const resultHTML = `
        ${message ? `<p><strong>${message}</strong></p>` : ""}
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

    saveResult(percent, reason);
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

function saveResult(percent, reason = "completed") {
    const resultData = {
        date: new Date().toISOString(),
        reason: reason,
        warnings: proctor.warningCount(),
        violation: reason === "left_page",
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

document.addEventListener("visibilitychange", updateTimer);
