import { useMemo, useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { formatDate } from '../lib/posts';
import { useWriting, type WritingItem } from '../lib/writing';
import { navigate } from '../lib/useHashRoute';
import SectionHead from './SectionHead';

type Filter = 'all' | 'Article' | 'Substack';

const TABS: { id: Filter; label: string }[] = [
  { id: 'all',      label: 'All' },
  { id: 'Article',  label: 'Articles' },
  { id: 'Substack', label: 'Substack' },
];

function Card({ p }: { p: WritingItem }) {
  const body = (
    <>
      {p.cover && (
        <div className="write-card-cover">
          <img src={p.cover} alt={p.coverAlt ?? ''} loading="lazy" />
        </div>
      )}

      <div className="write-card-body">
        <p className="write-card-meta">
          <span>{p.source}</span>
          {p.date && <><span aria-hidden="true">·</span><span>{formatDate(p.date)}</span></>}
          {p.readingTime && <><span aria-hidden="true">·</span><span>{p.readingTime} min</span></>}
        </p>

        <h3 className="write-card-title">{p.title}</h3>
        <p className="write-card-excerpt">{p.excerpt}</p>

        <p className="write-card-link">
          {p.external ? 'Read on Substack' : 'Read'} <span aria-hidden="true">{p.external ? '↗' : '→'}</span>
        </p>
      </div>
    </>
  );

  // Substack posts are real links so they open in a new tab and can be
  // middle-clicked; articles route inside the site.
  if (p.external) {
    return (
      <a className="write-card" href={p.href} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
        {body}
      </a>
    );
  }

  return (
    <article
      className="write-card"
      onClick={() => navigate(p.href)}
      role="link"
      tabIndex={0}
      onKeyDown={e => { if (e.key === 'Enter') navigate(p.href); }}
    >
      {body}
    </article>
  );
}

/**
 * Panel 3 of the site map: articles from this repo and posts from Substack
 * as one row of cards.
 */
export default function Writing() {
  const [filter, setFilter] = useState<Filter>('all');
  const { items, state } = useWriting();

  const hasArticles = items.some(i => i.source === 'Article');
  const shown = useMemo(
    () => (filter === 'all' ? items : items.filter(i => i.source === filter)),
    [items, filter],
  );

  return (
    <section id="writing" className="section-pad">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHead num="05" label="Writing">
          {/* The filter only earns its place once there is something to
              filter between. */}
          {hasArticles && (
            <div className="gal-tabs">
              {TABS.map(t => (
                <button
                  key={t.id}
                  onClick={() => setFilter(t.id)}
                  className={t.id === filter ? 'btn-primary' : 'btn-ghost'}
                  aria-pressed={t.id === filter}
                >
                  {t.label}
                </button>
              ))}
            </div>
          )}
          <a href={personalInfo.substack} target="_blank" rel="noreferrer" className="btn-ghost">
            All on Substack <span aria-hidden="true">↗</span>
          </a>
        </SectionHead>

        {state === 'loading' && shown.length === 0 && (
          <p className="prose-p font-mono">Loading latest posts…</p>
        )}

        {state === 'error' && shown.length === 0 && (
          <p className="prose-p">
            Couldn&rsquo;t load the latest posts right now.{' '}
            <a href={personalInfo.substack} target="_blank" rel="noreferrer" className="btn-line">
              Read on Substack <span aria-hidden="true">↗</span>
            </a>
          </p>
        )}

        {shown.length > 0 && (
          <div className="write-grid">
            {shown.map(p => <Card key={p.key} p={p} />)}
          </div>
        )}
      </div>
    </section>
  );
}
