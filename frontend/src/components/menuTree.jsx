import { useState, useEffect } from "react";
import { FaChevronLeft } from "react-icons/fa";

function MenuTree({ label, icon, children, sidebarCollapsed }) {
  const [open, setOpen] = useState(false);

  // close the treeview when the sidebar collapsed
  useEffect(() => {
    if (sidebarCollapsed) {
      setOpen(false);
    }
  }, [sidebarCollapsed]);

  return (
    <li className={`nav-item ${open ? "menu-open" : ""}`}>
      <button
        type="button"
        className="nav-link d-flex align-items-center"
        onClick={(e) => {
          e.preventDefault();
          setOpen(!open);
        }}
      >
        {icon && <span className="menu-icon me-2">{icon}</span>}
        <span className="menu-text">{label}</span>
        <FaChevronLeft className="ms-auto nav-chevron" />
      </button>
      {open && <ul className="nav nav-treeview">{children}</ul>}
    </li>
  );
}

export default MenuTree;
