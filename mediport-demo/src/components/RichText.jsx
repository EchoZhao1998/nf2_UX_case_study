/** Renders "plain" | { b } | { u } segments from data/patient.js */
export function Segments({ value }) {
  const parts = Array.isArray(value) ? value : [value];
  return parts.map((seg, i) => {
    if (typeof seg === 'string') return <span key={i}>{seg}</span>;
    if (seg.b) return <strong key={i}>{seg.b}</strong>;
    if (seg.u) return <span key={i} className="term">{seg.u}</span>;
    return null;
  });
}
