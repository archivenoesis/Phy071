import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Download,
  ExternalLink,
  FileText,
  Lightbulb,
  PlayCircle,
  X
} from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { ModuleId } from '../types/optics';
import { LessonDiagrams } from './LessonDiagrams';
import { SlidePdfViewer } from './SlidePdfViewer';
import { TopicAudioStage } from './TopicAudioStage';

const AUDIO_ANIMATIONS_AVAILABLE = false;

interface LessonsViewProps {
  selectedModule: ModuleId;
  onSelectModule: (id: ModuleId) => void;
  reviewedLessons: ModuleId[];
  onToggleReviewed: (id: ModuleId) => void;
}

export function LessonsView({
  selectedModule,
  onSelectModule,
  reviewedLessons,
  onToggleReviewed
}: LessonsViewProps) {
  const [slidesOpen, setSlidesOpen] = useState(false);
  const [audioStageOpen, setAudioStageOpen] = useState(false);

  const currentIdx = Math.max(
    0,
    LESSONS.findIndex((m) => m.id === selectedModule)
  );
  const lesson = LESSONS[currentIdx];
  const isReviewed = reviewedLessons.includes(lesson.id);

  const prevLesson = currentIdx > 0 ? LESSONS[currentIdx - 1] : null;
  const nextLesson = currentIdx < LESSONS.length - 1 ? LESSONS[currentIdx + 1] : null;
  const resolvedSlidesUrl = `${import.meta.env.BASE_URL}${lesson.slidesUrl.replace(/^\//, '')}`;

  useEffect(() => {
    setSlidesOpen(false);
  }, [lesson.id]);

  useEffect(() => {
    if (!slidesOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSlidesOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [slidesOpen]);

  const handleStep = (targetId: ModuleId) => {
    onSelectModule(targetId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSlides = () => {
    setSlidesOpen(true);
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
      {/* Mobile / Tablet Compact Chapter Picker (< lg) */}
      <div className="space-y-2.5 lg:hidden">
        <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
          <label
            htmlFor="mobile-lesson-select"
            className="mb-1.5 block text-[11px] font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400"
          >
            Topic Guide ({currentIdx + 1} of {LESSONS.length})
          </label>
          <select
            id="mobile-lesson-select"
            value={lesson.id}
            onChange={(e) => handleStep(e.target.value as ModuleId)}
            className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-base font-semibold text-slate-900 focus:border-sky-500 focus:outline-hidden dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          >
            {LESSONS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title} ({item.code})
              </option>
            ))}
          </select>

          <div className="no-scrollbar -mx-1 mt-2.5 flex gap-1.5 overflow-x-auto px-1 pb-0.5">
            {LESSONS.map((item, idx) => {
              const active = item.id === lesson.id;
              const done = reviewedLessons.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleStep(item.id)}
                  className={`inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                    active
                      ? 'border-sky-600 bg-sky-600 text-white'
                      : done
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                        : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  <span className="font-mono">{idx + 1}</span>
                  {done && !active && <CheckCircle2 className="h-3 w-3 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Desktop Chapter Sidebar (lg+) */}
      <aside className="hidden lg:block lg:col-span-4 xl:col-span-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 lg:sticky lg:top-24">
          <p className="mb-3 text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
            Course Topics
          </p>
          <div className="space-y-1.5">
            {LESSONS.map((item) => {
              const active = item.id === lesson.id;
              const done = reviewedLessons.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleStep(item.id)}
                  className={`flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition ${
                    active
                      ? 'bg-sky-50 font-semibold text-sky-900 dark:bg-sky-950/60 dark:text-sky-200'
                      : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <div className="min-w-0">
                    <span className="block font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {item.code}
                    </span>
                    <span className="block truncate">{item.title}</span>
                  </div>
                  {done ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Circle className="h-4 w-4 shrink-0 text-slate-300 dark:text-slate-700" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Main Digital Textbook Chapter */}
      <article className="space-y-5 lg:col-span-8 lg:space-y-6 xl:col-span-9">
        {/* Top Previous / Next Stepper Bar */}
        <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 dark:border-slate-800 dark:bg-slate-900 sm:px-4">
          <button
            type="button"
            disabled={!prevLesson}
            onClick={() => prevLesson && handleStep(prevLesson.id)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 sm:px-3.5 sm:text-sm"
          >
            <ChevronLeft className="h-4 w-4 shrink-0" />
            <span>Previous</span>
          </button>

          <span className="font-mono text-xs font-semibold tabular-nums text-slate-600 dark:text-slate-300">
            {currentIdx + 1} / {LESSONS.length}
          </span>

          <button
            type="button"
            disabled={!nextLesson}
            onClick={() => nextLesson && handleStep(nextLesson.id)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-40 sm:px-3.5 sm:text-sm"
          >
            <span>Next</span>
            <ChevronRight className="h-4 w-4 shrink-0" />
          </button>
        </div>

        {/* Topic Opening Card */}
        <header className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <p className="font-mono text-xs font-semibold text-sky-700 dark:text-sky-400">
                {lesson.code} · {lesson.unit} · ~{lesson.estimatedMinutes} min read
              </p>
              <h2 className="mt-1.5 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
                {lesson.title}
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">{lesson.summary}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:shrink-0 sm:flex-col sm:items-end">
              <button
                type="button"
                disabled={!AUDIO_ANIMATIONS_AVAILABLE}
                title={
                  AUDIO_ANIMATIONS_AVAILABLE
                    ? 'Toggle interactive audio & animations'
                    : 'Audio & animations are not yet available — pending audio tracks'
                }
                onClick={() => {
                  if (AUDIO_ANIMATIONS_AVAILABLE) setAudioStageOpen((o) => !o);
                }}
                className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition sm:w-full sm:flex-none whitespace-nowrap ${
                  !AUDIO_ANIMATIONS_AVAILABLE
                    ? 'cursor-not-allowed border border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-500'
                    : audioStageOpen
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                      : 'bg-sky-600 text-white hover:bg-sky-700'
                }`}
              >
                <PlayCircle className="h-4 w-4 shrink-0" />
                {!AUDIO_ANIMATIONS_AVAILABLE
                  ? 'Audio & Animations (Not Yet Available)'
                  : audioStageOpen
                    ? 'Hide Audio & Animations'
                    : 'Audio & Animations'}
              </button>

              <button
                type="button"
                onClick={handleOpenSlides}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 sm:w-full sm:flex-none whitespace-nowrap"
              >
                <FileText className="h-4 w-4 shrink-0" />
                Open Lecture Slides (PDF)
              </button>

              <button
                type="button"
                onClick={() => onToggleReviewed(lesson.id)}
                className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition sm:w-full sm:flex-none whitespace-nowrap ${
                  isReviewed
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {isReviewed ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <Circle className="h-4 w-4 shrink-0" />}
                {isReviewed ? 'Topic Read' : 'Mark as Read'}
              </button>
            </div>
          </div>

          <p className="mt-3 font-mono text-[11px] text-slate-500 dark:text-slate-400">
            Lecture Deck (loads on click only): {lesson.slideSourceLabel}
          </p>

          {/* Learning Objectives */}
          <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <h3 className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
              Learning Objectives
            </h3>
            <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {lesson.objectives.map((obj, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <span className="mt-0.5 font-mono text-xs font-semibold text-sky-600 dark:text-sky-400">
                    {idx + 1}.
                  </span>
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Section Jump Bar */}
          <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <p className="mb-2 text-[11px] font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
              In This Topic
            </p>
            <div className="no-scrollbar flex flex-wrap gap-1.5">
              {lesson.concepts.map((sec, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => scrollToSection(`sec-${lesson.id}-${idx}`)}
                  className="min-h-[34px] rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:border-sky-300 hover:text-sky-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-sky-600"
                >
                  {sec.sectionNumber ? `§ ${sec.sectionNumber}` : `${idx + 1}.`} {sec.heading.split(':')[0]}
                </button>
              ))}
              {lesson.textbookExamples && lesson.textbookExamples.length > 0 && (
                <button
                  type="button"
                  onClick={() => scrollToSection(`examples-${lesson.id}`)}
                  className="min-h-[34px] rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:border-sky-300 hover:text-sky-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  Solved Examples ({lesson.textbookExamples.length})
                </button>
              )}
              <button
                type="button"
                onClick={() => scrollToSection(`formulas-${lesson.id}`)}
                className="min-h-[34px] rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:border-sky-300 hover:text-sky-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                Equations ({lesson.formulas.length})
              </button>
            </div>
          </div>
        </header>

        {/* On-Demand Audio & Animated Physics Visuals */}
        {AUDIO_ANIMATIONS_AVAILABLE && audioStageOpen && (
          <TopicAudioStage
            moduleId={lesson.id}
            topicTitle={lesson.title}
            onClose={() => setAudioStageOpen(false)}
          />
        )}

        {/* Interactive SVG Figure */}
        <LessonDiagrams diagramType={lesson.diagramType} />

        {/* Textbook Prose Sections */}
        <div className="space-y-5">
          {lesson.concepts.map((sec, idx) => (
            <section
              id={`sec-${lesson.id}-${idx}`}
              key={idx}
              className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-7"
            >
              <div className="flex items-baseline gap-2.5">
                {sec.sectionNumber && (
                  <span className="font-mono text-sm font-bold text-sky-700 dark:text-sky-400">
                    § {sec.sectionNumber}
                  </span>
                )}
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">{sec.heading}</h3>
              </div>

              <div className="mt-3 space-y-3.5 text-[15px] leading-7 text-slate-700 dark:text-slate-300">
                <p>{sec.body}</p>
                {sec.paragraphs?.map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </div>

              {sec.table && (
                <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                  <p className="mb-2.5 font-mono text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {sec.table.caption}
                  </p>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[500px] border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                          {sec.table.headers.map((h, hIdx) => (
                            <th key={hIdx} className="py-2 pr-3 font-semibold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800">
                        {sec.table.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`py-2 pr-3 ${
                                  cIdx === 0
                                    ? 'font-semibold text-slate-900 dark:text-slate-100'
                                    : 'font-mono text-slate-700 dark:text-slate-300'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {sec.insight && (
                <div className="mt-5 rounded-xl border border-sky-200 bg-sky-50/70 p-4 dark:border-sky-900/70 dark:bg-sky-950/30">
                  <div className="flex items-center gap-2 text-xs font-bold text-sky-900 dark:text-sky-300">
                    <Lightbulb className="h-4 w-4 shrink-0" />
                    <span>{sec.insight.title}</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-sky-950 dark:text-sky-100/90">
                    {sec.insight.body}
                  </p>
                </div>
              )}

              <div className="mt-5 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                <p className="mb-2 text-[11px] font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                  Section Takeaways
                </p>
                <ul className="space-y-1.5">
                  {sec.keyPoints.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600 dark:bg-sky-400" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>

        {/* Inline Solved Textbook Examples */}
        {lesson.textbookExamples && lesson.textbookExamples.length > 0 && (
          <section id={`examples-${lesson.id}`} className="scroll-mt-24 space-y-4">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Worked Textbook Examples
              </h3>
            </div>

            <div className="space-y-4">
              {lesson.textbookExamples.map((ex) => (
                <div
                  key={ex.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6"
                >
                  <h4 className="text-sm font-bold text-sky-800 dark:text-sky-300 sm:text-base">{ex.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-800 dark:text-slate-200">{ex.problem}</p>

                  <div className="mt-4 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                    <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                      Step-by-Step Solution
                    </p>
                    <ol className="space-y-2">
                      {ex.steps.map((step, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm">
                          <span className="mt-0.5 font-mono text-xs font-bold text-sky-600 dark:text-sky-400">
                            {sIdx + 1}.
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <p className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50/70 px-3.5 py-2 font-mono text-xs font-bold text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-300">
                    Final Answer: {ex.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Key Formulas */}
        <section id={`formulas-${lesson.id}`} className="scroll-mt-24 space-y-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Key Equations &amp; Symbols</h3>
          <div className="grid grid-cols-1 gap-4">
            {lesson.formulas.map((f) => (
              <div
                key={f.id}
                className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">{f.name}</span>
                  <code className="max-w-full overflow-x-auto rounded-lg bg-slate-100 px-3 py-1 font-mono text-sm font-semibold text-sky-800 dark:bg-slate-800 dark:text-sky-300">
                    {f.expression}
                  </code>
                </div>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full min-w-[420px] text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                        <th className="py-1.5 pr-3 font-medium">Symbol</th>
                        <th className="py-1.5 pr-3 font-medium">Meaning</th>
                        <th className="py-1.5 font-medium">Units / Value</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                      {f.variables.map((v, vIdx) => (
                        <tr key={vIdx}>
                          <td className="py-1.5 pr-3 font-mono font-semibold text-slate-900 dark:text-slate-100">
                            {v.symbol}
                          </td>
                          <td className="py-1.5 pr-3 text-slate-700 dark:text-slate-300">{v.meaning}</td>
                          <td className="py-1.5 font-mono text-slate-600 dark:text-slate-400">{v.unit}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {f.note && <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-400">Note: {f.note}</p>}
              </div>
            ))}
          </div>
        </section>

        {/* Common Exam Traps */}
        <section className="rounded-xl border border-amber-300 bg-amber-50/70 p-5 dark:border-amber-800/80 dark:bg-amber-950/30">
          <div className="flex items-center gap-2 text-amber-900 dark:text-amber-200">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <h3 className="text-sm font-bold">Common Mistakes &amp; Exam Pitfalls</h3>
          </div>
          <ul className="mt-2.5 space-y-1.5 text-sm text-amber-950 dark:text-amber-100/90">
            {lesson.examTraps.map((trap, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="font-mono text-xs font-semibold text-amber-700 dark:text-amber-400">!</span>
                <span>{trap}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Bottom Stepper Footer */}
        <div className="flex items-center justify-between gap-3 pt-2">
          {prevLesson ? (
            <button
              type="button"
              onClick={() => handleStep(prevLesson.id)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="truncate max-w-[140px] sm:max-w-[220px]">{prevLesson.title}</span>
            </button>
          ) : (
            <div />
          )}
          {nextLesson && (
            <button
              type="button"
              onClick={() => handleStep(nextLesson.id)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700"
            >
              <span className="truncate max-w-[140px] sm:max-w-[220px]">{nextLesson.title}</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </article>

      {/* On-Demand Per-Lesson Slide PDF Modal (PDF never fetched until opened) */}
      {slidesOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="slide-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-3 backdrop-blur-xs sm:p-6"
          onClick={() => setSlidesOpen(false)}
        >
          <div
            className="flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800 sm:px-5">
              <div className="min-w-0">
                <p className="font-mono text-[11px] font-semibold text-sky-700 dark:text-sky-400">
                  {lesson.slideSourceLabel}
                </p>
                <h3 id="slide-modal-title" className="truncate text-sm font-bold text-slate-900 dark:text-slate-50 sm:text-base">
                  {lesson.title}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={resolvedSlidesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-sky-700"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open Full PDF
                </a>
                <a
                  href={resolvedSlidesUrl}
                  download
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </a>
                <button
                  type="button"
                  onClick={() => setSlidesOpen(false)}
                  aria-label="Close slides viewer"
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-slate-300 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-hidden">
              <SlidePdfViewer url={resolvedSlidesUrl} title={lesson.title} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
