import React from 'react';
import { BarChart3, Download, Trash2 } from 'lucide-react';
import { UserProgress } from '../types/quiz';
import { formatDuration } from '../utils/quizHelpers';

interface StatsViewProps {
  progress: UserProgress;
  onResetProgress: () => void;
}

export const StatsView: React.FC<StatsViewProps> = ({ progress, onResetProgress }) => {
  const attempts = progress.attempts;
  const chartData = [...attempts].slice(0, 12).reverse();

  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `plant-genetics-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-emerald-600" />
            Thống kê & Lịch sử học tập
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Theo dõi tiến độ qua các lần luyện tập và thi thử.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={handleExportBackup}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <Download className="w-4 h-4" />
            Sao lưu dữ liệu
          </button>
          <button
            onClick={() => {
              if (window.confirm('Bạn có chắc muốn xóa toàn bộ lịch sử học tập?')) {
                onResetProgress();
              }
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 text-xs sm:text-sm font-medium hover:bg-rose-50 dark:hover:bg-rose-950/40"
          >
            <Trash2 className="w-4 h-4" />
            Đặt lại dữ liệu
          </button>
        </div>
      </div>

      {/* Simple Bar Chart */}
      {chartData.length > 0 && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
          <h3 className="font-semibold text-slate-900 dark:text-white text-sm sm:text-base">
            Biểu đồ tỷ lệ chính xác ({chartData.length} lượt gần nhất)
          </h3>
          <div className="flex items-end gap-2 sm:gap-3 h-44 pt-4 border-b border-slate-200 dark:border-slate-800">
            {chartData.map((att, idx) => (
              <div key={att.id} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                  {att.accuracy}%
                </span>
                <div
                  className="w-full max-w-[36px] rounded-t-lg bg-emerald-500 transition-all"
                  style={{ height: `${Math.max(6, att.accuracy)}%` }}
                  title={`${att.accuracy}% (${att.correctCount}/${att.totalQuestions})`}
                />
                <span className="text-[10px] text-slate-400 pb-1">#{idx + 1}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Attempts Table */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
        <div className="p-5 border-b border-slate-100 dark:border-slate-800 font-semibold text-slate-900 dark:text-white">
          Chi tiết các lần làm bài ({attempts.length})
        </div>
        {attempts.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">
            Chưa có dữ liệu làm bài nào được ghi nhận.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400">
                <tr>
                  <th className="px-4 py-3 font-medium">Thời gian</th>
                  <th className="px-4 py-3 font-medium">Chế độ</th>
                  <th className="px-4 py-3 font-medium">Số câu</th>
                  <th className="px-4 py-3 font-medium">Đúng / Sai</th>
                  <th className="px-4 py-3 font-medium">Điểm</th>
                  <th className="px-4 py-3 font-medium">Thời lượng</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {attempts.map((att) => (
                  <tr key={att.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                      {new Date(att.completedAt).toLocaleString('vi-VN')}
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">
                      {att.mode === 'exam'
                        ? 'Thi thử'
                        : att.mode === 'random'
                        ? 'Ngẫu nhiên'
                        : att.mode === 'wrong_review'
                        ? 'Ôn câu sai'
                        : att.mode === 'bookmarked'
                        ? 'Đánh dấu'
                        : 'Luyện tập'}
                    </td>
                    <td className="px-4 py-3">{att.totalQuestions}</td>
                    <td className="px-4 py-3">
                      <span className="text-emerald-600 font-medium">{att.correctCount}</span> /{' '}
                      <span className="text-rose-600 font-medium">{att.wrongCount}</span>
                    </td>
                    <td className="px-4 py-3 font-bold text-emerald-600 dark:text-emerald-400">
                      {att.score.toFixed(1)} ({att.accuracy}%)
                    </td>
                    <td className="px-4 py-3 text-slate-500">{formatDuration(att.durationSeconds)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
