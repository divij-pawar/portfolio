import { useMemo, useState } from 'react';
import { skills } from '../data/portfolioData';
import { usageOf, usageCount, type ToolUsage } from '../lib/toolUsage';
import type { Experience, Project } from '../types';
import { Reveal } from './Reveal';
import SectionHead from './SectionHead';
import ToolModal from './ToolModal';
import ProjectModal from './ProjectModal';

/**
 * The site map does not draw a skills panel, but the data is real and
 * dropping it would lose content rather than restyle it. It sits here as a
 * compact ruled list.
 *
 * Every tool that appears in a project, a role or a smaller repo is a button:
 * it opens a list of where it was used, with the number on the tag showing how
 * many places. A tool nothing else on the page mentions stays a plain tag
 * rather than opening an empty list.
 */
export default function Toolbox() {
  const [tool, setTool] = useState<{ label: string; usage: ToolUsage } | null>(null);
  const [project, setProject] = useState<Project | null>(null);

  const groups = useMemo(
    () => skills.map(g => ({
      category: g.category,
      tools: g.items.map(label => ({ label, usage: usageOf(label, g.match?.[label]) })),
    })),
    [],
  );

  const openProject = (p: Project) => { setTool(null); setProject(p); };

  const goToRole = (r: Experience) => {
    setTool(null);
    // Wait a frame so the modal is gone before the page scrolls.
    requestAnimationFrame(() =>
      document.getElementById(`role-${r.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
  };

  return (
    <section id="toolbox" className="section-pad section-alt">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHead num="05" label="Toolbox" />

        <p className="skill-hint">
          Click a tool to see the projects and roles where I&rsquo;ve used it. The number is how many.
        </p>

        <div>
          {groups.map((g, i) => (
            <Reveal key={g.category} delay={i * 40}>
              <div className="skill-row">
                <p className="skill-cat">{g.category}</p>
                <div className="tag-wrap">
                  {g.tools.map(t => {
                    const n = usageCount(t.usage);
                    return n > 0 ? (
                      <button
                        key={t.label}
                        type="button"
                        className="tag tag-btn"
                        aria-haspopup="dialog"
                        onClick={() => setTool(t)}
                      >
                        {t.label}
                        <span className="tag-count" aria-label={`${n} uses`}>{n}</span>
                      </button>
                    ) : (
                      <span key={t.label} className="tag">{t.label}</span>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {tool && (
        <ToolModal
          tool={tool.label}
          usage={tool.usage}
          onClose={() => setTool(null)}
          onOpenProject={openProject}
          onGoToRole={goToRole}
        />
      )}
      {project && <ProjectModal project={project} onClose={() => setProject(null)} />}
    </section>
  );
}
