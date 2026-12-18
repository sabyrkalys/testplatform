import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import {
    THEORY_BANK_SIZE, validateTheoryBank, createTheoryRandomizer
} from '../tests/it-basics/randomizer.mjs';

const bank = JSON.parse(await readFile(new URL('../tests/it-basics/theory.json', import.meta.url), 'utf8'));

function seededRandom(seed) {
    return () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return seed / 2 ** 32;
    };
}

test('Банк содержит 29 теоретических вопросов из экзаменационного перечня', () => {
    validateTheoryBank(bank);
    assert.equal(THEORY_BANK_SIZE, 29);
    assert.deepEqual(bank.map(q => q.number), Array.from({ length: 29 }, (_, i) => i + 1));
    assert.deepEqual(bank.map(q => q.id), Array.from({ length: 29 }, (_, i) => `theory-${String(i + 1).padStart(2, '0')}`));
    assert.ok(bank.every(q => q.question.length > 30 && q.question.endsWith('.')));
    assert.match(bank[1].question, /двоичной, восьмеричной, десятичной/);
    assert.match(bank[19].question, /TCP, UDP, HTTP, HTTPS, DNS и DHCP/);
    assert.match(bank[28].question, /диагностики, поиска и устранения/);
});

test('Некорректный банк теоретических вопросов отклоняется', () => {
    assert.throws(() => validateTheoryBank(bank.slice(1)));
    for (const mutate of [
        q => { q.question = ''; },
        q => { q.id = ''; },
        q => { q.number = 30; },
        q => { q.number = 2; },
        q => { q.question = bank[1].question; }
    ]) {
        const copy = structuredClone(bank);
        mutate(copy[0]);
        assert.throws(() => validateTheoryBank(copy));
    }
    const duplicate = structuredClone(bank);
    duplicate[1].id = duplicate[0].id;
    assert.throws(() => validateTheoryBank(duplicate));
});

test('Полный круг: 29 разных вопросов без повторов, исходный банк не меняется', () => {
    const original = JSON.stringify(bank);
    const randomizer = createTheoryRandomizer(bank, seededRandom(42));
    const drawn = [];
    for (let i = 0; i < 29; i++) {
        const [item] = randomizer.draw();
        drawn.push(item.number);
        assert.equal(randomizer.remaining(), 28 - i);
    }
    assert.deepEqual([...drawn].sort((a, b) => a - b), Array.from({ length: 29 }, (_, i) => i + 1));
    assert.equal(randomizer.drawnCount(), 29);
    assert.equal(randomizer.remaining(), 0);

    const [next] = randomizer.draw();
    assert.ok(next.number >= 1 && next.number <= 29);
    assert.equal(randomizer.drawnCount(), 30);
    assert.equal(randomizer.remaining(), 28);
    assert.equal(JSON.stringify(bank), original);
});

test('Билеты по 2–3 вопроса: без повторов внутри билета и в пределах круга', () => {
    const randomizer = createTheoryRandomizer(bank, seededRandom(7));
    const seen = new Set();
    const counts = [3, 2, 3, 2, 3, 2, 3, 2, 3, 2, 3, 1];
    let total = 0;
    for (const count of counts) {
        const items = randomizer.draw(count);
        assert.equal(items.length, count);
        assert.equal(new Set(items.map(q => q.number)).size, count);
        for (const item of items) seen.add(item.number);
        total += count;
    }
    assert.equal(total, 29);
    assert.equal(seen.size, 29);
    assert.equal(randomizer.remaining(), 0);
    assert.equal(randomizer.drawnCount(), 29);
});

test('Перемешивание после круга и сброс работают, недопустимое количество отклоняется', () => {
    const randomizer = createTheoryRandomizer(bank, seededRandom(99));
    for (let i = 0; i < 29; i++) randomizer.draw();
    assert.equal(randomizer.remaining(), 0);
    const secondCycle = new Set();
    for (let i = 0; i < 29; i++) secondCycle.add(randomizer.draw()[0].number);
    assert.equal(secondCycle.size, 29);

    randomizer.reset();
    assert.equal(randomizer.remaining(), 29);
    assert.equal(randomizer.drawnCount(), 0);

    for (const bad of [0, -1, 1.5, 30, '1']) {
        assert.throws(() => randomizer.draw(bad));
    }
    assert.equal(randomizer.remaining(), 29);
});

test('Разные seed дают разный порядок выпадения', () => {
    const order = seed => {
        const randomizer = createTheoryRandomizer(bank, seededRandom(seed));
        return Array.from({ length: 29 }, () => randomizer.draw()[0].number).join(',');
    };
    assert.notEqual(order(1), order(2));
});
