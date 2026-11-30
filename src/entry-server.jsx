import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";

export { getHeadTags, pagePaths, siteUrl } from "./lib/seo";

export function render(path) {
  return renderToString(<StaticRouter location={path}><App /></StaticRouter>);
}
