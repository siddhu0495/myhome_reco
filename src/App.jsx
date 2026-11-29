import content from './data/content.json';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Context from './components/Context.jsx';
import CaseStudy from './components/CaseStudy.jsx';
import Testimonials from './components/Testimonials.jsx';

export default function App() {
  const { meta, hero, context, process, projects, testimonials } = content;
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav projects={projects} meta={meta} />
      <main id="main">
        <Hero hero={hero} />
        <Context context={context} process={process} />
        <section id="work" aria-label="Case studies">
          {projects.map((p, i) => <CaseStudy key={p.id} project={p} index={i + 1} total={projects.length} />)}
        </section>
        <Testimonials items={testimonials} />
      </main>
      <footer className="footer wrap">
        <span>{meta.designer} — {meta.role}</span>
        <span className="note">† Draft copy. Verify before external use.</span>
      </footer>
    </>
  );
}
