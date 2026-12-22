import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { App } from "./App";
import work from "./data/work.generated.json";

export { showAcademics } from "./data/academics";

// Everything the home page shows, for the sitemap.
export const images = work
  .filter((w) => w.category !== "logo" && w.category !== "academics")
  .map((w) => w.src);

export const render = (url: string) =>
  renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );
