import fs from "node:fs"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, "..")
const distDir = path.join(rootDir, "dist")
const ssrDir = path.join(rootDir, "dist-ssr")

const template = fs.readFileSync(path.join(distDir, "index.html"), "utf-8")
const entryUrl = pathToFileURL(path.join(ssrDir, "entry-server.js")).href
const { renderRoute } = await import(entryUrl)

const routes = ["/", "/process", "/modules", "/proof", "/book"]

for (const route of routes) {
  const { html, seo, jsonLd } = renderRoute(route)

  let page = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${seo.title}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${seo.description}" />`
    )
    .replace(
      "</head>",
      `  <link rel="canonical" href="${seo.canonical}" />\n    <script type="application/ld+json">${jsonLd}</script>\n  </head>`
    )
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`)

  if (route === "/") {
    fs.writeFileSync(path.join(distDir, "index.html"), page, "utf-8")
    fs.writeFileSync(path.join(distDir, "404.html"), page, "utf-8")
  } else {
    const outDir = path.join(distDir, route.slice(1))
    fs.mkdirSync(outDir, { recursive: true })
    fs.writeFileSync(path.join(outDir, "index.html"), page, "utf-8")
  }
}

fs.rmSync(ssrDir, { recursive: true, force: true })
console.log("Pre-rendered routes:", routes.join(", "))
