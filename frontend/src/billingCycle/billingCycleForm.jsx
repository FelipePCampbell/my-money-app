import { useForm, useFieldArray, Watch } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";

import { create, update, deleted, init } from "./billingCycleActions";
import LabelAndInput from "../components/form/labelAndInput.jsx";
import ItemList from "./itemList.jsx";
import Summary from "./summary.jsx";

function BillingCycleForm({ submitClass, submitLabel }) {
  const dispatch = useDispatch();
  const billingCycle = useSelector((state) => state.billingCycle.selected);
  const tab = useSelector((state) => state.tab.selected);
  const readOnly = tab === "tabDelete";

  const { register, handleSubmit, reset, control, watch } = useForm({
    defaultValues: {
      credits: [{}],
      debts: [{}],
    },
  });

  const {
    fields: creditField,
    append: creditAppend,
    remove: creditRemove,
  } = useFieldArray({
    control,
    name: "credits",
  });

  const {
    fields: debtField,
    append: debtAppend,
    remove: debtRemove,
  } = useFieldArray({
    control,
    name: "debts",
  });

  const credits = watch("credits") || [];
  const debts = watch("debts") || [];

  function calculateSummary() {
    const sum = (total, value) => total + value;
    return {
      sumOfCredits: credits.map((c) => Number(c.value) || 0).reduce(sum, 0),
      sumOfDebts: debts.map((d) => Number(d.value) || 0).reduce(sum, 0),
    };
  }

  const { sumOfCredits, sumOfDebts } = calculateSummary();

  useEffect(() => {
    if (tab === "tabCreate") {
      reset({
        credits: [{}],
        debts: [{}],
      });
    } else if (billingCycle) {
      reset({
        ...billingCycle,
        credits: billingCycle.credits?.length ? billingCycle.credits : [{}],
        debts: billingCycle.debts?.length ? billingCycle.debts : [{}],
      });
    }
  }, [tab, billingCycle, reset]);

  function onSubmit(data) {
    if (tab === "tabDelete") {
      dispatch(deleted(data));
    } else if (data._id) {
      dispatch(update(data));
    } else {
      dispatch(create(data));
    }
    reset();
  }

  function handleCancel() {
    reset({});
    dispatch(init());
  }

  return (
    <form role="form" onSubmit={handleSubmit(onSubmit)}>
      <div className="box-body mt-4">
        <div className="row">
          <LabelAndInput
            name="name"
            label="Nome"
            cols="12 4"
            placeholder="Informe o nome"
            type="text"
            register={register}
            readOnly={readOnly}
          />

          <LabelAndInput
            name="month"
            label="Mês"
            cols="12 4"
            placeholder="Informe o mês"
            type="number"
            register={register}
            readOnly={readOnly}
          />

          <LabelAndInput
            name="year"
            label="Ano"
            cols="12 4"
            placeholder="Informe o ano"
            type="number"
            register={register}
            readOnly={readOnly}
          />

          <Summary credit={sumOfCredits} debt={sumOfDebts} />

          <ItemList
            cols="12 6"
            register={register}
            readOnly={readOnly}
            fields={creditField}
            append={creditAppend}
            remove={creditRemove}
            field="credits"
            legend="Créditos"
          />

          <ItemList
            cols="12 6"
            register={register}
            readOnly={readOnly}
            fields={debtField}
            append={debtAppend}
            remove={debtRemove}
            field="debts"
            legend="Débitos"
            showStatus
          />
        </div>
      </div>

      <div className="box-footer">
        <button type="submit" className={`btn btn-${submitClass} me-1`}>
          {submitLabel}
        </button>
        <button type="button" className="btn btn-cancel" onClick={handleCancel}>
          Cancelar
        </button>
      </div>
    </form>
  );
}

export default BillingCycleForm;
