import { ArrowRight, BookOpen, Calculator, CheckCircle2, ClipboardCheck, Layers } from 'lucide-react';
import { WORKED_EXAMPLES, PRACTICE_TABLES } from '../data/examples';
import { LESSONS } from '../data/lessons';
import { QUIZ_BANK } from '../data/quizzes';
import { ModuleId, UserProgress, ViewTab } from '../types/optics';
import { OpticsLogo } from './OpticsLogo';

interface OverviewViewProps {
  progress: UserProgress;
  onNavigate: (tab: ViewTab, moduleId?: ModuleId) => void;
}

export function OverviewView({ progress, onNavigate }: OverviewViewProps) {
  const reviewedCount = progress.reviewedLessons.length;
  const totalLessons = LESSONS.length;
  const answeredIds = Object.keys(progress.quizAnswers);
  const correctCount = answeredIds.filter((id) => progress.quizAnswers[id]?.isCorrect).length;
  const quizAccuracy = answeredIds.length > 0 ? Math.round((correctCount / answeredIds.length) * 100) : 0;
  const bestMock =
    progress.mockAttempts.length > 0
      ? Math.max(...progress.mockAttempts.map((a) => Math.round((a.correctCount / a.totalQuestions) * 100)))
      : null;

  return (
    <div className="space-y-8">
      {/* Hero Subject Banner */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <OpticsLogo className="h-14 w-14 shrink-0" />
            <div>
              <p className="font-mono text-xs font-medium tracking-wide text-sky-700 uppercase dark:text-sky-400">
                PHY 081 · University Physics 2 · Digital Workbook
              </p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
                Light Propagation &amp; Geometric Optics
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Complete offline-ready exam reviewer covering electromagnetic waves, Snell’s law, total internal reflection,
                polarization, spherical mirrors, curved refracting surfaces, thin lenses, and multi-lens optical trains.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('lessons', 'm0')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-700 whitespace-nowrap"
            >
              <BookOpen className="h-4 w-4" />
              Study Topics
            </button>
            <button
              type="button"
              onClick={() => onNavigate('mock-exam')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 whitespace-nowrap"
            >
              <ClipboardCheck className="h-4 w-4" />
              Timed Mock Exam
            </button>
          </div>
        </div>
      </section>

      {/* Readiness Progress Cards */}
      <section aria-label="Study readiness summary" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Topics Reviewed</span>
            <BookOpen className="h-4 w-4 text-sky-600 dark:text-sky-400" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
            {reviewedCount} / {totalLessons}
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            {Math.round((reviewedCount / totalLessons) * 100)}% of optics topics completed
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Quiz Accuracy</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
            {answeredIds.length > 0 ? `${quizAccuracy}%` : '—'}
          </p>
          <p className="mt-1 font-mono text-xs tabular-nums text-slate-600 dark:text-slate-400">
            {answeredIds.length} / {QUIZ_BANK.length} bank items answered
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Worked Practice</span>
            <Calculator className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
            {progress.completedExamples.length} / {WORKED_EXAMPLES.length}
          </p>
          <p className="mt-1 font-mono text-xs tabular-nums text-slate-600 dark:text-slate-400">
            {progress.completedTables.length} / {PRACTICE_TABLES.length} lab tables graded
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Mock Exam History</span>
            <Layers className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
            {bestMock !== null ? `${bestMock}%` : '—'}
          </p>
          <p className="mt-1 font-mono text-xs tabular-nums text-slate-600 dark:text-slate-400">
            {progress.mockAttempts.length} {progress.mockAttempts.length === 1 ? 'attempt' : 'attempts'} saved locally
          </p>
        </div>
      </section>

      {/* Quick-Jump Module Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Course Topics</h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            20 practice questions per topic · 10 situational MCQs + 10 identifications
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {LESSONS.map((mod) => {
            const isReviewed = progress.reviewedLessons.includes(mod.id);
            const modQuestions = QUIZ_BANK.filter((q) => q.moduleId === mod.id);
            const modAnswered = modQuestions.filter((q) => progress.quizAnswers[q.id]);
            const modCorrect = modAnswered.filter((q) => progress.quizAnswers[q.id]?.isCorrect);

            return (
              <div
                key={mod.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-sky-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-700"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-sky-700 dark:text-sky-400">
                      {mod.code}
                    </span>
                    <span
                      className={`font-medium ${
                        isReviewed ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {isReviewed ? 'Reviewed' : `${mod.estimatedMinutes} min`}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-base font-bold text-slate-900 dark:text-slate-50">{mod.title}</h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{mod.subtitle}</p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                    Quiz: {modCorrect.length}/{modAnswered.length} correct ({modQuestions.length} items)
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigate('quizzes', mod.id)}
                      className="min-h-[44px] rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      Quiz
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('lessons', mod.id)}
                      className="inline-flex min-h-[44px] items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-sky-600 dark:hover:bg-sky-700"
                    >
                      Open
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
