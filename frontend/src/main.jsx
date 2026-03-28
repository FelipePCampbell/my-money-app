import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import "./common/template/dependencies.js";

import reducers from "./main/reducers.jsx";
import App from "./main/app.jsx";

const store = configureStore({
  reducer: reducers,
  devTools: true,
});

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <StrictMode>
      <App />
    </StrictMode>
  </Provider>,
);
