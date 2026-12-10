import { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Shuffle, XCircle } from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { QUIZ_BANK } from '../data/quizzes';
import { ModuleId, QuizAnswerRecord, QuizQuestion } from '../types/optics';
import { gradeIdentificationAnswer } from '../utils/storage';

interface QuizzesViewProps {
  selectedModule: 'all' | ModuleId;
  onSelectModule: (m: 'all' | ModuleId) => void;
  quizAnswers: Record<string, QuizAnswerRecord>;
  onRecordAnswer: (id: string, record: QuizAnswerRecord) => void;
  onResetProgress: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function QuizzesView({
  selectedModule,
  onSelectModule,
  quizAnswers,
  onRecordAnswer,
  onResetProgress
}: QuizzesViewProps) {
  const [typeFilter, setTypeFilter] = useState<'all' | 'mcq' | 'id'>('all');
  const [shuffleSeed, setShuffleSeed] = useState<number>(0);
  const [draftInputs, setDraftInputs] = useState<Record<string, string>>({});
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const filteredQuestions = useMemo(() => {
    const base = QUIZ_BANK.filter((q) => {
      if (selectedModule !== 'all' && q.moduleId !== selectedModule) return false;
      if (typeFilter !== 'all' && q.type !== typeFilter) return false;
      return true;
    });
    if (shuffleSeed === 0) return base;
    const copy = [...base];
    let seed = shuffleSeed;
    for (let i = copy.length - 1; i > 0; i--) {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      const j = seed % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [selectedModule, typeFilter, shuffleSeed]);

  const answeredInView = filteredQuestions.filter((q) => quizAnswers[q.id]);
  const correctInView = answeredInView.filter((q) => quizAnswers[q.id]?.isCorrect);

  const handleMcqSelect = (q: Extract<QuizQuestion, { type: 'mcq' }>, optIdx: number) => {
    onRecordAnswer(q.id, {
      selectedOption: optIdx,
      isCorrect: optIdx === q.correctIndex
    });
  };

  const handleIdSubmit = (q: Extract<QuizQuestion, { type: 'id' }>) => {
    const raw = draftInputs[q.id] ?? '';
    if (!raw.trim()) return;
    const isCorrect = gradeIdentificationAnswer(raw, q);
    onRecordAnswer(q.id, {
      enteredText: raw.trim(),
      isCorrect
    });
  };

  return (
    <div className="space-y-6">
      {/* Filter & Controls Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">
              Practice Question Bank ({QUIZ_BANK.length} Items)
            </h2>
            <p className="mt-1 font-mono text-xs tabular-nums text-slate-600 dark:text-slate-400">
              Showing {filteredQuestions.length} items · {answeredInView.length} answered · {correctInView.length} correct
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={selectedModule}
              onChange={(e) => onSelectModule(e.target.value as 'all' | ModuleId)}
              aria-label="Filter quiz by topic"
              className="min-h-[44px] w-full max-w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-base text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 sm:w-auto sm:text-sm"
            >
              <option value="all">All Topics (160)</option>
              {LESSONS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.title} ({m.code})
                </option>
              ))}
            </select>

            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-800">
              {(['all', 'mcq', 'id'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTypeFilter(t)}
                  className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    typeFilter === t
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-50'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {t === 'all' ? 'All' : t === 'mcq' ? 'Multiple Choice' : 'Identification'}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShuffleSeed(Date.now())}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap"
            >
              <Shuffle className="h-3.5 w-3.5" />
              Shuffle
            </button>

            {!showResetConfirm ? (
              <button
                type="button"
                onClick={() => setShowResetConfirm(true)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-50 dark:border-slate-700 dark:bg-slate-800 dark:text-rose-400 dark:hover:bg-rose-950/30 whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Progress
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setDraftInputs({});
                    setShowResetConfirm(false);
                  }}
                  className="min-h-[44px] rounded-xl bg-rose-600 px-3 py-2 text-xs font-semibold text-white hover:bg-rose-700"
                >
                  Confirm Clear
                </button>
                <button
                  type="button"
                  onClick={() => setShowResetConfirm(false)}
                  className="min-h-[44px] rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Question Cards */}
      <div className="space-y-4">
        {filteredQuestions.map((q, idx) => {
          const rec = quizAnswers[q.id];
          const modLabel = LESSONS.find((m) => m.id === q.moduleId)?.title ?? q.moduleId;

          return (
            <div
              key={q.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono font-semibold text-sky-700 dark:text-sky-400">
                  #{idx + 1} · {modLabel} · {q.type === 'mcq' ? 'Situational MCQ' : 'Identification'}
                </span>
                {rec && (
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      rec.isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
                    }`}
                  >
                    {rec.isCorrect ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
                    {rec.isCorrect ? 'Correct' : 'Incorrect'}
                  </span>
                )}
              </div>

              <p className="mt-2 text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">{q.prompt}</p>

              {q.type === 'mcq' ? (
                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {q.options.map((opt, oIdx) => {
                    const isSelected = rec?.selectedOption === oIdx;
                    const isAnswer = q.correctIndex === oIdx;
                    let cls =
                      'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-sky-400 hover:bg-sky-50/50 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200 dark:hover:border-sky-700';

                    if (rec) {
                      if (isAnswer) {
                        cls =
                          'border-emerald-400 bg-emerald-50 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-100';
                      } else if (isSelected && !rec.isCorrect) {
                        cls =
                          'border-rose-400 bg-rose-50 text-rose-950 dark:border-rose-700 dark:bg-rose-950/50 dark:text-rose-100';
                      } else {
                        cls =
                          'border-slate-200 bg-slate-50/40 text-slate-500 opacity-75 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => handleMcqSelect(q, oIdx)}
                        className={`flex min-h-[48px] items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${cls}`}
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
                <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                  <input
                    type="text"
                    value={draftInputs[q.id] ?? rec?.enteredText ?? ''}
                    onChange={(e) => setDraftInputs((prev) => ({ ...prev, [q.id]: e.target.value }))}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleIdSubmit(q);
                    }}
                    placeholder="Type term or numeric answer..."
                    className="min-h-[44px] flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base text-slate-900 focus:border-sky-500 focus:outline-hidden dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 sm:text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => handleIdSubmit(q)}
                    className="min-h-[44px] rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700 whitespace-nowrap"
                  >
                    Check Answer
                  </button>
                </div>
              )}

              {rec && (
                <div className="mt-4 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                  {q.type === 'id' && (
                    <p className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      Accepted Answer: {q.displayAnswer}
                    </p>
                  )}
                  <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">{q.explanation}</p>
                  {q.type === 'id' && q.ladder && q.ladder.length > 0 && (
                    <div className="mt-2 grid grid-cols-1 gap-1.5 border-t border-slate-200 pt-2.5 dark:border-slate-800">
                      {q.ladder.map((step, sIdx) => (
                        <div key={sIdx} className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                          <span className="font-medium text-slate-600 dark:text-slate-400">
                            {sIdx + 1}. {step.label}: {step.detail}
                          </span>
                          <code className="font-mono font-semibold text-slate-900 dark:text-slate-100">{step.math}</code>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
