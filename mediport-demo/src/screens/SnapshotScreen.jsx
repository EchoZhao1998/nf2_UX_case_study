import ProfilePanel from '../components/ProfilePanel.jsx';
import AccommodationsPanel from '../components/AccommodationsPanel.jsx';
import TimelineCard from '../components/TimelineCard.jsx';
import NoteToast from '../components/NoteToast.jsx';
import { Segments } from '../components/RichText.jsx';
import './SnapshotScreen.css';

/**
 * Consultation Snapshot (Figma 2235:3775).
 * Order (HANDOVER §3): identity → communication accommodations → current
 * concern → key facts → timeline with source docs.
 */
export default function SnapshotScreen({ patient }) {
  return (
    <div className="snapshot">
      <ProfilePanel name={patient.name} meta={patient.meta} />

      <AccommodationsPanel {...patient.accommodations} />

      <section className="snap-section" aria-labelledby="concern-h">
        <h2 id="concern-h" className="snap-section__title">Current Concern</h2>
        <p className="snap-section__text">
          <Segments value={patient.currentConcern} />
        </p>
      </section>

      <section className="snap-section" aria-labelledby="facts-h">
        <h2 id="facts-h" className="snap-section__title">Key Clinical Facts</h2>
        <ul className="snap-section__list">
          {patient.keyFacts.map((f, i) => (
            <li key={i}>
              <Segments value={f} />
            </li>
          ))}
        </ul>
      </section>

      <section className="snap-section" aria-labelledby="timeline-h">
        <h2 id="timeline-h" className="snap-section__title">Medical Timeline</h2>
        <ol className="timeline">
          {patient.timeline.map((e) => (
            <li key={e.id}>
              <TimelineCard entry={e} />
            </li>
          ))}
        </ol>
      </section>

      {patient.note && <NoteToast>{patient.note}</NoteToast>}
    </div>
  );
}
