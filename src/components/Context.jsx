export default function Context({ context, process }) {
  return (
    <section className="wrap block" aria-labelledby="ctx-h">
      <div className="split">
        <h2 id="ctx-h">The brief</h2>
        <div>
          <p className="big">{context.situation} {context.goal}</p>
          <h3 className="label">What I owned</h3>
          <ol className="lines">{context.role.map((r) => <li key={r}>{r}</li>)}</ol>
          <h3 className="label">How I work</h3>
          <ol className="steps">
            {process.map((p) => <li key={p.step}><b>{p.step}</b> {p.text}</li>)}
          </ol>
        </div>
      </div>
    </section>
  );
}
