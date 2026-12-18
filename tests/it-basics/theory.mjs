import {
    THEORY_BANK_SIZE, validateTheoryBank, createTheoryRandomizer
} from './randomizer.mjs';

const $ = id => document.getElementById(id);
const BUTTON_LABELS = {
    1: 'Вытянуть случайный вопрос',
    2: 'Вытянуть 2 случайных вопроса',
    3: 'Вытянуть 3 случайных вопроса'
};
let randomizer = null;
let history = [];

function updateCounters() {
    if (!randomizer) return;
    $('remainingStatus').textContent =
        `Осталось в текущем круге: ${randomizer.remaining()} из ${THEORY_BANK_SIZE}. ` +
        `Всего вытянуто: ${randomizer.drawnCount()}.`;
    $('resetButton').hidden = randomizer.drawnCount() === 0;
}

function setControlsDisabled(disabled) {
    $('drawButton').disabled = disabled;
    $('drawCount').disabled = disabled;
}

async function loadBank() {
    setControlsDisabled(true);
    $('retryLoadButton').hidden = true;
    $('loadStatus').textContent = 'Загрузка вопросов…';
    try {
        const response = await fetch(new URL('./theory.json', import.meta.url), { cache: 'no-cache' });
        if (!response.ok) throw new Error('Вопросы недоступны.');
        const bank = validateTheoryBank(await response.json());
        randomizer = createTheoryRandomizer(bank);
        history = [];
        $('loadStatus').textContent = `Банк готов: ${bank.length} теоретических вопросов.`;
        setControlsDisabled(false);
        updateCounters();
    } catch (error) {
        console.error('Ошибка загрузки теоретических вопросов:', error);
        $('loadStatus').textContent = 'Не удалось загрузить вопросы. Проверьте подключение и повторите загрузку.';
        $('retryLoadButton').hidden = false;
    }
}

function renderResult(items) {
    const result = $('result');
    result.replaceChildren();
    for (const item of items) {
        const card = document.createElement('article');
        card.className = 'question-card';
        const heading = document.createElement('h3');
        heading.textContent = `Вопрос № ${item.number}`;
        const text = document.createElement('p');
        text.textContent = item.question;
        card.append(heading, text);
        result.append(card);
    }
    $('resultTitle').textContent = items.length === 1
        ? 'Выпавший вопрос'
        : `Выпавшие вопросы (${items.length})`;
    $('resultSection').hidden = false;
    $('resultTitle').focus();
}

function renderHistory() {
    const list = $('historyList');
    list.replaceChildren();
    for (const item of history) {
        const li = document.createElement('li');
        const number = document.createElement('span');
        number.className = 'history-number';
        number.textContent = `№ ${item.number}.`;
        li.append(number, document.createTextNode(item.question));
        list.append(li);
    }
    $('historySummary').textContent = `История вытянутых вопросов (${history.length})`;
    $('historyBox').hidden = history.length === 0;
}

function drawQuestions() {
    if (!randomizer) return;
    const count = Number($('drawCount').value);
    const remainingBefore = randomizer.remaining();
    const items = randomizer.draw(count);
    history.push(...items);
    renderResult(items);
    renderHistory();
    updateCounters();
    $('actionStatus').textContent = remainingBefore < count
        ? `Круг завершён: все ${THEORY_BANK_SIZE} вопросов показаны, колода перемешана заново.`
        : '';
}

function resetRandomizer() {
    if (!randomizer) return;
    randomizer.reset();
    history = [];
    $('result').replaceChildren();
    $('resultSection').hidden = true;
    $('historyBox').hidden = true;
    $('historyBox').open = false;
    renderHistory();
    updateCounters();
    $('actionStatus').textContent = `Круг начат заново: все ${THEORY_BANK_SIZE} вопросов снова доступны.`;
    $('drawButton').focus();
}

$('drawCount').addEventListener('change', () => {
    $('drawButton').textContent = BUTTON_LABELS[Number($('drawCount').value)] ?? BUTTON_LABELS[1];
});
$('drawButton').addEventListener('click', drawQuestions);
$('resetButton').addEventListener('click', resetRandomizer);
$('retryLoadButton').addEventListener('click', loadBank);
loadBank();
