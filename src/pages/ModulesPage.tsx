import { MODULE_CATEGORIES, type PageRoute } from "../data/camphorData"

type ModulesPageProps = {
  onNavigate: (route: PageRoute) => void
}

export function ModulesPage({ onNavigate }: ModulesPageProps) {
  return (
    <main>
      <section className="cm-page-head">
        <div className="cm-wrap">
          <h1 className="cm-h1">Configured modules for core MSME bottlenecks</h1>
          <p className="cm-body">
            We configure proven operational modules for your highest-ranked leakage point instead of starting a multi-month custom build.
          </p>
          <div className="cm-statement-actions">
            <button
              type="button"
              className="cm-btn cm-btn--lg"
              onClick={() => onNavigate("/book")}
            >
              Book a free 1-1 call
            </button>
          </div>
        </div>
      </section>

      <section className="cm-sec">
        <div className="cm-wrap">
          <div className="cm-rows">
            {MODULE_CATEGORIES.map((mod) => (
              <article key={mod.id} className="cm-row-item">
                <div>
                  <h3>{mod.title}</h3>
                  <p style={{ marginTop: "8px", color: "#e5e5ce" }}>{mod.systemName}</p>
                </div>
                <div>
                  <p>{mod.description}</p>
                  <ul className="cm-bullets">
                    <li>Replaces: {mod.replaces}</li>
                    <li>Outcome: {mod.outcome}</li>
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
