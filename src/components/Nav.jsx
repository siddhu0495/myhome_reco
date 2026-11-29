export default function Nav({ projects, name }) {
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a href="#top" className="brand">{name}<span>.ux</span></a>
        <nav aria-label="Case studies">
          <ul>
            {projects.map((p) => <li key={p.id}><a href={`#${p.id}`}>{p.name.split(' &')[0]}</a></li>)}
            <li><a href="#praise">Praise</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
