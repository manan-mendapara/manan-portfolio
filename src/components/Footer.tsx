import { PROFILE, RESUME_PDF_PATH } from '../data/resumeData';

export function Footer() {
  return (
    <footer className="bg-[#0F172A] text-slate-200">
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#2563EB] via-[#0D9488] via-55% to-[#EA580C]"
      />
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div>
          <p className="font-display text-base font-bold tracking-tight text-white">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            © 2026 {PROFILE.name} · {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-300">
          <a href="#projects" className="transition-colors duration-150 hover:text-white">
            Projects
          </a>
          <a href="#skills" className="transition-colors duration-150 hover:text-white">
            Skills
          </a>
          <a href="#education" className="transition-colors duration-150 hover:text-white">
            Education
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-[#93C5FD]"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-[#5EEAD4]"
          >
            LinkedIn
          </a>
          <a
            href={RESUME_PDF_PATH}
            download="Manan_Mendapara_CV.pdf"
            className="font-semibold text-[#FDE68A] transition-colors duration-150 hover:text-white"
          >
            Download CV
          </a>
        </div>
      </div>
    </footer>
  );
}
