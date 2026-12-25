import { useScrollReveals } from '../animations/useScrollReveals';
import { About } from './About';
import { Achievements } from './Achievements';
import { Contact } from './Contact';
import { Experience } from './Experience';
import { GithubActivity } from './GithubActivity';
import { Projects } from './Projects';
import { Skills } from './Skills';

/** Everything under the hero. Rendered in a transition so first paint and input are not blocked. */
export function BelowFold() {
  useScrollReveals();
  return (
    <>
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <GithubActivity />
        <Contact />
    </>
  );
}
