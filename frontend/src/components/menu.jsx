import { AiOutlineDashboard } from "react-icons/ai";
import { FaEdit } from "react-icons/fa";
import { IoLogoUsd } from "react-icons/io";

import MenuItem from "./menuItem";
import MenuTree from "./menuTree";

function Menu({ sidebarCollapsed }) {
  return (
    <div className="sidebar-wrapper">
      <nav className="mt-2">
        <ul
          className="nav sidebar-menu flex-column"
          data-lte-toggle="treeview"
          role="menu"
        >
          <MenuItem
            path="/"
            label="Dashboard"
            icon={<AiOutlineDashboard size={24} />}
          />
          <MenuTree
            label="Cadastro"
            icon={<FaEdit size={24} />}
            sidebarCollapsed={sidebarCollapsed}
          >
            <MenuItem
              path="/billingCycle"
              label="Ciclos de Pagamento"
              icon={<IoLogoUsd size={24} />}
            />
          </MenuTree>
        </ul>
      </nav>
    </div>
  );
}

export default Menu;
