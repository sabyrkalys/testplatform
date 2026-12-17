import '../../assets/attempt-limit.js';
import '../../assets/proctor.js';
import {
    QUESTIONS_PER_ATTEMPT, TIME_LIMIT_SECONDS, validateBank, selectQuestions, gradeAttempt
} from './engine.mjs';

const $ = id => document.getElementById(id);
const STORAGE_KEY = 'introduction_test_result';
let bank = [];
let questions = [];
let answers = [];
let currentIndex = 0;
let active = false;
let deadline = 0;
let startedAt = '';
let timerInterval;
let result = null;
const attemptLimit = globalThis.AttemptLimit.attach('introduction', {
    buttons: [$('startButton'), $('restartButton')],
    statuses: [$('attemptStatus'), $('resultAttemptStatus')],
    ready: () => bank.length >= QUESTIONS_PER_ATTEMPT && !active
});
const proctor = globalThis.TestPlatformProctor.attach('introduction', {
    getState: () => active ? { questions, answers, currentIndex, startedAt, deadline } : null,
    onResume: restoreSession,
    onFail: () => finishTest('left_page')
});

async function loadBank() {
    $('startButton').disabled = true;
    $('retryLoadButton').hidden = true;
    $('loadStatus').textContent = 'Загрузка вопросов…';
    try {
        const response = await fetch(new URL('./questions.json', import.meta.url), { cache: 'no-cache' });
        if (!response.ok) throw new Error('Вопросы недоступны.');
        bank = validateBank(await response.json());
        $('loadStatus').textContent = `Банк готов: ${bank.length} вопросов.`;
        attemptLimit.refresh();
    } catch (error) {
        console.error('Ошибка загрузки банка вопросов:', error);
        $('loadStatus').textContent = 'Не удалось загрузить вопросы. Проверьте подключение и повторите загрузку.';
        $('retryLoadButton').hidden = false;
    }
}

function showScreen(id) {
    for (const screen of ['startScreen', 'testScreen', 'resultScreen']) {
        $(screen).hidden = screen !== id;
    }
}

function restoreSession(state) {
    if (!state || !Array.isArray(state.questions) || !Array.isArray(state.answers) ||
        !Number.isInteger(state.currentIndex) || !Number.isFinite(state.deadline)) {
        proctor.finish();
        return;
    }
    questions = state.questions;
    answers = state.answers;
    currentIndex = state.currentIndex;
    startedAt = state.startedAt;
    deadline = state.deadline;
    result = null;
    active = true;
    attemptLimit.refresh();
    showScreen('testScreen');
    $('timer').hidden = false;
    clearInterval(timerInterval);
    showQuestion();
    updateTimer();
    if (active) timerInterval = setInterval(updateTimer, 1000);
}

async function startTest() {
    if (active || bank.length < QUESTIONS_PER_ATTEMPT) return;
    if (!await attemptLimit.begin()) return;
    clearInterval(timerInterval);
    questions = selectQuestions(bank);
    answers = Array(questions.length).fill(null);
    currentIndex = 0;
    result = null;
    startedAt = new Date().toISOString();
    deadline = Date.now() + TIME_LIMIT_SECONDS * 1000;
    active = true;
    attemptLimit.refresh();
    proctor.start();
    showScreen('testScreen');
    $('timer').hidden = false;
    showQuestion();
    updateTimer();
    timerInterval = setInterval(updateTimer, 1000);
}

function showQuestion() {
    const q = questions[currentIndex];
    const container = $('questionContainer');
    container.replaceChildren();
    const title = document.createElement('legend');
    title.textContent = `${currentIndex + 1}. ${q.question}`;
    title.tabIndex = -1;
    container.append(title);
    q.options.forEach((text, index) => {
        const label = document.createElement('label');
        label.className = 'option';
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = 'option';
        input.value = String(index);
        input.checked = answers[currentIndex] === index;
        input.addEventListener('change', () => {
            if (!active) return;
            if (Date.now() >= deadline) {
                finishTest('timeout');
                return;
            }
            answers[currentIndex] = index;
            proctor.save();
            $('answerStatus').textContent = '';
            updateProgress();
        });
        const content = document.createElement('span');
        // HTML-теги и код в банке — учебный текст, а не разметка интерфейса.
        content.textContent = text;
        label.append(input, content);
        container.append(label);
    });
    $('questionMeta').textContent = `${q.topic} · Сложность: ${q.difficulty} из 3`;
    $('previousButton').disabled = currentIndex === 0;
    $('nextButton').textContent = currentIndex === questions.length - 1 ? 'Завершить тест' : 'Далее';
    $('answerStatus').textContent = '';
    updateProgress();
    title.focus();
}

function updateProgress() {
    const answered = answers.filter(answer => answer !== null).length;
    $('progress').max = questions.length;
    $('progress').value = answered;
    $('progressText').textContent = `Вопрос ${currentIndex + 1} из ${questions.length}`;
    $('answeredText').textContent = `Отвечено: ${answered} из ${questions.length}`;
}

function nextQuestion(event) {
    event.preventDefault();
    if (!active) return;
    if (Date.now() >= deadline) {
        finishTest('timeout');
        return;
    }
    if (answers[currentIndex] === null) {
        $('answerStatus').textContent = 'Выберите один вариант ответа.';
        return;
    }
    if (currentIndex === questions.length - 1) {
        finishTest('completed');
    } else {
        currentIndex++;
        proctor.save();
        showQuestion();
    }
}

function updateTimer() {
    if (!active) return;
    const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    $('timer').textContent = `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}`;
    if (remaining === 0) finishTest('timeout');
}

function paragraph(parent, text) {
    const p = document.createElement('p');
    p.textContent = text;
    parent.append(p);
}

function finishTest(reason) {
    if (!active) return;
    active = false;
    proctor.finish();
    attemptLimit.refresh();
    clearInterval(timerInterval);
    const finishedAt = new Date().toISOString();
    result = {
        test: 'introduction', title: 'Введение в специальность',
        startedAt, finishedAt, reason, timeLimitSeconds: TIME_LIMIT_SECONDS,
        warnings: proctor.warningCount(),
        ...gradeAttempt(questions, answers)
    };
    if (reason === 'left_page') {
        result.score = 0;
        result.percent = 0;
        result.grade = 'Неудовлетворительно';
        result.violation = true;
    }
    showScreen('resultScreen');
    $('timer').hidden = true;
    $('finishReason').textContent = reason === 'timeout'
        ? 'Время истекло. Неотвеченные вопросы учтены как неверные.'
        : reason === 'left_page'
            ? 'Тест завершён из-за ухода со страницы. Баллы обнулены, оценка — «Неудовлетворительно».'
            : 'Тест завершён.';
    const score = $('score');
    score.replaceChildren();
    score.className = 'result-card';
    paragraph(score, `Правильных ответов: ${result.correctCount} из ${result.total}`);
    paragraph(score, `Отвечено: ${result.answered} из ${result.total}`);
    paragraph(score, `Баллы с учётом сложности: ${result.score} из ${result.maxScore}`);
    paragraph(score, `Процент баллов: ${result.percent}%`);
    paragraph(score, `Оценка: ${result.grade}`);
    $('topicReport').replaceChildren();
    for (const [topic, data] of Object.entries(result.topics)) {
        const li = document.createElement('li');
        li.textContent = `${topic}: ${data.correct} из ${data.total} правильных ответов`;
        $('topicReport').append(li);
    }
    $('answerReview').replaceChildren();
    for (const answer of result.answers) {
        const li = document.createElement('li');
        paragraph(li, answer.question);
        paragraph(li, `Ваш ответ: ${answer.selectedIndex === null ? 'Нет ответа' : answer.options[answer.selectedIndex]}`);
        paragraph(li, `Правильный ответ: ${answer.options[answer.correctIndex]}`);
        paragraph(li, answer.correct ? 'Верно' : 'Неверно');
        $('answerReview').append(li);
    }
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(result));
        $('saveStatus').textContent = 'Результат сохранён в этом браузере. Его можно скачать в JSON.';
    } catch {
        $('saveStatus').textContent = 'Сохранение в браузере недоступно. Скачайте результат в JSON.';
    }
    $('resultTitle').focus();
}

function exportResult() {
    if (!result) return;
    const blob = new Blob([JSON.stringify(result, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `introduction-result-${result.finishedAt.slice(0, 10)}.json`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

$('startButton').addEventListener('click', startTest);
$('retryLoadButton').addEventListener('click', loadBank);
$('answerForm').addEventListener('submit', nextQuestion);
$('previousButton').addEventListener('click', () => {
    if (!active || currentIndex === 0) return;
    if (Date.now() >= deadline) return finishTest('timeout');
    currentIndex--;
    proctor.save();
    showQuestion();
});
$('exportButton').addEventListener('click', exportResult);
$('restartButton').addEventListener('click', startTest);
document.addEventListener('visibilitychange', updateTimer);
loadBank();
