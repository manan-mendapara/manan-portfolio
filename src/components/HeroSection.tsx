import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Download, FileText } from 'lucide-react';
import { PROFILE, RESUME_PDF_PATH, STACK_LAYERS } from '../data/resumeData';

interface HeroSectionProps {
  onOpenResume: () => void;
}

const LAYER_ACCENTS: Record<
  string,
  { activeBox: string; activeTitle: string; idleHover: string; detailAccent: string }
> = {
  frontend: {
    activeBox: 'border-[#2563EB] bg-[#EFF6FF]',
    activeTitle: 'text-[#1D4ED8]',
    idleHover: 'hover:border-blue-300 hover:bg-blue-50/40',
    detailAccent: 'text-[#1D4ED8]',
  },
  backend: {
    activeBox: 'border-[#0D9488] bg-[#F0FDFA]',
    activeTitle: 'text-[#0F766E]',
    idleHover: 'hover:border-teal-300 hover:bg-teal-50/40',
    detailAccent: 'text-[#0F766E]',
  },
  data: {
    activeBox: 'border-[#D97706] bg-[#FFFBEB]',
    activeTitle: 'text-[#B45309]',
    idleHover: 'hover:border-amber-300 hover:bg-amber-50/40',
    detailAccent: 'text-[#B45309]',
  },
  fundamentals: {
    activeBox: 'border-[#E11D48] bg-[#FFF1F2]',
    activeTitle: 'text-[#BE123C]',
    idleHover: 'hover:border-rose-300 hover:bg-rose-50/40',
    detailAccent: 'text-[#BE123C]',
  },
};

const METRIC_STYLES = [
  { card: 'bg-white border-blue-200/80', value: 'text-[#1D4ED8]' },
  { card: 'bg-white border-teal-200/80', value: 'text-[#0F766E]' },
  { card: 'bg-white border-amber-200/80', value: 'text-[#B45309]' },
  { card: 'bg-white border-rose-200/80', value: 'text-[#BE123C]' },
];

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const [selectedLayerId, setSelectedLayerId] = useState<string>(STACK_LAYERS[0].id);

  const activeLayer =
    STACK_LAYERS.find((layer) => layer.id === selectedLayerId) ?? STACK_LAYERS[0];
  const activeAccent = LAYER_ACCENTS[activeLayer.id] ?? LAYER_ACCENTS.frontend;

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="border-b border-indigo-100 bg-gradient-to-br from-[#EEF2FF] via-[#FFFBF5] to-[#ECFEFF]"
    >
      <div className="mx-auto max-w-[1200px] px-6 pt-10 pb-12 sm:pt-12 sm:pb-14 lg:px-8 lg:pt-14 lg:pb-14">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold text-[#1D4ED8]">
                <span>{PROFILE.role}</span>
                <span aria-hidden="true" className="text-teal-600">
                  ·
                </span>
                <span className="whitespace-nowrap text-[#0F766E]">{PROFILE.location}</span>
              </p>

              <h1
                id="hero-heading"
                className="mt-3.5 max-w-2xl font-display text-[clamp(2.3rem,4vw,3.55rem)] font-bold leading-[1.08] tracking-[-0.03em] text-slate-950 text-balance"
              >
                Building practical{' '}
                <span className="bg-gradient-to-r from-[#1D4ED8] via-[#0F766E] to-[#EA580C] bg-clip-text text-transparent">
                  full-stack web applications.
                </span>
              </h1>

              <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-slate-700 sm:text-[17px]">
                {PROFILE.bioPrimary}
              </p>
              <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-slate-600">
                {PROFILE.bioSecondary}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-xs transition-opacity duration-150 hover:opacity-92"
                >
                  <span>Explore Projects</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={RESUME_PDF_PATH}
                  download="Manan_Mendapara_CV.pdf"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-amber-300 bg-[#FFFBEB] px-4 py-2.5 text-sm font-semibold text-[#92400E] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-amber-400 hover:bg-amber-100/70"
                >
                  <Download className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
                  <span>Download CV</span>
                </a>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-transparent px-3 py-2.5 text-sm font-semibold text-[#1D4ED8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#0F766E] cursor-pointer"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Preview Resume</span>
                </button>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-indigo-200/70 pt-5 text-sm text-slate-700">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-slate-900 whitespace-nowrap transition-colors duration-150 hover:text-[#1D4ED8]"
              >
                <span>GitHub / {PROFILE.githubHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-slate-900 whitespace-nowrap transition-colors duration-150 hover:text-[#0F766E]"
              >
                <span>LinkedIn / {PROFILE.linkedinHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="font-semibold text-slate-900 transition-colors duration-150 hover:text-[#EA580C]"
              >
                {PROFILE.email}
              </a>
            </div>
          </div>

          <aside
            aria-label="Full-stack engineering architecture overview"
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-indigo-200/80 bg-white/95 shadow-xs lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="h-1.5 w-full bg-gradient-to-r from-[#2563EB] via-[#0D9488] via-60% to-[#E11D48]"
            />

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-slate-100 pb-3.5">
                  <h2 className="font-display text-lg font-bold tracking-tight text-slate-950">
                    Engineering Stack Map
                  </h2>
                  <span className="font-mono text-xs font-medium text-[#0F766E] whitespace-nowrap">
                    MERN · SQL · Python
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Engineering stack layers"
                  className="mt-3.5 space-y-2"
                >
                  {STACK_LAYERS.map((layer) => {
                    const isSelected = layer.id === activeLayer.id;
                    const accent = LAYER_ACCENTS[layer.id] ?? LAYER_ACCENTS.frontend;
                    return (
                      <button
                        key={layer.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-controls="stack-layer-detail-panel"
                        id={`stack-tab-${layer.id}`}
                        onClick={() => setSelectedLayerId(layer.id)}
                        className={`w-full rounded-xl border px-4 py-2.5 text-left cursor-pointer ${
                          isSelected
                            ? accent.activeBox
                            : `border-slate-200/80 bg-white ${accent.idleHover}`
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span
                            className={`text-sm font-semibold whitespace-nowrap ${
                              isSelected ? accent.activeTitle : 'text-slate-900'
                            }`}
                          >
                            {layer.layer}
                          </span>
                          <span className="font-mono text-[11px] text-slate-500 whitespace-nowrap shrink-0">
                            {layer.appliedIn.length}{' '}
                            {layer.appliedIn.length === 1 ? 'area' : 'projects'}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-600">{layer.tools}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                id="stack-layer-detail-panel"
                role="tabpanel"
                aria-labelledby={`stack-tab-${activeLayer.id}`}
                className="mt-4 border-t border-slate-100 pt-3.5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className={`text-xs font-semibold ${activeAccent.detailAccent}`}>
                    {activeLayer.focus}
                  </p>
                  <p className="font-mono text-[11px] text-slate-500">
                    {activeLayer.appliedIn.join(' · ')}
                  </p>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  {activeLayer.details}
                </p>
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {PROFILE.metrics.map((metric, idx) => {
            const style = METRIC_STYLES[idx % METRIC_STYLES.length];
            return (
              <div
                key={metric.label}
                className={`min-w-0 rounded-xl border p-4 shadow-2xs ${style.card}`}
              >
                <p
                  className={`font-display text-2xl font-bold tracking-tight tabular-nums sm:text-[26px] ${style.value}`}
                >
                  {metric.value}
                </p>
                <p className="mt-1 text-xs leading-snug text-slate-600 sm:text-sm">
                  {metric.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
