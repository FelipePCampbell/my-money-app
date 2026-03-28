import Menu from "../menu.jsx";

function SideBar({ sidebarCollapsed }) {
  return (
    <aside
      className="app-sidebar bg-body-secondary shadow"
      data-bs-theme="dark"
    >
      <div className="sidebar-wrapper">
        <Menu sidebarCollapsed={sidebarCollapsed} />
      </div>
    </aside>
  );
}

export default SideBar;
