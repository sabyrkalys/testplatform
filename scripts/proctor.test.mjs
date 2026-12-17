import test from 'node:test';
import assert from 'node:assert/strict';

await import('../assets/proctor.js');

const { MAX_WARNINGS, warningMessage, attach } = globalThis.TestPlatformProctor;

test('Правило: два предупреждения и провал на третьем уходе', () => {
    assert.equal(MAX_WARNINGS, 2);
    assert.equal(warningMessage(0), '');
    assert.match(warningMessage(1), /1 из 2/);
    assert.match(warningMessage(1), /Неудовлетворительно/);
    assert.match(warningMessage(2), /последнее предупреждение/);
    assert.match(warningMessage(2), /Неудовлетворительно/);
});

test('Некорректный идентификатор теста отклоняется', () => {
    assert.throws(() => attach('Некорректный id'), /идентификатор/);
});
