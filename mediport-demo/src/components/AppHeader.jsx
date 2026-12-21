import backIcon from '../assets/icons/expand-left.svg';
import searchIcon from '../assets/icons/search.svg';
import menuIcon from '../assets/icons/menu.svg';
import './AppHeader.css';

export default function AppHeader({ onBack }) {
  return (
    <header className="app-header">
      <button className="icon-btn" onClick={onBack} aria-label="Back">
        <img src={backIcon} width="24" height="24" alt="" />
      </button>
      <div className="app-header__actions">
        <button className="icon-btn" aria-label="Search">
          <img src={searchIcon} width="24" height="24" alt="" />
        </button>
        <button className="icon-btn" aria-label="Menu">
          <img src={menuIcon} width="32" height="32" alt="" />
        </button>
      </div>
    </header>
  );
}
