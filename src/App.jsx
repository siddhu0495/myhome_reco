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
      <Nav projects={projects} name={meta.designer} />
      <main id="main">
        <Hero hero={hero} />
        <Context context={context} process={process} />
        <section id="work" className="section" aria-labelledby="work-h">
          <div className="wrap">
            <p className="eyebrow">Project highlights</p>
            <h2 id="work-h">Three journeys. Measurable results.</h2>
          </div>
          {projects.map((p, i) => <CaseStudy key={p.id} project={p} index={i + 1} />)}
        </section>
        <Testimonials items={testimonials} />
      </main>
      <footer className="footer">
        <div className="wrap">
          <p>© {new Date().getFullYear()} {meta.designer} · {meta.role}</p>
          <p className="muted small">{meta.draftNote}</p>
        </div>
      </footer>
    </>
  );
}
