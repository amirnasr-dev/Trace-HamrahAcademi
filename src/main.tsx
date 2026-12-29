import { initializeLanguage } from "./app/languageStore";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { router } from "./app/router";
import { initializeTheme } from "./app/themeStore";
import "./styles/tailwind.css";
import "./styles/base.css";

initializeTheme();
initializeLanguage();

const root = document.getElementById("root");
if (!root) throw new Error("Missing application root");
const unsubscribeStartup = router.subscribe("onRendered", () => {
  unsubscribeStartup();
  window.dispatchEvent(new Event("trace:startup-ready"));
});
createRoot(root).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
