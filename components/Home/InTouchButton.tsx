"use client";

import { FormEvent, useState } from "react";
import { getInquiryFormErrors, getMessageLengthHint, isInquiryFormValid, MESSAGE_MIN_LENGTH } from "@/lib/inquiry-form";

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

export default function InTouchButton() {
  const [form, setForm] = useState<FormFields>(emptyForm);
  const [errors, setErrors] = useState<Partial<FormFields>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const canSubmit = isInquiryFormValid(form) && !submitting;

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitError("");

    const next = getInquiryFormErrors(form);
    setErrors(next);
    if (Object.keys(next).length > 0 || !canSubmit) return;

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
    <section>
      <div
        className="modal fade hm-contact-pop"
        id="hm-contact-pop"
        tabIndex={-1}
        role="dialog"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="exampleModalLabel">
                Get in Touch
              </h5>
              <button type="button" className="close" data-bs-dismiss="modal" aria-label="Close">
                <span aria-hidden="true">&times;</span>
              </button>
            </div>
            <div className="modal-body">
              {submitted ? (
                <div className="text-center py-3">
                  <p className="mb-0 fw-semibold">Our team will connect with you shortly</p>
                  <button type="button" className="btn btn-secondary mt-3" data-bs-dismiss="modal">
                    Close
                  </button>
                </div>
              ) : (
                <form id="hm-contact-modal1" name="contact_form" onSubmit={onSubmit} noValidate>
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
                  <div className="mb-3">
                    <label htmlFor="email_addr">Email address</label>
                    <input
                      type="email"
                      required
                      maxLength={50}
                      className={`form-control${errors.email ? " is-invalid" : ""}`}
                      id="email_addr"
                      name="email"
                      placeholder="name@example.com"
                      value={form.email}
                      onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                    />
                    {errors.email && <div className="invalid-feedback d-block">{errors.email}</div>}
                  </div>
                  <div className="mb-3">
                    <label htmlFor="name_input">Name</label>
                    <input
                      type="text"
                      required
                      maxLength={50}
                      className={`form-control${errors.name ? " is-invalid" : ""}`}
                      id="name_input"
                      name="name"
                      placeholder="Name"
                      value={form.name}
                      onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    />
                    {errors.name && <div className="invalid-feedback d-block">{errors.name}</div>}
                  </div>
                  <div className="mb-3">
                    <label htmlFor="phone_input">Phone</label>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      className={`form-control${errors.phone ? " is-invalid" : ""}`}
                      id="phone_input"
                      name="Phone"
                      placeholder="10-digit phone number"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          phone: e.target.value.replace(/\D/g, "").slice(0, 10),
                        }))
                      }
                    />
                    {errors.phone && <div className="invalid-feedback d-block">{errors.phone}</div>}
                  </div>
                  <div className="mb-3">
                    <label htmlFor="message">Message</label>
                    <textarea
                      className={`form-control${errors.message ? " is-invalid" : ""}`}
                      id="message"
                      name="message"
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                      minLength={MESSAGE_MIN_LENGTH}
                      aria-describedby="intouch-message-hint"
                    />
                    <div
                      id="intouch-message-hint"
                      className={`form-char-hint${form.message.trim().length >= MESSAGE_MIN_LENGTH ? " is-met" : ""}`}
                    >
                      {getMessageLengthHint(form.message)}
                    </div>
                    {errors.message && (
                      <div className="invalid-feedback d-block">{errors.message}</div>
                    )}
                  </div>
                  {submitError && <div className="text-danger mb-2">{submitError}</div>}
                  <button
                    type="submit"
                    className="btn btn-primary px-4"
                    disabled={!canSubmit}
                    aria-disabled={!canSubmit}
                  >
                    {submitting ? "Sending..." : "Send"}
                  </button>
                  <button type="button" className="btn btn-secondary ms-2" data-bs-dismiss="modal">
                    Close
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
