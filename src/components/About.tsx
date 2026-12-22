import { personalInfo } from '../data/portfolioData';
import { Reveal } from './Reveal';
import SectionHead from './SectionHead';

/**
 * Panel 2 of the site map: copy on both sides of a round portrait.
 *
 * Keyword colours follow the reference layout. The hues are driven to 4.5:1
 * on the paper background, see the keyword block in index.css. Weight carries
 * the emphasis alongside hue, so colour is never the only signal.
 */
export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHead num="01" label="About me" />

        <div className="about-grid">
          <Reveal className="about-col">
            <div>
              <p className="about-p">
                I&rsquo;m a <span className="kw kw-blue">software engineer in Boston</span> with
                a Master&rsquo;s in Computer Science from UMass Lowell and a
                Bachelor&rsquo;s in Electronics and Telecommunication from Mumbai
                University.
              </p>
              <p className="about-p">
                My work sits where <span className="kw kw-green">backend engineering</span>{' '}
                meets <span className="kw kw-pink">AI agents</span>: services that have
                to be fast, observable and correct, with a model somewhere in the loop.
              </p>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <figure className="about-portrait">
              <img src={personalInfo.photo} alt={personalInfo.name} />
            </figure>
          </Reveal>

          <Reveal delay={160} className="about-col">
            <div>
              <p className="about-p">
                I started in <span className="kw kw-amber">fintech</span>, building a
                real-time risk system for a derivatives trading desk where late or wrong
                numbers had a direct cost. That shaped how I build AI systems now: the
                model is one component, and most of my effort goes into{' '}
                <span className="kw kw-eggplant">output validation</span>,{' '}
                <span className="kw kw-blue">tracing</span> of every model and tool call,
                human approval gates and replay checks.
              </p>
              <p className="about-p">
                Outside of work I build side projects that stress the same skills at
                smaller scale: a pre-trade risk gateway in Go, a news archive with
                semantic search, and a local-first job-search workbench.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
