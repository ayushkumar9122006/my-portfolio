import { ArrowUpRight } from 'lucide-react';
import { highlightRepos } from '../data/repos';
import { site } from '../data/site';
import { useGithub, type ContributionDay } from '../hooks/useGithub';
import { useInView } from '../hooks/useInView';
import { GithubIcon } from './BrandIcons';

function Heatmap({ days, total }: { days: ContributionDay[]; total: number | null }) {
  const offset = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  return (
    <figure>
      <div className="heatmap-scroll" tabIndex={0} role="img" aria-label={`GitHub contribution calendar for the last year${total === null ? '' : `: ${total} contributions`}`} ref={(el) => { if (el) el.scrollLeft = el.scrollWidth; }}>
        <div className="heatmap">
          {Array.from({ length: offset }, (_, i) => <i key={`pad-${i}`} className="pad" />)}
          {days.map((d) => <i key={d.date} data-level={d.level} title={`${d.date}: ${d.count}`} />)}
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-muted">
        {total === null ? 'Contributions in the last year' : `${total.toLocaleString()} contributions in the last year`}
      </figcaption>
    </figure>
  );
}

export function GithubActivity() {
  const [ref, near] = useInView<HTMLElement>('600px', true);
  const data = useGithub(near);
  const unavailable = data && data.publicRepos === null && !data.days.length;

  return (
    <section ref={ref} id="github" aria-labelledby="github-title" className="pb-28">
      <div className="shell">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-6 border-t border-line pt-10">
          <div>
            <h2 id="github-title" className="display text-3xl sm:text-5xl">On GitHub</h2>
            <p className="mt-2 text-muted">
              @{site.github.user}
              {data?.publicRepos != null && ` · ${data.publicRepos} public repositories`}
            </p>
          </div>
          <a href={site.github.url} target="_blank" rel="noreferrer" className="btn btn-ghost">
            <GithubIcon /> View profile <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="mt-10 min-h-36" aria-live="polite">
          {!data && <p className="text-muted">Loading activity…</p>}
          {data?.days.length ? <Heatmap days={data.days} total={data.total} /> : null}
          {data && !data.days.length && (
            <p className="placeholder">
              {unavailable ? 'GitHub activity can’t be loaded right now.' : 'The contribution calendar is unavailable right now.'} The profile link above always works.
            </p>
          )}
        </div>

        <ul className="mt-10 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {highlightRepos.map((r) => (
            <li key={r.name}>
              <a href={`${site.github.url}/${r.name}`} target="_blank" rel="noreferrer" className="repo">
                <span className="flex items-center justify-between gap-3 font-mono text-sm">
                  <span className="truncate">{r.name}</span>
                  <ArrowUpRight size={14} className="shrink-0" />
                </span>
                <span className="mt-3 block text-sm text-muted">{r.blurb}</span>
                <span className="mt-4 block font-mono text-[0.65rem] uppercase tracking-widest text-cyan">{r.tech}</span>
              </a>
            </li>
          ))}
        </ul>

        {/* Height is held while loading so sections below do not jump. */}
        {!data && <div className="min-h-[19rem]" />}
        {data?.recent.length ? (
          <div className="mt-10 min-h-[16.5rem]">
            <h3 className="meta">Recently pushed</h3>
            <ul className="mt-2">
              {data.recent.map((r) => (
                <li key={r.name} className="flex justify-between gap-4 border-b border-line py-3 text-sm">
                  <a href={r.url} target="_blank" rel="noreferrer" className="link-line min-w-0 truncate">{r.name}</a>
                  <span className="shrink-0 text-muted">
                    {r.language ? `${r.language} · ` : ''}
                    {new Date(r.pushedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
