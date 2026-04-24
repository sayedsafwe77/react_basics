import { createRoot } from "react-dom/client";
import "./assets/css/App.css";
import { RouterProvider } from "react-router";
import router from "./router.ts";

createRoot(document.getElementById("root")!).render(
  // <StrictMode>
  // <BrowserRouter>
  <RouterProvider router={router} />
  // </BrowserRouter>
  // </StrictMode>,
);
