import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, Clock, Play, Trash2, XCircle } from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { QUIZ_BANK } from '../data/quizzes';
import { MockAttempt, QuizQuestion } from '../types/optics';
import { gradeIdentificationAnswer } from '../utils/storage';

interface MockExamViewProps {
  attempts: MockAttempt[];
  onSaveAttempt: (attempt: MockAttempt) => void;
  onClearHistory: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function buildBalancedExam(count: number): QuizQuestion[] {
  const byMod = LESSONS.map((m) => {
    const items = [...QUIZ_BANK.filter((q) => q.moduleId === m.id)];
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  });

  if (count >= QUIZ_BANK.length) {
    const all = byMod.flat();
    for (let i = all.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [all[i], all[j]] = [all[j], all[i]];
    }
    return all;
  }

  const perMod = Math.max(1, Math.floor(count / LESSONS.length));
  const picked: QuizQuestion[] = [];
  byMod.forEach((list) => {
    picked.push(...list.slice(0, perMod));
  });
  return picked.slice(0, count);
}

function formatClock(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function MockExamView({ attempts, onSaveAttempt, onClearHistory }: MockExamViewProps) {
  const [phase, setPhase] = useState<'setup' | 'running' | 'summary'>('setup');
  const [examMode, setExamMode] = useState<'quick' | 'full'>('quick');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mcqChoices, setMcqChoices] = useState<Record<string, number>>({});
  const [idDrafts, setIdDrafts] = useState<Record<string, string>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [durationSeconds, setDurationSeconds] = useState(0);
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);

  const finalizeExam = useCallback(() => {
    let correct = 0;
    questions.forEach((q) => {
      if (q.type === 'mcq') {
        if (mcqChoices[q.id] === q.correctIndex) correct += 1;
      } else {
        if (gradeIdentificationAnswer(idDrafts[q.id] ?? '', q)) correct += 1;
      }
    });

    const used = Math.max(1, durationSeconds - secondsLeft);
    onSaveAttempt({
      id: `mock-${Date.now()}`,
      dateIso: new Date().toISOString(),
      mode: examMode,
      totalQuestions: questions.length,
      correctCount: correct,
      durationSeconds,
      timeUsedSeconds: used
    });
    setShowConfirmSubmit(false);
    setPhase('summary');
  }, [durationSeconds, examMode, idDrafts, mcqChoices, onSaveAttempt, questions, secondsLeft]);

  useEffect(() => {
    if (phase !== 'running') return;
    if (secondsLeft <= 0) {
      finalizeExam();
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [finalizeExam, phase, secondsLeft]);

  const startExam = (mode: 'quick' | 'full', count: number) => {
    const picked = buildBalancedExam(count);
    const totalSec = picked.length * 60;
    setExamMode(mode);
    setQuestions(picked);
    setCurrentIndex(0);
    setMcqChoices({});
    setIdDrafts({});
    setDurationSeconds(totalSec);
    setSecondsLeft(totalSec);
    setShowConfirmSubmit(false);
    setPhase('running');
  };

  if (phase === 'setup') {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">Timed Mock Exam Simulator</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Pulls evenly across all 8 PHY 081 topics with a live countdown clock, question navigator, and graded topic diagnostics.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/60">
              <div>
                <p className="font-mono text-xs font-semibold text-sky-700 dark:text-sky-400">
                  16 Questions · 16 Minutes
                </p>
                <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-slate-50">Quick Diagnostic Quiz</h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                  Draws 2 balanced items from each PHY 081 topic (Light &amp; Geometric Optics) for a rapid timed readiness check.
                </p>
              </div>
              <button
                type="button"
                onClick={() => startExam('quick', 16)}
                className="mt-4 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700"
              >
                <Play className="h-4 w-4" />
                Start 16-Item Quick Exam
              </button>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/60">
              <div>
                <p className="font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-400">
                  {QUIZ_BANK.length} Questions · {QUIZ_BANK.length} Minutes
                </p>
                <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-slate-50">Full-Bank Marathon Exam</h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                  Shuffles all {QUIZ_BANK.length} situational MCQs and non-obvious identifications with proportional 1 min/item timing.
                </p>
              </div>
              <button
                type="button"
                onClick={() => startExam('full', QUIZ_BANK.length)}
                className="mt-4 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-700"
              >
                <Play className="h-4 w-4" />
                Start {QUIZ_BANK.length}-Item Full Exam
              </button>
            </div>
          </div>
        </div>

        {/* Attempt History */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">Saved Attempt History</h3>
            {attempts.length > 0 && (
              <button
                type="button"
                onClick={onClearHistory}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear History
              </button>
            )}
          </div>

          {attempts.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
              No completed mock exams recorded yet. Finish a timed session above to track progress offline.
            </p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    <th className="py-2 pr-4 font-semibold">Date</th>
                    <th className="py-2 pr-4 font-semibold">Mode</th>
                    <th className="py-2 pr-4 font-semibold">Score</th>
                    <th className="py-2 font-semibold">Time Used</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {attempts.map((a) => {
                    const pct = Math.round((a.correctCount / a.totalQuestions) * 100);
                    return (
                      <tr key={a.id}>
                        <td className="py-2.5 pr-4 text-slate-700 dark:text-slate-300">
                          {new Date(a.dateIso).toLocaleDateString()} ·{' '}
                          {new Date(a.dateIso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </td>
                        <td className="py-2.5 pr-4 font-medium text-slate-800 dark:text-slate-200">
                          {a.mode === 'quick' ? 'Quick Quiz' : 'Full-Bank Exam'}
                        </td>
                        <td className="py-2.5 pr-4 font-mono font-bold tabular-nums text-sky-700 dark:text-sky-400">
                          {a.correctCount}/{a.totalQuestions} ({pct}%)
                        </td>
                        <td className="py-2.5 font-mono tabular-nums text-slate-600 dark:text-slate-400">
                          {formatClock(a.timeUsedSeconds)} / {formatClock(a.durationSeconds)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (phase === 'running' && questions.length > 0) {
    const q = questions[currentIndex];
    const modCode = LESSONS.find((m) => m.id === q.moduleId)?.title ?? q.moduleId;
    const isAnswered = (item: QuizQuestion) =>
      item.type === 'mcq' ? mcqChoices[item.id] !== undefined : Boolean((idDrafts[item.id] ?? '').trim());
    const answeredTotal = questions.filter(isAnswered).length;

    return (
      <div className="space-y-5">
        {/* Top Timer & Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <Clock className={`h-4 w-4 ${secondsLeft < 120 ? 'text-rose-600' : 'text-sky-600 dark:text-sky-400'}`} />
            <span
              className={`font-mono text-lg font-bold tabular-nums ${
                secondsLeft < 120 ? 'text-rose-600 dark:text-rose-400' : 'text-slate-900 dark:text-slate-50'
              }`}
            >
              {formatClock(secondsLeft)}
            </span>
            <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
              · {answeredTotal}/{questions.length} answered
            </span>
          </div>

          {!showConfirmSubmit ? (
            <button
              type="button"
              onClick={() => setShowConfirmSubmit(true)}
              className="min-h-[42px] rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              Submit &amp; Grade
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={finalizeExam}
                className="min-h-[42px] rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                Confirm Submit ({answeredTotal}/{questions.length})
              </button>
              <button
                type="button"
                onClick={() => setShowConfirmSubmit(false)}
                className="min-h-[42px] rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
              >
                Resume
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Active Question Panel */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 lg:col-span-8">
            <p className="font-mono text-xs font-semibold text-sky-700 dark:text-sky-400">
              Question {currentIndex + 1} of {questions.length} · {modCode} ·{' '}
              {q.type === 'mcq' ? 'Multiple Choice' : 'Identification'}
            </p>
            <p className="mt-3 text-base font-medium leading-relaxed text-slate-900 dark:text-slate-50">{q.prompt}</p>

            {q.type === 'mcq' ? (
              <div className="mt-5 grid grid-cols-1 gap-2.5">
                {q.options.map((opt, oIdx) => {
                  const selected = mcqChoices[q.id] === oIdx;
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => setMcqChoices((prev) => ({ ...prev, [q.id]: oIdx }))}
                      className={`flex min-h-[48px] items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${
                        selected
                          ? 'border-sky-500 bg-sky-50 font-semibold text-sky-950 dark:border-sky-600 dark:bg-sky-950/60 dark:text-sky-100'
                          : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-sky-300 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200'
                      }`}
                    >
                      <span className="mt-0.5 font-mono text-xs font-bold text-slate-500 dark:text-slate-400">
                        {OPTION_LETTERS[oIdx]}.
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="mt-5">
                <input
                  type="text"
                  value={idDrafts[q.id] ?? ''}
                  onChange={(e) => setIdDrafts((prev) => ({ ...prev, [q.id]: e.target.value }))}
                  placeholder="Enter exact term or numeric value..."
                  className="min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base text-slate-900 focus:border-sky-500 focus:outline-hidden dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 sm:text-sm"
                />
              </div>
            )}

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="min-h-[44px] rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={currentIndex >= questions.length - 1}
                onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                className="min-h-[44px] rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-40 hover:bg-sky-700"
              >
                Next Question
              </button>
            </div>
          </div>

          {/* Question Navigator Grid */}
          <aside className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:col-span-4">
            <h3 className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
              Question Navigator
            </h3>
            <div className="mt-3 grid max-h-[340px] grid-cols-5 gap-2 overflow-y-auto pr-1 sm:grid-cols-6 lg:grid-cols-4">
              {questions.map((item, idx) => {
                const active = idx === currentIndex;
                const filled = isAnswered(item);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`min-h-[40px] rounded-lg border font-mono text-xs font-semibold tabular-nums transition ${
                      active
                        ? 'border-sky-600 bg-sky-600 text-white'
                        : filled
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
                          : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // Summary Phase
  const gradedList = questions.map((q) => {
    const isCorrect =
      q.type === 'mcq' ? mcqChoices[q.id] === q.correctIndex : gradeIdentificationAnswer(idDrafts[q.id] ?? '', q);
    return { q, isCorrect };
  });
  const totalRight = gradedList.filter((g) => g.isCorrect).length;
  const pct = questions.length > 0 ? Math.round((totalRight / questions.length) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold text-sky-700 dark:text-sky-400">Exam Graded &amp; Saved</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900 dark:text-slate-50">
              Score: {totalRight} / {questions.length} ({pct}%)
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setPhase('setup')}
            className="min-h-[44px] rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
          >
            New Mock Exam
          </button>
        </div>

        {/* Per-module breakdown */}
        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 dark:border-slate-800 sm:grid-cols-4">
          {LESSONS.map((m) => {
            const sub = gradedList.filter((g) => g.q.moduleId === m.id);
            if (sub.length === 0) return null;
            const subOk = sub.filter((g) => g.isCorrect).length;
            return (
              <div
                key={m.id}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <span className="block truncate font-mono text-[11px] text-slate-500 dark:text-slate-400">{m.title}</span>
                <span className="font-mono text-sm font-bold tabular-nums text-slate-900 dark:text-slate-100">
                  {subOk} / {sub.length}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Review Answers */}
      <div className="space-y-3">
        {gradedList.map(({ q, isCorrect }, idx) => (
          <div
            key={q.id}
            className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-mono font-semibold text-slate-500 dark:text-slate-400">
                #{idx + 1} · {LESSONS.find((m) => m.id === q.moduleId)?.title}
              </span>
              <span
                className={`inline-flex items-center gap-1 font-semibold ${
                  isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
                }`}
              >
                {isCorrect ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
                {isCorrect ? 'Correct' : 'Incorrect'}
              </span>
            </div>
            <p className="mt-1.5 text-sm font-medium text-slate-900 dark:text-slate-100">{q.prompt}</p>
            <p className="mt-2 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              Correct Answer:{' '}
              {q.type === 'mcq' ? `${OPTION_LETTERS[q.correctIndex]}. ${q.options[q.correctIndex]}` : q.displayAnswer}
            </p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{q.explanation}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
