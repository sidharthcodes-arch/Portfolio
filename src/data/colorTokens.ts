import type { ProjectItem } from './portfolio';

export function getCategoryBadgeStyle(category: ProjectItem['category']): string {
  switch (category) {
    case 'Laravel':
      return 'bg-[#ff2d20]/15 text-[#ff857a]';
    case 'MERN':
      return 'bg-violet-500/15 text-violet-300';
    case 'Full-Stack':
      return 'bg-emerald-500/15 text-emerald-300';
  }
}

const TECH_STYLE_MAP: Record<string, string> = {
  React: 'bg-sky-500/12 text-sky-300',
  'Tailwind CSS': 'bg-cyan-500/12 text-cyan-300',
  Laravel: 'bg-[#ff2d20]/14 text-[#ff857a]',
  PHP: 'bg-indigo-500/15 text-indigo-300',
  'Node.js': 'bg-emerald-500/12 text-emerald-300',
  MongoDB: 'bg-green-500/12 text-green-300',
  MySQL: 'bg-amber-500/12 text-amber-300',
  Express: 'bg-violet-500/12 text-violet-300',
  'REST API': 'bg-sky-500/12 text-sky-300',
  'Alpine.js': 'bg-teal-500/12 text-teal-300',
};

export function getTechBadgeStyle(tech: string): string {
  return TECH_STYLE_MAP[tech] ?? 'bg-[#1a1a20] text-neutral-300';
}

export function getSpecializationDotClass(item: string): string {
  switch (item) {
    case 'MERN Stack':
      return 'bg-sky-400';
    case 'Laravel':
      return 'bg-[#ff6b5b]';
    case 'Web Development':
      return 'bg-[#d9823b]';
    case 'APIs & Integrations':
      return 'bg-violet-400';
    default:
      return 'bg-neutral-400';
  }
}
