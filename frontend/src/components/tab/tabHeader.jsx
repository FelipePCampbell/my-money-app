import { useDispatch, useSelector } from "react-redux";

import If from "../operator/if.jsx";
import { selectTab } from "./tabActions.js";

function TabHeader({ target, icon, label }) {
  const dispatch = useDispatch();
  const selectedTab = useSelector((state) => state.tab.selected);
  const visibleTab = useSelector((state) => state.tab.visible);

  const selected = selectedTab === target;
  const visible = visibleTab[target];

  return (
    <If test={visible}>
      <li className={`nav-link ${selected ? "active" : ""}`}>
        <a
          className="nav-link me-2"
          href="javascript:;"
          data-bs-toggle="tab"
          onClick={(e) => {
            e.preventDefault();
            dispatch(selectTab(target));
          }}
          data-bs-target={`#${target}`}
        >
          {icon && <span className="ms-2 me-2">{icon}</span>}
          {label}
        </a>
      </li>
    </If>
  );
}

export default TabHeader;
