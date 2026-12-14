export const QUESTIONS_PER_ATTEMPT = 40;
export const TIME_LIMIT_SECONDS = 1800;
export const BANK_SIZE = 300;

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
            q.sourceQuestions.some(n => !Number.isInteger(n) || n < 1 || n > 29)) {
            throw new Error(`Некорректный вопрос: ${q?.id ?? 'без номера'}.`);
        }
        ids.add(q.id);
        texts.add(q.question);
    }
    return bank;
}

// Fisher–Yates: перемешиваем копию, не меняя исходный банк.
export function shuffle(items, random = Math.random) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

export function selectQuestions(bank, count = QUESTIONS_PER_ATTEMPT, random = Math.random) {
    if (!Number.isInteger(count) || count < 1 || count > bank.length) {
        throw new Error('Недопустимое количество вопросов.');
    }
    return shuffle(bank, random).slice(0, count).map(q => {
        const order = shuffle(q.options.map((_, index) => index), random);
        return {
            ...q,
            sourceQuestions: [...q.sourceQuestions],
            options: order.map(index => q.options[index]),
            correct: order.indexOf(q.correct)
        };
    });
}

export function getGrade(percent) {
    if (percent >= 85) return 'Отлично';
    if (percent >= 70) return 'Хорошо';
    if (percent >= 50) return 'Удовлетворительно';
    return 'Неудовлетворительно';
}

export function gradeAttempt(questions, answers) {
    const topics = {};
    let score = 0;
    let maxScore = 0;
    let correctCount = 0;
    const details = questions.map((q, index) => {
        const selected = answers[index];
        const selectedIndex = Number.isInteger(selected) && selected >= 0 && selected < q.options.length
            ? selected : null;
        const correct = selectedIndex === q.correct;
        maxScore += q.difficulty;
        if (correct) {
            score += q.difficulty;
            correctCount++;
        }
        if (!topics[q.topic]) topics[q.topic] = { correct: 0, total: 0 };
        topics[q.topic].total++;
        if (correct) topics[q.topic].correct++;
        return {
            id: q.id, question: q.question, topic: q.topic, difficulty: q.difficulty,
            options: [...q.options], selectedIndex, correctIndex: q.correct, correct
        };
    });
    const percent = maxScore ? Math.round(score / maxScore * 100) : 0;
    return {
        score, maxScore, percent, grade: getGrade(percent), correctCount,
        total: questions.length,
        answered: details.filter(answer => answer.selectedIndex !== null).length,
        topics, answers: details
    };
}
