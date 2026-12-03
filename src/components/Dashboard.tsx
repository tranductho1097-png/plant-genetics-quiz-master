import React from 'react';
import {
  Database,
  CheckCircle2,
  XCircle,
  Percent,
  CircleDashed,
  Bookmark,
  RotateCcw,
  Play,
  Shuffle,
  Clock,
  TrendingUp,
} from 'lucide-react';
import { Question, UserProgress } from '../types/quiz';
import { TabId } from './Navbar';
import { formatDuration } from '../utils/quizHelpers';

interface DashboardProps {
  questions: Question[];
  progress: UserProgress;
  onNavigate: (tab: TabId) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ questions, progress, onNavigate }) => {
  const totalQuestions = questions.length;
  const answeredEntries = Object.values(progress.answeredHistory);
  const totalAnswered = answeredEntries.length;
  const correctCount = answeredEntries.filter((a) => a.isCorrect).length;
  const wrongHistoryCount = answeredEntries.filter((a) => !a.isCorrect).length;
  const accuracy = totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;
  const unansweredCount = Math.max(0, totalQuestions - totalAnswered);
  const bookmarkedCount = progress.bookmarkedIds.length;
  const needReviewCount = Object.keys(progress.wrongQuestions).length;

  const stats = [
    {
      label: 'Tổng câu hỏi',
      value: totalQuestions,
      icon: <Database className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      bg: 'bg-emerald-50 dark:bg-emerald-950/40',
    },
    {
      label: 'Số câu đã làm',
      value: totalAnswered,
      icon: <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
      bg: 'bg-blue-50 dark:bg-blue-950/40',
    },
    {
      label: 'Trả lời đúng',
      value: correctCount,
      icon: <CheckCircle2 className="w-5 h-5 text-teal-600 dark:text-teal-400" />,
      bg: 'bg-teal-50 dark:bg-teal-950/40',
    },
    {
      label: 'Trả lời sai',
      value: wrongHistoryCount,
      icon: <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400" />,
      bg: 'bg-rose-50 dark:bg-rose-950/40',
    },
    {
      label: 'Tỷ lệ đúng',
      value: `${accuracy}%`,
      icon: <Percent className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
      bg: 'bg-indigo-50 dark:bg-indigo-950/40',
    },
    {
      label: 'Câu chưa làm',
      value: unansweredCount,
      icon: <CircleDashed className="w-5 h-5 text-slate-600 dark:text-slate-400" />,
      bg: 'bg-slate-100 dark:bg-slate-800/60',
    },
    {
      label: 'Đã đánh dấu',
      value: bookmarkedCount,
      icon: <Bookmark className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
      bg: 'bg-amber-50 dark:bg-amber-950/40',
    },
    {
      label: 'Đang cần ôn tập',
      value: needReviewCount,
      icon: <RotateCcw className="w-5 h-5 text-orange-600 dark:text-orange-400" />,
      bg: 'bg-orange-50 dark:bg-orange-950/40',
    },
  ];

  // Topic breakdown
  const topicMap = new Map<string, { total: number; answered: number; correct: number }>();
  for (const q of questions) {
    const cur = topicMap.get(q.topic) ?? { total: 0, answered: 0, correct: 0 };
    cur.total += 1;
    const ans = progress.answeredHistory[q.id];
    if (ans) {
      cur.answered += 1;
      if (ans.isCorrect) cur.correct += 1;
    }
    topicMap.set(q.topic, cur);
  }

  const recentAttempts = progress.attempts.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Hero CTA */}
      <div className="rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 p-6 sm:p-8 text-white shadow-md">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold bg-white/20">
              Ngân hàng {totalQuestions} câu hỏi Di truyền thực vật
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Sẵn sàng chinh phục kỳ thi Di truyền thực vật
            </h2>
            <p className="text-emerald-50 text-sm sm:text-base">
              Luyện tập từng câu có giải thích chi tiết, trộn đề ngẫu nhiên, thi thử tính giờ và tự động lưu câu sai để ôn tập.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              onClick={() => onNavigate('practice')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-emerald-700 font-semibold text-sm shadow hover:bg-emerald-50 transition-colors"
            >
              <Play className="w-4 h-4 fill-current" />
              Bắt đầu luyện tập
            </button>
            <button
              onClick={() => onNavigate('random')}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-500/30 hover:bg-emerald-500/40 text-white font-semibold text-sm border border-white/25 transition-colors"
            >
              <Shuffle className="w-4 h-4" />
              Làm ngẫu nhiên
            </button>
            <button
              onClick={() => onNavigate('exam')}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-500/30 hover:bg-emerald-500/40 text-white font-semibold text-sm border border-white/25 transition-colors"
            >
              <Clock className="w-4 h-4" />
              Thi thử
            </button>
          </div>
        </div>
      </div>

      {/* 8 Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {s.label}
              </span>
              <div className={`p-2 rounded-lg ${s.bg}`}>{s.icon}</div>
            </div>
            <div className="text-2xl font-bold text-slate-900 dark:text-white">{s.value}</div>
          </div>
        ))}
      </div>

      {/* Progress by Topic & Recent Attempts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Topic Progress */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              Tiến độ theo chủ đề
            </h3>
            <span className="text-xs text-slate-500">{topicMap.size} chủ đề</span>
          </div>
          <div className="space-y-3.5">
            {Array.from(topicMap.entries()).map(([topic, data]) => {
              const pct = Math.round((data.answered / data.total) * 100);
              return (
                <div key={topic} className="space-y-1">
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="font-medium text-slate-700 dark:text-slate-200 truncate pr-2">
                      {topic}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 shrink-0">
                      {data.answered}/{data.total} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Attempts */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-900 dark:text-white">
              Lịch sử làm bài gần nhất
            </h3>
            {progress.attempts.length > 0 && (
              <button
                onClick={() => onNavigate('stats')}
                className="text-xs font-medium text-emerald-600 hover:underline"
              >
                Xem tất cả
              </button>
            )}
          </div>
          {recentAttempts.length === 0 ? (
            <div className="text-center py-10 text-sm text-slate-500 dark:text-slate-400">
              Chưa có lượt làm bài nào. Hãy bắt đầu luyện tập ngay!
            </div>
          ) : (
            <div className="space-y-2.5">
              {recentAttempts.map((att) => (
                <div
                  key={att.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800"
                >
                  <div>
                    <div className="text-sm font-medium text-slate-800 dark:text-slate-100">
                      {att.mode === 'exam'
                        ? 'Thi thử'
                        : att.mode === 'random'
                        ? 'Ngẫu nhiên'
                        : att.mode === 'wrong_review'
                        ? 'Ôn câu sai'
                        : att.mode === 'bookmarked'
                        ? 'Câu đánh dấu'
                        : 'Luyện tập'}{' '}
                      • {att.totalQuestions} câu
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {new Date(att.completedAt).toLocaleString('vi-VN')} •{' '}
                      {formatDuration(att.durationSeconds)}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                      {att.score.toFixed(1)} đ
                    </div>
                    <div className="text-xs text-slate-500">
                      {att.correctCount}/{att.totalQuestions} ({att.accuracy}%)
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
