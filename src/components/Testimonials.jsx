import Draft from './Draft.jsx';

export default function Testimonials({ items }) {
  const [feat, ...rest] = [...items].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  return (
    <section id="praise" className="section alt" aria-labelledby="praise-h">
      <div className="wrap">
        <p className="eyebrow">Recommendations</p>
        <h2 id="praise-h">What colleagues say</h2>
        <blockquote className="feat">
          <p>“{feat.quote}”</p>
          <footer>— {feat.role}{feat.draft && <Draft />}</footer>
        </blockquote>
        <ul className="quotes">
          {rest.map((t) => (
            <li key={t.quote}><blockquote><p>“{t.quote}”</p><footer>— {t.role}{t.draft && <Draft />}</footer></blockquote></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
