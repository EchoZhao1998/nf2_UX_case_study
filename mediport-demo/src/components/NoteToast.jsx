import warningIcon from '../assets/icons/warning.svg';
import './NoteToast.css';

export default function NoteToast({ children }) {
  return (
    <aside className="note-toast" role="note">
      <img src={warningIcon} width="24" height="24" alt="" />
      <p>{children}</p>
    </aside>
  );
}
