import Nav      from './components/Nav';
import Index    from './components/Index';
import About    from './components/About';
import Academic from './components/Academic';
import Projects from './components/Projects';
import Toolbox  from './components/Toolbox';
import Writing  from './components/Writing';
import Contact  from './components/Contact';
import { lazy, Suspense } from 'react';
import { useHashRoute } from './lib/useHashRoute';
import { personalInfo } from './data/portfolioData';
import './index.css';
import './blog.css';

/* The markdown renderer is only needed once someone opens an article, so it
   loads on demand instead of weighing down the landing page. */
const BlogPost = lazy(() => import('./components/BlogPost'));

function RouteFallback() {
  return (
    <div className="post-page">
      <div className="post-container">
        <p className="comments-status font-mono">Loading…</p>
      </div>
    </div>
  );
}

export default function App() {
  const route = useHashRoute();

  return (
    <>
      <Nav />
      <main>
        {route.name === 'post' && (
          <Suspense fallback={<RouteFallback />}><BlogPost slug={route.slug} /></Suspense>
        )}
        {route.name === 'home' && (
          <>
            <Index />
            <About />
            <Academic />
            <Projects />
            <Toolbox />
            <Writing />
            <Contact />
          </>
        )}
      </main>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} {personalInfo.name} · {personalInfo.location}</span>
        <span>React · Vite · TypeScript</span>
      </footer>
    </>
  );
}
