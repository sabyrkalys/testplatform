import { validateTheoryBank, createTheoryRandomizer } from './randomizer.mjs';

const $ = id => document.getElementById(id);
const STORAGE_KEY = 'it-basics_theory_question';
const DRAW_COOLDOWN_MS = 5 * 60 * 60 * 1000;
let randomizer = null;
let drawn = false;
let drawDeadline = 0;
let countdownInterval = null;

function loadStoredQuestion(bank) {
    try {
        const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
        if (!stored || typeof stored.id !== 'string' || !Number.isFinite(stored.drawnAt)) return null;
        const item = bank.find(q => q.id === stored.id && q.number === stored.number &&
            q.question === stored.question);
        if (!item) return null;
        if (Date.now() - stored.drawnAt >= DRAW_COOLDOWN_MS) {
            localStorage.removeItem(STORAGE_KEY);
            return null;
        }
        return { item, drawnAt: stored.drawnAt };
    } catch {
        return null;
    }
}

function saveQuestion(item, drawnAt = Date.now()) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...item, drawnAt }));
    } catch {
        // Если хранилище недоступно, вопрос остаётся неизменным до перезагрузки.
    }
}

function formatRemaining(ms) {
    const total = Math.ceil(ms / 1000);
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const seconds = total % 60;
    return `${hours} ч ${String(minutes).padStart(2, '0')} мин ${String(seconds).padStart(2, '0')} с`;
}

function stopCountdown() {
    clearInterval(countdownInterval);
    countdownInterval = null;
}

function updateCooldown() {
    if (!drawDeadline) return;
    const remaining = drawDeadline - Date.now();
    if (remaining <= 0) {
        expireCooldown();
        return;
    }
    $('actionStatus').textContent =
        `Вопрос вытянут и больше не изменится. Новый вопрос можно вытянуть через ${formatRemaining(remaining)}.`;
}

function startCountdown() {
    stopCountdown();
    updateCooldown();
    if (drawDeadline) countdownInterval = setInterval(updateCooldown, 1000);
}

function expireCooldown() {
    stopCountdown();
    drawDeadline = 0;
    drawn = false;
    try {
        localStorage.removeItem(STORAGE_KEY);
    } catch {
        // Хранилище недоступно — просто разрешаем новый выбор в этой сессии.
    }
    $('result').replaceChildren();
    $('resultSection').hidden = true;
    $('drawButton').textContent = 'Вытянуть случайный вопрос';
    $('drawButton').disabled = !randomizer;
    $('actionStatus').textContent = 'Прошло 5 часов — можно вытянуть новый вопрос.';
}

async function loadBank() {
    stopCountdown();
    $('drawButton').disabled = true;
    $('retryLoadButton').hidden = true;
    $('loadStatus').textContent = 'Загрузка вопросов…';
    try {
        const response = await fetch(new URL('./theory.json', import.meta.url), { cache: 'no-cache' });
        if (!response.ok) throw new Error('Вопросы недоступны.');
        const bank = validateTheoryBank(await response.json());
        randomizer = createTheoryRandomizer(bank);
        $('loadStatus').textContent = `Банк готов: ${bank.length} теоретических вопросов.`;
        const stored = loadStoredQuestion(bank);
        if (stored) {
            drawn = true;
            drawDeadline = stored.drawnAt + DRAW_COOLDOWN_MS;
            renderResult(stored.item, false);
            markDrawn();
            startCountdown();
        } else {
            drawn = false;
            drawDeadline = 0;
            $('drawButton').textContent = 'Вытянуть случайный вопрос';
            $('drawButton').disabled = false;
            $('actionStatus').textContent = '';
        }
    } catch (error) {
        console.error('Ошибка загрузки теоретических вопросов:', error);
        $('loadStatus').textContent = 'Не удалось загрузить вопросы. Проверьте подключение и повторите загрузку.';
        $('retryLoadButton').hidden = false;
    }
}

function renderResult(item, focus = true) {
    const result = $('result');
    result.replaceChildren();
    const card = document.createElement('article');
    card.className = 'question-card';
    const heading = document.createElement('h3');
    heading.textContent = `Вопрос № ${item.number}`;
    const text = document.createElement('p');
    text.textContent = item.question;
    card.append(heading, text);
    result.append(card);
    $('resultSection').hidden = false;
    if (focus) $('resultTitle').focus();
}

function markDrawn() {
    $('drawButton').disabled = true;
    $('drawButton').textContent = 'Вопрос вытянут';
}

function drawQuestion() {
    if (!randomizer || drawn) return;
    drawn = true;
    const [item] = randomizer.draw(1);
    const drawnAt = Date.now();
    saveQuestion(item, drawnAt);
    drawDeadline = drawnAt + DRAW_COOLDOWN_MS;
    renderResult(item);
    markDrawn();
    startCountdown();
}

$('drawButton').addEventListener('click', drawQuestion);
$('retryLoadButton').addEventListener('click', loadBank);
loadBank();
