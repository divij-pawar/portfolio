import { useEffect } from 'react';
import type { Experience, Project } from '../types';
import type { ToolUsage } from '../lib/toolUsage';

interface Props {
  tool: string;
  usage: ToolUsage;
  onClose: () => void;
  onOpenProject: (p: Project) => void;
  onGoToRole: (r: Experience) => void;
}

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/**
 * Where one tool was used: the projects, the jobs, and the smaller repos.
 * Projects open their own write-up, jobs scroll to the role, and repos open
 * on GitHub.
 */
export default function ToolModal({ tool, usage, onClose, onOpenProject, onGoToRole }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const summary = [
    usage.projects.length > 0 && plural(usage.projects.length, 'project', 'projects'),
    usage.roles.length > 0 && plural(usage.roles.length, 'role', 'roles'),
    usage.repos.length > 0 && plural(usage.repos.length, 'smaller repo', 'smaller repos'),
  ].filter(Boolean).join(' · ');

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-box"
        role="dialog"
        aria-modal="true"
        aria-label={`Where I've used ${tool}`}
        onClick={e => e.stopPropagation()}
      >
        <div className="tool-head">
          <div>
            <span className="tag tag-accent" style={{ marginBottom: '0.6rem', display: 'inline-block' }}>Used in</span>
            <h3 className="font-display" style={{ fontSize: '1.6rem', lineHeight: 1.1 }}>{tool}</h3>
            <p className="font-mono tool-summary">{summary}</p>
          </div>
          <button onClick={onClose} className="tool-close" aria-label="Close">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <line x1="2" y1="2" x2="18" y2="18" stroke="currentColor" strokeWidth="1.8"/>
              <line x1="18" y1="2" x2="2" y2="18" stroke="currentColor" strokeWidth="1.8"/>
            </svg>
          </button>
        </div>

        <div className="tool-body">
          {usage.projects.length > 0 && (
            <section>
              <p className="tool-section">Projects</p>
              <ul className="tool-list">
                {usage.projects.map(p => (
                  <li key={p.id}>
                    <button className="tool-row" onClick={() => onOpenProject(p)}>
                      <span className="tool-row-title">{p.shortTitle ?? p.title}</span>
                      <span className="tool-row-meta">{p.category}</span>
                      <span className="tool-row-go" aria-hidden="true">Open →</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {usage.roles.length > 0 && (
            <section>
              <p className="tool-section">Work experience</p>
              <ul className="tool-list">
                {usage.roles.map(r => (
                  <li key={r.id}>
                    <button className="tool-row" onClick={() => onGoToRole(r)}>
                      <span className="tool-row-title">{r.title}, {r.company}</span>
                      <span className="tool-row-meta">{r.startDate} – {r.endDate}</span>
                      <span className="tool-row-go" aria-hidden="true">View →</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {usage.repos.length > 0 && (
            <section>
              <p className="tool-section">Smaller repos</p>
              <ul className="tool-list">
                {usage.repos.map(a => (
                  <li key={a.href}>
                    <a className="tool-row" href={a.href} target="_blank" rel="noreferrer">
                      <span className="tool-row-title">{a.name}</span>
                      <span className="tool-row-meta">{a.blurb}</span>
                      <span className="tool-row-go" aria-hidden="true">GitHub ↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
