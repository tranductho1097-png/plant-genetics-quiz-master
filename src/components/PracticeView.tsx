import React, { useState, useMemo, useEffect } from 'react';
import {
  Play,
  Shuffle,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  SkipForward,
  CheckCircle2,
  XCircle,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';
import { Question, QuizAttempt, UserProgress } from '../types/quiz';
import { shuffleArray, shuffleQuestionOptions, formatDuration } from '../utils/quizHelpers';

interface PracticeViewProps {
  questions: Question[];
  progress: UserProgress;
  defaultMode: 'practice' | 'random' | 'wrong_review' | 'bookmarked';
  onAnswer: (questionId: string, selected: string, isCorrect: boolean) => void;
  onToggleBookmark: (questionId: string) => void;
  onSaveAttempt: (attempt: QuizAttempt) => void;
  onBackToDashboard: () => void;
}

export const PracticeView: React.FC<PracticeViewProps> = ({
  questions,
  progress,
  defaultMode,
  onAnswer,
  onToggleBookmark,
  onSaveAttempt,
  onBackToDashboard,
}) => {
  const topics = useMemo(() => {
    const set = new Set(questions.map((q) => q.topic));
    return ['Tất cả chủ đề', ...Array.from(set)];
  }, [questions]);

  const [selectedTopic, setSelectedTopic] = useState<string>('Tất cả chủ đề');
  const [questionCount, setQuestionCount] = useState<number>(20);
  const [isRandomOrder, setIsRandomOrder] = useState<boolean>(defaultMode === 'random');
  const [shuffleOptions, setShuffleOptions] = useState<boolean>(defaultMode === 'random');

  const [sessionQuestions, setSessionQuestions] = useState<Question[] | null>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [startTime, setStartTime] = useState<number>(Date.now());
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const availablePool = useMemo(() => {
    let pool = questions;
    if (defaultMode === 'wrong_review') {
      const wrongIds = new Set(Object.keys(progress.wrongQuestions));
      pool = pool.filter((q) => wrongIds.has(q.id));
    } else if (defaultMode === 'bookmarked') {
      const bmIds = new Set(progress.bookmarkedIds);
      pool = pool.filter((q) => bmIds.has(q.id));
    }
    if (selectedTopic !== 'Tất cả chủ đề') {
      pool = pool.filter((q) => q.topic === selectedTopic);
    }
    return pool;
  }, [questions, defaultMode, progress.wrongQuestions, progress.bookmarkedIds, selectedTopic]);

  const startSession = () => {
    if (availablePool.length === 0) return;
    let list = isRandomOrder ? shuffleArray(availablePool) : [...availablePool];
    if (questionCount > 0 && questionCount < list.length) {
      list = list.slice(0, questionCount);
    }
    if (shuffleOptions) {
      list = list.map((q) => shuffleQuestionOptions(q));
    }
    setSessionQuestions(list);
    setCurrentIndex(0);
    setAnswers({});
    setStartTime(Date.now());
    setIsFinished(false);
  };

  const handleSelectOption = (question: Question, label: string) => {
    if (answers[question.id]) return; // already answered in practice mode
    const isCorrect = label === question.correctAnswer;
    setAnswers((prev) => ({ ...prev, [question.id]: label }));
    onAnswer(question.id, label, isCorrect);
  };

  useEffect(() => {
    if (!sessionQuestions || isFinished) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      const currentQ = sessionQuestions[currentIndex];
      if (!currentQ) return;

      if (['1', '2', '3', '4', '5', '6'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        const opt = currentQ.options[idx];
        if (opt && !answers[currentQ.id]) {
          e.preventDefault();
          const isCorrect = opt.label === currentQ.correctAnswer;
          setAnswers((prev) => ({ ...prev, [currentQ.id]: opt.label }));
          onAnswer(currentQ.id, opt.label, isCorrect);
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentIndex((i) => Math.max(0, i - 1));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCurrentIndex((i) => Math.min(sessionQuestions.length - 1, i + 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [sessionQuestions, isFinished, currentIndex, answers, onAnswer]);

  const finishSession = () => {
    if (!sessionQuestions) return;
    const durationSeconds = Math.max(1, Math.round((Date.now() - startTime) / 1000));
    let correctCount = 0;
    let wrongCount = 0;
    let skippedCount = 0;

    for (const q of sessionQuestions) {
      const sel = answers[q.id];
      if (!sel) skippedCount++;
      else if (sel === q.correctAnswer) correctCount++;
      else wrongCount++;
    }

    const total = sessionQuestions.length;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const score = total > 0 ? (correctCount / total) * 10 : 0;

    onSaveAttempt({
      id: `att_${Date.now()}`,
      mode: defaultMode,
      topic: selectedTopic,
      totalQuestions: total,
      correctCount,
      wrongCount,
      skippedCount,
      score,
      accuracy,
      durationSeconds,
      completedAt: new Date().toISOString(),
      answers,
      questionIds: sessionQuestions.map((q) => q.id),
    });

    setIsFinished(true);
  };

  // Config Screen
  if (!sessionQuestions) {
    const modeTitle =
      defaultMode === 'random'
        ? 'Chế độ câu hỏi ngẫu nhiên'
        : defaultMode === 'wrong_review'
        ? 'Ôn tập câu đã làm sai'
        : defaultMode === 'bookmarked'
        ? 'Ôn tập câu đã đánh dấu'
        : 'Chế độ luyện tập từng câu';

    return (
      <div className="max-w-2xl mx-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm space-y-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">{modeTitle}</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Tùy chỉnh chủ đề, số lượng câu hỏi và cách trộn đề trước khi bắt đầu.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Chủ đề
            </label>
            <select
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {topics.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Số lượng câu hỏi (Khả dụng: {availablePool.length} câu)
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {[10, 20, 30, 50, 0].map((cnt) => (
                <button
                  key={cnt}
                  onClick={() => setQuestionCount(cnt)}
                  className={`py-2 px-3 rounded-lg text-sm font-medium border transition-colors ${
                    questionCount === cnt
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {cnt === 0 ? 'Tất cả' : `${cnt} câu`}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <label className="flex items-center gap-2.5 cursor-pointer text-sm text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={isRandomOrder}
                onChange={(e) => setIsRandomOrder(e.target.checked)}
                className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
              />
              <span>Trộn ngẫu nhiên thứ tự câu hỏi</span>
            </label>

            <label className="flex items-center gap-2.5 cursor-pointer text-sm text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={shuffleOptions}
                onChange={(e) => setShuffleOptions(e.target.checked)}
                className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
              />
              <span>Trộn thứ tự phương án A, B, C, D</span>
            </label>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={onBackToDashboard}
            className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Quay lại
          </button>
          <button
            onClick={startSession}
            disabled={availablePool.length === 0}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-semibold text-sm shadow-sm transition-colors"
          >
            {isRandomOrder ? <Shuffle className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            Bắt đầu làm bài
          </button>
        </div>
      </div>
    );
  }

  // Summary Screen
  if (isFinished) {
    const total = sessionQuestions.length;
    const correct = sessionQuestions.filter((q) => answers[q.id] === q.correctAnswer).length;
    const wrong = sessionQuestions.filter((q) => answers[q.id] && answers[q.id] !== q.correctAnswer).length;
    const skipped = total - correct - wrong;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

    return (
      <div className="max-w-2xl mx-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Hoàn thành lượt luyện tập!</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Thời gian: {formatDuration(Math.max(1, Math.round((Date.now() - startTime) / 1000)))}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
            <div className="text-xs text-slate-500">Tổng số câu</div>
            <div className="text-xl font-bold text-slate-900 dark:text-white">{total}</div>
          </div>
          <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40">
            <div className="text-xs text-emerald-600 dark:text-emerald-400">Trả lời đúng</div>
            <div className="text-xl font-bold text-emerald-700 dark:text-emerald-300">{correct}</div>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40">
            <div className="text-xs text-rose-600 dark:text-rose-400">Trả lời sai</div>
            <div className="text-xl font-bold text-rose-700 dark:text-rose-300">{wrong}</div>
          </div>
          <div className="p-3.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/40">
            <div className="text-xs text-indigo-600 dark:text-indigo-400">Tỷ lệ đúng</div>
            <div className="text-xl font-bold text-indigo-700 dark:text-indigo-300">{accuracy}%</div>
          </div>
        </div>

        {skipped > 0 && (
          <p className="text-xs text-slate-500">Có {skipped} câu đã bỏ qua chưa trả lời.</p>
        )}

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            onClick={() => setSessionQuestions(null)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm"
          >
            <RotateCcw className="w-4 h-4" />
            Làm lượt mới
          </button>
          <button
            onClick={onBackToDashboard}
            className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-medium text-sm hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            Về trang chủ
          </button>
        </div>
      </div>
    );
  }

  // Active Question Screen
  const q = sessionQuestions[currentIndex];
  const selectedLabel = answers[q.id];
  const isAnswered = Boolean(selectedLabel);
  const isBookmarked = progress.bookmarkedIds.includes(q.id);
  const progressPct = Math.round(((currentIndex + 1) / sessionQuestions.length) * 100);

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {/* Progress Header */}
      <div className="flex items-center justify-between text-xs sm:text-sm text-slate-600 dark:text-slate-400">
        <span>
          Câu <strong className="text-slate-900 dark:text-white">{currentIndex + 1}</strong> /{' '}
          {sessionQuestions.length}
        </span>
        <span className="px-2.5 py-0.5 rounded-full bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-medium">
          {q.topic}
        </span>
      </div>
      <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <div
          className="h-full bg-emerald-600 transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 shadow-sm space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded">
                Câu gốc #{q.number}
              </span>
              {q.status === 'needs_review' && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 px-2 py-0.5 rounded">
                  <AlertCircle className="w-3.5 h-3.5" />
                  Cần lưu ý đề gốc
                </span>
              )}
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-relaxed pt-1">
              {q.question}
            </h3>
          </div>

          <button
            onClick={() => onToggleBookmark(q.id)}
            title={isBookmarked ? 'Bỏ đánh dấu' : 'Đánh dấu câu hỏi'}
            className={`p-2 rounded-xl border transition-colors shrink-0 ${
              isBookmarked
                ? 'bg-amber-50 border-amber-300 text-amber-600 dark:bg-amber-950/40 dark:border-amber-700 dark:text-amber-400'
                : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
            }`}
          >
            <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Options */}
        <div className="space-y-2.5">
          {q.options.map((opt) => {
            const isSelected = selectedLabel === opt.label;
            const isCorrectOpt = opt.label === q.correctAnswer;

            let styleClass =
              'border-slate-200 dark:border-slate-700 hover:border-emerald-400 hover:bg-emerald-50/40 dark:hover:bg-emerald-950/20 text-slate-800 dark:text-slate-200';

            if (isAnswered) {
              if (isCorrectOpt) {
                styleClass =
                  'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100 font-medium';
              } else if (isSelected && !isCorrectOpt) {
                styleClass =
                  'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-100';
              } else {
                styleClass = 'border-slate-200 dark:border-slate-800 opacity-60';
              }
            }

            return (
              <button
                key={opt.label}
                disabled={isAnswered}
                onClick={() => handleSelectOption(q, opt.label)}
                className={`w-full text-left p-3.5 sm:p-4 rounded-xl border transition-all flex items-start gap-3 ${styleClass}`}
              >
                <span className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xs font-bold shrink-0">
                  {opt.label}
                </span>
                <span className="text-sm sm:text-base leading-relaxed flex-1">{opt.text}</span>
                {isAnswered && isCorrectOpt && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                )}
                {isAnswered && isSelected && !isCorrectOpt && (
                  <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                )}
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        {isAnswered && (
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4 space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              {selectedLabel === q.correctAnswer ? (
                <span className="text-emerald-600 dark:text-emerald-400">
                  Chính xác! Đáp án đúng là {q.correctAnswer}.
                </span>
              ) : (
                <span className="text-rose-600 dark:text-rose-400">
                  Chưa chính xác. Đáp án đúng là {q.correctAnswer}.
                </span>
              )}
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <strong>Giải thích:</strong> {q.explanation}
            </p>
            {q.note && (
              <p className="text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 p-2.5 rounded-lg">
                <strong>Lưu ý:</strong> {q.note}
              </p>
            )}
          </div>
        )}

        {/* Navigation Controls */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            disabled={currentIndex === 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <ChevronLeft className="w-4 h-4" />
            Câu trước
          </button>

          <div className="flex items-center gap-2">
            {!isAnswered && currentIndex < sessionQuestions.length - 1 && (
              <button
                onClick={() => setCurrentIndex((i) => i + 1)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <SkipForward className="w-4 h-4" />
                Bỏ qua
              </button>
            )}

            {currentIndex < sessionQuestions.length - 1 ? (
              <button
                onClick={() => setCurrentIndex((i) => i + 1)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold"
              >
                Câu tiếp theo
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={finishSession}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold"
              >
                Hoàn thành
              </button>
            )}
          </div>
        </div>
        <div className="text-[11px] text-slate-400 dark:text-slate-500 text-center pt-1">
          Phím tắt: <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">1</kbd>–
          <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">4</kbd> chọn đáp án •{' '}
          <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">←</kbd>{' '}
          <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">→</kbd> chuyển câu
        </div>
      </div>
    </div>
  );
};
