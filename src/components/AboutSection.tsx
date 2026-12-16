import { CheckCircle2, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { HarmonizedImage } from './ui/HarmonizedImage';

const HIGHLIGHTS = [
  {
    label: 'Core Focus',
    value: 'MERN Stack & Laravel',
    pillClass: 'bg-sky-500/15 text-sky-400',
  },
  {
    label: 'Architecture',
    value: 'Mobile-First & API-Driven',
    pillClass: 'bg-violet-500/15 text-violet-400',
  },
  {
    label: 'Domain Depth',
    value: 'POS, ERP & SaaS Platforms',
    pillClass: 'bg-[#d9823b]/15 text-[#f0a35e]',
  },
  {
    label: 'Location',
    value: PROFILE.location,
    pillClass: 'bg-rose-500/15 text-rose-400',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="bg-[#0a0a0a] py-14 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[1.5px] w-8 bg-[#d9823b]" aria-hidden="true" />
              <span className="text-xs font-mono tracking-widest text-[#f0a35e] uppercase">
                About &amp; Approach
              </span>
            </div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Engineering dependable software from{' '}
              <span className="bg-gradient-to-r from-sky-300 to-[#f0a35e] bg-clip-text text-transparent">
                interface to database
              </span>
              .
            </h2>

            <div className="shadow-surface mt-6 flex items-center gap-4 rounded-2xl bg-[#121216] p-4">
              <HarmonizedImage
                src={PROFILE.avatar}
                alt={PROFILE.brandName}
                tone="portrait"
                meltHex="#121216"
                containerClassName="shadow-pill h-20 w-20 shrink-0 rounded-xl sm:h-24 sm:w-24"
                imgClassName="h-full w-full object-cover object-top"
              />
              <div className="min-w-0">
                <p className="font-display text-base font-semibold text-white">
                  {PROFILE.brandName}
                </p>
                <p className="text-xs text-neutral-400">
                  {PROFILE.role} · {PROFILE.location}
                </p>
                <div className="shadow-pill mt-2.5 inline-flex items-center gap-2 rounded-full bg-[#17171c] px-3 py-1 text-[11px] text-emerald-300">
                  <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <span className="truncate">{PROFILE.availability}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <p className="text-sm leading-relaxed text-neutral-300 sm:text-base sm:leading-relaxed">
              {PROFILE.aboutExtended}
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="shadow-surface rounded-xl bg-[#121216] p-4"
                >
                  <div className="flex items-center gap-2 text-xs text-neutral-400">
                    <span
                      className={`inline-flex h-6 w-6 items-center justify-center rounded-md ${item.pillClass}`}
                    >
                      {item.label === 'Location' ? (
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </span>
                    <span>{item.label}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
