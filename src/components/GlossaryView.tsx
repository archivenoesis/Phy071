import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { GLOSSARY } from '../data/glossary';
import { LESSONS } from '../data/lessons';
import { ModuleId } from '../types/optics';

export function GlossaryView() {
  const [query, setQuery] = useState('');
  const [moduleFilter, setModuleFilter] = useState<'all' | ModuleId>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY.filter((entry) => {
      if (moduleFilter !== 'all' && entry.moduleId !== moduleFilter) return false;
      if (!q) return true;
      return (
        entry.term.toLowerCase().includes(q) ||
        entry.definition.toLowerCase().includes(q) ||
        (entry.symbol?.toLowerCase().includes(q) ?? false)
      );
    }).sort((a, b) => a.term.localeCompare(b.term));
  }, [moduleFilter, query]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">
              Optics Glossary &amp; Constants ({filtered.length})
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Search terms, optical symbols, sign rules, and physical constants across all Light &amp; Geometric Optics topics.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search terms or symbols..."
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white pr-3 pl-9 text-base text-slate-900 focus:border-sky-500 focus:outline-hidden dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 sm:w-64 sm:text-sm"
              />
            </div>

            <select
              value={moduleFilter}
              onChange={(e) => setModuleFilter(e.target.value as 'all' | ModuleId)}
              aria-label="Filter glossary by topic"
              className="min-h-[44px] w-full max-w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-base text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 sm:w-auto sm:text-sm"
            >
              <option value="all">All Topics</option>
              {LESSONS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.title} ({m.code})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filtered.map((entry) => {
          const modLabel = LESSONS.find((m) => m.id === entry.moduleId)?.title ?? entry.moduleId;
          return (
            <div
              key={entry.id}
              className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">{entry.term}</h3>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">{modLabel}</span>
              </div>
              {(entry.symbol || entry.unitOrValue) && (
                <p className="mt-1.5 font-mono text-xs font-semibold text-sky-700 dark:text-sky-400">
                  {entry.symbol}
                  {entry.symbol && entry.unitOrValue ? ' · ' : ''}
                  {entry.unitOrValue}
                </p>
              )}
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{entry.definition}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
