import { shuffle } from '../introduction/engine.mjs';

export const THEORY_BANK_SIZE = 29;

export function validateTheoryBank(bank) {
    if (!Array.isArray(bank) || bank.length !== THEORY_BANK_SIZE) {
        throw new Error(`В банке должно быть ${THEORY_BANK_SIZE} теоретических вопросов.`);
    }
    const ids = new Set();
    const numbers = new Set();
    const texts = new Set();
    for (const q of bank) {
        if (!q || typeof q.id !== 'string' || !q.id.trim() || ids.has(q.id) ||
            !Number.isInteger(q.number) || q.number < 1 || q.number > THEORY_BANK_SIZE ||
            numbers.has(q.number) ||
            typeof q.question !== 'string' || !q.question.trim() || texts.has(q.question)) {
            throw new Error(`Некорректный теоретический вопрос: ${q?.id ?? 'без номера'}.`);
        }
        ids.add(q.id);
        numbers.add(q.number);
        texts.add(q.question);
    }
    return bank;
}

// Случайный выбор без повторов внутри круга: колода перемешивается
// алгоритмом Fisher–Yates и расходуется по одному вопросу.
export function createTheoryRandomizer(bank, random = Math.random) {
    validateTheoryBank(bank);
    let queue = shuffle(bank, random);
    let drawnCount = 0;

    function draw(count = 1) {
        if (!Number.isInteger(count) || count < 1 || count > bank.length) {
            throw new Error('Недопустимое количество вопросов.');
        }
        const picked = [];
        const pickedNumbers = new Set();
        while (picked.length < count) {
            let index = queue.length - 1;
            while (index >= 0 && pickedNumbers.has(queue[index].number)) index--;
            if (index < 0) {
                // Текущий круг закончился: начинаем новый, не повторяя
                // вопросы, уже вытянутые в этом же запросе.
                queue = shuffle(bank.filter(q => !pickedNumbers.has(q.number)), random);
                continue;
            }
            const [item] = queue.splice(index, 1);
            picked.push(item);
            pickedNumbers.add(item.number);
        }
        drawnCount += picked.length;
        return picked;
    }

    return {
        draw,
        remaining: () => queue.length,
        drawnCount: () => drawnCount,
        reset() {
            queue = shuffle(bank, random);
            drawnCount = 0;
        }
    };
}
