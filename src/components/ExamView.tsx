import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Clock,
  Flag,
  CheckCircle2,
  XCircle,
  Send,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Question, QuizAttempt } from '../types/quiz';
import { shuffleArray, shuffleQuestionOptions, formatDuration } from '../utils/quizHelpers';

interface ExamViewProps {
  questions: Question[];
  onAnswer: (questionId: string, selected: string, isCorrect: boolean) => void;
  onSaveAttempt: (attempt: QuizAttempt) => void;
  onBackToDashboard: () => void;
}

export const ExamView: React.FC<ExamViewProps> = ({
  questions,
  onAnswer,
  onSaveAttempt,
  onBackToDashboard,
}) => {
  const topics = useMemo(() => {
    const set = new Set(questions.map((q) => q.topic));
    return ['Tất cả chủ đề', ...Array.from(set)];
  }, [questions]);

  const [selectedTopic, setSelectedTopic] = useState<string>('Tất cả chủ đề');
  const [questionCount, setQuestionCount] = useState<number>(30);
  const [timeMinutes, setTimeMinutes] = useState<number>(20);

  const [examQuestions, setExamQuestions] = useState<Question[] | null>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [timeSpent, setTimeSpent] = useState<number>(0);

  const pool = useMemo(() => {
    if (selectedTopic === 'Tất cả chủ đề') return questions;
    return questions.filter((q) => q.topic === selectedTopic);
  }, [questions, selectedTopic]);

  const submitExam = useCallback(() => {
    if (!examQuestions || isSubmitted) return;
    const totalSeconds = timeMinutes * 60;
    const used = Math.max(1, totalSeconds - secondsLeft);
    setTimeSpent(used);

    let correctCount = 0;
    let wrongCount = 0;
    let skippedCount = 0;

    for (const q of examQuestions) {
      const sel = answers[q.id];
      if (!sel) {
        skippedCount++;
      } else {
        const isCorrect = sel === q.correctAnswer;
        if (isCorrect) correctCount++;
        else wrongCount++;
        onAnswer(q.id, sel, isCorrect);
      }
    }

    const total = examQuestions.length;
    const score = total > 0 ? (correctCount / total) * 10 : 0;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    onSaveAttempt({
      id: `exam_${Date.now()}`,
      mode: 'exam',
      topic: selectedTopic,
      totalQuestions: total,
      correctCount,
      wrongCount,
      skippedCount,
      score,
      accuracy,
      durationSeconds: used,
      completedAt: new Date().toISOString(),
      answers,
      questionIds: examQuestions.map((q) => q.id),
    });

    setIsSubmitted(true);
  }, [examQuestions, isSubmitted, timeMinutes, secondsLeft, answers, selectedTopic, onAnswer, onSaveAttempt]);

  useEffect(() => {
    if (!examQuestions || isSubmitted) return;
    if (secondsLeft <= 0) {
      submitExam();
      return;
    }
    const timer = setInterval(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [examQuestions, isSubmitted, secondsLeft, submitExam]);

  useEffect(() => {
    if (!examQuestions || isSubmitted) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      const currentQ = examQuestions[currentIndex];
      if (!currentQ) return;

      if (['1', '2', '3', '4', '5', '6'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        const opt = currentQ.options[idx];
        if (opt) {
          e.preventDefault();
          setAnswers((prev) => ({ ...prev, [currentQ.id]: opt.label }));
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentIndex((i) => Math.max(0, i - 1));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCurrentIndex((i) => Math.min(examQuestions.length - 1, i + 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [examQuestions, isSubmitted, currentIndex]);

  const startExam = () => {
    if (pool.length === 0) return;
    const count = questionCount === 0 ? pool.length : Math.min(questionCount, pool.length);
    const chosen = shuffleArray(pool)
      .slice(0, count)
      .map((q) => shuffleQuestionOptions(q));
    setExamQuestions(chosen);
    setCurrentIndex(0);
    setAnswers({});
    setFlagged({});
    setSecondsLeft(timeMinutes * 60);
    setIsSubmitted(false);
    setTimeSpent(0);
  };

  if (!examQuestions) {
    return (
      <div className="max-w-2xl mx-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm space-y-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Chế độ Thi thử</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Mô phỏng bài thi thực tế: có đồng hồ đếm ngược, không hiện đáp án trong lúc làm, tự động chấm điểm khi nộp bài hoặc hết giờ.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Chủ đề thi
            </label>
            <select
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white"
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
              Số lượng câu hỏi (Khả dụng: {pool.length} câu)
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {[10, 20, 30, 50, 0].map((cnt) => (
                <button
                  key={cnt}
                  onClick={() => setQuestionCount(cnt)}
                  className={`py-2 px-3 rounded-lg text-sm font-medium border ${
                    questionCount === cnt
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {cnt === 0 ? 'Tất cả' : `${cnt} câu`}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Thời gian làm bài (phút)
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[10, 20, 30, 45].map((mins) => (
                <button
                  key={mins}
                  onClick={() => setTimeMinutes(mins)}
                  className={`py-2 px-3 rounded-lg text-sm font-medium border ${
                    timeMinutes === mins
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {mins} phút
                </button>
              ))}
            </div>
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
            onClick={startExam}
            disabled={pool.length === 0}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-sm"
          >
            <Clock className="w-4 h-4" />
            Bắt đầu thi
          </button>
        </div>
      </div>
    );
  }

  if (isSubmitted) {
    const total = examQuestions.length;
    const correct = examQuestions.filter((q) => answers[q.id] === q.correctAnswer).length;
    const wrong = examQuestions.filter((q) => answers[q.id] && answers[q.id] !== q.correctAnswer).length;
    const skipped = total - correct - wrong;
    const score = total > 0 ? ((correct / total) * 10).toFixed(2) : '0.00';
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm text-center space-y-5">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Kết quả bài thi thử</h2>
          <div className="text-4xl font-extrabold text-emerald-600 dark:text-emerald-400">
            {score} / 10 điểm
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-left">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
              <div className="text-xs text-slate-500">Tổng câu</div>
              <div className="text-lg font-bold">{total}</div>
            </div>
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40">
              <div className="text-xs text-emerald-600">Đúng</div>
              <div className="text-lg font-bold text-emerald-700 dark:text-emerald-300">{correct}</div>
            </div>
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40">
              <div className="text-xs text-rose-600">Sai</div>
              <div className="text-lg font-bold text-rose-700 dark:text-rose-300">{wrong}</div>
            </div>
            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40">
              <div className="text-xs text-amber-600">Bỏ trống</div>
              <div className="text-lg font-bold text-amber-700 dark:text-amber-300">{skipped}</div>
            </div>
            <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/40">
              <div className="text-xs text-indigo-600">Chính xác / Thời gian</div>
              <div className="text-sm font-bold text-indigo-700 dark:text-indigo-300">
                {accuracy}% • {formatDuration(timeSpent)}
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-3 pt-2">
            <button
              onClick={() => setExamQuestions(null)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm"
            >
              <RotateCcw className="w-4 h-4" />
              Thi đề mới
            </button>
            <button
              onClick={onBackToDashboard}
              className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium"
            >
              Về trang chủ
            </button>
          </div>
        </div>

        {/* Full Review */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Xem lại chi tiết bài thi
          </h3>
          {examQuestions.map((q, idx) => {
            const userSel = answers[q.id];
            const isCorrect = userSel === q.correctAnswer;
            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="font-semibold text-slate-900 dark:text-white text-sm sm:text-base">
                    Câu {idx + 1}: {q.question}
                  </div>
                  {isCorrect ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 shrink-0">
                      <CheckCircle2 className="w-4 h-4" /> Đúng
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 shrink-0">
                      <XCircle className="w-4 h-4" /> {userSel ? 'Sai' : 'Bỏ trống'}
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                  {q.options.map((opt) => {
                    const isCorr = opt.label === q.correctAnswer;
                    const isUser = opt.label === userSel;
                    return (
                      <div
                        key={opt.label}
                        className={`p-2.5 rounded-lg border ${
                          isCorr
                            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 font-medium'
                            : isUser
                            ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40'
                            : 'border-slate-200 dark:border-slate-800'
                        }`}
                      >
                        <strong>{opt.label}.</strong> {opt.text}
                      </div>
                    );
                  })}
                </div>
                <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg">
                  <strong>Giải thích:</strong> {q.explanation}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Active Exam
  const q = examQuestions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const isLowTime = secondsLeft <= 60;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div className="lg:col-span-3 space-y-4">
        <div className="flex items-center justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 shadow-sm">
          <div className="text-sm font-medium">
            Câu <strong>{currentIndex + 1}</strong> / {examQuestions.length}
          </div>
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg font-mono text-sm font-bold ${
              isLowTime
                ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300 animate-pulse'
                : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
            }`}
          >
            <Clock className="w-4 h-4" />
            {formatDuration(secondsLeft)}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 shadow-sm space-y-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-relaxed">
              {q.question}
            </h3>
            <button
              onClick={() => setFlagged((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
              className={`p-2 rounded-xl border shrink-0 ${
                flagged[q.id]
                  ? 'bg-amber-50 border-amber-300 text-amber-600 dark:bg-amber-950/40'
                  : 'border-slate-200 dark:border-slate-700 text-slate-400'
              }`}
              title="Đánh dấu xem lại"
            >
              <Flag className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2.5">
            {q.options.map((opt) => {
              const isSelected = answers[q.id] === opt.label;
              return (
                <button
                  key={opt.label}
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.label }))}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 ${
                    isSelected
                      ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 font-medium'
                      : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                      isSelected
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {opt.label}
                  </span>
                  <span className="text-sm sm:text-base">{opt.text}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              disabled={currentIndex === 0}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" /> Trước
            </button>
            <button
              onClick={() => setCurrentIndex((i) => Math.min(examQuestions.length - 1, i + 1))}
              disabled={currentIndex === examQuestions.length - 1}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-700 text-white text-sm disabled:opacity-40"
            >
              Tiếp <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="text-[11px] text-slate-400 dark:text-slate-500 text-center pt-1">
            Phím tắt: <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">1</kbd>–
            <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">4</kbd> chọn đáp án •{' '}
            <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">←</kbd>{' '}
            <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">→</kbd> chuyển câu
          </div>
        </div>
      </div>

      {/* Question Navigator */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm space-y-4 h-fit">
        <div className="flex items-center justify-between text-xs font-medium text-slate-500">
          <span>Danh sách câu hỏi</span>
          <span>
            {answeredCount}/{examQuestions.length} đã chọn
          </span>
        </div>
        <div className="grid grid-cols-5 gap-1.5">
          {examQuestions.map((item, idx) => {
            const isCurr = idx === currentIndex;
            const isAns = Boolean(answers[item.id]);
            const isFlag = Boolean(flagged[item.id]);
            return (
              <button
                key={item.id}
                onClick={() => setCurrentIndex(idx)}
                className={`h-9 rounded-lg text-xs font-semibold border transition-all relative ${
                  isCurr
                    ? 'border-emerald-600 ring-2 ring-emerald-500/30'
                    : 'border-slate-200 dark:border-slate-700'
                } ${
                  isAns
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {idx + 1}
                {isFlag && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-500" />
                )}
              </button>
            );
          })}
        </div>
        <button
          onClick={submitExam}
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-sm"
        >
          <Send className="w-4 h-4" />
          Nộp bài thi
        </button>
      </div>
    </div>
  );
};
