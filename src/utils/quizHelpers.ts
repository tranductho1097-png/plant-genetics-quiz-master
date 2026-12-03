import { Question, QuestionOption } from '../types/quiz';

/**
 * Fisher-Yates shuffle returning a new array without duplicates.
 */
export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Shuffle options of a question while keeping track of the new correctAnswer label.
 */
export function shuffleQuestionOptions(question: Question): Question {
  const labels = ['A', 'B', 'C', 'D', 'E', 'F'];
  const originalCorrectText = question.options.find(
    (o) => o.label === question.correctAnswer
  )?.text;

  const shuffledTexts = shuffleArray(question.options.map((o) => o.text));
  const newOptions: QuestionOption[] = shuffledTexts.map((text, idx) => ({
    label: labels[idx] ?? String(idx + 1),
    text,
  }));

  const newCorrectLabel =
    newOptions.find((o) => o.text === originalCorrectText)?.label ?? question.correctAnswer;

  return {
    ...question,
    options: newOptions,
    correctAnswer: newCorrectLabel,
  };
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
