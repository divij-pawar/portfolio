import { useState } from 'react';
import { projects, archive } from '../data/portfolioData';
import { Project, ArchiveItem } from '../types';
import ProjectModal from './ProjectModal';
import SectionHead from './SectionHead';

const groups: ArchiveItem['group'][] = ['AI & ML', 'Trading & finance', 'Systems & data', 'Web & utilities'];

/** One preview frame per tile; the rest of the set lives in the modal. */
const previewOf = (p: Project) => p.images?.[0] ?? p.thumbnail;

const pad = (n: number) => String(n + 1).padStart(2, '0');

/**
 * Panel 2c of the site map: a plain grid of tiles, one per project.
 *
 * The tiles share single-pixel gridlines (the grid's own background shows
 * through the gaps) so the block reads as one ruled table rather than eight
 * floating cards. Images move into the modal; on the map the tiles are text.
 */
export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="projects" className="section-pad">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHead num="03" label="Projects">
          <span className="font-mono" style={{ color: 'var(--muted)' }}>
            {projects.length} total
          </span>
        </SectionHead>

        <div className="proj-grid">
          {projects.map((p, i) => (
            <button
              key={p.id}
              className="proj-tile"
              onClick={() => setActive(p)}
              aria-haspopup="dialog"
            >
              {previewOf(p) && (
                <div className="proj-tile-cover">
                  <img src={previewOf(p)} alt="" loading="lazy" />
                </div>
              )}

              <div className="proj-tile-top">
                <span>{pad(i)}</span>
                <span style={{ textAlign: 'right' }}>{p.category}</span>
              </div>

              <h3 className="proj-tile-title">{p.shortTitle ?? p.title}</h3>
              <p className="proj-tile-desc">{p.description}</p>

              <p className="proj-tile-foot">
                {p.status === 'in-progress' && <span className="status-dot" aria-hidden="true" />}
                {p.status === 'in-progress' && 'In progress · '}
                {p.status === 'complete' && 'Complete · '}
                {p.stack && p.stack.length > 0 && `${p.stack.slice(0, 3).join(' · ')} · `}
                Open →
              </p>
            </button>
          ))}
        </div>

        {/* The smaller repos, as a compact ruled list under the tiles. */}
        <div className="archive">
          <p className="col-head">More on GitHub</p>
          <div className="archive-groups">
            {groups.map(g => (
              <div key={g} className="archive-group">
                <p className="archive-group-name font-mono">{g}</p>
                <ul>
                  {archive.filter(a => a.group === g).map(a => (
                    <li key={a.name}>
                      <a href={a.href} target="_blank" rel="noreferrer" className="archive-item">
                        <span className="archive-item-name">{a.name} <span aria-hidden="true">↗</span></span>
                        <span className="archive-item-blurb">{a.blurb}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
    </section>
  );
}
