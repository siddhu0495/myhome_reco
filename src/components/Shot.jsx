export default function Shot({ img, wide }) {
  const cap = <figcaption><span>{img.variant === 'old' ? 'Before' : 'After'}</span>{img.label.split('—')[1] || img.label}</figcaption>;
  return (
    <figure className={`shot ${wide ? 'wide' : ''}`}>
      {img.src
        ? <img src={img.src} alt={img.label} loading="lazy" />
        : <div className="frame" role="img" aria-label={`Screen placeholder: ${img.label}`}><span>{img.label}</span></div>}
      {cap}
    </figure>
  );
}
