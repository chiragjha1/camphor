import * as React from "react"
import { CALL_SLOTS } from "../data/camphorData"

export function BookCallPage() {
  const [name, setName] = React.useState("")
  const [company, setCompany] = React.useState("")
  const [contact, setContact] = React.useState("")
  const [focus, setFocus] = React.useState("Cash and reconciliation")
  const [preferredDay, setPreferredDay] = React.useState("")
  const [slot, setSlot] = React.useState(CALL_SLOTS[0])
  const [notes, setNotes] = React.useState("")
  const [error, setError] = React.useState("")
  const [submitted, setSubmitted] = React.useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !company.trim() || !contact.trim()) {
      setError("Please enter your name, company name, and phone or email.")
      return
    }
    setError("")
    setSubmitted(true)
  }

  return (
    <main>
      <section className="cm-book-sec">
        <div className="cm-wrap cm-book-grid">
          <div className="cm-book-intro">
            <h1 className="cm-h1 cm-h1--book">Book a free 1-1 operations call</h1>
            <p className="cm-body" style={{ marginTop: "14px" }}>
              Speak directly with a forward deployed engineer about where cash, stock, or enquiries are leaking in your business.
            </p>
            <h2 className="cm-h3" style={{ marginTop: "28px" }}>
              What we cover in 30 minutes
            </h2>
            <ul className="cm-bullets" style={{ marginTop: "14px" }}>
              <li>Walk through your current floor, warehouse, and office workflows.</li>
              <li>Identify where WhatsApp, paper, or memory creates financial leakage.</li>
              <li>Decide whether a fixed-fee on-site audit is the right next step.</li>
            </ul>
          </div>

          <div className="cm-form-panel">
            {submitted ? (
              <div className="cm-confirm" role="status">
                <h3 className="cm-h3">Your 1-1 call request is recorded</h3>
                <p className="cm-body" style={{ marginTop: "12px" }}>
                  Thank you, {name}. We have noted {company} for {preferredDay ? preferredDay + " at " : ""}{slot} regarding {focus.toLowerCase()}, and will reach out to {contact} shortly.
                </p>
                <div className="cm-statement-actions">
                  <button
                    type="button"
                    className="cm-btn cm-btn--outline"
                    onClick={() => {
                      setSubmitted(false)
                      setName("")
                      setCompany("")
                      setContact("")
                      setNotes("")
                    }}
                  >
                    Book another call
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="cm-field-row">
                  <div className="cm-field">
                    <label htmlFor="cm-name" className="cm-label">
                      Your name
                    </label>
                    <input
                      id="cm-name"
                      type="text"
                      className="cm-input"
                      placeholder="Rajesh Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <div className="cm-field">
                    <label htmlFor="cm-company" className="cm-label">
                      Business or company name
                    </label>
                    <input
                      id="cm-company"
                      type="text"
                      className="cm-input"
                      placeholder="JBB Manufacturing"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                    />
                  </div>
                </div>

                <div className="cm-field-row">
                  <div className="cm-field">
                    <label htmlFor="cm-contact" className="cm-label">
                      Phone or email address
                    </label>
                    <input
                      id="cm-contact"
                      type="text"
                      className="cm-input"
                      placeholder="+91 98XXX XXXXX or founder@company.com"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                    />
                  </div>

                  <div className="cm-field">
                    <label htmlFor="cm-focus" className="cm-label">
                      Primary bottleneck
                    </label>
                    <select
                      id="cm-focus"
                      className="cm-select"
                      value={focus}
                      onChange={(e) => setFocus(e.target.value)}
                    >
                      <option value="Cash and reconciliation">Cash and reconciliation</option>
                      <option value="Inventory and warehouse">Inventory and warehouse</option>
                      <option value="Sales and customer ops">Sales and customer ops</option>
                      <option value="Data and decision intelligence">Data and decision intelligence</option>
                      <option value="Full operations audit">Full operations audit</option>
                    </select>
                  </div>
                </div>

                <div className="cm-field-row cm-field-row--date">
                  <div className="cm-field">
                    <label htmlFor="cm-day" className="cm-label">
                      Preferred date
                    </label>
                    <input
                      id="cm-day"
                      type="date"
                      className="cm-input"
                      value={preferredDay}
                      onChange={(e) => setPreferredDay(e.target.value)}
                    />
                  </div>

                  <div className="cm-field">
                    <span className="cm-label">Preferred time slot</span>
                    <div className="cm-slot-grid" role="group" aria-label="Time slots">
                      {CALL_SLOTS.map((s) => (
                        <button
                          key={s}
                          type="button"
                          className="cm-slot"
                          aria-pressed={slot === s}
                          onClick={() => setSlot(s)}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="cm-field">
                  <label htmlFor="cm-notes" className="cm-label">
                    Context before the call
                  </label>
                  <textarea
                    id="cm-notes"
                    rows={2}
                    className="cm-textarea"
                    placeholder="Number of factories, warehouses, or where WhatsApp is causing delays"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                {error ? <p className="cm-error">{error}</p> : null}

                <button type="submit" className="cm-btn cm-btn--lg" style={{ width: "100%", marginTop: "4px" }}>
                  Confirm free 1-1 call
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
