import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./components/Header.jsx";
import ImsFooter from "./components/ImsFooter.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Header></Header>
    <App />
    <ImsFooter></ImsFooter>
  </StrictMode>,
);
