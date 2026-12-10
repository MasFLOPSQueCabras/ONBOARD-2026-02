import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Presentation } from "./Presentation.tsx";
import { startOffline } from "./core/offline";

startOffline();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Presentation />
  </StrictMode>,
);
