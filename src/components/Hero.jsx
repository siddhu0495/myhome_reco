import CountUp from './CountUp.jsx';
import Draft from './Draft.jsx';

export default function Hero({ hero }) {
  return (
    <section id="top" className="hero" aria-labelledby="hero-h">
      <div className="wrap">
        <p className="eyebrow light">{hero.eyebrow}</p>
        <h1 id="hero-h">{hero.title}</h1>
        <p className="lead">{hero.summary}</p>
        <ul className="metrics" aria-label="Business impact">
          {hero.metrics.map((m) => (
            <li key={m.id} className="metric">
              <strong><CountUp value={m.value} prefix={m.prefix} suffix={m.suffix} /></strong>
              <span>{m.label}</span>
              <em>{m.source}{m.draft && <Draft />}</em>
            </li>
          ))}
        </ul>
        <a className="btn" href="#work">See the case studies ↓</a>
      </div>
    </section>
  );
}
