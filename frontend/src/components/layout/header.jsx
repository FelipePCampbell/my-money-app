import { FaBars, FaMoneyBillWave } from "react-icons/fa";

function Header({ onToggle }) {
  return (
    <nav className="app-header navbar navbar-expand bg-dark">
      <ul className="navbar-nav">
        <li className="nav-item">
          <button className="btn nav-link" onClick={onToggle}>
            <FaBars />
          </button>
        </li>
      </ul>

      <span className="navbar-brand ms-3 text-white">
        <FaMoneyBillWave className="me-2" />
        <b>My</b> Money
      </span>
    </nav>
  );
}

export default Header;
