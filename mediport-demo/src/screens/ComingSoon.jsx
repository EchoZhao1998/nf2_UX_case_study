export default function ComingSoon({ title }) {
  return (
    <div style={{ padding: '48px 24px', textAlign: 'center', color: 'var(--neutral-500)' }}>
      <h2 style={{ font: 'var(--type-h2)', color: 'var(--primary-700)', marginBottom: 8 }}>{title}</h2>
      <p>This section is coming in the next build.</p>
    </div>
  );
}
