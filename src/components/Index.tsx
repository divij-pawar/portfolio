import { personalInfo, experience } from '../data/portfolioData';
import { formatDate } from '../lib/posts';
import { useWriting } from '../lib/writing';
import { resume } from '../lib/resume';
import { navigate } from '../lib/useHashRoute';

const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

/**
 * Panel 1 of the site map: the name and avatar, the three jump buttons
 * (projects, resume, socials), a fact row, and two live panels on the right.
 *
 * The panels on the right are derived from the data rather than typed in, so
 * "currently" and "recent writing" cannot go stale.
 */
export default function Index() {
  const current = experience[0];            // newest first
  const { items } = useWriting();
  const latest = items[0];

  return (
    <section id="index" className="idx">
      <div className="max-w-6xl mx-auto px-6" style={{ width: '100%' }}>
        <div className="idx-meta">
          <span>Portfolio / {new Date().getFullYear()}</span>
          <span>{personalInfo.location}</span>
        </div>

        <div className="idx-grid">
          {/* ── Left: identity. The photo takes its own column beside the
               copy rather than sitting inline with the name, which leaves
               no dead space under it. ── */}
          <div className="idx-left">
            <div className="idx-copy">
              <h1 className="idx-name">
                Divij
                <br />
                Pawar
              </h1>

              <p className="idx-role">
                Agentic <span className="kw kw-pink">AI</span> &amp; backend engineer
              </p>

              <p className="idx-sub">
                I build the harness around the model:{' '}
                <span className="kw kw-green">evaluation</span>,{' '}
                <span className="kw kw-blue">tracing</span> and human review for AI
                agents, backed by a fintech risk-systems background.
              </p>

              {/* The three buttons the map puts under the name. */}
              <div className="idx-cta">
                <button className="btn-primary" onClick={() => scrollTo('projects')}>
                  Projects <span aria-hidden="true">↓</span>
                </button>
                <a {...resume.linkProps} className="btn-ghost">
                  Resume <span aria-hidden="true">{resume.glyph}</span>
                </a>
                <button className="btn-ghost" onClick={() => scrollTo('contact')}>
                  Socials <span aria-hidden="true">↓</span>
                </button>
              </div>

              <dl className="stat-row">
                <div className="stat-tile">
                  <dt>Updates / sec</dt>
                  <dd>12K+</dd>
                </div>
                <div className="stat-tile">
                  <dt>Reports / wk</dt>
                  <dd>32</dd>
                </div>
                <div className="stat-tile">
                  <dt>Unit tests</dt>
                  <dd>471</dd>
                </div>
              </dl>
            </div>

            <div className="idx-avatar">
              <img src={personalInfo.photo} alt={personalInfo.name} width={320} height={320} />
            </div>
          </div>

          {/* ── Right: the panels from the map ── */}
          <aside className="idx-side">
            {current && (
              <div className="info-card">
                <p className="info-card-label">
                  <span className="live-dot" aria-hidden="true" />
                  Currently
                </p>
                <p className="info-card-title">{current.title}, {current.company}</p>
                <p className="info-card-desc">
                  Evaluation, validation and tracing for LLM agents.
                </p>
                <button className="info-card-link" onClick={() => scrollTo('academic')}>
                  See the background <span aria-hidden="true">→</span>
                </button>
              </div>
            )}

            {latest && (
              <div className="info-card">
                <p className="info-card-label">Recent writing</p>
                <p className="info-card-title">{latest.title}</p>
                <p className="info-card-desc">
                  {formatDate(latest.date)}
                  {latest.readingTime ? ` · ${latest.readingTime} min read` : ` · on ${latest.source}`}
                </p>
                {latest.external ? (
                  <a
                    href={latest.href}
                    target="_blank"
                    rel="noreferrer"
                    className="info-card-link"
                  >
                    Read it <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <button className="info-card-link" onClick={() => navigate(latest.href)}>
                    Read it <span aria-hidden="true">→</span>
                  </button>
                )}
              </div>
            )}

            <div className="info-card">
              <p className="info-card-label">Reach me</p>
              <a
                href={`mailto:${personalInfo.email}`}
                className="info-card-link"
                style={{ marginTop: 0, fontSize: '0.7rem' }}
              >
                {personalInfo.email}
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
