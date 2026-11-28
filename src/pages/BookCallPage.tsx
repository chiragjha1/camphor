import * as React from "react"
import { CALL_SLOTS, GOOGLE_SHEETS_WEBHOOK_URL } from "../data/camphorData"

export function BookCallPage() {
  const [name, setName] = React.useState("")
  const [company, setCompany] = React.useState("")
  const [contact, setContact] = React.useState("")
  const [focus, setFocus] = React.useState("Cash and reconciliation")
  const [preferredDay, setPreferredDay] = React.useState("")
  const [slot, setSlot] = React.useState(CALL_SLOTS[0])
  const [error, setError] = React.useState("")
  const [submitting, setSubmitting] = React.useState(false)
  const [submitted, setSubmitted] = React.useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !company.trim() || !contact.trim()) {
      setError("Please enter your name, company name, and phone or email.")
      return
    }
    if (!GOOGLE_SHEETS_WEBHOOK_URL) {
      setError("Booking endpoint is not configured yet. Please add your Google Sheets Web App URL.")
      return
    }

    setError("")
    setSubmitting(true)

    try {
      await fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify({
          timestamp: new Date().toISOString(),
          name: name.trim(),
          company: company.trim(),
          contact: contact.trim(),
          preferredDay,
          slot,
          focus,
          sourceUrl: typeof window !== "undefined" ? window.location.href : "",
        }),
      })
      setSubmitted(true)
    } catch {
      setError("Could not submit your request. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main>
      <section className="cm-book-sec">
        <div className="cm-wrap cm-book-grid">
          <div className="cm-book-intro">
            <h1 className="cm-h1 cm-h1--book">
              Book a free <span className="cm-nowrap">1-1</span> call
            </h1>
            <p className="cm-body" style={{ marginTop: "18px" }}>
              Speak directly with a forward deployed engineer about where cash, stock, or enquiries are leaking in your business.
            </p>
          </div>

          <div className="cm-form-panel">
            {submitted ? (
              <div className="cm-confirm" role="status">
                <h2 className="cm-h3">Your 1-1 call request is recorded</h2>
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
                      Company name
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

                <div className="cm-field">
                  <label htmlFor="cm-contact" className="cm-label">
                    Phone or email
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

                <div className="cm-field-row">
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
                    <label htmlFor="cm-slot" className="cm-label">
                      Preferred time
                    </label>
                    <select
                      id="cm-slot"
                      className="cm-select"
                      value={slot}
                      onChange={(e) => setSlot(e.target.value)}
                    >
                      {CALL_SLOTS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="cm-field">
                  <label htmlFor="cm-focus" className="cm-label">
                    Primary focus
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

                {error ? <p className="cm-error">{error}</p> : null}

                <button
                  type="submit"
                  className="cm-btn cm-btn--lg"
                  disabled={submitting}
                  style={{ width: "100%", marginTop: "8px" }}
                >
                  {submitting ? "Sending..." : "Confirm free 1-1 call"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
