import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "swiper/css";
import "@/styles/fonts.css";
import "@/styles/globals.scss";
import { App } from "./app";

// The build writes structured data into each page's HTML for crawlers that do not run
// JavaScript. Once the app runs it renders its own copy, so remove the static one.
document.querySelectorAll("script[data-prerendered]").forEach((node) => node.remove());

const container = document.getElementById("root");
if (!container) throw new Error("Root element #root not found");

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
