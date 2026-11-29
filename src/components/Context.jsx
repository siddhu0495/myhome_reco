export default function Context({ context, process }) {
  return (
    <section className="section alt" aria-labelledby="ctx-h">
      <div className="wrap grid2">
        <div>
          <p className="eyebrow">The challenge</p>
          <h2 id="ctx-h">From FinServices to FinTech</h2>
          <p><b>Situation.</b> {context.situation}</p>
          <p><b>Goal.</b> {context.goal}</p>
        </div>
        <div>
          <p className="eyebrow">My role</p>
          <ol className="role">{context.role.map((r) => <li key={r}>{r}</li>)}</ol>
        </div>
      </div>
      <div className="wrap">
        <ol className="process" aria-label="How I work">
          {process.map((p, i) => (
            <li key={p.step}><span className="pnum">{String(i + 1).padStart(2, '0')}</span><b>{p.step}</b><p>{p.text}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
