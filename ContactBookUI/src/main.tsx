import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

const rootEl = document.getElementById("root") as HTMLElement | null;
if (!rootEl) throw new Error("Root element not found (id=root)");
createRoot(rootEl).render(
  <StrictMode>
    <App />
  </StrictMode>
);
