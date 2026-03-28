import axios from "axios";
import { toast } from "react-toastify";

import { selectTab, showTabs } from "../components/tab/tabActions";

const BASE_URL = "http://localhost:3000/api";

export function getList() {
  return async (dispatch) => {
    const response = await axios.get(`${BASE_URL}/billingCycles`);

    dispatch({
      type: "BILLING_CYCLES_FETCHED",
      payload: response.data,
    });
  };
}

function submit(values, method) {
  return async (dispatch) => {
    const id = values._id ? values._id : "";

    try {
      await axios[method](`${BASE_URL}/billingCycles/${id}`, values);

      toast.success("Operação realizada com sucesso!");

      dispatch(init());
    } catch (error) {
      toast.error("Erro", error);
    }
  };
}

export function create(values) {
  return submit(values, "post");
}

export function update(values) {
  return submit(values, "put");
}

export function deleted(values) {
  return submit(values, "delete");
}

export function showUpdate(billingCycle) {
  return (dispatch) => {
    dispatch({
      type: "BILLING_CYCLES_SELECTED",
      payload: billingCycle,
    });

    dispatch(showTabs("tabUpdate"));
    dispatch(selectTab("tabUpdate"));
  };
}

export function showDelete(billingCycle) {
  return (dispatch) => {
    dispatch({
      type: "BILLING_CYCLES_SELECTED",
      payload: billingCycle,
    });

    dispatch(showTabs("tabDelete"));
    dispatch(selectTab("tabDelete"));
  };
}

export function init() {
  return async (dispatch) => {
    dispatch({
      type: "BILLING_CYCLES_SELECTED",
      payload: null,
    });

    dispatch(showTabs("tabList", "tabCreate"));
    dispatch(selectTab("tabList"));
    dispatch(getList());
  };
}
