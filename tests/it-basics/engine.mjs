// Общие алгоритмы уже используются разделом «Введение в специальность».
export { shuffle, selectQuestions, gradeAttempt, getGrade,
    QUESTIONS_PER_ATTEMPT, TIME_LIMIT_SECONDS } from '../introduction/engine.mjs';
export const BANK_SIZE = 200;

export function validateBank(bank) {
    if (!Array.isArray(bank) || bank.length !== BANK_SIZE) {
        throw new Error(`В банке должно быть ${BANK_SIZE} вопросов.`);
    }
    const ids = new Set();
    const texts = new Set();
    for (const q of bank) {
        if (!q || typeof q.id !== 'string' || !q.id.trim() || ids.has(q.id) ||
            typeof q.question !== 'string' || !q.question.trim() || texts.has(q.question) ||
            typeof q.topic !== 'string' || !q.topic.trim() ||
            !Array.isArray(q.options) || q.options.length !== 4 ||
            q.options.some(option => typeof option !== 'string' || !option.trim()) ||
            new Set(q.options).size !== 4 ||
            !Number.isInteger(q.correct) || q.correct < 0 || q.correct > 3 ||
            ![1, 2, 3].includes(q.difficulty) ||
            !Array.isArray(q.sourceQuestions) || q.sourceQuestions.length === 0 ||
            q.sourceQuestions.some(n => !Number.isInteger(n) || n < 1 || n > 29) ||
            (q.sourcePractice !== undefined && (!Array.isArray(q.sourcePractice) ||
                q.sourcePractice.length === 0 ||
                q.sourcePractice.some(n => !Number.isInteger(n) || n < 1 || n > 11)))) {
            throw new Error(`Некорректный вопрос: ${q?.id ?? 'без номера'}.`);
        }
        ids.add(q.id);
        texts.add(q.question);
    }
    return bank;
}
