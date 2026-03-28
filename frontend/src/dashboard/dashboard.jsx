import { useEffect } from "react";
import { getSummary } from "./dashboardActions.js";
import { useSelector, useDispatch } from "react-redux";

import ContentHeader from "../components/contentHeader.jsx";
import Content from "../components/content.jsx";
import ValueBox from "../components/widget/valueBox.jsx";
import Row from "../components/layout/row.jsx";

import { BsBank2 } from "react-icons/bs";
import { FaCreditCard } from "react-icons/fa";
import { FaMoneyBillAlt } from "react-icons/fa";

function Dashboard() {
  const dispatch = useDispatch();
  const summary = useSelector((state) => state.dashboard.summary);

  useEffect(() => {
    dispatch(getSummary());
  }, []);

  const { credit = 0, debt = 0 } = summary || {};

  return (
    <div>
      <ContentHeader title="Dashboard" small="Versão 1.0" />
      <Content>
        <Row>
          <ValueBox
            cols="12 4"
            color="success"
            icon={<BsBank2 size={100} />}
            value={`R$ ${credit}`}
            text="Total de Créditos"
          />
          <ValueBox
            cols="12 4"
            color="danger"
            icon={<FaCreditCard size={100} />}
            value={`R$ ${debt}`}
            text="Total de Débitos"
          />
          <ValueBox
            cols="12 4"
            color="primary"
            icon={<FaMoneyBillAlt size={100} />}
            value={`R$ ${credit - debt}`}
            text="Valor Consolidado"
          />
        </Row>
      </Content>
    </div>
  );
}

export default Dashboard;
