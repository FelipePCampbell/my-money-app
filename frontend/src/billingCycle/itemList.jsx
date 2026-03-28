import Grid from "../components/layout/grid.jsx";
import Input from "../components/form/input.jsx";
import If from "../components/operator/if.jsx";

import { FaPlus } from "react-icons/fa";
import { FaClone } from "react-icons/fa";
import { FaTrash } from "react-icons/fa";

function ItemList({
  cols,
  register,
  readOnly,
  fields,
  append,
  remove,
  field,
  legend,
  showStatus = false,
}) {
  function renderRows() {
    return fields.map((item, index) => (
      <tr key={item.id}>
        <td>
          <Input
            register={register}
            name={`${field}.${index}.name`}
            placeholder="Informe o nome"
            readOnly={readOnly}
          />
        </td>
        <td>
          <Input
            type="number"
            register={register}
            name={`${field}.${index}.value`}
            placeholder="Informe o valor"
            readOnly={readOnly}
          />
        </td>

        <If test={showStatus}>
          <td>
            <Input
              register={register}
              name={`${field}.${index}.status`}
              placeholder="Informe o status"
              readOnly={readOnly}
            />
          </td>
        </If>

        <td className="text-nowrap">
          <button
            type="button"
            onClick={() => append({ name: "", value: "", status: "" })}
            className="btn btn-success me-1"
          >
            {<FaPlus />}
          </button>
          <button
            type="button"
            onClick={() => {
              const { id, ...clone } = item;
              append(clone);
            }}
            className="btn btn-warning me-1"
          >
            {<FaClone />}
          </button>
          <button
            type="button"
            onClick={() => {
              if (fields.length > 1) {
                remove(index);
              }
            }}
            className="btn btn-danger"
          >
            {<FaTrash />}
          </button>
        </td>
      </tr>
    ));
  }

  return (
    <Grid cols={cols}>
      <fieldset>
        <legend>{legend}</legend>
        <table className="table">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Valor</th>
              <If test={showStatus}>
                <th>Status</th>
              </If>
              <th className="tabel-actions">Ação</th>
            </tr>
          </thead>
          <tbody>{renderRows()}</tbody>
        </table>
      </fieldset>
    </Grid>
  );
}

export default ItemList;
