import { ArrowUpRight, Lock } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import type { Project } from '../types';

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      {project.demo && (
        <a href={project.demo} target="_blank" rel="noreferrer" className="btn btn-primary" aria-label={`${project.name} live demo (opens in a new tab)`}>
          Live demo <ArrowUpRight size={16} />
        </a>
      )}
      {project.repo.isPublic ? (
        <a href={project.repo.url} target="_blank" rel="noreferrer" className="btn btn-ghost" aria-label={`${project.name} source on GitHub (opens in a new tab)`}>
          <GithubIcon /> Source
        </a>
      ) : (
        <span className="private-tag">
          <Lock size={14} aria-hidden="true" /> Private repository
        </span>
      )}
    </>
  );
}
