// Used only at build time by scripts/prerender.js to write the page's HTML
// into dist/index.html, so crawlers and first paint get real content.
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";

export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
