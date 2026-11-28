export type PageRoute = "/" | "/process" | "/modules" | "/proof" | "/book"

export type ModuleCategory = {
  id: "cash" | "inventory" | "sales" | "data"
  title: string
  systemName: string
  description: string
  replaces: string
  outcome: string
}

export type FaqItem = {
  q: string
  a: string
}

export const NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: "Home", route: "/" },
  { label: "Process", route: "/process" },
  { label: "Modules", route: "/modules" },
  { label: "Proof", route: "/proof" },
]

export const MODULE_CATEGORIES: ModuleCategory[] = [
  {
    id: "cash",
    title: "Cash and reconciliation",
    systemName: "FundFlow",
    description:
      "Every rupee disbursed from the head office to a factory or supervisor is logged, confirmed on receipt, and tracked against expenses and advances.",
    replaces: "Cash registers, paper slips, and scattered supervisor messages.",
    outcome: "Owners see remaining cash per factory and open staff advances at a glance.",
  },
  {
    id: "inventory",
    title: "Inventory and warehouse",
    systemName: "Stock Ledger",
    description:
      "Supervisors log stock inflow, outflow, and dispatch per SKU from the warehouse floor without waiting for end-of-month reconciliations.",
    replaces: "WhatsApp stock photos, manual registers, and delayed spreadsheets.",
    outcome: "Sales and dispatch teams work from one shared stock record across locations.",
  },
  {
    id: "sales",
    title: "Sales and customer ops",
    systemName: "Product Vault",
    description:
      "A searchable internal product catalogue holding photos, videos, pricing, and specifications so sales teams respond to buyer enquiries immediately.",
    replaces: "Scrolling through personal phone galleries and forgotten customer follow-ups.",
    outcome: "Every salesperson finds the right product media and details in seconds.",
  },
  {
    id: "data",
    title: "Data and decision intelligence",
    systemName: "Proof Report",
    description:
      "Before any change begins, the owner signs off on baseline numbers. Every follow-up reading is graded as measured, sampled, owner-stated, or inferred.",
    replaces: "Conflicting numbers between departments and unverified consultant claims.",
    outcome: "Decisions rest on signed baselines and transparent evidence grades.",
  },
]

export const PROCESS_STEPS = [
  {
    title: "Walk the floor and map the leaks",
    summary:
      "We spend time on the factory floor, warehouse, and office where operations actually happen, rather than sitting in a boardroom.",
    details: [
      "Run an owner interview alongside interviews with the people doing the daily work.",
      "Map every point where cash, stock, or customer orders rely on WhatsApp, paper, or memory.",
      "Review ledger exports, bank statements, and existing operational groups under a short NDA.",
    ],
  },
  {
    title: "Rank every leakage by rupee impact",
    summary:
      "Instead of guessing which software to buy, we score each operational bottleneck by estimated annual rupee cost and sign off on a baseline.",
    details: [
      "Separate direct measurements from samples and owner estimates so numbers stay honest.",
      "Identify which processes are in scope and which workflows should remain untouched.",
      "Deliver a single prioritized leakage register with a clear rupee case.",
    ],
  },
  {
    title: "Deploy a configured module in weeks",
    summary:
      "We configure a proven module from our library for the highest-ranked leakage point and run it in parallel until the team adopts it.",
    details: [
      "Avoid multi-month custom builds when a configured operational module solves the gap.",
      "Train supervisors and floor staff directly on site during cutover.",
      "Track adoption daily so teams do not slip back into informal habits.",
    ],
  },
  {
    title: "Monitor, support, and expand",
    summary:
      "On a monthly retainer, we track what moved, flag adoption gaps early, and address the next highest-ranked leakage point each quarter.",
    details: [
      "Deliver a concise monthly leakage report showing movement against the signed baseline.",
      "Send adoption alerts when a site or supervisor stops logging entries.",
      "Handle small adjustments and support requests within working days.",
    ],
  },
]

export const CLIENT_ZERO_SYSTEMS = [
  {
    name: "FundFlow",
    problem:
      "Cash disbursed from the office for factory expenses and labour wages moved through paper slips and WhatsApp messages, leaving the owner without visibility into where cash stood.",
    solution:
      "Office logs every rupee sent to a specific factory or supervisor. The supervisor confirms receipt to close the gap between office and floor, while the admin view shows remaining cash per factory and advance balances.",
  },
  {
    name: "Inventory System",
    problem:
      "Warehouse stock tracking ran entirely on WhatsApp with no central record of inflow, outflow, or available stock per SKU.",
    solution:
      "Warehouse supervisors log stock inflow and outflow alongside sales per SKU, keeping stock levels visible across the business without manual chasing.",
  },
  {
    name: "Product Vault",
    problem:
      "The sales team spent too long searching personal phone galleries for product photos and videos whenever a customer asked, occasionally forgetting to reply and losing orders.",
    solution:
      "An internal searchable product catalogue organizes all product photos, videos, and details in one place so sales enquiries get answered promptly.",
  },
]

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: "What happens on the free 1-1 call?",
    a: "We walk through how your operations run today across cash, stock, and sales enquiries, identify where informal tools are costing you money, and see whether an on-site operations audit makes sense for your business.",
  },
  {
    q: "How is camphor different from traditional consulting?",
    a: "Traditional firms hand over a slide deck and leave. Camphor is led by forward-deployed engineers who walk your floor, measure the leakage, and deploy working software modules with your team.",
  },
  {
    q: "What is the fixed-fee operations audit?",
    a: "It is a focused on-site walkthrough where we shadow your floor staff, interview owners and operators, and rank every operational leakage by its estimated rupee impact before you commit to any software.",
  },
  {
    q: "Why did crimson become camphor?",
    a: "We started under the name crimson while building our first operational systems inside a manufacturing business. As we expanded our productised consulting practice for MSMEs and SMBs, we renamed the company to camphor.",
  },
  {
    q: "Do we need to replace our accounting software or ERP?",
    a: "No. We target the informal gaps around WhatsApp, paper, and memory where cash, stock, and orders leak, while keeping your existing accounting and core tools intact.",
  },
]

export const CALL_SLOTS = [
  "10:30 AM IST",
  "12:00 PM IST",
  "02:30 PM IST",
  "04:00 PM IST",
  "05:30 PM IST",
  "07:00 PM IST",
]

// Paste your deployed Google Apps Script Web App URL here (or set VITE_GOOGLE_SHEETS_WEBHOOK_URL)
export const GOOGLE_SHEETS_WEBHOOK_URL: string =
  import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK_URL ?? ""
