import { useState } from 'react';
import { CheckCircle2, Eye, RefreshCw, XCircle } from 'lucide-react';
import { PRACTICE_TABLES, WORKED_EXAMPLES } from '../data/examples';
import { LESSONS } from '../data/lessons';
import { LadderStep, ModuleId, PracticeTable, WorkedExample } from '../types/optics';

interface ExamplesViewProps {
  completedExamples: string[];
  completedTables: string[];
  onCompleteExample: (id: string) => void;
  onCompleteTable: (id: string) => void;
}

function interpolateTemplate(tpl: string, params: Record<string, number>): string {
  return tpl.replace(/\{(\w+)\}/g, (_, key) => String(params[key] ?? ''));
}

function LadderCard({ steps }: { steps: LadderStep[] }) {
  return (
    <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
      <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
        Step-by-Step Calculation Ladder
      </p>
      <div className="space-y-2">
        {steps.map((step, i) => (
          <div
            key={i}
            className="flex flex-col gap-1 rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <span className="font-mono text-xs font-semibold text-sky-700 dark:text-sky-400">
                {i + 1}. {step.label}
              </span>
              <p className="text-xs text-slate-600 dark:text-slate-400">{step.detail}</p>
            </div>
            <code className="font-mono text-xs font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {step.math}
            </code>
          </div>
        ))}
      </div>
    </div>
  );
}

function ExampleCard({
  example,
  isCompleted,
  onComplete
}: {
  example: WorkedExample;
  isCompleted: boolean;
  onComplete: (id: string) => void;
}) {
  const [mode, setMode] = useState<'solved' | 'practice'>('solved');
  const [instance, setInstance] = useState(() => example.practice.generate());
  const [inputVal, setInputVal] = useState('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [showPracticeLadder, setShowPracticeLadder] = useState(false);

  const handleCheck = () => {
    const cleaned = inputVal.trim().replace(/−/g, '-');
    const parsed = parseFloat(cleaned);
    if (Number.isNaN(parsed)) {
      setStatus('wrong');
      return;
    }
    const ok = Math.abs(parsed - instance.answer) <= example.practice.tolerance;
    setStatus(ok ? 'correct' : 'wrong');
    if (ok) {
      onComplete(example.id);
    }
  };

  const handleRegenerate = () => {
    setInstance(example.practice.generate());
    setInputVal('');
    setStatus('idle');
    setShowPracticeLadder(false);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs font-semibold text-sky-700 dark:text-sky-400">
            {example.sourceTag} {isCompleted ? '· Practiced' : ''}
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-50">{example.title}</h3>
        </div>

        {/* Dual-Mode Toggle */}
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setMode('solved')}
            className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              mode === 'solved'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-50'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Solved Reference
          </button>
          <button
            type="button"
            onClick={() => setMode('practice')}
            className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              mode === 'practice'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-50'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Practice Mode
          </button>
        </div>
      </div>

      {mode === 'solved' ? (
        <div className="mt-4 space-y-4">
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{example.problemStatement}</p>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {example.givens.map((g, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <span className="block text-[11px] text-slate-500 dark:text-slate-400">{g.label}</span>
                <span className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-100">{g.value}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-sky-200 bg-sky-50/70 px-3.5 py-2.5 dark:border-sky-900/70 dark:bg-sky-950/30">
            <span className="text-xs font-semibold text-sky-900 dark:text-sky-200">Core Formula</span>
            <code className="font-mono text-xs font-semibold text-sky-900 dark:text-sky-200">{example.formulaUsed}</code>
          </div>

          <LadderCard steps={example.ladder} />

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 dark:border-emerald-900/70 dark:bg-emerald-950/30">
            <span className="text-xs font-semibold text-emerald-900 dark:text-emerald-200">Final Result</span>
            <span className="font-mono text-sm font-bold tabular-nums text-emerald-900 dark:text-emerald-200">
              {example.finalAnswer}
            </span>
          </div>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <p className="text-sm font-medium leading-relaxed text-slate-800 dark:text-slate-200">
              {interpolateTemplate(example.practice.promptTemplate, instance.params)}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex flex-1 items-center gap-2">
              <input
                type="text"
                inputMode="decimal"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleCheck();
                }}
                placeholder="Enter numeric value..."
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 font-mono text-base text-slate-900 focus:border-sky-500 focus:outline-hidden dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 sm:text-sm"
              />
              {example.practice.unit && (
                <span className="font-mono text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {example.practice.unit}
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCheck}
                className="min-h-[44px] rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700 whitespace-nowrap"
              >
                Check Answer
              </button>
              <button
                type="button"
                onClick={() => setShowPracticeLadder((prev) => !prev)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap"
              >
                <Eye className="h-3.5 w-3.5" />
                {showPracticeLadder ? 'Hide Ladder' : 'Show Solution'}
              </button>
              <button
                type="button"
                onClick={handleRegenerate}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                New Numbers
              </button>
            </div>
          </div>

          {status !== 'idle' && (
            <div
              className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm ${
                status === 'correct'
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                  : 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
              }`}
            >
              {status === 'correct' ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <XCircle className="h-4 w-4 shrink-0" />}
              <span>
                {status === 'correct'
                  ? `Correct! Expected ${instance.answer}${example.practice.unit ? ` ${example.practice.unit}` : ''} (±${example.practice.tolerance}).`
                  : `Not quite. Expected within ±${example.practice.tolerance} of the exact value—click "Show Solution" to trace each step.`}
              </span>
            </div>
          )}

          {showPracticeLadder && <LadderCard steps={instance.ladder} />}
        </div>
      )}
    </div>
  );
}

function InteractiveTableCard({
  table,
  isCompleted,
  onComplete
}: {
  table: PracticeTable;
  isCompleted: boolean;
  onComplete: (id: string) => void;
}) {
  const [tableMode, setTableMode] = useState<'practice' | 'reference'>('practice');
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [graded, setGraded] = useState<Record<string, boolean>>({});
  const [checkedOnce, setCheckedOnce] = useState(false);

  const cellKey = (rowId: string, colIdx: number) => `${rowId}-${colIdx}`;

  const handleGradeTable = () => {
    const nextGraded: Record<string, boolean> = {};
    let totalCalc = 0;
    let totalRight = 0;
    table.rows.forEach((row) => {
      row.cells.forEach((cell, colIdx) => {
        if (cell.isCalculated && typeof cell.expected === 'number') {
          totalCalc += 1;
          const k = cellKey(row.id, colIdx);
          const raw = (inputs[k] ?? '').trim().replace(/−/g, '-');
          const val = parseFloat(raw);
          const tol = cell.tolerance ?? 0.1;
          const ok = !Number.isNaN(val) && Math.abs(val - cell.expected) <= tol;
          nextGraded[k] = ok;
          if (ok) totalRight += 1;
        }
      });
    });
    setGraded(nextGraded);
    setCheckedOnce(true);
    if (totalCalc > 0 && totalRight === totalCalc) {
      onComplete(table.id);
    }
  };

  const handleReset = () => {
    setInputs({});
    setGraded({});
    setCheckedOnce(false);
  };

  const calcCount = table.rows.reduce(
    (acc, r) => acc + r.cells.filter((c) => c.isCalculated).length,
    0
  );
  const rightCount = Object.values(graded).filter(Boolean).length;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-400">
            Interactive Data Table · {calcCount} Fill-in Calculated Cells {isCompleted ? '· Verified' : ''}
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-50">{table.title}</h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{table.description}</p>
        </div>

        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setTableMode('practice')}
            className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              tableMode === 'practice'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-50'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Fill-in Practice
          </button>
          <button
            type="button"
            onClick={() => setTableMode('reference')}
            className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              tableMode === 'reference'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-50'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Solved Key
          </button>
        </div>
      </div>

      <p className="mt-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
        {table.equationNote}
      </p>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 text-slate-600 dark:border-slate-800 dark:text-slate-400">
              {table.headers.map((h, i) => (
                <th key={i} className="px-2.5 py-2 font-semibold">
                  {h.label}
                  {h.isCalculated && (
                    <span className="ml-1 font-mono text-[10px] text-sky-600 dark:text-sky-400">(calc)</span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {table.rows.map((row) => (
              <tr key={row.id}>
                {row.cells.map((cell, cIdx) => {
                  const k = cellKey(row.id, cIdx);
                  if (!cell.isCalculated) {
                    return (
                      <td
                        key={cIdx}
                        className="px-2.5 py-2.5 font-mono font-medium text-slate-800 dark:text-slate-200"
                      >
                        {cell.rawValue}
                      </td>
                    );
                  }
                  if (tableMode === 'reference') {
                    return (
                      <td
                        key={cIdx}
                        className="px-2.5 py-2.5 font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-300"
                      >
                        {cell.expected}
                      </td>
                    );
                  }
                  const hasGrade = checkedOnce && k in graded;
                  const isOk = graded[k];
                  return (
                    <td key={cIdx} className="px-2 py-2">
                      <input
                        type="text"
                        inputMode="decimal"
                        value={inputs[k] ?? ''}
                        onChange={(e) => setInputs((prev) => ({ ...prev, [k]: e.target.value }))}
                        aria-label={`${table.headers[cIdx]?.label} row ${row.id}`}
                        placeholder="?"
                        className={`min-h-[40px] w-24 rounded-lg border px-2.5 py-1.5 font-mono text-base tabular-nums focus:outline-hidden sm:text-sm ${
                          hasGrade
                            ? isOk
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200'
                              : 'border-rose-500 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/50 dark:text-rose-200'
                            : 'border-slate-300 bg-white text-slate-900 focus:border-sky-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100'
                        }`}
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {tableMode === 'practice' && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleGradeTable}
              className="min-h-[44px] rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700"
            >
              Check Table
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Clear Cells
            </button>
          </div>

          {checkedOnce && (
            <span className="font-mono text-xs font-semibold tabular-nums text-slate-700 dark:text-slate-200">
              Score: {rightCount} / {calcCount} cells correct
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export function ExamplesView({
  completedExamples,
  completedTables,
  onCompleteExample,
  onCompleteTable
}: ExamplesViewProps) {
  const [moduleFilter, setModuleFilter] = useState<'all' | ModuleId>('all');
  const [sectionTab, setSectionTab] = useState<'examples' | 'tables'>('examples');

  const filteredExamples =
    moduleFilter === 'all'
      ? WORKED_EXAMPLES
      : WORKED_EXAMPLES.filter((ex) => ex.moduleId === moduleFilter);

  const filteredTables =
    moduleFilter === 'all'
      ? PRACTICE_TABLES
      : PRACTICE_TABLES.filter((t) => t.moduleId === moduleFilter);

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">
            Worked Examples &amp; Interactive Data Tables
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Switch each lecture example between Solved Reference ladders and randomized Practice Mode, or complete the lab worksheets.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={moduleFilter}
            onChange={(e) => setModuleFilter(e.target.value as 'all' | ModuleId)}
            aria-label="Filter by topic"
            className="min-h-[44px] w-full max-w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-base text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 sm:w-auto sm:text-sm"
          >
            <option value="all">All Topics</option>
            {LESSONS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.title} ({m.code})
              </option>
            ))}
          </select>

          <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setSectionTab('examples')}
              className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                sectionTab === 'examples'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-50'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Worked Ladders ({filteredExamples.length})
            </button>
            <button
              type="button"
              onClick={() => setSectionTab('tables')}
              className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                sectionTab === 'tables'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-50'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Practice Tables ({filteredTables.length})
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      {sectionTab === 'examples' ? (
        <div className="space-y-5">
          {filteredExamples.length > 0 ? (
            filteredExamples.map((ex) => (
              <ExampleCard
                key={ex.id}
                example={ex}
                isCompleted={completedExamples.includes(ex.id)}
                onComplete={onCompleteExample}
              />
            ))
          ) : (
            <p className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
              No worked examples match this topic filter—choose “All Topics” or check the Practice Tables tab.
            </p>
          )}
        </div>
      ) : (
        <div className="space-y-5">
          {filteredTables.length > 0 ? (
            filteredTables.map((tbl) => (
              <InteractiveTableCard
                key={tbl.id}
                table={tbl}
                isCompleted={completedTables.includes(tbl.id)}
                onComplete={onCompleteTable}
              />
            ))
          ) : (
            <p className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
              No interactive tables match this topic filter—choose “All Topics” to view all 5 lab worksheets.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
