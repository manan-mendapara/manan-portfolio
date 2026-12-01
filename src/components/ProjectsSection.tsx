import { useEffect, useState } from 'react';
import { ArrowUpRight, Layers, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/resumeData';
import { filterProjects, type ProjectFilter } from '../utils/portfolio';
import { ProjectPreviewVisual } from './ProjectPreviewVisual';

const FILTER_OPTIONS: { value: ProjectFilter; label: string }[] = [
  { value: 'all', label: 'All Projects' },
  { value: 'rest-api', label: 'Automotive & REST' },
  { value: 'realtime', label: 'Real-Time Messaging' },
];

type ModalTab = 'overview' | 'backend' | 'frontend';

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalTab, setModalTab] = useState<ModalTab>('overview');

  const visibleProjects = filterProjects(PROJECTS, activeFilter);

  useEffect(() => {
    if (!selectedProject) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const openProjectModal = (project: ProjectItem) => {
    setSelectedProject(project);
    setModalTab('overview');
  };

  return (
    <section id="projects" aria-labelledby="projects-heading" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#1D4ED8]">Selected Engineering Work</p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl text-balance"
            >
              Full-Stack MERN Projects
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter projects by domain"
            className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-lg bg-indigo-50/90 p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = activeFilter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveFilter(option.value)}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer sm:text-sm ${
                    active
                      ? 'bg-[#2563EB] text-white shadow-xs'
                      : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 space-y-10" data-testid="projects-list">
          {visibleProjects.map((project) => {
            const isRealtime = project.category === 'realtime';
            const cardBorder = isRealtime ? 'border-teal-200/80' : 'border-blue-200/80';
            const topStripe = isRealtime
              ? 'bg-gradient-to-r from-[#0D9488] to-[#0284C7]'
              : 'bg-gradient-to-r from-[#2563EB] to-[#6366F1]';
            const kickerColor = isRealtime ? 'text-[#0F766E]' : 'text-[#1D4ED8]';
            const bulletColor = isRealtime ? 'bg-[#0D9488]' : 'bg-[#2563EB]';
            const ctaButton = isRealtime
              ? 'bg-[#0D9488] hover:bg-[#0F766E]'
              : 'bg-[#2563EB] hover:bg-[#1D4ED8]';

            return (
              <article
                key={project.id}
                className={`overflow-hidden rounded-2xl border bg-white shadow-2xs ${cardBorder}`}
              >
                <div aria-hidden="true" className={`h-1.5 w-full ${topStripe}`} />

                <div className="grid grid-cols-1 items-stretch gap-8 p-6 sm:p-8 lg:grid-cols-12">
                  <div className="flex flex-col justify-between lg:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-slate-500">
                        <span className={kickerColor}>{project.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-slate-600">{project.stackLabel}</span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-[28px]">
                        <span className={kickerColor}>{project.indexLabel}.</span> {project.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-slate-600">{project.subtitle}</p>

                      <p className="mt-4 max-w-[64ch] text-sm leading-relaxed text-slate-700 sm:text-base">
                        {project.summary}
                      </p>

                      <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-700">
                        {project.highlights.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${bulletColor}`}
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
                      <button
                        type="button"
                        onClick={() => openProjectModal(project)}
                        className={`inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${ctaButton}`}
                      >
                        <Layers className="h-4 w-4" aria-hidden="true" />
                        <span>Inspect {project.title} Architecture</span>
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <ProjectPreviewVisual type={project.previewType} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-indigo-200 bg-white shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div
              aria-hidden="true"
              className={`h-1.5 w-full ${
                selectedProject.category === 'realtime'
                  ? 'bg-gradient-to-r from-[#0D9488] to-[#0284C7]'
                  : 'bg-gradient-to-r from-[#2563EB] to-[#6366F1]'
              }`}
            />

            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
                <div>
                  <p className="text-xs font-semibold text-[#1D4ED8]">
                    {selectedProject.categoryLabel} · {selectedProject.technologies.join(' / ')}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-950"
                  >
                    {selectedProject.indexLabel}. {selectedProject.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{selectedProject.subtitle}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project architecture modal"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors duration-150 hover:bg-slate-50 hover:text-slate-950 cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div
                role="tablist"
                aria-label="Project architecture views"
                className="mt-5 inline-flex flex-wrap items-center gap-1 rounded-lg bg-indigo-50/90 p-1"
              >
                {(
                  [
                    { id: 'overview', label: 'Overview' },
                    { id: 'backend', label: 'Backend & Security' },
                    { id: 'frontend', label: 'Frontend & Data' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={modalTab === tab.id}
                    onClick={() => setModalTab(tab.id)}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer sm:text-sm ${
                      modalTab === tab.id
                        ? 'bg-[#2563EB] text-white shadow-xs'
                        : 'text-slate-700 hover:text-slate-950'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="mt-6 space-y-4">
                {modalTab === 'overview' && (
                  <>
                    <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                      {selectedProject.summary}
                    </p>
                    <div className="border-t border-slate-100 pt-4">
                      <h4 className="text-sm font-semibold text-slate-900">Key Engineering Highlights</h4>
                      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600">
                        {selectedProject.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                )}

                {modalTab === 'backend' && (
                  <div className="space-y-5">
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900">API &amp; Server Architecture</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {selectedProject.architecture.backend}
                      </p>
                    </div>
                    <div className="border-t border-slate-100 pt-4">
                      <h4 className="text-sm font-semibold text-slate-900">Authentication &amp; Validation</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {selectedProject.architecture.securityAndValidation}
                      </p>
                    </div>
                  </div>
                )}

                {modalTab === 'frontend' && (
                  <div className="space-y-5">
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900">Responsive Client Experience</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {selectedProject.architecture.frontend}
                      </p>
                    </div>
                    <div className="border-t border-slate-100 pt-4">
                      <h4 className="text-sm font-semibold text-slate-900">Database &amp; Scalability</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {selectedProject.architecture.database}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
                <span className="font-mono text-xs text-slate-600">
                  Stack: {selectedProject.technologies.join(' · ')}
                </span>

                <div className="flex items-center gap-3">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#1D4ED8]"
                  >
                    <span>View on GitHub</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex min-h-[40px] items-center rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 whitespace-nowrap transition-colors duration-150 hover:bg-slate-50 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
