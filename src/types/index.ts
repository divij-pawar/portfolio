export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  title: string;
  /** Short label for tiles and the index panel. Falls back to `title`,
   *  which stays the full line shown in the modal. */
  shortTitle?: string;
  category: string;
  thumbnail?: string;
  images?: string[];      // preview frame in the tile + gallery in the modal
  stack?: string[];       // tags shown at the bottom of the modal
  description: string;
  fullDescription: string;
  /** Leave unset when the status is not worth stating; the tile then shows
   *  only the "Open" cue. */
  status?: 'complete' | 'in-progress';
  /** Each of these is optional and an empty list is skipped, so a project
   *  only shows the blocks it actually has something to say in. */
  objectives?: string[];
  results?: string[];
  keyTakeaways?: string[];
  goals?: string[];
  github?: string;
  /** Extra links shown beside the GitHub button, e.g. a second repo or a demo. */
  links?: ProjectLink[];
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  /** One-line framing shown above the bullets. */
  summary?: string;
  responsibilities: string[];
  stack?: string[];
  /** Related repos or write-ups, shown under the bullets. */
  links?: ProjectLink[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  graduationDate: string;
  gpa?: string;
  honors?: string[];
  courses?: string[];
}

export interface Skill {
  category: string;
  items: string[];
  /** Extra or replacement search terms for items whose label does not appear
   *  verbatim in the write-ups, e.g. "REST APIs" -> ["REST"]. Used by the
   *  toolbox to find where a tool was used. */
  match?: Record<string, string[]>;
}

/** A smaller repo from the archive list under the project tiles. */
export interface ArchiveItem {
  name: string;
  blurb: string;
  href: string;
  group: 'AI & ML' | 'Trading & finance' | 'Systems & data' | 'Web & utilities';
}

/** A hand-written article that lives in this repo as a markdown file. */
export interface BlogPost {
  slug: string;            // filename without .md, also the URL: #/blog/<slug>
  title: string;
  date: string;            // ISO, e.g. 2026-08-15
  excerpt: string;         // falls back to the first paragraph
  tags: string[];
  cover?: string;          // path under /public, e.g. /blog/rover.jpg
  coverAlt?: string;
  draft: boolean;          // draft: true keeps it off the live site
  readingTime: number;     // minutes
  body: string;            // markdown, frontmatter stripped
}

/** A post pulled from the Substack feed. It opens on Substack itself. */
export interface SubstackPost {
  title: string;
  link: string;
  date: string;
  excerpt: string;
  image?: string;
}

/* Shapes of the one-file-per-item entries under src/content/. The loader in
   src/data/portfolioData.ts adds `id` from the filename, and sorts projects
   and skill groups by `order`. */
export type ProjectEntry = Omit<Project, 'id'> & { order: number };
export type ExperienceEntry = Omit<Experience, 'id'>;
export type EducationEntry = Omit<Education, 'id'>;
export type SkillEntry = Skill & { order: number };
/** `order` ranks a repo within its group; lower comes first. */
export type ArchiveEntry = ArchiveItem & { order?: number };

/** Where a piece of writing lives. Articles are markdown files in this repo;
 *  the others are posts elsewhere that the site links out to. */
export type WritingSource = 'Article' | 'Substack' | 'LinkedIn';

/** A post elsewhere, written up as a file in src/content/writing/. */
export interface WritingEntry {
  title: string;
  date: string;          // ISO, e.g. 2026-05-04
  excerpt: string;
  href: string;          // full URL of the post
  source: Exclude<WritingSource, 'Article'>;
  cover?: string;        // path under /public
  coverAlt?: string;
  readingTime?: number;  // minutes
}
