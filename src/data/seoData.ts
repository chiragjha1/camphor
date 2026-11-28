import { FAQ_ITEMS, type PageRoute } from "./camphorData"

export const SITE_URL = "https://camphor.me"
export const LAST_MODIFIED = "2026-11-28"

export type RouteSeo = {
  title: string
  description: string
  canonical: string
}

export const ROUTE_SEO: Record<PageRoute, RouteSeo> = {
  "/": {
    title: "camphor | Execution first consulting for MSMEs and SMBs",
    description:
      "Forward deployed engineer-led execution consulting for MSMEs and SMBs. We audit floor operations, rank rupee leakage, and deploy working systems in weeks.",
    canonical: SITE_URL + "/",
  },
  "/process": {
    title: "Process | camphor",
    description:
      "How camphor works on site: operations audit, rupee impact ranking, configured module deployment in weeks, and monthly retainer support.",
    canonical: SITE_URL + "/process",
  },
  "/modules": {
    title: "Modules | camphor",
    description:
      "Configured operational modules for MSMEs covering cash reconciliation (FundFlow), inventory tracking (Stock Ledger), product catalogues (Product Vault), and Proof Reports.",
    canonical: SITE_URL + "/modules",
  },
  "/proof": {
    title: "Proof and Client Zero | camphor",
    description:
      "How camphor built FundFlow, Inventory System, and Product Vault inside JBB, our manufacturing client zero, with owner-signed baselines.",
    canonical: SITE_URL + "/proof",
  },
  "/book": {
    title: "Book a free 1-1 call | camphor",
    description:
      "Schedule a free 30-minute 1-1 operations call with a forward deployed engineer at camphor.",
    canonical: SITE_URL + "/book",
  },
}

export function buildStructuredData(route: PageRoute): Record<string, unknown> {
  const seo = ROUTE_SEO[route]
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Organization",
      "@id": SITE_URL + "/#organization",
      name: "camphor",
      alternateName: "crimson",
      url: SITE_URL + "/",
      logo: SITE_URL + "/og-image.png",
      description:
        "Forward deployed engineer-led execution consulting for MSMEs, mid-market companies, and family-run businesses.",
      areaServed: "IN",
      knowsAbout: [
        "Operations Consulting",
        "MSME Operations",
        "Cash Reconciliation",
        "Inventory Management",
        "Sales Operations",
      ],
    },
    {
      "@type": "WebSite",
      "@id": SITE_URL + "/#website",
      url: SITE_URL + "/",
      name: "camphor",
      publisher: { "@id": SITE_URL + "/#organization" },
    },
    {
      "@type": "WebPage",
      "@id": seo.canonical + "#webpage",
      url: seo.canonical,
      name: seo.title,
      description: seo.description,
      isPartOf: { "@id": SITE_URL + "/#website" },
      dateModified: LAST_MODIFIED,
      inLanguage: "en",
    },
    {
      "@type": "Service",
      name: "Productised Operations Audit and Module Deployment",
      provider: { "@id": SITE_URL + "/#organization" },
      serviceType: "Execution-focused Operations Consulting",
      areaServed: "IN",
      audience: {
        "@type": "BusinessAudience",
        audienceType: "MSMEs, SMBs, mid-market and family-run businesses",
      },
    },
  ]

  if (route === "/") {
    graph.push({
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    })
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  }
}
