import './AccommodationsPanel.css';

/** Shown first after identity: how clinicians should communicate with this patient. */
export default function AccommodationsPanel({ intro, items }) {
  return (
    <section className="accom" aria-labelledby="accom-title">
      <h2 id="accom-title" className="accom__title">Communication Accommodations</h2>
      <p className="accom__intro">{intro}</p>
      <ul className="accom__list">
        {items.map((it) => (
          <li key={it.title} className="accom__item">
            <p className="accom__item-title">
              <span aria-hidden="true">{it.icon} </span>
              {it.title}
            </p>
            <p className="accom__item-detail">{it.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
