import { useState } from 'react';
import { Calculator, ChevronDown, X } from 'lucide-react';

export function StudyDock() {
  const [calcOpen, setCalcOpen] = useState(false);

  // Degree-mode optics calculator state
  const [expr, setExpr] = useState('');
  const [calcResult, setCalcResult] = useState<string>('0');

  // Quick 1/s + 1/s' = 1/f solver
  const [optS, setOptS] = useState('18');
  const [optF, setOptF] = useState('10');

  const evaluateExpr = () => {
    const clean = expr.trim();
    if (!clean) return;
    try {
      const prepared = clean
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/\^/g, '**')
        .replace(/\bsin\(/g, '__sind(')
        .replace(/\bcos\(/g, '__cosd(')
        .replace(/\btan\(/g, '__tand(')
        .replace(/\basin\(/g, '__asind(')
        .replace(/\bacos\(/g, '__acosd(')
        .replace(/\batan\(/g, '__atand(')
        .replace(/\bsqrt\(/g, 'Math.sqrt(')
        .replace(/\bpi\b/gi, 'Math.PI');

      const fn = new Function(
        '__sind',
        '__cosd',
        '__tand',
        '__asind',
        '__acosd',
        '__atand',
        `return (${prepared});`
      );
      const val = fn(
        (d: number) => Math.sin((d * Math.PI) / 180),
        (d: number) => Math.cos((d * Math.PI) / 180),
        (d: number) => Math.tan((d * Math.PI) / 180),
        (x: number) => (Math.asin(x) * 180) / Math.PI,
        (x: number) => (Math.acos(x) * 180) / Math.PI,
        (x: number) => (Math.atan(x) * 180) / Math.PI
      );
      if (typeof val === 'number' && Number.isFinite(val)) {
        setCalcResult(Number(val.toPrecision(6)).toString());
      } else {
        setCalcResult('Math Error');
      }
    } catch {
      setCalcResult('Syntax Error');
    }
  };

  const sNum = parseFloat(optS);
  const fNum = parseFloat(optF);
  const validOpt = !Number.isNaN(sNum) && !Number.isNaN(fNum) && sNum !== 0 && fNum !== 0;
  const invSPrime = validOpt ? 1 / fNum - 1 / sNum : NaN;
  const sPrimeOut =
    validOpt && Math.abs(invSPrime) > 1e-6 ? (1 / invSPrime).toFixed(2) : validOpt ? '∞' : '—';
  const magOut =
    validOpt && Math.abs(invSPrime) > 1e-6 ? (-(1 / invSPrime) / sNum).toFixed(2) : '—';

  return (
    <div className="no-print fixed right-0 bottom-0 left-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95">
      {calcOpen && (
        <div className="mx-auto max-h-[75vh] max-w-5xl overflow-y-auto border-b border-slate-200 px-4 py-4 dark:border-slate-800">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
              Optics Degree Calculator &amp; 1/s + 1/s′ = 1/f Solver
            </h3>
            <button
              type="button"
              onClick={() => setCalcOpen(false)}
              aria-label="Close calculator"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Scientific Degree Expression Calc */}
            <div className="space-y-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={expr}
                  onChange={(e) => setExpr(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') evaluateExpr();
                  }}
                  placeholder="e.g. asin(1/1.52) or 1.33*sin(48)"
                  className="min-h-[44px] flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-base text-slate-900 focus:border-sky-500 focus:outline-hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 sm:text-xs"
                />
                <button
                  type="button"
                  onClick={evaluateExpr}
                  className="min-h-[44px] rounded-lg bg-sky-600 px-4 text-sm font-semibold text-white hover:bg-sky-700"
                >
                  =
                </button>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {['sin(', 'cos(', 'tan(', 'asin(', 'atan('].map((tok) => (
                    <button
                      key={tok}
                      type="button"
                      onClick={() => setExpr((prev) => prev + tok)}
                      className="min-h-[34px] rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      {tok}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-sm font-bold tabular-nums text-emerald-700 dark:text-emerald-300">
                  = {calcResult}
                </span>
              </div>
            </div>

            {/* Instant Mirror/Lens 1/s + 1/s' = 1/f Helper */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900">
              <p className="mb-2 font-mono text-xs font-semibold text-slate-700 dark:text-slate-300">
                Quick Mirror / Thin-Lens Solver (1/s + 1/s′ = 1/f)
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <label className="flex items-center gap-1 text-xs">
                  <span className="font-mono">s=</span>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={optS}
                    onChange={(e) => setOptS(e.target.value)}
                    className="min-h-[40px] w-16 rounded-md border border-slate-300 bg-white px-2 font-mono text-base dark:border-slate-700 dark:bg-slate-950 sm:text-xs"
                  />
                </label>
                <label className="flex items-center gap-1 text-xs">
                  <span className="font-mono">f=</span>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={optF}
                    onChange={(e) => setOptF(e.target.value)}
                    className="min-h-[40px] w-16 rounded-md border border-slate-300 bg-white px-2 font-mono text-base dark:border-slate-700 dark:bg-slate-950 sm:text-xs"
                  />
                </label>
                <span className="font-mono text-xs font-bold tabular-nums text-sky-700 dark:text-sky-300">
                  s′ = {sPrimeOut} · m = {magOut}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Compact Bottom Bar */}
      <div className="mx-auto flex h-12 max-w-5xl items-center justify-between px-4">
        <span className="hidden font-mono text-xs text-slate-500 dark:text-slate-400 sm:inline">
          PHY 081 Study Helper · Offline Ready
        </span>
        <div className="flex w-full items-center justify-center sm:w-auto sm:justify-end">
          <button
            type="button"
            onClick={() => setCalcOpen((o) => !o)}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs font-semibold transition ${
              calcOpen
                ? 'bg-sky-600 text-white'
                : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            {calcOpen ? <X className="h-3.5 w-3.5" /> : <Calculator className="h-3.5 w-3.5" />}
            Optics Calc (deg)
          </button>
        </div>
      </div>
    </div>
  );
}
