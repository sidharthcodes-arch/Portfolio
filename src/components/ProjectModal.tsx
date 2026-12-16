import { useEffect } from 'react';
import { ArrowUpRight, Check, Github, X } from 'lucide-react';
import { getTechBadgeStyle } from '../data/colorTokens';
import type { ProjectItem } from '../data/portfolio';
import { HarmonizedImage } from './ui/HarmonizedImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      {/* Bottom-sheet on mobile, centered dialog on sm+ */}
      <div
        className="max-h-[90vh] w-full overflow-y-auto rounded-t-2xl bg-[#121216] shadow-[0_32px_80px_-10px_rgba(0,0,0,0.98),inset_0_1px_0_rgba(255,255,255,0.06)] sm:max-w-3xl sm:rounded-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between bg-[#121216]/95 px-5 py-4 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.85)] backdrop-blur-md sm:px-6">
          <div>
            <span className="text-[11px] font-mono tracking-wider text-neutral-400 uppercase">
              {project.category} · {project.year}
            </span>
            <h3 id="project-modal-title" className="font-display text-lg font-bold text-white sm:text-xl">
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="shadow-pill inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1a1a20] text-neutral-300 transition-colors hover:bg-[#23232b] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-6 p-5 sm:p-6">
          <div className={`shadow-surface overflow-hidden rounded-xl ${project.imageBgClass}`}>
            <HarmonizedImage
              src={project.image}
              alt={`${project.title} screenshot`}
              tone={project.imageTone}
              meltHex="#121216"
              subtle
              containerClassName="aspect-[16/9] w-full"
              imgClassName="h-full w-full object-cover object-top"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="shadow-surface rounded-xl bg-[#17171c] p-4">
              <h4 className="text-xs font-mono tracking-wider text-[#f0a35e] uppercase">
                The Challenge
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-neutral-300">{project.challenge}</p>
            </div>
            <div className="shadow-surface rounded-xl bg-[#17171c] p-4">
              <h4 className="text-xs font-mono tracking-wider text-sky-300 uppercase">
                The Solution
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-neutral-300">{project.solution}</p>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono tracking-wider text-neutral-400 uppercase">
              Key Deliverables
            </h4>
            <ul className="mt-3 space-y-2">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5 text-sm text-neutral-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono tracking-wider text-neutral-400 uppercase">
              Technology Stack
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className={`shadow-pill rounded-full px-3 py-1 text-xs font-medium ${getTechBadgeStyle(tech)}`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-4 sm:flex-row">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                onClick={onClose}
                className="shadow-pill hover:shadow-cta-warm inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition-all hover:bg-[#f0a35e]"
              >
                <span>Request Live Demo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="shadow-pill inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#1a1a20] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#24242c]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View on GitHub</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
