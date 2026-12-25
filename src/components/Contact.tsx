import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react';
import { site } from '../data/site';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { Magnetic } from './Magnetic';
import { Words } from './SectionHeading';

export function Contact() {
  const [copied, setCopied] = useState<'idle' | 'ok' | 'fail'>('idle');
  const email: string = site.email;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied('ok');
    } catch {
      setCopied('fail');
    }
    setTimeout(() => setCopied('idle'), 2200);
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="contact section">
      <div className="shell text-center">
        <p className="eyebrow justify-center" data-reveal>
          <span className="text-cyan">06</span> Contact
        </p>
        <h2 id="contact-title" data-words className="display mx-auto mt-6 max-w-[14ch] text-[clamp(2.6rem,8.4vw,7.5rem)] leading-[0.94]">
          <Words text="HAVE AN IDEA? LET’S BUILD IT." />
        </h2>

        <div data-reveal className="mt-12 flex flex-col items-center gap-4">
          {email ? (
            <>
              <Magnetic strength={0.15}>
                <a href={`mailto:${email}`} className="mail-cta">
                  <Mail size={22} /> <span>{email}</span>
                </a>
              </Magnetic>
              <button type="button" onClick={copy} className="btn btn-ghost">
                {copied === 'ok' ? <Check size={15} /> : <Copy size={15} />}
                {copied === 'ok' ? 'Copied' : copied === 'fail' ? 'Press Ctrl/⌘+C' : 'Copy email'}
              </button>
              <span className="sr-only" role="status">{copied === 'ok' ? 'Email address copied' : ''}</span>
            </>
          ) : (
            <>
              <Magnetic strength={0.15}>
                <a href={site.linkedin} target="_blank" rel="noreferrer" className="mail-cta">
                  <LinkedinIcon size={22} /> <span>Message me on LinkedIn</span>
                </a>
              </Magnetic>
              <p className="text-sm text-muted">Email address coming soon.</p>
            </>
          )}
        </div>

        <ul data-reveal className="mt-14 flex flex-wrap justify-center gap-3">
          <li><a className="btn btn-ghost" href={site.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon /> LinkedIn <ArrowUpRight size={14} /></a></li>
          <li><a className="btn btn-ghost" href={site.github.url} target="_blank" rel="noreferrer"><GithubIcon /> GitHub <ArrowUpRight size={14} /></a></li>
          <li><a className="btn btn-ghost" href={site.resume.href} download={site.resume.fileName}><Download size={16} /> Résumé</a></li>
        </ul>
      </div>
    </section>
  );
}
