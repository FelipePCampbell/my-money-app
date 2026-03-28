import { NavLink } from "react-router-dom";

function MenuItem({ path, label, icon }) {
  return (
    <li className="nav-item">
      <NavLink to={path} className="nav-link d-flex align-items-center">
        {icon && <span className="menu-icon me-2">{icon}</span>}
        <span className="menu-text">{label}</span>
      </NavLink>
    </li>
  );
}

export default MenuItem;
