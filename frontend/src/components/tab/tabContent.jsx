import { useSelector } from "react-redux";

import If from "../operator/if.jsx";

function TabContent({ children, id }) {
  const selectedTab = useSelector((state) => state.tab.selected);
  const visibleTab = useSelector((state) => state.tab.visible);

  const selected = selectedTab === id;
  const visible = visibleTab[id];

  return (
    <If test={visible}>
      <div id={id} className={`tab-pane ${selected ? "active" : ""}`}>
        {children}
      </div>
    </If>
  );
}

export default TabContent;
