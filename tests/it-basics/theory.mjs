import { validateTheoryBank, createTheoryRandomizer } from './randomizer.mjs';

const $ = id => document.getElementById(id);
const STORAGE_KEY = 'it-basics_theory_question';
let randomizer = null;
let drawn = false;

function loadStoredQuestion(bank) {
    try {
        const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
        if (!stored || typeof stored.id !== 'string') return null;
        return bank.find(q => q.id === stored.id && q.number === stored.number &&
            q.question === stored.question) ?? null;
    } catch {
        return null;
    }
}

function saveQuestion(item) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(item));
    } catch {
        // Если хранилище недоступно, вопрос остаётся неизменным до перезагрузки.
    }
}

async function loadBank() {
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
            renderResult(stored, false);
            markDrawn();
        } else {
            $('drawButton').disabled = false;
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
    $('actionStatus').textContent = 'Вопрос вытянут и больше не изменится.';
}

function drawQuestion() {
    if (!randomizer || drawn) return;
    drawn = true;
    const [item] = randomizer.draw(1);
    saveQuestion(item);
    renderResult(item);
    markDrawn();
}

$('drawButton').addEventListener('click', drawQuestion);
$('retryLoadButton').addEventListener('click', loadBank);
loadBank();
