import React from 'react';
import { AlertTriangle, CheckCircle2, Play, Trash2 } from 'lucide-react';
import { Question, UserProgress } from '../types/quiz';

interface WrongQuestionsViewProps {
  questions: Question[];
  progress: UserProgress;
  onStartWrongPractice: () => void;
  onRemoveWrong: (questionId: string) => void;
}

export const WrongQuestionsView: React.FC<WrongQuestionsViewProps> = ({
  questions,
  progress,
  onStartWrongPractice,
  onRemoveWrong,
}) => {
  const wrongRecords = Object.values(progress.wrongQuestions);
  const wrongItems = wrongRecords
    .map((rec) => ({
      rec,
      question: questions.find((q) => q.id === rec.questionId),
    }))
    .filter((item): item is { rec: typeof wrongRecords[0]; question: Question } =>
      Boolean(item.question)
    );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-600" />
            Ôn tập câu đã làm sai ({wrongItems.length})
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Hệ thống tự động lưu các câu bạn trả lời sai để tập trung cải thiện điểm yếu.
          </p>
        </div>
        {wrongItems.length > 0 && (
          <button
            onClick={onStartWrongPractice}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-sm shrink-0"
          >
            <Play className="w-4 h-4 fill-current" />
            Luyện tập ngay câu sai
          </button>
        )}
      </div>

      {wrongItems.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-12 text-center space-y-2">
          <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
          <div className="font-semibold text-slate-900 dark:text-white">
            Tuyệt vời! Bạn chưa có câu sai nào cần ôn.
          </div>
          <p className="text-sm text-slate-500">
            Khi làm bài luyện tập hoặc thi thử, các câu trả lời sai sẽ tự động xuất hiện ở đây.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {wrongItems.map(({ rec, question }) => (
            <div
              key={question.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap text-xs">
                    <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-semibold">
                      Câu #{question.number}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 font-medium">
                      Sai {rec.wrongCount} lần
                    </span>
                    {rec.correctAfterWrongCount > 0 && (
                      <span className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 font-medium">
                        Đã làm đúng lại {rec.correctAfterWrongCount} lần
                      </span>
                    )}
                  </div>
                  <h3 className="font-semibold text-slate-900 dark:text-white text-sm sm:text-base pt-1">
                    {question.question}
                  </h3>
                </div>
                <button
                  onClick={() => onRemoveWrong(question.id)}
                  title="Đã nắm vững - Xóa khỏi danh sách cần ôn"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300 shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Đã thuộc
                </button>
              </div>
              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg">
                <strong className="text-emerald-700 dark:text-emerald-400">
                  Đáp án đúng ({question.correctAnswer}):
                </strong>{' '}
                {question.options.find((o) => o.label === question.correctAnswer)?.text}
                <div className="mt-1 text-slate-500 dark:text-slate-400">{question.explanation}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
