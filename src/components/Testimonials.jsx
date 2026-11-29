import Draft from './Draft.jsx';

export default function Testimonials({ items }) {
  const feat = items.find((t) => t.featured) || items[0];
  const rest = items.filter((t) => t !== feat);
  return (
    <section id="praise" className="wrap block" aria-labelledby="praise-h">
      <h2 id="praise-h" className="sr">What colleagues say</h2>
      <blockquote className="pull">
        <p>{feat.quote}</p>
        <footer>{feat.role}{feat.draft && <Draft />}</footer>
      </blockquote>
      <ul className="quotes">
        {rest.map((t) => (
          <li key={t.quote}><blockquote><p>{t.quote}</p><footer>{t.role}{t.draft && <Draft />}</footer></blockquote></li>
        ))}
      </ul>
    </section>
  );
}
