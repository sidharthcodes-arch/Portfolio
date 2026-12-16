import { ArrowRight } from 'lucide-react';
import { getSpecializationDotClass } from '../data/colorTokens';
import { HERO_SPECIALIZATIONS, PROFILE } from '../data/portfolio';
import { HarmonizedImage } from './ui/HarmonizedImage';

interface HeroProps {
  onHireMeClick: () => void;
}

export function Hero({ onHireMeClick }: HeroProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#0a0a0a] pt-16 lg:pt-20"
    >
      {/* Subtle architectural ambient depth */}
      <div
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px]"
        aria-hidden="true"
      />

      {/* Right-aligned Concrete Monolith Background Visual */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <HarmonizedImage
          src="/images/hero-architecture.jpg"
          alt=""
          tone="hero"
          meltHex="#0a0a0a"
          containerClassName="h-full w-full lg:ml-auto lg:w-[76%]"
          imgClassName="h-full w-full object-cover object-[64%_22%] opacity-75 sm:object-[66%_20%] sm:opacity-80 lg:object-right lg:opacity-85"
        />
        {/* Mobile-first protective gradient scrim preserving both text contrast and concrete texture */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/90 via-[#0a0a0a]/50 to-[#0a0a0a]/10 lg:via-[#0a0a0a]/45 lg:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/45" />
        {/* Subtle dual-tone ambient glow (warm copper + cool steel-sky) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 22% 35%, rgba(217, 130, 59, 0.08), transparent 45%), radial-gradient(circle at 72% 28%, rgba(56, 189, 248, 0.07), transparent 48%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col justify-center px-4 pt-10 pb-10 sm:px-6 sm:pt-14 sm:pb-12 lg:min-h-[500px] lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-8">
          {/* Primary Hero Copy */}
          <div className="lg:col-span-8 xl:col-span-7">
            {/* Role Eyebrow */}
            <div className="mb-5 flex items-center gap-3.5 sm:mb-6">
              <span
                className="h-[1.5px] w-9 bg-gradient-to-r from-[#d9823b] to-[#f0a35e]/30"
                aria-hidden="true"
              />
              <span className="text-xs font-medium tracking-[0.06em] text-[#f0a35e] sm:text-sm">
                {PROFILE.role}
              </span>
            </div>

            {/* Fluid Mobile-First Display Headline */}
            <h1 className="font-display text-[clamp(2.25rem,8.5vw,4.65rem)] leading-[1.04] font-bold tracking-[-0.03em] text-white">
              Building Scalable
              <br />
              Web{' '}
              <span className="bg-gradient-to-r from-[#d9823b] to-[#f0a35e] bg-clip-text text-transparent">
                Solutions
              </span>
              <span className="text-[#d9823b]/60">.</span>
            </h1>

            {/* Subheading */}
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-neutral-300 sm:mt-6 sm:text-base sm:leading-relaxed lg:text-[17px]">
              I specialise in{' '}
              <span className="font-medium text-sky-300">MERN Stack</span> and{' '}
              <span className="font-medium text-[#ff857a]">Laravel</span>, creating modern web
              applications, business management systems and custom software that solve real
              problems.
            </p>

            {/* Touch-friendly Mobile-First CTA Group */}
            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-6">
              <a
                href="#projects"
                className="shadow-pill hover:shadow-cta-warm inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3 text-sm font-semibold text-black transition-all duration-200 hover:bg-[#f0a35e] active:scale-[0.99]"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                onClick={onHireMeClick}
                className="inline-flex min-h-[44px] items-center justify-center px-2 py-2 text-sm font-medium text-white underline decoration-[#d9823b]/80 underline-offset-8 transition-colors hover:text-[#f0a35e] hover:decoration-[#f0a35e] sm:justify-start"
              >
                Hire Me
              </a>
            </div>

            {/* Mobile/Tablet Specialization Pills (moves to top-right vertical rail on lg+) */}
            <div className="mt-8 flex flex-wrap gap-2 lg:hidden" aria-label="Core Specializations">
              {HERO_SPECIALIZATIONS.map((item) => (
                <span
                  key={item}
                  className="shadow-pill inline-flex items-center gap-2 rounded-full bg-[#141418] px-3 py-1.5 text-xs text-neutral-200"
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${getSpecializationDotClass(item)}`}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Desktop Top-Right Specialization List */}
          <div className="hidden justify-end lg:col-span-4 lg:flex xl:col-span-5">
            <ul
              aria-label="Core Specializations"
              className="shadow-surface space-y-2.5 rounded-2xl bg-[#111114]/85 px-5 py-4 text-xs tracking-wide text-neutral-300 backdrop-blur-sm"
            >
              {HERO_SPECIALIZATIONS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${getSpecializationDotClass(item)}`}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
