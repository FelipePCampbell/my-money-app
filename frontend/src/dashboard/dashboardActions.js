import axios from "axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

const BASE_URL = "http://localhost:3000/api";

export const getSummary = createAsyncThunk("dashboard/getSummary", async () => {
  const response = await axios.get(`${BASE_URL}/billingCycles/summary`);
  return response.data;
});
