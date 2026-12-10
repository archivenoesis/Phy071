import { useMemo, useState } from 'react';
import { AlertTriangle, ChevronLeft, ChevronRight, Printer, RotateCw, Shuffle } from 'lucide-react';
import { FLASHCARDS } from '../data/flashcards';
import { GLOSSARY } from '../data/glossary';
import { LESSONS } from '../data/lessons';
import { ModuleId } from '../types/optics';

const CONSTANTS_AND_INDICES = [
  { name: 'Speed of light in vacuum', symbol: 'c', value: '3.00 × 10⁸ m/s' },
  { name: 'Planck’s constant', symbol: 'h', value: '6.626 × 10⁻³⁴ J·s' },
  { name: 'Photon energy shortcut', symbol: 'h c', value: '1.988 × 10⁻²⁵ J·m ≈ 1240 eV·nm' },
  { name: 'Electron-volt conversion', symbol: '1 eV', value: '1.602 × 10⁻¹⁹ J' },
  { name: 'Visible spectrum band', symbol: 'λ₀', value: '400 nm (violet) – 700 nm (red)' },
  { name: 'Index: Vacuum / Air', symbol: 'n_air', value: '1.000 (≈ 1.00)' },
  { name: 'Index: Water (589 nm)', symbol: 'n_water', value: '1.333' },
  { name: 'Index: Crown Glass', symbol: 'n_crown', value: '1.52' },
  { name: 'Index: Flint Glass', symbol: 'n_flint', value: '1.58 – 1.80' },
  { name: 'Index: Diamond', symbol: 'n_diamond', value: '2.417  (θ_crit = 24.4°)' }
];

const REGIME_CHEATS = [
  {
    category: 'Mirrors (Concave f > 0)',
    summary:
      's > 2f: real, inverted, diminished · s = 2f: real, inverted, same size (m = −1) · f < s < 2f: real, inverted, enlarged · s = f: image at ∞ · s < f: virtual, upright, enlarged.'
  },
  {
    category: 'Mirrors (Convex f < 0) & Plane',
    summary:
      'Convex (any s > 0): ALWAYS virtual (s′ < 0), upright, diminished. Plane mirror (R → ∞): s′ = −s, m = +1, virtual, upright, same size.'
  },
  {
    category: 'Thin Lenses (Converging f > 0 vs. Diverging f < 0)',
    summary:
      'Converging mirrors the 5 concave regimes (except real s′ is outgoing side). Diverging (any s > 0): ALWAYS virtual (s′ < 0, incoming side), upright, diminished. Virtual object (s < 0) reverses incoming convergence.'
  },
  {
    category: 'Principal Rays & Eye Correction',
    summary:
      'Mirrors: Parallel → F, Focal → parallel, Radial → C (returns), Central → V (symmetric). Lenses: Parallel → F₂, Central → V (straight), Focal (F₁) → parallel. Myopia (focus front) → diverging (−); Hyperopia (focus behind) → converging (+).'
  },
  {
    category: 'TIR, Rainbows & Polarization',
    summary:
      'TIR requires nₐ > n_b AND θᵢ > arcsin(n_b/nₐ). Primary rainbow: 1 internal reflection (red top ~42°); Secondary: 2 reflections (violet top ~53°). Polarizers: first cuts I₀/2, each analyzer scales by cos²φ; Brewster tan θ_p = n_b/nₐ gives θ_p + θ_b = 90°.'
  }
];

export function QuickSheetView() {
  const [subMode, setSubMode] = useState<'sheet' | 'flashcards'>('sheet');
  const [moduleFilter, setModuleFilter] = useState<'all' | ModuleId>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);

  const visibleLessons = useMemo(
    () => (moduleFilter === 'all' ? LESSONS : LESSONS.filter((l) => l.id === moduleFilter)),
    [moduleFilter]
  );

  const filteredGlossary = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return GLOSSARY.filter((entry) => {
      if (moduleFilter !== 'all' && entry.moduleId !== moduleFilter) return false;
      if (!q) return true;
      return (
        entry.term.toLowerCase().includes(q) ||
        entry.definition.toLowerCase().includes(q) ||
        (entry.symbol?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [moduleFilter, searchTerm]);

  const deck = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const list = FLASHCARDS.filter((c) => {
      if (moduleFilter !== 'all' && c.moduleId !== moduleFilter) return false;
      if (!q) return true;
      return (
        c.front.toLowerCase().includes(q) ||
        c.back.toLowerCase().includes(q) ||
        (c.formula?.toLowerCase().includes(q) ?? false)
      );
    });
    if (shuffleSeed === 0) return list;
    const copy = [...list];
    let seed = shuffleSeed;
    for (let i = copy.length - 1; i > 0; i--) {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      const j = seed % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [moduleFilter, searchTerm, shuffleSeed]);

  const safeIdx = deck.length > 0 ? Math.min(cardIdx, deck.length - 1) : 0;
  const activeCard = deck[safeIdx];

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="no-print flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">
            Complete Quick Sheet &amp; Flashcards
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            All PHY 081 constants, sign conventions, image regimes, formulas with units, exam traps, key terms, and flashcards in one view.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setSubMode('sheet')}
              className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                subMode === 'sheet'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-50'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              All-in-One Sheet
            </button>
            <button
              type="button"
              onClick={() => {
                setSubMode('flashcards');
                setFlipped(false);
              }}
              className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                subMode === 'flashcards'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-50'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Flashcards ({FLASHCARDS.length})
            </button>
          </div>

          {subMode === 'sheet' && (
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              <Printer className="h-4 w-4" />
              Print Sheet
            </button>
          )}
        </div>
      </div>

      {/* Shared Topic Filter & Search Bar */}
      <div className="no-print flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <select
            value={moduleFilter}
            onChange={(e) => {
              setModuleFilter(e.target.value as 'all' | ModuleId);
              setCardIdx(0);
              setFlipped(false);
            }}
            aria-label="Filter quick sheet by topic"
            className="min-h-[44px] w-full max-w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-base text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 sm:w-auto sm:text-sm"
          >
            <option value="all">All Topics</option>
            {LESSONS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.title} ({m.code})
              </option>
            ))}
          </select>

          <input
            type="search"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCardIdx(0);
              setFlipped(false);
            }}
            placeholder={subMode === 'sheet' ? 'Filter key terms...' : 'Filter cards...'}
            className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 sm:text-sm"
          />
        </div>

        {subMode === 'flashcards' && (
          <button
            type="button"
            onClick={() => {
              setShuffleSeed(Date.now());
              setCardIdx(0);
              setFlipped(false);
            }}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Shuffle className="h-3.5 w-3.5" />
            Shuffle Deck
          </button>
        )}
      </div>

      {subMode === 'sheet' ? (
        <div className="space-y-5">
          {/* 1. Fundamental Constants & Table 33.1 Refractive Indices */}
          <section className="print-card rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">
              Constants &amp; Standard Refractive Indices (Table 33.1)
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
              {CONSTANTS_AND_INDICES.map((item) => (
                <div
                  key={item.name}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">{item.name}</span>
                  <span className="mt-0.5 block font-mono text-xs font-bold text-sky-700 dark:text-sky-400">
                    {item.symbol}
                  </span>
                  <span className="mt-0.5 block font-mono text-xs font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* 2. Master Sign Convention & Equation Matrix */}
          <section className="print-card rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">
              Master Sign Convention &amp; Equation Matrix
            </h3>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    <th className="py-2 pr-3 font-semibold">Optical Element</th>
                    <th className="py-2 pr-3 font-semibold">Primary Equation</th>
                    <th className="py-2 pr-3 font-semibold">Magnification m</th>
                    <th className="py-2 font-semibold">Sign Rule (+ vs −)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr>
                    <td className="py-2.5 pr-3 font-semibold text-slate-900 dark:text-slate-100">Plane Mirror</td>
                    <td className="py-2.5 pr-3 font-mono">1/s + 1/s′ = 0</td>
                    <td className="py-2.5 pr-3 font-mono">−s′/s = +1</td>
                    <td className="py-2.5 text-slate-600 dark:text-slate-300">s &gt; 0 front; s′ = −s behind (virtual, upright)</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-semibold text-slate-900 dark:text-slate-100">Spherical Mirror</td>
                    <td className="py-2.5 pr-3 font-mono">1/s + 1/s′ = 2/R = 1/f</td>
                    <td className="py-2.5 pr-3 font-mono">−s′/s</td>
                    <td className="py-2.5 text-slate-600 dark:text-slate-300">s, s′ &gt; 0 front; f, R &gt; 0 concave, &lt; 0 convex</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-semibold text-slate-900 dark:text-slate-100">Plane Refracting</td>
                    <td className="py-2.5 pr-3 font-mono">nₐ/s + n_b/s′ = 0</td>
                    <td className="py-2.5 pr-3 font-mono">−(nₐ s′)/(n_b s) = +1</td>
                    <td className="py-2.5 text-slate-600 dark:text-slate-300">Apparent depth: h′/h = n_b/nₐ (virtual same side)</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-semibold text-slate-900 dark:text-slate-100">Spherical Refracting</td>
                    <td className="py-2.5 pr-3 font-mono">nₐ/s + n_b/s′ = (n_b − nₐ)/R</td>
                    <td className="py-2.5 pr-3 font-mono">−(nₐ s′)/(n_b s)</td>
                    <td className="py-2.5 text-slate-600 dark:text-slate-300">s′ &gt; 0 back (real); R &gt; 0 if C in outgoing back side</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-semibold text-slate-900 dark:text-slate-100">Thin Lens</td>
                    <td className="py-2.5 pr-3 font-mono">1/s + 1/s′ = 1/f</td>
                    <td className="py-2.5 pr-3 font-mono">−s′/s</td>
                    <td className="py-2.5 text-slate-600 dark:text-slate-300">s′ &gt; 0 outgoing (real); f &gt; 0 converging, &lt; 0 diverging</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-semibold text-slate-900 dark:text-slate-100">Lensmaker’s</td>
                    <td className="py-2.5 pr-3 font-mono">1/f = (n−1)(1/R₁ − 1/R₂)</td>
                    <td className="py-2.5 pr-3 font-mono">|f₁| = |f₂|</td>
                    <td className="py-2.5 text-slate-600 dark:text-slate-300">R &gt; 0 if C in outgoing side (bi-convex: R₁ &gt; 0, R₂ &lt; 0)</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-semibold text-slate-900 dark:text-slate-100">Multi-Element Train</td>
                    <td className="py-2.5 pr-3 font-mono">s₂ = d − s₁′</td>
                    <td className="py-2.5 pr-3 font-mono">m_total = m₁ · m₂ · …</td>
                    <td className="py-2.5 text-slate-600 dark:text-slate-300">If s₁′ &gt; d (past element 2), s₂ &lt; 0 (virtual object)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 3. Ray Tracing, Image Regimes & Wave Summary */}
          <section className="print-card rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">
              Ray-Tracing Rules, Image Regimes &amp; Atmospheric/Wave Rules
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
              {REGIME_CHEATS.map((item) => (
                <div
                  key={item.category}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <p className="font-mono text-xs font-bold text-sky-700 dark:text-sky-400">{item.category}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">{item.summary}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Complete Lesson-by-Lesson Formulas, Variable Definitions & Exam Traps */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {visibleLessons.map((lesson) => (
              <section
                key={lesson.id}
                className="print-card flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <p className="font-mono text-xs font-semibold text-sky-700 dark:text-sky-400">
                    {lesson.code} · {lesson.unit}
                  </p>
                  <h3 className="mt-0.5 text-base font-bold text-slate-900 dark:text-slate-50">{lesson.title}</h3>

                  <div className="mt-3 space-y-2.5">
                    {lesson.formulas.map((f) => (
                      <div
                        key={f.id}
                        className="rounded-lg border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60"
                      >
                        <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300">{f.name}</span>
                        <code className="mt-0.5 block font-mono text-sm font-bold text-sky-800 dark:text-sky-300">
                          {f.expression}
                        </code>
                        <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-600 dark:text-slate-400">
                          {f.variables.map((v, vIdx) => (
                            <span key={vIdx}>
                              <strong className="font-mono text-slate-800 dark:text-slate-200">{v.symbol}</strong>:{' '}
                              {v.meaning} ({v.unit})
                            </span>
                          ))}
                        </div>
                        {f.note && (
                          <p className="mt-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-400">
                            Tip: {f.note}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50/70 p-3 dark:border-amber-900/60 dark:bg-amber-950/25">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 dark:text-amber-300">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                    Key Exam Traps
                  </div>
                  <ul className="mt-1.5 space-y-1 text-[11px] leading-snug text-amber-950 dark:text-amber-100/90">
                    {lesson.examTraps.map((trap, tIdx) => (
                      <li key={tIdx}>• {trap}</li>
                    ))}
                  </ul>
                </div>
              </section>
            ))}
          </div>

          {/* 5. Concise Key Terms Index */}
          <section className="print-card rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">
              Complete Key Terms &amp; Definitions ({filteredGlossary.length})
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2">
              {filteredGlossary.map((g) => (
                <div
                  key={g.id}
                  className="rounded-lg border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-100">{g.term}</span>
                    {g.symbol && (
                      <code className="font-mono text-[11px] font-semibold text-sky-700 dark:text-sky-400">
                        {g.symbol}
                      </code>
                    )}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{g.definition}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      ) : (
        <div className="space-y-5">
          {activeCard ? (
            <div className="mx-auto max-w-2xl space-y-4">
              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                className="flex min-h-[250px] w-full flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs transition hover:border-sky-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-600"
              >
                <span className="font-mono text-xs font-semibold text-sky-700 dark:text-sky-400">
                  {LESSONS.find((m) => m.id === activeCard.moduleId)?.title} ·{' '}
                  {flipped ? 'Answer (Click to Flip Back)' : 'Prompt (Click to Reveal)'}
                </span>

                <p className="mt-4 text-lg font-semibold leading-relaxed text-slate-900 dark:text-slate-50">
                  {flipped ? activeCard.back : activeCard.front}
                </p>

                {flipped && activeCard.formula && (
                  <code className="mt-4 rounded-lg bg-slate-100 px-3.5 py-1.5 font-mono text-sm font-semibold text-sky-800 dark:bg-slate-800 dark:text-sky-300">
                    {activeCard.formula}
                  </code>
                )}

                <span className="mt-6 inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <RotateCw className="h-3.5 w-3.5" />
                  Tap card to flip
                </span>
              </button>

              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setCardIdx((i) => (i - 1 + deck.length) % deck.length);
                    setFlipped(false);
                  }}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </button>

                <span className="font-mono text-xs font-semibold tabular-nums text-slate-600 dark:text-slate-300">
                  Card {safeIdx + 1} / {deck.length}
                </span>

                <button
                  type="button"
                  onClick={() => {
                    setCardIdx((i) => (i + 1) % deck.length);
                    setFlipped(false);
                  }}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            <p className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
              No flashcards match your current filter.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
