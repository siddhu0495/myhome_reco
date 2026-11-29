import Draft from './Draft.jsx';

export default function Hero({ hero }) {
  return (
    <section id="top" className="hero wrap" aria-labelledby="hero-h">
      <p className="kicker">{hero.eyebrow}</p>
      <h1 id="hero-h">{hero.title}</h1>
      <p className="intro">{hero.summary}</p>
      <dl className="figures">
        {hero.metrics.map((m) => (
          <div key={m.id}>
            <dt>{m.prefix}{m.value}{m.suffix}{m.draft && <Draft />}</dt>
            <dd>{m.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
