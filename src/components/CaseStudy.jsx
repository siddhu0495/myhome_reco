import Shot from './Shot.jsx';
import Draft from './Draft.jsx';

const ROWS = [['situation', 'Situation'], ['task', 'Task'], ['action', 'Action'], ['result', 'Result']];

export default function CaseStudy({ project, index, total }) {
  const { star, images } = project;
  const lead = images.find((i) => i.variant === 'new') || images[0];
  const rest = images.filter((i) => i !== lead);
  return (
    <article id={project.id} className="case" aria-labelledby={`${project.id}-h`}>
      <div className="wrap">
        <p className="kicker">{String(index).padStart(2, '0')} / {String(total).padStart(2, '0')}</p>
        <h2 id={`${project.id}-h`}>{project.name}</h2>
        <p className="tag">{project.headline}</p>
        {project.impact.length > 0 && (
          <dl className="figures small">
            {project.impact.map((m) => <div key={m.label}><dt>{m.value}{m.draft && <Draft />}</dt><dd>{m.label}</dd></div>)}
          </dl>
        )}
      </div>
      <div className="wrap-wide"><Shot img={lead} wide /></div>
      <div className="wrap">
        <dl className="star">
          {ROWS.map(([k, label]) => (
            <div key={k} className={k}>
              <dt>{label}</dt>
              <dd>
                {Array.isArray(star[k])
                  ? <ol>{star[k].map((a) => <li key={a}>{a}</li>)}</ol>
                  : <p>{star[k]}{k === 'result' && star.resultDraft && <Draft />}</p>}
              </dd>
            </div>
          ))}
        </dl>
        <div className="pair">{rest.map((img) => <Shot key={img.label} img={img} />)}</div>
      </div>
    </article>
  );
}
