import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { getCategoryBadgeStyle, getTechBadgeStyle } from '../data/colorTokens';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolio';
import { HarmonizedImage } from './ui/HarmonizedImage';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'Laravel', 'MERN', 'Full-Stack'];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="bg-[#0a0a0a] py-14 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[1.5px] w-8 bg-[#d9823b]" aria-hidden="true" />
              <span className="text-xs font-mono tracking-widest text-[#f0a35e] uppercase">
                Selected Work
              </span>
            </div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Projects
            </h2>
          </div>

          {/* Mobile-first horizontally scrollable filter bar */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex gap-2 overflow-x-auto pb-1 sm:flex-wrap"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[40px] shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 ${
                    isSelected
                      ? 'shadow-cta-warm bg-[#d9823b] text-white'
                      : 'shadow-pill bg-[#131317] text-neutral-400 hover:bg-[#1a1a20] hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="shadow-surface hover:shadow-surface-hover group flex flex-col overflow-hidden rounded-2xl bg-[#121216] transition-all duration-200 hover:-translate-y-0.5"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="flex h-full flex-col text-left"
              >
                <div className={`relative aspect-[16/9] w-full overflow-hidden ${project.imageBgClass}`}>
                  <HarmonizedImage
                    src={project.image}
                    alt={`${project.title} — ${project.subtitle}`}
                    tone={project.imageTone}
                    meltHex="#121216"
                    interactive
                    containerClassName="h-full w-full"
                    imgClassName="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span
                      className={`shadow-pill rounded-full px-3 py-1 text-[11px] font-medium backdrop-blur-md ${getCategoryBadgeStyle(project.category)} bg-black/75`}
                    >
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="rounded-full bg-[#d9823b] px-3 py-1 text-[11px] font-semibold text-white">
                        Featured
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-sm text-neutral-400">{project.subtitle}</p>
                      </div>
                      <span className="text-xs font-mono text-neutral-500">{project.year}</span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-neutral-300">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 pt-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className={`rounded-md px-2.5 py-1 text-[11px] font-medium shadow-[0_2px_8px_rgba(0,0,0,0.65)] ${getTechBadgeStyle(tech)}`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-neutral-200 transition-colors group-hover:text-[#f0a35e]">
                      <span>Case Study</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
