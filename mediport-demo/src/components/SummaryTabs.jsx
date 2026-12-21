import './SummaryTabs.css';

export const TABS = [
  { id: 'snapshot', label: 'Snapshot' },
  { id: 'symptom', label: 'Symptom' },
  { id: 'background', label: 'Medical Background' },
];

export default function SummaryTabs({ active, onChange }) {
  return (
    <nav className="sum-tabs" role="tablist" aria-label="Consultation summary sections">
      {TABS.map((t) => (
        <button
          key={t.id}
          role="tab"
          aria-selected={active === t.id}
          className={`sum-tab${active === t.id ? ' is-active' : ''}`}
          onClick={() => onChange(t.id)}
        >
          {t.label}
        </button>
      ))}
    </nav>
  );
}
