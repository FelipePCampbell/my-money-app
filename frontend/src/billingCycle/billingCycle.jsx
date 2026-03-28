import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import Content from "../components/content.jsx";
import ContentHeader from "../components/contentHeader.jsx";
import Tabs from "../components/tab/tabs.jsx";
import TabsContent from "../components/tab/tabsContent.jsx";
import TabsHeader from "../components/tab/tabsHeader.jsx";
import TabHeader from "../components/tab/tabHeader.jsx";
import TabContent from "../components/tab/tabContent.jsx";
import { selectTab, showTabs } from "../components/tab/tabActions.js";
import List from "./billingCycleList.jsx";
import Form from "./billingCycleForm.jsx";

import { FaBars } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";
import { FaPencil } from "react-icons/fa6";
import { FaTrash } from "react-icons/fa";

function BillingCycle() {
  const dispatch = useDispatch();
  const tab = useSelector((state) => state.tab.selected);

  useEffect(() => {
    dispatch(selectTab("tabList"));
  }, [dispatch]);

  useEffect(() => {
    dispatch(showTabs("tabList", "tabCreate"));
  }, [dispatch]);

  return (
    <div>
      <ContentHeader title="Ciclos de Pagamento" small="Cadastro" />
      <Content>
        <Tabs>
          <TabsHeader>
            <TabHeader label="Listar" icon={<FaBars />} target="tabList" />
            <TabHeader label="Incluir" icon={<FaPlus />} target="tabCreate" />
            <TabHeader label="Alterar" icon={<FaPencil />} target="tabUpdate" />
            <TabHeader label="Excluir" icon={<FaTrash />} target="tabDelete" />
          </TabsHeader>
          <TabsContent>
            <TabContent id="tabList">
              <List />
            </TabContent>
            <TabContent id="tabCreate">
              <Form key={tab} submitLabel="Submit" submitClass="primary" />
            </TabContent>
            <TabContent id="tabUpdate">
              <Form key={tab} submitLabel="Alterar" submitClass="info" />
            </TabContent>
            <TabContent id="tabDelete">
              <Form key={tab} submitLabel="Delete" submitClass="danger" />
            </TabContent>
          </TabsContent>
        </Tabs>
      </Content>
    </div>
  );
}

export default BillingCycle;
