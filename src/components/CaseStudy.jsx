import { useState } from 'react';
import Shot from './Shot.jsx';
import Draft from './Draft.jsx';

const STEPS = [
  ['situation', 'S', 'Situation'],
  ['task', 'T', 'Task'],
  ['action', 'A', 'Action'],
  ['result', 'R', 'Result'],
];

export default function CaseStudy({ project, index }) {
  const [tab, setTab] = useState('situation');
  const [view, setView] = useState('new');
  const { star } = project;
  const shots = project.images.filter((i) => view === 'all' || i.variant === view);
  const onKey = (e, i) => {
    if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    const next = STEPS[(i + (e.key === 'ArrowRight' ? 1 : 3)) % 4][0];
    setTab(next);
    document.getElementById(`${project.id}-tab-${next}`)?.focus();
  };
  const body = star[tab];
  return (
    <article id={project.id} className="case" aria-labelledby={`${project.id}-h`}>
      <div className="wrap">
        <header className="case-head">
          <span className="case-num">0{index}</span>
          <div>
            <h3 id={`${project.id}-h`}>{project.name}</h3>
            <p className="muted">{project.tagline}</p>
          </div>
        </header>

        <div className="impact-band">
          <p className="impact-title">{project.headline}</p>
          <ul>
            {project.impact.map((m) => (
              <li key={m.label}><strong>{m.value}</strong><span>{m.label}{m.draft && <Draft />}</span></li>
            ))}
          </ul>
        </div>

        <div className="star">
          <div role="tablist" aria-label={`${project.name} STAR breakdown`} className="tabs">
            {STEPS.map(([k, l, name], i) => (
              <button key={k} id={`${project.id}-tab-${k}`} role="tab" aria-selected={tab === k}
                aria-controls={`${project.id}-panel`} tabIndex={tab === k ? 0 : -1}
                onClick={() => setTab(k)} onKeyDown={(e) => onKey(e, i)} className={tab === k ? 'on' : ''}>
                <span className="letter">{l}</span>{name}
              </button>
            ))}
          </div>
          <div id={`${project.id}-panel`} role="tabpanel" aria-labelledby={`${project.id}-tab-${tab}`} className={`panel ${tab}`}>
            {Array.isArray(body)
              ? <ol className="actions">{body.map((a) => <li key={a}>{a}</li>)}</ol>
              : <p>{body}{body.startsWith('DRAFT') && <Draft />}</p>}
          </div>
        </div>

        <div className="shots-head">
          <p className="eyebrow">Before / after</p>
          <div className="seg" role="group" aria-label="Filter screens">
            {[['old', 'Before'], ['new', 'After'], ['all', 'All']].map(([k, l]) => (
              <button key={k} aria-pressed={view === k} onClick={() => setView(k)}>{l}</button>
            ))}
          </div>
        </div>
        <div className="shots">{shots.map((img) => <Shot key={img.label} img={img} />)}</div>
      </div>
    </article>
  );
}
