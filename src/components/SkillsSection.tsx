import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { SKILLS, type SkillCategory } from '../data/resumeData';
import { filterSkills, type SkillFilter } from '../utils/portfolio';

const CATEGORY_TABS: { id: SkillFilter; label: string }[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'languages', label: 'Languages' },
  { id: 'frameworks', label: 'Frameworks & Libraries' },
  { id: 'databases', label: 'Databases' },
];

const CATEGORY_THEME: Record<
  SkillCategory,
  { border: string; topBar: string; labelText: string }
> = {
  languages: {
    border: 'border-amber-200/80',
    topBar: 'bg-gradient-to-r from-[#F59E0B] to-[#EA580C]',
    labelText: 'text-[#B45309]',
  },
  frameworks: {
    border: 'border-blue-200/80',
    topBar: 'bg-gradient-to-r from-[#2563EB] to-[#6366F1]',
    labelText: 'text-[#1D4ED8]',
  },
  databases: {
    border: 'border-teal-200/80',
    topBar: 'bg-gradient-to-r from-[#0D9488] to-[#0284C7]',
    labelText: 'text-[#0F766E]',
  },
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillFilter>('all');
  const [query, setQuery] = useState('');

  const filteredSkills = filterSkills(SKILLS, selectedCategory, query);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-y border-teal-100 bg-gradient-to-br from-[#F0FDF9] via-[#F5F7FF] to-[#FFF7ED] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b border-indigo-200/60 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#0F766E]">Technical Capabilities</p>
            <h2
              id="skills-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl text-balance"
            >
              Skills &amp; Core Technologies
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <label htmlFor="skill-search-input" className="sr-only">
                Filter skills by name or project
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#0D9488]"
                aria-hidden="true"
              />
              <input
                id="skill-search-input"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search skill or project..."
                className="h-10 w-full rounded-lg border border-indigo-200 bg-white pr-9 pl-9 text-sm text-slate-900 placeholder:text-slate-400 sm:w-60"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear skill search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter skills by category"
            className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-lg bg-white/90 p-1 ring-1 ring-indigo-200/70"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer sm:text-sm ${
                    active
                      ? 'bg-[#0D9488] text-white shadow-xs'
                      : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <p
            className="font-mono text-xs font-medium text-slate-600 tabular-nums"
            data-testid="skills-count"
          >
            Showing {filteredSkills.length} of {SKILLS.length} skills
          </p>
        </div>

        {filteredSkills.length > 0 ? (
          <div
            className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            data-testid="skills-grid"
          >
            {filteredSkills.map((skill) => {
              const theme = CATEGORY_THEME[skill.category];
              return (
                <article
                  key={skill.id}
                  className={`flex flex-col justify-between overflow-hidden rounded-xl border bg-white shadow-2xs ${theme.border}`}
                >
                  <div aria-hidden="true" className={`h-1 w-full ${theme.topBar}`} />
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className={`text-xs font-semibold ${theme.labelText}`}>
                        {skill.categoryLabel}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-slate-950">
                        {skill.name}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        {skill.summary}
                      </p>
                    </div>

                    <p className="mt-5 border-t border-slate-100 pt-3 text-xs text-slate-500">
                      Applied in:{' '}
                      <span className="font-semibold text-slate-800">
                        {skill.usedIn.join(' · ')}
                      </span>
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 rounded-xl border border-indigo-200 bg-white p-8 text-center">
            <p className="text-sm font-medium text-slate-800">
              No skills match &ldquo;{query}&rdquo; in this category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setQuery('');
              }}
              className="mt-4 inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1D4ED8] cursor-pointer"
            >
              Reset skill filters
            </button>
          </div>
        )}

        <div className="mt-10 rounded-2xl bg-gradient-to-r from-[#1E1B4B] via-[#1E3A8A] to-[#0F766E] p-6 text-white shadow-sm sm:p-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center">
            <div className="md:col-span-4">
              <p className="text-xs font-semibold text-[#FDE68A]">Ongoing Engineering Focus</p>
              <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-white">
                Data Structures &amp; Algorithms
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-slate-100 md:col-span-8">
              Actively strengthening algorithmic problem-solving alongside full-stack development to
              write cleaner, more scalable code across JavaScript and Python applications.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
