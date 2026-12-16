import { ArrowRight, Github, Mail, MapPin } from 'lucide-react';
import { CORE_TECH_STACK, PROFILE, PROJECTS, type ProjectItem } from '../data/portfolio';
import { TechIcon } from './icons/TechIcons';
import { HarmonizedImage } from './ui/HarmonizedImage';

interface BentoOverviewProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function BentoOverview({ onSelectProject }: BentoOverviewProps) {
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 2);

  return (
    <section
      id="overview"
      aria-label="Portfolio Quick Overview"
      className="bg-[#0b0b0d] py-6 lg:py-8"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-4 px-4 sm:px-6 lg:grid-cols-12 lg:gap-5 lg:px-10">
        {/* 01. About Me */}
        <div className="shadow-surface flex flex-col justify-between rounded-2xl bg-[#111114] px-5 py-7 sm:px-6 lg:col-span-4 lg:px-7 lg:py-8">
          <div>
            <div className="mb-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-semibold text-[#d9823b]">01.</span>
                <h2 className="font-display text-sm font-semibold tracking-tight text-white">
                  About Me
                </h2>
              </div>
              <HarmonizedImage
                src={PROFILE.avatar}
                alt={`${PROFILE.brandName} portrait`}
                tone="portrait"
                meltHex="#111114"
                containerClassName="shadow-pill h-9 w-9 shrink-0 rounded-full"
                imgClassName="h-full w-full object-cover object-top"
              />
            </div>

            <p className="text-sm leading-relaxed text-neutral-300">{PROFILE.aboutShort}</p>
          </div>

          <div className="mt-6">
            <div
              className="mb-4 h-[1.5px] w-8 bg-gradient-to-r from-[#d9823b] to-transparent"
              aria-hidden="true"
            />
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-neutral-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-rose-400" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </span>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-[32px] items-center gap-1.5 transition-colors hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                <span className="break-all">{PROFILE.email}</span>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[32px] items-center gap-1.5 transition-colors hover:text-white"
              >
                <Github className="h-3.5 w-3.5 text-neutral-100" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        {/* 02. My Tech Stack */}
        <div
          id="tech-stack"
          className="shadow-surface rounded-2xl bg-[#111114] px-5 py-7 sm:px-6 lg:col-span-3 lg:px-6 lg:py-8 xl:col-span-4 xl:px-7"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="text-xs font-mono font-semibold text-[#d9823b]">02.</span>
            <h2 className="font-display text-sm font-semibold tracking-tight text-white">
              My Tech Stack
            </h2>
          </div>

          <div className="grid grid-cols-4 gap-x-3 gap-y-6 sm:gap-x-5">
            {CORE_TECH_STACK.map((tech) => (
              <div
                key={tech.id}
                className="group flex flex-col items-center text-center"
                title={tech.detail}
              >
                <div className="shadow-pill flex h-12 w-12 items-center justify-center rounded-xl bg-[#16161b] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-105">
                  <TechIcon id={tech.id} className="h-7 w-7" />
                </div>
                <span className="mt-2 text-[11px] font-medium text-neutral-300 transition-colors group-hover:text-white sm:text-xs">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 03. Featured Projects */}
        <div className="shadow-surface rounded-2xl bg-[#111114] px-5 py-7 sm:px-6 lg:col-span-5 lg:px-6 lg:py-8 xl:col-span-4 xl:px-7">
          <div className="mb-5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-semibold text-[#d9823b]">03.</span>
              <h2 className="font-display text-sm font-semibold tracking-tight text-white">
                Featured Projects
              </h2>
            </div>

            <a
              href="#projects"
              className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-neutral-300 transition-colors hover:text-[#f0a35e]"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {featuredProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className="shadow-surface hover:shadow-surface-hover group flex flex-col overflow-hidden rounded-xl bg-[#16161a] text-left transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1a1a1f]"
              >
                <div className={`relative aspect-[16/10] w-full overflow-hidden ${project.imageBgClass}`}>
                  <HarmonizedImage
                    src={project.image}
                    alt={`${project.title} preview`}
                    tone={project.imageTone}
                    meltHex="#16161a"
                    interactive
                    containerClassName="h-full w-full"
                    imgClassName="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  {project.featured && project.id === 'ordra' && (
                    <span className="absolute top-2.5 right-2.5 rounded-full bg-[#d9823b] px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-white shadow-sm">
                      Featured
                    </span>
                  )}
                  {project.featured && project.id === 'bigri-batta' && (
                    <span className="absolute top-2.5 right-2.5 rounded-full bg-violet-500/85 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-white shadow-sm">
                      CRM
                    </span>
                  )}
                </div>

                <div className="flex flex-1 items-end justify-between gap-2 p-3.5">
                  <div className="min-w-0">
                    <h3 className="font-display truncate text-sm font-semibold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 truncate text-[11px] text-neutral-400">
                      {project.subtitle}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 text-neutral-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#f0a35e]"
                    aria-hidden="true"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
