import { useSelector, useDispatch } from "react-redux";

import { FaPencil } from "react-icons/fa6";
import { FaTrash } from "react-icons/fa";

import { getList, showUpdate, showDelete } from "./billingCycleActions";
import { useEffect } from "react";

function BillingCycleList() {
  const dispatch = useDispatch();
  const list = useSelector((state) => state.billingCycle.list) || [];

  useEffect(() => {
    dispatch(getList());
  }, [dispatch]);

  const renderRow = () => {
    return list.map((bc) => (
      <tr key={bc._id}>
        <td>{bc.name}</td>
        <td>{bc.month}</td>
        <td>{bc.year}</td>
        <td>
          <button
            className="btn btn-warning me-1"
            onClick={() => dispatch(showUpdate(bc))}
          >
            <i>{<FaPencil />}</i>
          </button>
          <button
            className="btn btn-danger"
            onClick={() => dispatch(showDelete(bc))}
          >
            <i>{<FaTrash />}</i>
          </button>
        </td>
      </tr>
    ));
  };

  return (
    <div>
      <table className="table">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Mês</th>
            <th>Ano</th>
            <th className="tabel-actions">Ações</th>
          </tr>
        </thead>
        <tbody>{renderRow()}</tbody>
      </table>
    </div>
  );
}

export default BillingCycleList;
