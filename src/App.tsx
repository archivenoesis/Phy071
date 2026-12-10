import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { ExamplesView } from './components/ExamplesView';
import { GlossaryView } from './components/GlossaryView';
import { LessonsView } from './components/LessonsView';
import { MockExamView } from './components/MockExamView';
import { OpticsLogo } from './components/OpticsLogo';
import { OverviewView } from './components/OverviewView';
import { QuickSheetView } from './components/QuickSheetView';
import { QuizzesView } from './components/QuizzesView';
import { StudyDock } from './components/StudyDock';
import { MockAttempt, ModuleId, QuizAnswerRecord, UserProgress, ViewTab } from './types/optics';
import { loadProgress, loadTheme, saveProgress, saveTheme, DEFAULT_PROGRESS } from './utils/storage';

const NAV_TABS: { id: ViewTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'lessons', label: 'Topics' },
  { id: 'examples', label: 'Examples' },
  { id: 'quizzes', label: 'Quizzes' },
  { id: 'mock-exam', label: 'Mock Exam' },
  { id: 'glossary', label: 'Glossary' },
  { id: 'quick-sheet', label: 'Quick Sheet' }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<ViewTab>('overview');
  const [selectedLessonModule, setSelectedLessonModule] = useState<ModuleId>('m0');
  const [quizModuleFilter, setQuizModuleFilter] = useState<'all' | ModuleId>('all');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadTheme());
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const handleNavigate = (tab: ViewTab, moduleId?: ModuleId) => {
    setActiveTab(tab);
    if (tab === 'lessons' && moduleId) {
      setSelectedLessonModule(moduleId);
    }
    if (tab === 'quizzes') {
      setQuizModuleFilter(moduleId ?? 'all');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleReviewed = (id: ModuleId) => {
    setProgress((prev) => {
      const exists = prev.reviewedLessons.includes(id);
      return {
        ...prev,
        reviewedLessons: exists ? prev.reviewedLessons.filter((m) => m !== id) : [...prev.reviewedLessons, id]
      };
    });
  };

  const handleRecordQuizAnswer = (id: string, record: QuizAnswerRecord) => {
    setProgress((prev) => ({
      ...prev,
      quizAnswers: {
        ...prev.quizAnswers,
        [id]: record
      }
    }));
  };

  const handleResetQuizProgress = () => {
    setProgress((prev) => ({
      ...prev,
      quizAnswers: {}
    }));
  };

  const handleCompleteExample = (id: string) => {
    setProgress((prev) =>
      prev.completedExamples.includes(id)
        ? prev
        : { ...prev, completedExamples: [...prev.completedExamples, id] }
    );
  };

  const handleCompleteTable = (id: string) => {
    setProgress((prev) =>
      prev.completedTables.includes(id) ? prev : { ...prev, completedTables: [...prev.completedTables, id] }
    );
  };

  const handleSaveMockAttempt = (attempt: MockAttempt) => {
    setProgress((prev) => ({
      ...prev,
      mockAttempts: [attempt, ...prev.mockAttempts].slice(0, 25)
    }));
  };

  const handleClearMockHistory = () => {
    setProgress((prev) => ({
      ...prev,
      mockAttempts: DEFAULT_PROGRESS.mockAttempts
    }));
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-slate-50 pb-24 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Sticky Top Header & Navigation */}
      <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95">
        <div className="mx-auto max-w-6xl px-4">
          {/* Top Brand + Theme Row */}
          <div className="flex h-14 items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => handleNavigate('overview')}
              className="flex items-center gap-2.5 text-left"
            >
              <OpticsLogo className="h-8 w-8 shrink-0" />
              <div className="leading-tight">
                <span className="block font-display text-sm font-bold tracking-tight text-slate-900 dark:text-slate-50">
                  PHY 081
                </span>
                <span className="hidden text-[11px] text-slate-500 dark:text-slate-400 sm:block">
                  Light &amp; Geometric Optics
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              <span>{theme === 'light' ? 'Dark' : 'Light'}</span>
            </button>
          </div>

          {/* Horizontal Scrollable Tab Bar */}
          <nav aria-label="Primary study sections" className="no-scrollbar -mx-4 flex gap-1 overflow-x-auto px-4 pb-2">
            {NAV_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleNavigate(tab.id)}
                  className={`min-h-[40px] shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition sm:text-sm ${
                    active
                      ? 'bg-sky-600 text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-slate-50'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content Workspace */}
      <main className="mx-auto max-w-6xl px-4 py-6 sm:py-8">
        {activeTab === 'overview' && <OverviewView progress={progress} onNavigate={handleNavigate} />}

        {activeTab === 'lessons' && (
          <LessonsView
            selectedModule={selectedLessonModule}
            onSelectModule={setSelectedLessonModule}
            reviewedLessons={progress.reviewedLessons}
            onToggleReviewed={handleToggleReviewed}
          />
        )}

        {activeTab === 'examples' && (
          <ExamplesView
            completedExamples={progress.completedExamples}
            completedTables={progress.completedTables}
            onCompleteExample={handleCompleteExample}
            onCompleteTable={handleCompleteTable}
          />
        )}

        {activeTab === 'quizzes' && (
          <QuizzesView
            selectedModule={quizModuleFilter}
            onSelectModule={setQuizModuleFilter}
            quizAnswers={progress.quizAnswers}
            onRecordAnswer={handleRecordQuizAnswer}
            onResetProgress={handleResetQuizProgress}
          />
        )}

        {activeTab === 'mock-exam' && (
          <MockExamView
            attempts={progress.mockAttempts}
            onSaveAttempt={handleSaveMockAttempt}
            onClearHistory={handleClearMockHistory}
          />
        )}

        {activeTab === 'glossary' && <GlossaryView />}

        {activeTab === 'quick-sheet' && <QuickSheetView />}
      </main>

      <StudyDock />
    </div>
  );
}
