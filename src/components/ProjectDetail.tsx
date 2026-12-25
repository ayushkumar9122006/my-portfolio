import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { Project } from '../types';
import { ProjectLinks } from './ProjectLinks';

/** Native modal dialog: focus trapping, Escape and focus return come from the platform. */
export function ProjectDetail({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current!;
    const opener = document.activeElement as HTMLElement | null;
    dialog.showModal();
    dialog.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      if (dialog.open) dialog.close();
      opener?.focus({ preventScroll: true });
    };
  }, [project.id]);

  return (
    <dialog
      ref={ref}
      className={`detail accent-${project.accent}`}
      aria-labelledby="detail-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      <article className="p-6 sm:p-10">
        <div className="flex items-start justify-between gap-4">
          <p className="eyebrow">
            <span className="text-accent">{project.index}</span> {project.category}
          </p>
          <button type="button" className="close-btn" onClick={onClose} aria-label="Close project details">
            <X size={20} />
          </button>
        </div>
        <h2 id="detail-title" className="display mt-5 text-4xl sm:text-5xl">{project.name}</h2>
        <p className="mt-4 text-lg text-muted">{project.summary}</p>

        <h3 className="detail-h">The problem</h3>
        <p>{project.problem}</p>
        <h3 className="detail-h">Solution and engineering approach</h3>
        <p>{project.approach}</p>
        {project.highlight && (
          <p className="highlight mt-6">
            <strong>{project.highlight.value}</strong>
            <span>{project.highlight.text}</span>
          </p>
        )}
        <h3 className="detail-h">{project.features.heading}</h3>
        <ul className="dash-list">
          {project.features.items.map((f) => <li key={f}>{f}</li>)}
        </ul>
        <h3 className="detail-h">Technology</h3>
        <ul className="flex flex-wrap gap-2">
          {project.stack.map((s) => <li key={s} className="chip">{s}</li>)}
        </ul>
        {project.notes && (
          <>
            <h3 className="detail-h">Notes</h3>
            <ul className="dash-list text-muted">
              {project.notes.map((n) => <li key={n}>{n}</li>)}
            </ul>
          </>
        )}
        {project.gallery && (
          <div className="mt-8 grid gap-4">
            {project.gallery.map((g) => (
              <img key={g.src} {...g} loading="lazy" decoding="async" className="w-full rounded-lg border border-line" />
            ))}
          </div>
        )}
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <ProjectLinks project={project} />
        </div>
      </article>
    </dialog>
  );
}
