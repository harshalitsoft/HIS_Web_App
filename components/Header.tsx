"use client";

import { FormEvent, useState } from "react";
import ParticleMeshBackground from "@/components/ParticleMeshBackground";

const INQUIRY_API = "/api/send-inquiry";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Header() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const isValidEmail = EMAIL_RE.test(email.trim());
  const canSubmit = isValidEmail && !submitting && !submitted;

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitError("");

    if (!isValidEmail || submitting || submitted) return;

    setSubmitting(true);
    try {
      const response = await fetch(INQUIRY_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          source: "homepage-quote",
          website: honeypot,
        }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "Request failed");
      }

      setSubmitted(true);
      setEmail("");
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again or email us directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <header className="hm-header-shell">
      <div className="px-3 pt-3 pt-md-4 px-md-5 hm-header-main">
        <ParticleMeshBackground />
        <div className="col d-flex flex-column align-items-center text-center justify-content-center hm-title-wrap">
          <h1 className="main-title home-main-title mt-4 mt-lg-3 mt-md-2" id="hm-main-title">
            AI Powered Solutions
          </h1>
          <p className="his-home-tagline mt-3" id="hm-title-tagline">
            Unlock smarter decision-making with intelligent, data-driven systems designed to optimize
            performance, enhance efficiency, and deliver insights that drive your business forward.
          </p>
          <div className="row mt-3 pt-4" id="hm-header-form">
            <div className="col hm-main-input">
              {submitted ? (
                <p className="hm-quote-success mb-0" role="status" aria-live="polite">
                  Our team will connect with you shortly
                </p>
              ) : (
                <form
                  className="d-flex justify-content-center"
                  id="getAQuoteHomepageform"
                  onSubmit={onSubmit}
                  noValidate
                >
                  <div className="d-flex flex-column hm-main-input-wrap">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      id="getAQuoteHomepageInput"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (submitError) setSubmitError("");
                      }}
                      aria-invalid={email.length > 0 && !isValidEmail}
                      disabled={submitting}
                      required
                    />
                    <label className="visually-hidden" htmlFor="getAQuoteHomepageInput">
                      Email address
                    </label>
                    {/* Honeypot — leave empty */}
                    <input
                      type="text"
                      name="website"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      className="hm-quote-honeypot"
                      aria-hidden="true"
                    />
                  </div>
                  <button
                    type="submit"
                    className="d-flex justify-content-center align-items-center"
                    id="getAQuoteHomepageButton"
                    disabled={!canSubmit}
                    aria-disabled={!canSubmit}
                  >
                    <p className="mb-0">{submitting ? "Sending…" : "Get A Quote"}</p>
                  </button>
                </form>
              )}
              {submitError && !submitted && (
                <p className="hm-quote-error mt-2 mb-0" role="alert">
                  {submitError}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
