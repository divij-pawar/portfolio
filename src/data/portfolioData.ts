import type {
  Project, ProjectEntry,
  Experience, ExperienceEntry,
  Education, EducationEntry,
  Skill, SkillEntry,
  ArchiveItem, ArchiveEntry,
} from '../types';

export { personalInfo, certificates } from './profile';

/**
 * Every education entry, role, project, skill group and archive repo is its
 * own file under src/content/<kind>/, so adding one is a new file in the
 * commit rather than an edit to a shared data file. This module collects them
 * and exposes the same lists the components have always imported.
 *
 *   id        the filename without .ts
 *   projects  sorted by `order` (ascending); leave gaps of 10 so a new one
 *             can slot in without touching the others
 *   skills    sorted by `order`, the same way
 *   roles     current ("Present") first, then by end date, then start date
 *   degrees   newest graduation date first
 *   archive   by group, then `order` within the group, then name
 */

type Module<T> = { default: T };

/** [filename, entry] pairs in a stable alphabetical order. */
function load<T>(files: Record<string, Module<T>>): [string, T][] {
  return Object.entries(files)
    .map(([path, mod]) => [path.split('/').pop()!.replace(/\.ts$/, ''), mod.default] as [string, T])
    .sort(([a], [b]) => a.localeCompare(b));
}

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/** "May 2026" -> a number that sorts chronologically. Unparseable -> 0. */
function monthValue(text: string): number {
  const m = text.match(/([A-Za-z]{3})[a-z]*\.?\s+(\d{4})/);
  if (!m) return 0;
  return Number(m[2]) * 12 + Math.max(0, MONTHS.indexOf(m[1].toLowerCase()));
}

const projectFiles    = import.meta.glob<Module<ProjectEntry>>('../content/projects/*.ts',    { eager: true });
const experienceFiles = import.meta.glob<Module<ExperienceEntry>>('../content/experience/*.ts', { eager: true });
const educationFiles  = import.meta.glob<Module<EducationEntry>>('../content/education/*.ts',  { eager: true });
const skillFiles      = import.meta.glob<Module<SkillEntry>>('../content/skills/*.ts',         { eager: true });
const archiveFiles    = import.meta.glob<Module<ArchiveEntry>>('../content/archive/*.ts',       { eager: true });

export const projects: Project[] = load(projectFiles)
  .map(([id, { order, ...p }]) => ({ order, project: { id, ...p } }))
  .sort((a, b) => a.order - b.order)   // stable, so ties keep filename order
  .map(x => x.project);

/** A role that is still going ("Present") ranks above every dated end. */
const endValue = (x: ExperienceEntry) =>
  /present|current|now/i.test(x.endDate) ? Infinity : monthValue(x.endDate);

export const experience: Experience[] = load(experienceFiles)
  .map(([id, x]) => ({ id, ...x }))
  .sort((a, b) => {
    const byEnd = endValue(b) - endValue(a);   // Infinity - Infinity is NaN, so compare explicitly
    if (byEnd !== 0 && !Number.isNaN(byEnd)) return byEnd;
    return monthValue(b.startDate) - monthValue(a.startDate);
  });

export const education: Education[] = load(educationFiles)
  .map(([id, e]) => ({ id, ...e }))
  .sort((a, b) => monthValue(b.graduationDate) - monthValue(a.graduationDate));

export const skills: Skill[] = load(skillFiles)
  .map(([, { order, ...s }]) => ({ order, skill: s }))
  .sort((a, b) => a.order - b.order)
  .map(x => x.skill);

const GROUP_ORDER: ArchiveItem['group'][] = ['AI & ML', 'Trading & finance', 'Systems & data', 'Web & utilities'];

export const archive: ArchiveItem[] = load(archiveFiles)
  .map(([, { order, ...a }]) => ({ order: order ?? 1000, repo: a }))
  .sort((a, b) =>
    GROUP_ORDER.indexOf(a.repo.group) - GROUP_ORDER.indexOf(b.repo.group) ||
    a.order - b.order ||
    a.repo.name.localeCompare(b.repo.name, undefined, { sensitivity: 'base' }))
  .map(x => x.repo);
