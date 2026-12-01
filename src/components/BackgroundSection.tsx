import { ACHIEVEMENTS, EDUCATION, WORKSHOPS } from '../data/resumeData';

const WORKSHOP_ACCENTS = [
  { typeColor: 'text-[#BE123C]', bulletColor: 'bg-[#E11D48]' },
  { typeColor: 'text-[#4338CA]', bulletColor: 'bg-[#4F46E5]' },
];

const ACHIEVEMENT_THEMES = [
  {
    border: 'border-orange-200/90',
    topBar: 'bg-gradient-to-r from-[#F97316] to-[#F59E0B]',
    kicker: 'text-[#C2410C]',
  },
  {
    border: 'border-teal-200/90',
    topBar: 'bg-gradient-to-r from-[#0D9488] to-[#10B981]',
    kicker: 'text-[#0F766E]',
  },
  {
    border: 'border-indigo-200/90',
    topBar: 'bg-gradient-to-r from-[#4F46E5] to-[#2563EB]',
    kicker: 'text-[#4338CA]',
  },
];

export function BackgroundSection() {
  return (
    <div className="bg-white">
      <section
        id="education"
        aria-labelledby="education-heading"
        className="border-b border-slate-200/80 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#C2410C]">Academic Background</p>
              <h2
                id="education-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl text-balance"
              >
                Education &amp; Workshops
              </h2>
              <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-slate-600 sm:text-base">
                Combining formal Computer Science &amp; Information Technology coursework with
                hands-on cybersecurity workshops and timed inter-college hackathon collaboration.
              </p>
            </div>

            <div className="space-y-8 lg:col-span-7">
              <article className="overflow-hidden rounded-2xl border border-amber-200 bg-gradient-to-br from-[#FFFBEB] via-[#FFFDF7] to-[#FEF3C7]/60 shadow-2xs">
                <div
                  aria-hidden="true"
                  className="h-1.5 w-full bg-gradient-to-r from-[#EA580C] to-[#F59E0B]"
                />
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-mono text-xs font-medium text-amber-900/80 tabular-nums">
                      {EDUCATION.period} · {EDUCATION.location}
                    </p>
                    <p className="font-mono text-sm font-bold text-[#B45309] tabular-nums">
                      CGPA {EDUCATION.cgpa}
                    </p>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-950">
                    {EDUCATION.institution}
                  </h3>
                  <p className="mt-1 text-base font-semibold text-slate-800">{EDUCATION.degree}</p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">{EDUCATION.focus}</p>
                </div>
              </article>

              <div>
                <h3 className="font-display text-xl font-bold tracking-tight text-slate-950">
                  Certifications &amp; Workshops
                </h3>

                <div className="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-2xs">
                  {WORKSHOPS.map((workshop, index) => {
                    const accent = WORKSHOP_ACCENTS[index % WORKSHOP_ACCENTS.length];
                    return (
                      <article key={workshop.id} className="p-6">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-display text-lg font-bold tracking-tight text-slate-950">
                            {workshop.title}
                          </h4>
                          <span className={`text-xs font-semibold ${accent.typeColor}`}>
                            {workshop.type}
                          </span>
                        </div>

                        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600">
                          {workshop.points.map((point) => (
                            <li key={point} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${accent.bulletColor}`}
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="achievements"
        aria-labelledby="achievements-heading"
        className="border-b border-rose-100 bg-gradient-to-r from-[#FFF1F2] via-[#FAF5FF] to-[#EFF6FF] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#BE123C]">Leadership &amp; Community</p>
            <h2
              id="achievements-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl text-balance"
            >
              Achievements Beyond Code
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ACHIEVEMENTS.map((achievement, index) => {
              const theme = ACHIEVEMENT_THEMES[index % ACHIEVEMENT_THEMES.length];
              return (
                <article
                  key={achievement.id}
                  className={`flex flex-col overflow-hidden rounded-2xl border bg-white shadow-2xs ${theme.border}`}
                >
                  <div aria-hidden="true" className={`h-1.5 w-full ${theme.topBar}`} />
                  <div className="p-6 sm:p-7">
                    <p className={`font-mono text-xs font-semibold tabular-nums ${theme.kicker}`}>
                      0{index + 1} · {achievement.domain}
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-950">
                      {achievement.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {achievement.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
