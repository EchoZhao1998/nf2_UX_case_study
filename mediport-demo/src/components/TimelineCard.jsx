import { useId, useState } from 'react';
import infoIcon from '../assets/icons/info-fill.svg';
import linkIcon from '../assets/icons/link-alt.svg';
import { Segments } from './RichText.jsx';
import './TimelineCard.css';

export default function TimelineCard({ entry }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const isLink = entry.action === 'link';
  const label = `${isLink ? 'Linked documents' : 'Source documents'} for ${
    entry.month ? `${entry.month} ` : ''
  }${entry.year}`;

  return (
    <article className="tl-card">
      <p className="tl-card__date">
        {entry.month && <>{entry.month} </>}
        <strong>{entry.year}</strong>
      </p>
      <h3 className="tl-card__place">{entry.place}</h3>
      <div className="tl-card__body">
        {entry.body.map((para, i) => (
          <p key={i}>
            <Segments value={para} />
          </p>
        ))}
      </div>

      {open && (
        <ul id={panelId} className="tl-card__sources">
          {entry.sources.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      )}

      <button
        className="tl-card__action"
        aria-label={label}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <img src={isLink ? linkIcon : infoIcon} width="24" height="24" alt="" />
      </button>
    </article>
  );
}
