const INITIAL_STATE = { list: [], selected: null };

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case "BILLING_CYCLES_FETCHED":
      return { ...state, list: action.payload };

    case "BILLING_CYCLES_SELECTED":
      return { ...state, selected: action.payload };

    default:
      return state;
  }
};
