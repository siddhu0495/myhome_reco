export default function Nav({ projects, meta }) {
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a href="#top" className="brand">{meta.designer}</a>
        <nav aria-label="Sections">
          <ul>
            {projects.map((p, i) => <li key={p.id}><a href={`#${p.id}`}>{String(i + 1).padStart(2, '0')}</a></li>)}
            <li><a href="#praise">Words</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
