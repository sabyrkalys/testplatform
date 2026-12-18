import { validateTheoryBank, createTheoryRandomizer } from './randomizer.mjs';

const $ = id => document.getElementById(id);
let randomizer = null;
let drawn = false;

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
        $('drawButton').disabled = drawn;
    } catch (error) {
        console.error('Ошибка загрузки теоретических вопросов:', error);
        $('loadStatus').textContent = 'Не удалось загрузить вопросы. Проверьте подключение и повторите загрузку.';
        $('retryLoadButton').hidden = false;
    }
}

function renderResult(item) {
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
    $('resultTitle').focus();
}

function drawQuestion() {
    if (!randomizer || drawn) return;
    drawn = true;
    const [item] = randomizer.draw(1);
    renderResult(item);
    $('drawButton').disabled = true;
    $('drawButton').textContent = 'Вопрос вытянут';
    $('actionStatus').textContent = 'Вопрос вытянут. Чтобы вытянуть новый, обновите страницу.';
}

$('drawButton').addEventListener('click', drawQuestion);
$('retryLoadButton').addEventListener('click', loadBank);
loadBank();
