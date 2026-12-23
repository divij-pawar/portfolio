import { projects, experience, archive } from '../data/portfolioData';
import type { ArchiveItem, Experience, Project } from '../types';

/** Everything on the site that mentions a tool. */
export interface ToolUsage {
  projects: Project[];
  roles: Experience[];
  repos: ArchiveItem[];
}

export const usageCount = (u: ToolUsage) => u.projects.length + u.roles.length + u.repos.length;

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * The words to look for when someone clicks a skill label.
 *
 * "SQL (PostgreSQL, MySQL)" is three tools in one label, and "Claude / Gemini"
 * is two, so a label is split into its parts. A skill group can replace this
 * for a label with `match`, when the label is a phrase that never appears
 * word for word ("REST APIs" is written "REST" in the write-ups).
 */
export function termsFor(label: string, override?: string[]): string[] {
  if (override && override.length > 0) return override;

  const terms = new Set<string>();
  const add = (s: string) => { const t = s.trim(); if (t) terms.add(t); };

  const paren = label.match(/^(.*?)\s*\((.*)\)\s*$/);
  const head = paren ? paren[1] : label;
  head.split(/\s+\/\s+/).forEach(add);
  if (paren) paren[2].split(',').forEach(add);
  return [...terms];
}

/**
 * A term has to stand on its own: "Go" must not match "Google", "SQL" must
 * not match "PostgreSQL", and "C" must not match "C++". A trailing "s" is
 * allowed so "WebSocket" finds "WebSockets".
 *
 * Acronyms and very short names are case-sensitive, so "Go" does not match the
 * verb and "REST" does not match "the rest"; longer names are not.
 */
function matcher(term: string): RegExp {
  const caseSensitive = term.length < 4 || term === term.toUpperCase();
  return new RegExp(`(?:^|[^A-Za-z0-9])${escape(term)}s?(?![A-Za-z0-9+#])`, caseSensitive ? '' : 'i');
}

const text = (...parts: (string | string[] | undefined)[]) =>
  parts.flat().filter(Boolean).join('\n');

/** The searchable text of each item, built once. */
const projectText = projects.map(p => ({
  item: p,
  hay: text(p.title, p.shortTitle, p.description, p.fullDescription, p.objectives, p.results, p.keyTakeaways, p.goals, p.stack),
}));
const roleText = experience.map(x => ({
  item: x,
  hay: text(x.title, x.company, x.summary, x.responsibilities, x.stack),
}));
const repoText = archive.map(a => ({ item: a, hay: text(a.name, a.blurb) }));

const cache = new Map<string, ToolUsage>();

/** Where a skill label shows up, in the order the sections appear on the page. */
export function usageOf(label: string, override?: string[]): ToolUsage {
  const hit = cache.get(label);
  if (hit) return hit;

  const tests = termsFor(label, override).map(matcher);
  const uses = (hay: string) => tests.some(re => re.test(hay));

  const usage: ToolUsage = {
    projects: projectText.filter(x => uses(x.hay)).map(x => x.item),
    roles: roleText.filter(x => uses(x.hay)).map(x => x.item),
    repos: repoText.filter(x => uses(x.hay)).map(x => x.item),
  };
  cache.set(label, usage);
  return usage;
}
