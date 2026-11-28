import { renderToString } from "react-dom/server"
import App from "./App.tsx"
import type { PageRoute } from "./data/camphorData"
import { ROUTE_SEO, buildStructuredData } from "./data/seoData"

export function renderRoute(route: PageRoute) {
  const html = renderToString(<App initialRoute={route} />)
  const seo = ROUTE_SEO[route]
  const jsonLd = JSON.stringify(buildStructuredData(route))
  return { html, seo, jsonLd }
}
