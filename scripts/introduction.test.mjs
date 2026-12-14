import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import {
    validateBank, selectQuestions, gradeAttempt, getGrade, TIME_LIMIT_SECONDS
} from '../tests/introduction/engine.mjs';

const bank = JSON.parse(await readFile(new URL('../tests/introduction/questions.json', import.meta.url), 'utf8'));

test('Банк содержит 300 уникальных вопросов, нужные доли тем и все 29 исходных номеров', () => {
    validateBank(bank);
    const counts = {};
    const positions = [0, 0, 0, 0];
    const covered = new Set();
    for (const [index, q] of bank.entries()) {
        assert.equal(q.id, `intro-${String(index + 1).padStart(3, '0')}`);
        counts[q.topic] = (counts[q.topic] || 0) + 1;
        positions[q.correct]++;
        q.sourceQuestions.forEach(n => covered.add(n));
    }
    assert.deepEqual(counts, {
        'Информационные системы': 60,
        'Программирование и алгоритмы': 60,
        'Трансляторы и среды разработки': 40,
        HTML: 60, Pascal: 60, 'Дополнительные темы': 20
    });
    assert.deepEqual(positions, [75, 75, 75, 75]);
    assert.deepEqual([...covered].sort((a, b) => a - b), Array.from({ length: 29 }, (_, i) => i + 1));
});

test('Повреждённые или неоднозначные по структуре вопросы отклоняются', () => {
    const mutations = [
        q => { q.correct = 4; }, q => { q.correct = '0'; },
        q => { q.options[1] = q.options[0]; }, q => { q.options.pop(); },
        q => { q.difficulty = 0; }, q => { q.sourceQuestions = [30]; },
        q => { q.question = ''; }, q => { q.topic = ''; }
    ];
    assert.throws(() => validateBank(bank.slice(1)));
    for (const mutate of mutations) {
        const changed = structuredClone(bank);
        mutate(changed[0]);
        assert.throws(() => validateBank(changed));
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

test('100 попыток: каждый раз 40 вопросов без повторов и корректные ключи после перемешивания', () => {
    const original = JSON.stringify(bank);
    const byId = new Map(bank.map(q => [q.id, q]));
    const firstQuestions = new Set();
    const seen = new Set();
    let optionsMoved = false;
    for (let seed = 1; seed <= 100; seed++) {
        const attempt = selectQuestions(bank, 40, seededRandom(seed));
        assert.equal(attempt.length, 40);
        assert.equal(new Set(attempt.map(q => q.id)).size, 40);
        firstQuestions.add(attempt[0].id);
        for (const q of attempt) {
            seen.add(q.id);
            const source = byId.get(q.id);
            assert.equal(q.options[q.correct], source.options[source.correct]);
            assert.deepEqual([...q.options].sort(), [...source.options].sort());
            if (JSON.stringify(q.options) !== JSON.stringify(source.options)) optionsMoved = true;
        }
    }
    assert.equal(JSON.stringify(bank), original);
    assert.ok(firstQuestions.size > 1);
    assert.equal(seen.size, 300);
    assert.ok(optionsMoved);
    assert.throws(() => selectQuestions(bank, 301));
});

test('Оценка учитывает сложность, неверные и неотвеченные вопросы', () => {
    const attempt = selectQuestions(bank, 40, seededRandom(42));
    const allCorrect = gradeAttempt(attempt, attempt.map(q => q.correct));
    assert.equal(allCorrect.correctCount, 40);
    assert.equal(allCorrect.percent, 100);
    assert.equal(allCorrect.score, allCorrect.maxScore);
    assert.equal(allCorrect.answered, 40);
    const allWrong = gradeAttempt(attempt, attempt.map(q => (q.correct + 1) % 4));
    assert.equal(allWrong.score, 0);
    assert.equal(allWrong.percent, 0);
    assert.equal(allWrong.answered, 40);
    const unfinished = gradeAttempt(attempt, [attempt[0].correct]);
    assert.equal(unfinished.correctCount, 1);
    assert.equal(unfinished.answered, 1);
    assert.equal(unfinished.score, attempt[0].difficulty);
    assert.equal(unfinished.maxScore, attempt.reduce((sum, q) => sum + q.difficulty, 0));
    assert.equal(unfinished.answers.filter(a => a.selectedIndex === null).length, 39);
    assert.equal(Object.values(unfinished.topics).reduce((sum, t) => sum + t.total, 0), 40);
    assert.equal(gradeAttempt(attempt, Array(40).fill(null)).percent, 0);
});

test('Пороговые оценки совпадают с описанием интерфейса', () => {
    assert.equal(getGrade(85), 'Отлично');
    assert.equal(getGrade(84), 'Хорошо');
    assert.equal(getGrade(70), 'Хорошо');
    assert.equal(getGrade(69), 'Удовлетворительно');
    assert.equal(getGrade(50), 'Удовлетворительно');
    assert.equal(getGrade(49), 'Неудовлетворительно');
    assert.equal(TIME_LIMIT_SECONDS, 3000);
});
