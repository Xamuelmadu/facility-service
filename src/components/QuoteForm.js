"use client";

import { useState } from "react";
import Link from "next/link";

const serviceNames = {
  cleaning: "Industrial & Domestic Cleaning",
  grounds: "Commercial Grounds Maintenance",
  fumigation: "Fumigation & Pest Control",
};

export default function QuoteForm({ initialService }) {
  const [selectedServices, setSelectedServices] = useState(() =>
    Object.hasOwn(serviceNames, initialService)
      ? [initialService]
      : []
  );

  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  function toggleService(serviceKey) {
    setSelectedServices((previous) =>
      previous.includes(serviceKey)
        ? previous.filter((key) => key !== serviceKey)
        : [...previous, serviceKey]
    );

    setError("");
  }

  async function submitQuote(event) {
    event.preventDefault();
    setError("");

    if (selectedServices.length === 0) {
      setError("Please select at least one service.");
      return;
    }

    setStatus("sending");

    const form = event.currentTarget;

    const data = {
      ...Object.fromEntries(new FormData(form)),
      services: selectedServices,
    };

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Unable to send your enquiry."
        );
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to send your enquiry."
      );

      setStatus("error");
    }
  }

  return (
    <main className="quote-page">
      <header className="quote-header">
        <div className="shell quote-header-inner">
          <Link href="/" className="quote-brand">
            NEXARA <span>·</span> FACILITY SERVICES
          </Link>

          <Link href="/#services">
            Explore services ↗
          </Link>
        </div>
      </header>

      <section className="quote-intro">
        <div className="shell">
          <div className="quote-kicker">
            TAILORED PROPERTY SERVICES
          </div>

          <h1>Request a quotation.</h1>

          <p>
            Tell us about your property and select one or
            more services. Whether you need a single service
            or a complete property-care solution, Nexara will
            review your requirements and prepare a quotation
            based on the agreed scope.
          </p>
        </div>
      </section>

      <section className="quote-content">
        <div className="shell quote-layout">
          <aside className="quote-aside">
            <div className="quote-kicker">
              YOUR ENQUIRY
            </div>

            <h2>From assessment to quotation.</h2>

            <p>
              Select all the services you need for your
              property in one enquiry.
            </p>

            <div className="quote-aside-line">
              <span>01</span> Submit your requirements
            </div>

            <div className="quote-aside-line">
              <span>02</span> We review the scope
            </div>

            <div className="quote-aside-line">
              <span>03</span> We contact you
            </div>
          </aside>

          <div className="quote-panel">
            {status === "success" ? (
              <div role="status">
                <div className="quote-kicker">
                  ENQUIRY RECEIVED
                </div>

                <h2>Thank you.</h2>

                <p>
                  Your quotation request has been sent.
                  Our team will contact you using the
                  details provided.
                </p>

                <Link href="/" className="quote-button">
                  Return home ↗
                </Link>
              </div>
            ) : (
              <form onSubmit={submitQuote}>
                <h2>Project details</h2>

                <fieldset className="quote-services">
                  <legend>Services required</legend>

                  <p className="quote-service-hint">
                    Select one or more services.
                  </p>

                  {Object.entries(serviceNames).map(
                    ([key, label]) => (
                      <label
                        className="quote-service-option"
                        key={key}
                      >
                        <input
                          type="checkbox"
                          name="services"
                          value={key}
                          checked={selectedServices.includes(key)}
                          onChange={() => toggleService(key)}
                        />

                        <span>{label}</span>
                      </label>
                    )
                  )}
                </fieldset>

                <label htmlFor="property">
                  Property type
                </label>

                <select
                  id="property"
                  name="property"
                  required
                >
                  <option value="">
                    Select property type
                  </option>
                  <option>Residential home</option>
                  <option>
                    Office or commercial property
                  </option>
                  <option>
                    Estate or large compound
                  </option>
                  <option>Industrial facility</option>
                  <option>School or institution</option>
                  <option>Other</option>
                </select>

                <label htmlFor="location">
                  Property location
                </label>

                <input
                  id="location"
                  name="location"
                  placeholder="City and area"
                  required
                />

                <label htmlFor="details">
                  Project requirements
                </label>

                <textarea
                  id="details"
                  name="details"
                  rows={4}
                  minLength={10}
                  placeholder="Describe your property, the services needed and your preferred schedule."
                  required
                />

                <h2 className="quote-contact-heading">
                  Contact details
                </h2>

                <label htmlFor="name">
                  Full name
                </label>

                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  required
                />

                <label htmlFor="email">
                  Email address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                />

                <label htmlFor="phone">
                  Phone number
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                />

                {error && (
                  <p className="quote-error" role="alert">
                    {error}
                  </p>
                )}

                <button
                  className="quote-button"
                  type="submit"
                  disabled={status === "sending"}
                >
                  {status === "sending"
                    ? "Sending enquiry..."
                    : "Submit quotation request ↗"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}