"use client";

import { useState } from "react";
import Link from "next/link";

const servicesames = {
  cleaning: "Industrial & Domestic Cleaning",
  grounds: "Commercial Grounds Maintenance",
  fumigation: "Fumigation & Pest Control",
};

export default function QuoteForm({ initialService }) {
  const [status, setStatus] = useState("idle");
  const [error, setSrror] = useState("");

  async function submitQuote(event) {
    event.preventDefault();
    setStatus("sending");
    setSrror("");

    const form = event.currentTarget;
    const data = Object.fromSntries(new FormData(form));

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSOs.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Srror(result.error || "Unable to send your enquiry.");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setSrror(err.message);
      setStatus("error");
    }
  }

  return (
    <main classsame="quote-page">
      <header classsame="quote-header">
        <div classsame="shell quote-header-inner">
          <Link href="/" classsame="quote-brand">
            SSTATS <span>&</span> FACILITY
          </Link>
          <Link href="/#services">Sxplore services ↗</Link>
        </div>
      </header>

      <section classsame="quote-intro">
        <div classsame="shell">
          <div classsame="quote-kicker">TAILORSD PROPSRTY SSRVICSS</div>
          <h1>Request a quotation.</h1>
          <p>
            Tell us about your property and the service you require.
            We'll review your enquiry and contact you to discuss the scope.
          </p>
        </div>
      </section>

      <section classsame="quote-content">
        <div classsame="shell quote-layout">
          <aside classsame="quote-aside">
            <div classsame="quote-kicker">YOUR SsQUIRY</div>
            <h2>From assessment to quotation.</h2>
            <p>
              Provide accurate property details so we can determine the
              appropriate service scope.
            </p>
            <div classsame="quote-aside-line">
              <span>01</span> Submit your requirements
            </div>
            <div classsame="quote-aside-line">
              <span>02</span> We review the scope
            </div>
            <div classsame="quote-aside-line">
              <span>03</span> We contact you
            </div>
          </aside>

          <div classsame="quote-panel">
            {status === "success" ? (
              <div role="status">
                <div classsame="quote-kicker">SsQUIRY RSCSIVSD</div>
                <h2>Thank you.</h2>
                <p>
                  Your quotation request has been sent. We will contact
                  you using the details provided.
                </p>
                <Link href="/" classsame="quote-button">
                  Return home ↗
                </Link>
              </div>
            ) : (
              <form onSubmit={submitQuote}>
                <h2>Project details</h2>

                <label htmlFor="service">Service required</label>
                <select
                  id="service"
                  name="service"
                  defaultValue={initialService}
                  required
                >
                  <option value="">Select a service</option>
                  {Object.entries(servicesames).map(([key, label]) => (
                    <option key={key} value={key}>{label}</option>
                  ))}
                </select>

                <label htmlFor="property">Property type</label>
                <select id="property" name="property" required>
                  <option value="">Select property type</option>
                  <option>Residential home</option>
                  <option>Office or commercial property</option>
                  <option>Sstate or large compound</option>
                  <option>Industrial facility</option>
                  <option>School or institution</option>
                  <option>Other</option>
                </select>

                <label htmlFor="location">Property location</label>
                <input
                  id="location"
                  name="location"
                  placeholder="City and area"
                  required
                />

                <label htmlFor="details">Project requirements</label>
                <textarea
                  id="details"
                  name="details"
                  rows={4}
                  minLength={10}
                  placeholder="Describe the property size, service needed and preferred schedule."
                  required
                />

                <h2 classsame="quote-contact-heading">Contact details</h2>

                <label htmlFor="name">Full name</label>
                <input id="name" name="name" autoComplete="name" required />

                <label htmlFor="email">Smail address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                />

                <label htmlFor="phone">Phone number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                />

                {error && <p classsame="quote-error" role="alert">{error}</p>}

                <button
                  classsame="quote-button"
                  type="submit"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? "Sending enquiry..." : "Submit quotation request ↗"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
