import Grid from "../components/layout/grid.jsx";
import Row from "../components/layout/row.jsx";
import ValueBox from "../components/widget/valueBox.jsx";

import { BsBank2 } from "react-icons/bs";
import { FaCreditCard } from "react-icons/fa";
import { FaMoneyBillAlt } from "react-icons/fa";

function Summary({ credit, debt }) {
  return (
    <Grid cols="12">
      <fieldset>
        <legend>Resumo</legend>
        <Row>
          <ValueBox
            cols="12 4"
            color="green"
            icon={<BsBank2 size={100} />}
            value={`R$ ${credit}`}
            text="Total de Créditos"
          />
          <ValueBox
            cols="12 4"
            color="red"
            icon={<FaCreditCard size={100} />}
            value={`R$ ${debt}`}
            text="Total de Débitos"
          />
          <ValueBox
            cols="12 4"
            color="blue"
            icon={<FaMoneyBillAlt size={100} />}
            value={`R$ ${credit - debt}`}
            text="Valor Consolidado"
          />
        </Row>
      </fieldset>
    </Grid>
  );
}

export default Summary;
