import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import {
    validateBank, selectQuestions, gradeAttempt, BANK_SIZE,
    QUESTIONS_PER_ATTEMPT, TIME_LIMIT_SECONDS
} from '../tests/it-basics/engine.mjs';

const bank = JSON.parse(await readFile(new URL('../tests/it-basics/questions.json', import.meta.url), 'utf8'));
const byId = new Map(bank.map(q => [q.id, q]));
const answer = n => { const q = byId.get(`it-${String(n).padStart(3, '0')}`); return q.options[q.correct]; };

test('200 вопросов охватывают все 29 тем и 11 практических заданий источника', () => {
    validateBank(bank);
    assert.equal(BANK_SIZE, 200);
    assert.equal(QUESTIONS_PER_ATTEMPT, 40);
    assert.equal(TIME_LIMIT_SECONDS, 50 * 60);
    assert.deepEqual(bank.map(q => q.id), Array.from({ length: 200 }, (_, i) => `it-${String(i + 1).padStart(3, '0')}`));
    assert.deepEqual([...new Set(bank.flatMap(q => q.sourceQuestions))].sort((a, b) => a - b), Array.from({ length: 29 }, (_, i) => i + 1));
    assert.deepEqual([...new Set(bank.flatMap(q => q.sourcePractice ?? []))].sort((a, b) => a - b), Array.from({ length: 11 }, (_, i) => i + 1));
    assert.deepEqual([0, 1, 2, 3].map(n => bank.filter(q => q.correct === n).length), [50, 50, 50, 50]);
});

test('Некорректный банк отклоняется до запуска экзамена', () => {
    assert.throws(() => validateBank(bank.slice(1)));
    for (const mutate of [
        q => { q.options[1] = q.options[0]; }, q => { q.correct = 4; },
        q => { q.sourceQuestions = [30]; }, q => { q.sourcePractice = [12]; },
        q => { q.question = ''; }, q => { q.difficulty = 0; }
    ]) {
        const copy = structuredClone(bank);
        mutate(copy[0]);
        assert.throws(() => validateBank(copy));
    }
    const duplicate = structuredClone(bank);
    duplicate[1].id = duplicate[0].id;
    assert.throws(() => validateBank(duplicate));
});

function seededRandom(seed) {
    return () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return seed / 2 ** 32;
    };
}

test('100 экзаменов: 40 вопросов без повторов, все ключи сохраняются, банк не меняется', () => {
    const original = JSON.stringify(bank);
    const seen = new Set();
    const first = new Set();
    let reordered = false;
    for (let seed = 1; seed <= 100; seed++) {
        const selected = selectQuestions(bank, undefined, seededRandom(seed));
        assert.equal(selected.length, 40);
        assert.equal(new Set(selected.map(q => q.id)).size, 40);
        first.add(selected[0].id);
        for (const q of selected) {
            seen.add(q.id);
            const source = byId.get(q.id);
            assert.equal(q.options[q.correct], source.options[source.correct]);
            assert.deepEqual([...q.options].sort(), [...source.options].sort());
            if (JSON.stringify(q.options) !== JSON.stringify(source.options)) reordered = true;
        }
    }
    assert.equal(seen.size, 200);
    assert.ok(first.size > 1);
    assert.ok(reordered);
    assert.equal(JSON.stringify(bank), original);
    assert.throws(() => selectQuestions(bank, 201));
});

test('Расчётные ключи сверены независимыми вычислениями', () => {
    assert.equal(answer(10), (156).toString(2));
    assert.equal(answer(11), (156).toString(8));
    assert.equal(answer(12), (156).toString(16).toUpperCase());
    assert.equal(answer(13), String(parseInt('11010110', 2)));
    assert.equal(answer(14), String(parseInt('2AF', 16)));
    assert.equal(answer(65), String(7 ^ 15));
    assert.equal(answer(66), String(12 ^ 5 ^ 0));
    assert.equal(answer(67), String(4 ^ 9 ^ 11));
    const ip = [192, 168, 1, 10];
    const mask = [255, 255, 255, 0];
    assert.equal(answer(129), ip.map((octet, i) => octet & mask[i]).join('.'));
    assert.equal(answer(130), String(2 ** (32 - 24) - 2));
});

test('Полный, неверный и незавершённый экзамен правильно оцениваются', () => {
    const selected = selectQuestions(bank, undefined, seededRandom(42));
    const full = gradeAttempt(selected, selected.map(q => q.correct));
    assert.equal(full.correctCount, 40);
    assert.equal(full.percent, 100);
    assert.equal(full.grade, 'Отлично');
    const wrong = gradeAttempt(selected, selected.map(q => (q.correct + 1) % 4));
    assert.equal(wrong.percent, 0);
    assert.equal(wrong.answered, 40);
    const timeout = gradeAttempt(selected, [selected[0].correct]);
    assert.equal(timeout.correctCount, 1);
    assert.equal(timeout.answered, 1);
    assert.equal(timeout.score, selected[0].difficulty);
    assert.equal(timeout.answers.filter(a => a.selectedIndex === null).length, 39);
    assert.equal(Object.values(timeout.topics).reduce((sum, t) => sum + t.total, 0), 40);
});
