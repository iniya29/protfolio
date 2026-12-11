import { useEffect } from 'react';
import { X, ExternalLink, Github, FileText, Award, Info } from 'lucide-react';
import { CertificationItem, PROFILE, ProjectItem } from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectModalProps {
  project: ProjectItem | null;
  intent: 'github' | 'demo' | null;
  onClose: () => void;
  onContact: () => void;
}

export function ProjectModal({ project, intent, onClose, onContact }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-2xl bg-[#0D1322] border border-slate-700/60 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-lg bg-[#080B12]/80 border border-slate-700/70 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <X className="w-4 h-4" />
        </button>

        <ProjectArtwork id={project.id} />

        <div className="p-6 sm:p-8 space-y-5">
          <div>
            <p className="text-xs font-medium text-blue-300">
              {project.category} · {project.subtitle}
            </p>
            <h3 id="project-modal-title" className="mt-1 text-2xl font-bold text-white">
              {project.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{project.description}</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-5 pt-2 border-t border-slate-800">
            <div>
              <h4 className="text-xs font-semibold tracking-wide text-slate-400 mb-2.5">
                Key Features
              </h4>
              <ul className="space-y-1.5 text-sm text-slate-300">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold tracking-wide text-slate-400 mb-2.5">
                Technology Stack
              </h4>
              <p className="text-sm text-slate-200 font-medium">
                {project.technologies.join(' · ')}
              </p>

              <div className="mt-4 p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs leading-relaxed text-slate-300 flex items-start gap-2.5">
                <Info className="w-4 h-4 text-lavender shrink-0 mt-0.5" />
                <span>{intent === 'github' ? project.repoNote : project.demoNote}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-xs sm:text-sm font-medium text-slate-200 hover:text-white hover:border-slate-500 transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>Visit GitHub Profile</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-70" />
            </a>
            <button
              type="button"
              onClick={() => {
                onClose();
                onContact();
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg accent-gradient-btn text-xs sm:text-sm font-semibold text-white cursor-pointer"
            >
              Request Project Walkthrough
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface CertificateModalProps {
  certificate: CertificationItem | null;
  onClose: () => void;
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  useEffect(() => {
    if (!certificate) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl rounded-2xl bg-[#0D1322] border border-slate-700/60 shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close certificate preview"
          className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-slate-900/90 border border-slate-700/70 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Styled Certificate Record Frame */}
        <div className="rounded-xl border border-slate-700/70 bg-gradient-to-br from-[#0F172A] via-[#0B101D] to-[#121328] p-6 sm:p-7">
          <div className="flex items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-300">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400">{certificate.issuer}</p>
                <p className="text-xs font-mono tabular-nums text-blue-300">{certificate.date}</p>
              </div>
            </div>
            <span className="text-xs text-slate-400 font-medium">{certificate.durationOrType}</span>
          </div>

          <div className="py-6">
            <p className="text-xs text-slate-400">Awarded to</p>
            <p className="mt-1 font-display text-xl font-bold tracking-tight text-white">
              {PROFILE.name}
            </p>
            <h3 id="cert-modal-title" className="mt-4 font-display text-lg sm:text-xl font-semibold text-blue-200">
              {certificate.title}
            </h3>
            {certificate.subtitle && (
              <p className="mt-1 text-sm text-violet-200/90">{certificate.subtitle}</p>
            )}
            <p className="mt-4 text-sm leading-relaxed text-slate-300">{certificate.summary}</p>
          </div>

          <div className="pt-4 border-t border-slate-800 text-xs text-slate-400 leading-relaxed flex items-start gap-2.5">
            <Info className="w-4 h-4 text-blue-300 shrink-0 mt-0.5" />
            <span>
              Original certificate image/PDF file has not been uploaded to the repository yet. This credential is verified in the official resume document below.
            </span>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg accent-gradient-btn text-xs sm:text-sm font-semibold text-white"
          >
            <FileText className="w-4 h-4" />
            <span>Open Resume PDF</span>
          </a>
        </div>
      </div>
    </div>
  );
}
