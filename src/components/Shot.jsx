export default function Shot({ img }) {
  if (img.src) return <figure className="shot"><img src={img.src} alt={img.label} loading="lazy" /><figcaption>{img.label}</figcaption></figure>;
  return (
    <figure className={`shot ph ${img.variant}`}>
      <div className="ph-box" role="img" aria-label={`Placeholder: ${img.label}`}>
        <span className="tag">{img.variant === 'old' ? 'Before' : 'After'}</span>
        <span>Image placeholder</span>
      </div>
      <figcaption>{img.label}</figcaption>
    </figure>
  );
}
