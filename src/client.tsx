import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { getRouter } from "./router";
import "@fontsource/syne/700.css";
import "@fontsource/syne/800.css";
import "./styles.css";

const router = getRouter();

const rootElement = document.getElementById("root");
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  );
}

// The static loader in index.html covers the gap before React mounts. Fade it
// out once the router finished its initial load (data fetched, route rendered)
// so the first screen never flashes white. A safety timer guarantees it never
// traps the user if the initial load stalls.
const loaderElement = document.getElementById("page-loader");
const hideLoader = () => {
  if (!loaderElement) return;
  loaderElement.classList.add("is-hidden");
  window.setTimeout(() => loaderElement.remove(), 500);
};

void router
  .load()
  .catch(() => {})
  .finally(() => {
    requestAnimationFrame(() => requestAnimationFrame(hideLoader));
  });
window.setTimeout(hideLoader, 12000);
