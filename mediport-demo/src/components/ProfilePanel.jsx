import avatar from '../assets/icons/avatar-user03a.svg';
import './ProfilePanel.css';

export default function ProfilePanel({ name, meta }) {
  return (
    <section className="profile" aria-label="Patient">
      <div className="profile__avatar" aria-hidden="true">
        <img src={avatar} width="71.1156" height="87.9528" alt="" />
      </div>
      <div className="profile__text">
        <h1 className="profile__name">{name}</h1>
        <p className="profile__meta">
          {meta.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
      </div>
    </section>
  );
}
