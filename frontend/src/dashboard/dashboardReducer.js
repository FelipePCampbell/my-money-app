import { createSlice } from "@reduxjs/toolkit";
import { getSummary } from "./dashboardActions";

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState: { summary: {} },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getSummary.fulfilled, (state, action) => {
      state.summary = action.payload;
    });
  },
});

export default dashboardSlice.reducer;
