import React from 'react';
import { Bookmark, Play, BookmarkX } from 'lucide-react';
import { Question, UserProgress } from '../types/quiz';

interface BookmarkedViewProps {
  questions: Question[];
  progress: UserProgress;
  onStartBookmarkedPractice: () => void;
  onToggleBookmark: (questionId: string) => void;
}

export const BookmarkedView: React.FC<BookmarkedViewProps> = ({
  questions,
  progress,
  onStartBookmarkedPractice,
  onToggleBookmark,
}) => {
  const bookmarkedQuestions = questions.filter((q) => progress.bookmarkedIds.includes(q.id));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-amber-500 fill-current" />
            Câu hỏi đã đánh dấu ({bookmarkedQuestions.length})
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Lưu lại những câu hỏi khó hoặc hay nhầm lẫn để ôn tập lại bất cứ lúc nào.
          </p>
        </div>
        {bookmarkedQuestions.length > 0 && (
          <button
            onClick={onStartBookmarkedPractice}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-sm shrink-0"
          >
            <Play className="w-4 h-4 fill-current" />
            Làm lại câu đã đánh dấu
          </button>
        )}
      </div>

      {bookmarkedQuestions.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-12 text-center space-y-2">
          <Bookmark className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto" />
          <div className="font-semibold text-slate-900 dark:text-white">
            Chưa có câu hỏi nào được đánh dấu
          </div>
          <p className="text-sm text-slate-500">
            Nhấn biểu tượng dấu trang ở góc phải mỗi câu hỏi khi luyện tập để lưu vào đây.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {bookmarkedQuestions.map((q) => (
            <div
              key={q.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
                    Câu #{q.number} • {q.topic}
                  </span>
                  <h3 className="font-semibold text-slate-900 dark:text-white text-sm sm:text-base mt-2">
                    {q.question}
                  </h3>
                </div>
                <button
                  onClick={() => onToggleBookmark(q.id)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-rose-50 hover:text-rose-700 shrink-0"
                >
                  <BookmarkX className="w-3.5 h-3.5" />
                  Bỏ đánh dấu
                </button>
              </div>
              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg">
                <strong className="text-emerald-700 dark:text-emerald-400">
                  Đáp án ({q.correctAnswer}):
                </strong>{' '}
                {q.options.find((o) => o.label === q.correctAnswer)?.text}
                <div className="mt-1 text-slate-500 dark:text-slate-400">{q.explanation}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
