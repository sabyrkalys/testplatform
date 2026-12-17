(function (root) {
    'use strict';

    const MAX_WARNINGS = 2;
    const SESSION_PREFIX = 'testplatform:proctor:';
    const MAX_SESSION_AGE_MS = 24 * 60 * 60 * 1000;
    const BANNER_ID = 'testplatform-proctor-warning';

    function warningMessage(warnings, maxWarnings = MAX_WARNINGS) {
        if (warnings <= 0) return '';
        if (warnings === 1) {
            return maxWarnings === 1
                ? 'Предупреждение. Следующий уход со страницы завершит тест с оценкой «Неудовлетворительно».'
                : `Предупреждение 1 из ${maxWarnings}. Вы покинули страницу теста. ` +
                  'При следующем уходе тест будет завершён с оценкой «Неудовлетворительно».';
        }
        return `Предупреждение ${warnings} из ${maxWarnings}. Это последнее предупреждение: ` +
            'следующий уход со страницы завершит тест с оценкой «Неудовлетворительно».';
    }

    function ensureBanner(document) {
        let banner = document.getElementById(BANNER_ID);
        if (banner) return banner;
        banner = document.createElement('div');
        banner.id = BANNER_ID;
        banner.setAttribute('role', 'alert');
        banner.setAttribute('aria-live', 'assertive');
        banner.style.cssText = [
            'position:fixed', 'bottom:0', 'left:0', 'right:0', 'z-index:2147483647',
            'background:#c62828', 'color:#fff', 'padding:14px 52px 14px 20px',
            'font:600 16px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif',
            'box-shadow:0 -4px 16px rgba(0,0,0,.35)', 'white-space:pre-line'
        ].join(';');
        const text = document.createElement('span');
        text.dataset.role = 'text';
        const close = document.createElement('button');
        close.type = 'button';
        close.textContent = '×';
        close.setAttribute('aria-label', 'Скрыть предупреждение');
        close.style.cssText = 'position:absolute;top:6px;right:10px;background:transparent;' +
            'border:0;color:#fff;font-size:26px;line-height:1;cursor:pointer;padding:4px 8px';
        close.addEventListener('click', () => banner.remove());
        banner.append(text, close);
        document.body.append(banner);
        return banner;
    }

    function showWarning(document, count, maxWarnings) {
        const banner = ensureBanner(document);
        banner.querySelector('[data-role="text"]').textContent = warningMessage(count, maxWarnings);
    }

    function hideWarning(document) {
        document.getElementById(BANNER_ID)?.remove();
    }

    function attach(testId, options = {}) {
        if (!testId || !/^[a-z0-9-]+$/.test(testId)) {
            throw new Error('Некорректный идентификатор теста.');
        }
        const document = root.document;
        const maxWarnings = options.maxWarnings ?? MAX_WARNINGS;
        const onFail = options.onFail ?? (() => {});
        const onResume = options.onResume ?? (() => {});
        const getState = options.getState ?? (() => null);
        const key = SESSION_PREFIX + testId;
        let storage;
        try { storage = root.localStorage; } catch { storage = null; }

        let active = false;
        let away = false;
        let warnings = 0;
        let failing = false;

        function readSession() {
            try {
                if (!storage) return null;
                const raw = storage.getItem(key);
                if (!raw) return null;
                const session = JSON.parse(raw);
                if (!session || !Number.isFinite(session.warnings) || !session.state ||
                    !Number.isFinite(session.savedAt) ||
                    Date.now() - session.savedAt > MAX_SESSION_AGE_MS) {
                    storage.removeItem(key);
                    return null;
                }
                return session;
            } catch {
                return null;
            }
        }

        function writeSession(showWarningOnLoad) {
            if (!active) return;
            try {
                const state = getState();
                if (!state) return;
                storage.setItem(key, JSON.stringify({
                    warnings, state, savedAt: Date.now(),
                    showWarningOnLoad: showWarningOnLoad ?? warnings > 0
                }));
            } catch {
                // Без localStorage тест работает, но перезагрузка его не восстановит.
            }
        }

        function clearSession() {
            try { storage?.removeItem(key); } catch { /* storage недоступен */ }
        }

        function triggerFail() {
            if (failing) return;
            failing = true;
            active = false;
            hideWarning(document);
            onFail(warnings);
        }

        function registerDeparture(deferFail = false) {
            if (!active || failing) return;
            warnings += 1;
            writeSession(true);
            if (warnings > maxWarnings) {
                if (!deferFail) triggerFail();
                return;
            }
            showWarning(document, warnings, maxWarnings);
            options.onWarning?.(warnings);
        }

        function markAway(deferFail = false) {
            if (!active || failing || away) return;
            away = true;
            registerDeparture(deferFail);
        }

        function markBack() {
            away = false;
        }

        function handleVisibility() {
            if (document.hidden) markAway();
            else markBack();
        }

        function handlePageHide() {
            if (!active || failing) return;
            // Перезагрузка/закрытие: предупреждение сохраняется, провал определит
            // загрузившаяся страница, чтобы восстановленное состояние не потерялось.
            markAway(true);
        }

        function handlePageShow(event) {
            if (event.persisted && active) {
                away = false;
                if (warnings > maxWarnings) triggerFail();
                else if (warnings > 0) showWarning(document, warnings, maxWarnings);
            }
        }

        function start() {
            active = true;
            away = false;
            failing = false;
            warnings = 0;
            clearSession();
            writeSession(false);
            hideWarning(document);
        }

        function save() {
            if (active && !failing) writeSession(warnings > 0);
        }

        function finish() {
            active = false;
            away = false;
            failing = false;
            clearSession();
            hideWarning(document);
        }

        function warningCount() {
            return warnings;
        }

        document.addEventListener('visibilitychange', handleVisibility);
        root.addEventListener('blur', () => markAway());
        root.addEventListener('focus', markBack);
        root.addEventListener('pagehide', handlePageHide);
        root.addEventListener('pageshow', handlePageShow);

        const saved = readSession();
        if (saved) {
            warnings = saved.warnings;
            active = true;
            away = false;
            // Колбэки вызываем после того, как приложение получит объект guard.
            root.setTimeout(() => {
                if (!active) return;
                onResume(saved.state, warnings);
                if (failing || !active) return;
                if (warnings > maxWarnings) {
                    triggerFail();
                } else if (saved.showWarningOnLoad && warnings > 0) {
                    showWarning(document, warnings, maxWarnings);
                }
            }, 0);
        }

        return { key, start, save, finish, warningCount };
    }

    root.TestPlatformProctor = { MAX_WARNINGS, warningMessage, attach };
})(globalThis);
