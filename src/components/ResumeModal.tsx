import { useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import {
  ACHIEVEMENTS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  RESUME_PDF_PATH,
  SKILLS,
  WORKSHOPS,
} from '../data/resumeData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const languages = SKILLS.filter((s) => s.category === 'languages').map((s) => s.name);
  const frameworks = SKILLS.filter((s) => s.category === 'frameworks').map((s) => s.name);
  const databases = SKILLS.filter((s) => s.category === 'databases').map((s) => s.name);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-indigo-200 bg-white shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div
          aria-hidden="true"
          className="h-1.5 w-full shrink-0 bg-gradient-to-r from-[#2563EB] via-[#0D9488] to-[#EA580C]"
        />
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 px-6 py-4 sm:flex-nowrap">
          <div className="min-w-0">
            <h2
              id="resume-modal-title"
              className="font-display text-lg font-bold tracking-tight text-slate-950 truncate"
            >
              {PROFILE.name} — Curriculum Vitae
            </h2>
            <p className="text-xs text-slate-500 truncate">
              {EDUCATION.institution} · B.Sc. CS &amp; IT · CGPA {EDUCATION.cgpa}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            <a
              href={RESUME_PDF_PATH}
              download="Manan_Mendapara_CV.pdf"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#1D4ED8] sm:text-sm"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download PDF</span>
            </a>

            <a
              href={RESUME_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 whitespace-nowrap transition-colors duration-150 hover:bg-slate-50 sm:text-sm"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Open PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors duration-150 hover:bg-slate-50 hover:text-slate-950 cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-[#F8F9FA] p-5 sm:p-7" data-testid="resume-sheet">
          <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-700 sm:p-8">
            <div className="border-b border-slate-200 pb-5 text-center">
              <h3 className="font-display text-2xl font-bold tracking-tight text-slate-950">
                {PROFILE.name}
              </h3>
              <p className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-slate-600">
                <span className="font-mono tabular-nums">{PROFILE.phone}</span>
                <span aria-hidden="true">·</span>
                <span>{PROFILE.email}</span>
                <span aria-hidden="true">·</span>
                <span>GitHub: {PROFILE.githubHandle}</span>
                <span aria-hidden="true">·</span>
                <span>LinkedIn: {PROFILE.linkedinHandle}</span>
              </p>
            </div>

            <div className="mt-5 space-y-6">
              <section>
                <h4 className="border-b border-slate-200 pb-1.5 font-display text-sm font-bold text-slate-950">
                  Profile
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  <li>• {PROFILE.bioPrimary}</li>
                  <li>• {PROFILE.bioSecondary}</li>
                </ul>
              </section>

              <section>
                <h4 className="border-b border-slate-200 pb-1.5 font-display text-sm font-bold text-slate-950">
                  Education
                </h4>
                <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="font-semibold text-slate-950">{EDUCATION.institution}</p>
                    <p className="text-xs italic text-slate-600 sm:text-sm">
                      {EDUCATION.degree} (CGPA: {EDUCATION.cgpa})
                    </p>
                  </div>
                  <div className="text-right text-xs text-slate-500">
                    <p className="font-mono tabular-nums">{EDUCATION.period}</p>
                    <p>{EDUCATION.location}</p>
                  </div>
                </div>
              </section>

              <section>
                <h4 className="border-b border-slate-200 pb-1.5 font-display text-sm font-bold text-slate-950">
                  Projects
                </h4>
                <div className="mt-3 space-y-4">
                  {PROJECTS.map((project) => (
                    <div key={project.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-semibold text-slate-950">
                          {project.title}{' '}
                          <span className="font-normal text-slate-500">| MERN Stack</span>
                        </p>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-medium text-[#2563EB] hover:underline"
                        >
                          GitHub
                        </a>
                      </div>
                      <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-slate-700 sm:text-sm">
                        {project.highlights.map((item) => (
                          <li key={item}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h4 className="border-b border-slate-200 pb-1.5 font-display text-sm font-bold text-slate-950">
                  Certifications &amp; Workshops
                </h4>
                <div className="mt-3 space-y-3">
                  {WORKSHOPS.map((workshop) => (
                    <div key={workshop.id}>
                      <p className="font-semibold text-slate-950">{workshop.title}</p>
                      <ul className="mt-1 space-y-1 text-xs leading-relaxed text-slate-700 sm:text-sm">
                        {workshop.points.map((point) => (
                          <li key={point}>• {point}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h4 className="border-b border-slate-200 pb-1.5 font-display text-sm font-bold text-slate-950">
                  Skills
                </h4>
                <div className="mt-2.5 space-y-1 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  <p>
                    <strong className="text-slate-950">Programming Languages:</strong>{' '}
                    {languages.join(', ')}
                  </p>
                  <p>
                    <strong className="text-slate-950">Frameworks &amp; Libraries:</strong>{' '}
                    {frameworks.join(', ')}
                  </p>
                  <p>
                    <strong className="text-slate-950">Databases:</strong> {databases.join(', ')}
                  </p>
                </div>
              </section>

              <section>
                <h4 className="border-b border-slate-200 pb-1.5 font-display text-sm font-bold text-slate-950">
                  Achievements
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  {ACHIEVEMENTS.map((item) => (
                    <li key={item.id}>
                      • <strong className="text-slate-950">{item.title}:</strong> {item.description}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
