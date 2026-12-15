import assert from 'node:assert/strict';
import test from 'node:test';
import '../assets/attempt-limit.js';

const { createLimiter, COOLDOWN_MS, formatRemaining } = globalThis.AttemptLimit;
function memoryStorage() {
    const data = new Map();
    return {
        getItem: key => data.get(key) ?? null,
        setItem: (key, value) => data.set(key, value)
    };
}

test('Одна попытка в час, срок хранится после создания нового экземпляра', async () => {
    const storage = memoryStorage();
    let time = 100000;
    const options = { testId: 'introduction', storage, now: () => time, locks: null };
    const first = createLimiter(options);
    assert.equal(first.state().remainingMs, 0);
    assert.equal(await first.begin(), true);
    assert.equal(await first.begin(), false);
    assert.equal(first.state().remainingMs, COOLDOWN_MS);
    const reloaded = createLimiter(options);
    assert.equal(await reloaded.begin(), false);
    time += COOLDOWN_MS - 1;
    assert.equal(await reloaded.begin(), false);
    time++;
    assert.equal(reloaded.state().remainingMs, 0);
    assert.equal(await reloaded.begin(), true);
    assert.equal(reloaded.state().remainingMs, COOLDOWN_MS);
});

test('Ограничение независимо для разных тестов', async () => {
    const storage = memoryStorage();
    for (const testId of ['java', 'csharp', 'introduction', 'it-basics']) {
        const limiter = createLimiter({ testId, storage, now: () => 500, locks: null });
        assert.equal(await limiter.begin(), true);
        assert.equal(await limiter.begin(), false);
    }
});

test('Без доступа к хранилищу новая попытка не разрешается', async () => {
    for (const storage of [null, {
        getItem() { throw new Error('Access denied'); }, setItem() {}
    }, {
        getItem() { return null; }, setItem() { throw new Error('Quota exceeded'); }
    }, {
        getItem() { return '{corrupt'; }, setItem() {}
    }, {
        getItem() { return JSON.stringify({ startedAt: 1, nextAllowedAt: 2 }); }, setItem() {}
    }]) {
        const limiter = createLimiter({ testId: 'java', storage, locks: null });
        assert.equal(await limiter.begin(), false);
    }
});

test('Web Locks не позволяет двум вкладкам одновременно начать одну попытку', async () => {
    const storage = memoryStorage();
    let queue = Promise.resolve();
    const locks = {
        request(key, operation) {
            assert.equal(key, 'testplatform:attempt:java');
            const result = queue.then(operation);
            queue = result.catch(() => {});
            return result;
        }
    };
    const options = { testId: 'java', storage, locks, now: () => 1000 };
    const a = createLimiter(options);
    const b = createLimiter(options);
    assert.deepEqual(await Promise.all([a.begin(), b.begin(), a.begin()]), [true, false, false]);
});

test('Обратный отсчёт округляется вверх, а ровно через час показывает ноль', () => {
    assert.equal(COOLDOWN_MS, 3600000);
    assert.equal(formatRemaining(COOLDOWN_MS), '01:00:00');
    assert.equal(formatRemaining(59999), '00:01:00');
    assert.equal(formatRemaining(1), '00:00:01');
    assert.equal(formatRemaining(0), '00:00:00');
});
