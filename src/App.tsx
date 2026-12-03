import { useState, useEffect } from 'react';
import { INITIAL_QUESTIONS } from './data/questions';
import {
  loadProgress,
  loadTheme,
  recordAnswer,
  removeWrongQuestion,
  resetAllProgress,
  saveAttempt,
  saveTheme,
  toggleBookmark,
} from './utils/storage';
import { QuizAttempt, UserProgress } from './types/quiz';
import { Navbar, TabId } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { PracticeView } from './components/PracticeView';
import { ExamView } from './components/ExamView';
import { WrongQuestionsView } from './components/WrongQuestionsView';
import { BookmarkedView } from './components/BookmarkedView';
import { StatsView } from './components/StatsView';

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');
  const [practiceMode, setPracticeMode] = useState<'practice' | 'random' | 'wrong_review' | 'bookmarked'>('practice');
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadTheme());

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    saveTheme(theme);
  }, [theme]);

  const handleSelectTab = (tab: TabId) => {
    if (tab === 'practice') setPracticeMode('practice');
    if (tab === 'random') setPracticeMode('random');
    setActiveTab(tab);
  };

  const handleAnswer = (questionId: string, selected: string, isCorrect: boolean) => {
    setProgress((prev) => recordAnswer(prev, questionId, selected, isCorrect));
  };

  const handleToggleBookmark = (questionId: string) => {
    setProgress((prev) => toggleBookmark(prev, questionId));
  };

  const handleSaveAttempt = (attempt: QuizAttempt) => {
    setProgress((prev) => saveAttempt(prev, attempt));
  };

  const handleRemoveWrong = (questionId: string) => {
    setProgress((prev) => removeWrongQuestion(prev, questionId));
  };

  const handleResetProgress = () => {
    setProgress(resetAllProgress());
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        wrongCount={Object.keys(progress.wrongQuestions).length}
        bookmarkedCount={progress.bookmarkedIds.length}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeTab === 'dashboard' && (
          <Dashboard
            questions={INITIAL_QUESTIONS}
            progress={progress}
            onNavigate={handleSelectTab}
          />
        )}

        {(activeTab === 'practice' || activeTab === 'random') && (
          <PracticeView
            key={practiceMode}
            questions={INITIAL_QUESTIONS}
            progress={progress}
            defaultMode={practiceMode}
            onAnswer={handleAnswer}
            onToggleBookmark={handleToggleBookmark}
            onSaveAttempt={handleSaveAttempt}
            onBackToDashboard={() => setActiveTab('dashboard')}
          />
        )}

        {activeTab === 'exam' && (
          <ExamView
            questions={INITIAL_QUESTIONS}
            onAnswer={handleAnswer}
            onSaveAttempt={handleSaveAttempt}
            onBackToDashboard={() => setActiveTab('dashboard')}
          />
        )}

        {activeTab === 'wrong' && (
          <WrongQuestionsView
            questions={INITIAL_QUESTIONS}
            progress={progress}
            onStartWrongPractice={() => {
              setPracticeMode('wrong_review');
              setActiveTab('practice');
            }}
            onRemoveWrong={handleRemoveWrong}
          />
        )}

        {activeTab === 'bookmarked' && (
          <BookmarkedView
            questions={INITIAL_QUESTIONS}
            progress={progress}
            onStartBookmarkedPractice={() => {
              setPracticeMode('bookmarked');
              setActiveTab('practice');
            }}
            onToggleBookmark={handleToggleBookmark}
          />
        )}

        {activeTab === 'stats' && (
          <StatsView progress={progress} onResetProgress={handleResetProgress} />
        )}
      </main>
    </div>
  );
}

export default App;
