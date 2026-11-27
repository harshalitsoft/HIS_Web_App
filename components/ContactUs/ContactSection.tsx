"use client";

import dynamic from "next/dynamic";
import { FormEvent, useState } from "react";
import { getInquiryFormErrors, getMessageLengthHint, isInquiryFormValid, MESSAGE_MIN_LENGTH } from "@/lib/inquiry-form";
import { SITE_EMAIL, SITE_SOCIAL } from "@/lib/site-config";

const MapSection = dynamic(() => import("@/components/ContactUs/MapSection"), {
  loading: () => (
    <div className="contact-inline-map w-100" style={{ minHeight: 416 }} aria-hidden />
  ),
});

const INQUIRY_API = "/api/send-inquiry";

type FormFields = {
  name: string;
  email: string;
  phone: string;
  message: string;
  website: string;
};

const emptyForm: FormFields = {
  name: "",
  email: "",
  phone: "",
  message: "",
  website: "",
};

export default function ContactSection() {
  const [form, setForm] = useState<FormFields>(emptyForm);
  const [errors, setErrors] = useState<Partial<FormFields>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const canSubmit = isInquiryFormValid(form) && !submitting;

  const validate = (): boolean => {
    const next = getInquiryFormErrors(form);
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitError("");
    if (!canSubmit || !validate()) return;

    setSubmitting(true);
    try {
      const response = await fetch(INQUIRY_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          message: form.message.trim(),
          website: form.website,
        }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "Request failed");
      }

      setSubmitted(true);
      setForm(emptyForm);
      setErrors({});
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
    <section id="contactSection">
      <div className="container my-4 pb-5 pt-4 mb-5">
        <div className="row contactUsSection p-4 p-md-5">
          <div className="col-12 mb-4 animate-on-load">
            <h2 className="fs-1 contactUsHeading mb-2">Get a Quote</h2>
            <p className="contactUsSubHead mb-0">
              Fill up the form and our team will get back to you
            </p>
          </div>

          <div className="col-12 col-md-6 d-flex flex-column my-2 my-md-3 pe-md-4">
            <div className="flex-grow-1 d-flex align-items-stretch mb-4">
              <MapSection compact />
            </div>
            <div className="animate-on-load">
              <div className="col-lg-6">
                <div className="row">
                  <p className="contactUsSubHead">
                    <span className="getintouchDesign">&nbsp;</span> Get in Touch
                  </p>
                </div>
                <div className="row">
                  <div className="col contactEmailIcon">
                    <a href={`mailto:${SITE_EMAIL}`} aria-label="Email us">
                      <img src="/images/Email_Icon.svg" alt="Email" className="img-fluid" loading="lazy" />
                    </a>
                  </div>
                  <div className="col contactLinkedInIcon">
                    <a
                      href={SITE_SOCIAL.linkedin}
                      aria-label="LinkedIn"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img src="/images/LinkedIn_Icon.svg" alt="LinkedIn" className="img-fluid" loading="lazy" />
                    </a>
                  </div>
                  <div className="col contactFacebookIcon">
                    <a
                      href={SITE_SOCIAL.facebook}
                      aria-label="Facebook"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img src="/images/Facebook_Icon.svg" alt="Facebook" className="img-fluid" loading="lazy" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6 animate-on-load my-2 my-md-3">
            <div className="bg-white py-4 px-4 border-rad-1 h-100">
              {submitted ? (
                <div className="text-center py-4">
                  <h3 className="contactUsHeading text-dark">Thank you!</h3>
                  <p className="contactUsSubHead text-dark mb-0">
                    Our team will get back to you shortly.
                  </p>
                </div>
              ) : (
                <form id="contact-us-form1" onSubmit={onSubmit} noValidate>
                  <fieldset>
                    <input
                      type="text"
                      name="website"
                      value={form.website}
                      onChange={(e) => setForm((prev) => ({ ...prev, website: e.target.value }))}
                      tabIndex={-1}
                      autoComplete="off"
                      className="d-none"
                      aria-hidden="true"
                    />
                    <div className="row my-3">
                      <div className="col">
                        <div className="form-group input-control">
                          <label htmlFor="InputName">Name</label>
                          <input
                            type="text"
                            className={`form-control inputNameField username${errors.name ? " is-invalid" : ""}`}
                            id="InputName"
                            placeholder="Enter Name"
                            name="name"
                            value={form.name}
                            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                            required
                          />
                          {errors.name && <div className="error">{errors.name}</div>}
                        </div>
                      </div>
                    </div>
                    <div className="row my-3">
                      <div className="col">
                        <div className="form-group input-control">
                          <label htmlFor="InputEmail">Email</label>
                          <input
                            type="email"
                            className={`form-control inputEmailField email${errors.email ? " is-invalid" : ""}`}
                            id="InputEmail"
                            placeholder="Enter Email"
                            name="email"
                            value={form.email}
                            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                            required
                          />
                          {errors.email && <div className="error">{errors.email}</div>}
                        </div>
                      </div>
                    </div>
                    <div className="row my-3">
                      <div className="col">
                        <div className="form-group input-control">
                          <label htmlFor="InputPhone">Phone</label>
                          <input
                            type="tel"
                            className={`form-control inputEmailField${errors.phone ? " is-invalid" : ""}`}
                            id="InputPhone"
                            placeholder="10-digit phone number"
                            name="phone"
                            value={form.phone}
                            onChange={(e) =>
                              setForm((prev) => ({
                                ...prev,
                                phone: e.target.value.replace(/\D/g, "").slice(0, 10),
                              }))
                            }
                            required
                          />
                          {errors.phone && <div className="error">{errors.phone}</div>}
                        </div>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col">
                        <div className="form-group input-control">
                          <label className="form-label" htmlFor="textAreaExample1">
                            Message
                          </label>
                          <textarea
                            className={`form-control inputMessageField${errors.message ? " is-invalid" : ""}`}
                            name="message"
                            id="textAreaExample1"
                            rows={4}
                            placeholder="Message"
                            value={form.message}
                            onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                            minLength={MESSAGE_MIN_LENGTH}
                            aria-describedby="contact-message-hint"
                            required
                          />
                          <div
                            id="contact-message-hint"
                            className={`form-char-hint${form.message.trim().length >= MESSAGE_MIN_LENGTH ? " is-met" : ""}`}
                          >
                            {getMessageLengthHint(form.message)}
                          </div>
                          {errors.message && <div className="error">{errors.message}</div>}
                        </div>
                      </div>
                    </div>
                    {submitError && (
                      <div className="row py-2">
                        <div className="col">
                          <span className="error">{submitError}</span>
                        </div>
                      </div>
                    )}
                    <div className="row mt-4 mb-2">
                      <div className="col d-flex justify-content-center">
                        <button
                          id="FormSubmitButton"
                          className="btn contactUsBtn py-2"
                          type="submit"
                          disabled={!canSubmit}
                          aria-disabled={!canSubmit}
                        >
                          {submitting ? "Sending..." : "Send Message"}
                        </button>
                      </div>
                    </div>
                  </fieldset>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
