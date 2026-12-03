import React from 'react';
import {
  Dna,
  LayoutDashboard,
  BookOpen,
  Shuffle,
  Clock,
  AlertTriangle,
  Bookmark,
  BarChart3,
  Sun,
  Moon,
} from 'lucide-react';

export type TabId =
  | 'dashboard'
  | 'practice'
  | 'random'
  | 'exam'
  | 'wrong'
  | 'bookmarked'
  | 'stats';

interface NavbarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  wrongCount: number;
  bookmarkedCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  theme,
  onToggleTheme,
  wrongCount,
  bookmarkedCount,
}) => {
  const navItems: { id: TabId; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'dashboard', label: 'Tổng quan', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'practice', label: 'Luyện tập', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'random', label: 'Ngẫu nhiên', icon: <Shuffle className="w-4 h-4" /> },
    { id: 'exam', label: 'Thi thử', icon: <Clock className="w-4 h-4" /> },
    {
      id: 'wrong',
      label: 'Câu sai',
      icon: <AlertTriangle className="w-4 h-4" />,
      badge: wrongCount > 0 ? wrongCount : undefined,
    },
    {
      id: 'bookmarked',
      label: 'Đánh dấu',
      icon: <Bookmark className="w-4 h-4" />,
      badge: bookmarkedCount > 0 ? bookmarkedCount : undefined,
    },
    { id: 'stats', label: 'Thống kê', icon: <BarChart3 className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-4">
          <button
            onClick={() => onSelectTab('dashboard')}
            className="flex items-center gap-3 text-left group"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm group-hover:bg-emerald-700 transition-colors">
              <Dna className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
                PLANT GENETICS – QUIZ MASTER
              </h1>
              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
                Hệ thống ôn thi trắc nghiệm Di truyền thực vật
              </p>
            </div>
          </button>

          <button
            onClick={onToggleTheme}
            aria-label="Chuyển giao diện sáng/tối"
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
        </div>

        <nav className="flex items-center gap-1 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-none">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.badge !== undefined && (
                  <span
                    className={`ml-0.5 px-1.5 py-0.2 rounded-full text-[11px] font-semibold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
