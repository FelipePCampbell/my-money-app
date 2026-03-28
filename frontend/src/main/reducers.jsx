import { combineReducers } from "@reduxjs/toolkit";

import DashboardReducer from "../dashboard/dashboardReducer";
import TabReducer from "../components/tab/tabReducer";
import BillingCycleReducer from "../billingCycle/billingCycleReducer";

const rootReducer = combineReducers({
  dashboard: DashboardReducer,
  tab: TabReducer,
  billingCycle: BillingCycleReducer,
});

export default rootReducer;
