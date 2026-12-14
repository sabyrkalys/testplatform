(function (root) {
    'use strict';

    const COOLDOWN_MS = 60 * 60 * 1000;
    const KEY_PREFIX = 'testplatform:attempt:';

    function createLimiter({ testId, storage, now = () => Date.now(), locks = root.navigator?.locks }) {
        if (!testId || !/^[a-z0-9-]+$/.test(testId)) throw new Error('Некорректный идентификатор теста.');
        const key = KEY_PREFIX + testId;
        let pending = false;
        if (storage === undefined) {
            try { storage = root.localStorage; } catch { storage = null; }
        }

        function state() {
            try {
                if (!storage) throw new Error('Хранилище недоступно.');
                const raw = storage.getItem(key);
                if (raw === null) return { remainingMs: 0, nextAllowedAt: null, error: false };
                const record = JSON.parse(raw);
                if (!Number.isFinite(record.startedAt) || !Number.isFinite(record.nextAllowedAt) ||
                    record.nextAllowedAt !== record.startedAt + COOLDOWN_MS) {
                    throw new Error('Некорректная запись о попытке.');
                }
                return {
                    remainingMs: Math.max(0, record.nextAllowedAt - now()),
                    nextAllowedAt: record.nextAllowedAt, error: false
                };
            } catch {
                return { remainingMs: 0, nextAllowedAt: null, error: true };
            }
        }

        function reserve() {
            const current = state();
            if (current.error || current.remainingMs > 0) return false;
            const startedAt = now();
            try {
                storage.setItem(key, JSON.stringify({ startedAt, nextAllowedAt: startedAt + COOLDOWN_MS }));
                return true;
            } catch {
                return false;
            }
        }

        async function begin() {
            if (pending) return false;
            pending = true;
            try {
                // Web Locks сериализует запуск одного теста в разных вкладках одного браузера.
                if (locks?.request) return await locks.request(key, reserve);
                return reserve();
            } catch {
                return false;
            } finally {
                pending = false;
            }
        }

        return { key, state, begin };
    }

    function formatRemaining(milliseconds) {
        const seconds = Math.max(0, Math.ceil(milliseconds / 1000));
        return `${String(Math.floor(seconds / 3600)).padStart(2, '0')}:` +
            `${String(Math.floor(seconds / 60) % 60).padStart(2, '0')}:` +
            String(seconds % 60).padStart(2, '0');
    }

    function attach(testId, { buttons, statuses, ready = () => true }) {
        const limiter = createLimiter({ testId });
        let pending = false;
        let writeError = false;
        function refresh() {
            const state = limiter.state();
            const message = state.error || writeError
                ? 'Не удалось сохранить ограничение попыток. Разрешите сайту сохранять данные в браузере и обновите страницу.'
                : state.remainingMs > 0
                    ? `Следующая попытка через ${formatRemaining(state.remainingMs)}. Доступна в ${new Date(state.nextAllowedAt).toLocaleTimeString('ru-RU')}.`
                    : 'Тест доступен. После начала следующая попытка откроется через час.';
            for (const element of statuses) element.textContent = message;
            for (const button of buttons) {
                button.disabled = pending || !ready() || state.error || writeError || state.remainingMs > 0;
            }
        }
        async function begin() {
            if (pending || !ready()) return false;
            pending = true;
            refresh();
            try {
                const allowed = await limiter.begin();
                if (!allowed && !limiter.state().error && limiter.state().remainingMs === 0) writeError = true;
                return allowed;
            } finally {
                pending = false;
                refresh();
            }
        }
        root.addEventListener('storage', event => {
            if (event.key === limiter.key || event.key === null) refresh();
        });
        root.addEventListener('pageshow', refresh);
        root.document.addEventListener('visibilitychange', refresh);
        const interval = root.setInterval(refresh, 1000);
        refresh();
        return { begin, refresh, destroy: () => root.clearInterval(interval) };
    }

    root.AttemptLimit = { COOLDOWN_MS, createLimiter, formatRemaining, attach };
})(globalThis);
