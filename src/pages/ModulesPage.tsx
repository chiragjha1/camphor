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
                  <h2>{mod.title}</h2>
                  <p className="cm-row-accent">{mod.systemName}</p>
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

          <div className="cm-table-wrap">
            <h2 className="cm-h2" style={{ marginBottom: "20px" }}>
              Module comparison
            </h2>
            <table className="cm-table">
              <thead>
                <tr>
                  <th scope="col">Category</th>
                  <th scope="col">Module</th>
                  <th scope="col">Replaces</th>
                  <th scope="col">Operational outcome</th>
                </tr>
              </thead>
              <tbody>
                {MODULE_CATEGORIES.map((mod) => (
                  <tr key={mod.id}>
                    <td>{mod.title}</td>
                    <td>{mod.systemName}</td>
                    <td>{mod.replaces}</td>
                    <td>{mod.outcome}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  )
}
