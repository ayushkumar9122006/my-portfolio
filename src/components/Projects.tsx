import { useCallback, useEffect, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { projects } from '../data/projects';
import type { Project } from '../types';
import { LatencyRace } from './LatencyRace';
import { ProjectDetail } from './ProjectDetail';
import { ProjectLinks } from './ProjectLinks';
import { ProjectVisual } from './ProjectVisual';
import { SectionHeading } from './SectionHeading';
import { Tilt } from './Tilt';

const PREFIX = '#project/';
const fromHash = () => projects.find((p) => location.hash === PREFIX + p.id) ?? null;

function ProjectShowcase({ project, flip, featured, onOpen }: { project: Project; flip: boolean; featured: boolean; onOpen: () => void }) {
  return (
    <article className={`project accent-${project.accent} ${featured ? 'project-featured' : ''}`} aria-labelledby={`p-${project.id}`}>
      <div className={`shell grid items-center gap-10 ${featured ? '' : 'lg:grid-cols-12 lg:gap-16'}`}>
        <div data-reveal className={featured ? '' : `lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
          <button type="button" className="visual-button" onClick={onOpen} aria-label={`Open ${project.name} case study`}>
            <Tilt>
              <ProjectVisual kind={project.visual} />
            </Tilt>
          </button>
        </div>
        <div className={featured ? 'grid gap-8 lg:grid-cols-2 lg:gap-16' : `lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
          <div>
            <p data-reveal className="eyebrow">
              <span className="text-accent">{project.index}</span> {project.category}
            </p>
            <h3 data-reveal id={`p-${project.id}`} className={`display mt-4 ${featured ? 'text-6xl sm:text-8xl' : 'text-[clamp(2rem,3.6vw,3.2rem)]'}`}>
              {project.name}
            </h3>
            {project.status && <p data-reveal className="status-tag">{project.status}</p>}
            <p data-reveal className="mt-5 text-lg leading-relaxed">{project.summary}</p>
            {project.highlight && (
              <p data-reveal className="highlight mt-6">
                <strong>{project.highlight.value}</strong>
                <span>{project.highlight.text}</span>
              </p>
            )}
            {project.id === 'quizee' && <LatencyRace />}
          </div>
          <div className={featured ? '' : 'mt-6'}>
            <dl data-reveal className="space-y-4 text-[0.95rem] text-muted">
              <div>
                <dt className="meta">Problem</dt>
                <dd>{project.problem}</dd>
              </div>
              {featured && (
                <div>
                  <dt className="meta">Approach</dt>
                  <dd>{project.approach}</dd>
                </div>
              )}
            </dl>
            <ul data-reveal className="mt-6 flex flex-wrap gap-2" aria-label="Technology stack">
              {project.stack.map((s) => <li key={s} className="chip">{s}</li>)}
            </ul>
            <div data-reveal className="mt-7 flex flex-wrap items-center gap-3">
              <button type="button" className="btn btn-accent" onClick={onOpen}>
                Case study <Maximize2 size={14} />
              </button>
              <ProjectLinks project={project} />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [open, setOpen] = useState<Project | null>(fromHash);

  useEffect(() => {
    const sync = () => {
      setOpen(fromHash());
      // Back on the page: hand scroll restoration back to the browser.
      if (!fromHash()) setTimeout(() => (history.scrollRestoration = 'auto'));
    };
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
    };
  }, []);

  const show = (p: Project) => {
    // Marks the entry we will return to, so closing never moves the page.
    history.scrollRestoration = 'manual';
    history.pushState({ detail: true }, '', PREFIX + p.id);
    setOpen(p);
  };
  const close = useCallback(() => {
    if (history.state?.detail) history.back();
    else history.replaceState(null, '', '#projects');
    setOpen(null);
  }, []);

  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <div className="shell">
        <SectionHeading index="03" label="Projects" id="projects-title" title="SELECTED WORKS" intro="Turning complex ideas into working systems." />
      </div>
      {projects.map((p, i) => (
        <ProjectShowcase key={p.id} project={p} featured={i === 0} flip={i % 2 === 0} onOpen={() => show(p)} />
      ))}
      {open && <ProjectDetail project={open} onClose={close} />}
    </section>
  );
}
