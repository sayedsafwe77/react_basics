import { createRoot } from "react-dom/client";
// import './index.css'
import "./assets/css/App.css";
import Home from "./pages/Home.tsx";
import App from "./App.tsx";
import { BrowserRouter } from "react-router";

createRoot(document.getElementById("root")!).render(
  // <StrictMode>
  <BrowserRouter>
    <App />
  </BrowserRouter>
  // </StrictMode>,
);
