import type { ReactNode } from 'react';

interface Props {
  /** Running index, shown small and mono to the left of the label. */
  num: string;
  label: string;
  /** Extra controls for the right-hand side, e.g. filters. */
  children?: ReactNode;
}

/**
 * One header for every section: bracketed label on the left, controls on the
 * right, all sitting on a heavy rule.
 *
 * Shared rather than repeated so the bracket style and the rule weight cannot
 * drift apart between sections.
 */
export default function SectionHead({ num, label, children }: Props) {
  return (
    <div className="sec-head">
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.7rem', flexWrap: 'wrap' }}>
        <span className="font-mono" style={{ color: 'var(--muted)', fontSize: '0.68rem' }}>{num}</span>
        <h2 className="label">{label}</h2>
      </div>

      {children && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          {children}
        </div>
      )}
    </div>
  );
}
