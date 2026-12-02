"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CircleCheck, LoaderCircle, Send } from "lucide-react";

// FormSubmit forwards each submission to this inbox. The very first submission
// triggers a one-time activation email that must be confirmed before delivery starts.
const EMAIL = "ashishsky619@gmail.com";
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${EMAIL}`;

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

    // Honeypot: bots fill hidden fields, people don't.
    if (data._honey) return;

    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          subject: data.subject || "(no subject)",
          message: data.message,
          _subject: `Portfolio: ${data.subject || "New message"} — from ${data.name}`,
          _replyto: data.email,
          _template: "table",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === "false" || json.success === false) throw new Error();
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="card form-success" role="status">
        <span className="icon-chip">
          <CircleCheck />
        </span>
        <h3>Message sent!</h3>
        <p>Thanks for reaching out. I&apos;ll reply to your email as soon as I can.</p>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setStatus("idle")}>
          Send another message
        </button>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form onSubmit={handleSubmit} className="card contact-form" aria-label="Contact form">
      <h3 className="form-title">Send me a message</h3>

      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hp-field" aria-hidden="true" />

      <div className="form-row">
        <label className="form-field">
          <span className="form-label">Your name</span>
          <input name="name" type="text" required autoComplete="name" placeholder="Jane Doe" className="form-input" />
        </label>
        <label className="form-field">
          <span className="form-label">Email address</span>
          <input name="email" type="email" required autoComplete="email" placeholder="jane@company.com" className="form-input" />
        </label>
      </div>

      <label className="form-field">
        <span className="form-label">Subject</span>
        <input name="subject" type="text" placeholder="Project inquiry, job offer, collaboration…" className="form-input" />
      </label>

      <label className="form-field">
        <span className="form-label">Message</span>
        <textarea name="message" required rows={5} placeholder="Tell me a little about your project…" className="form-input" />
      </label>

      {status === "error" && (
        <p className="form-error" role="alert">
          <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <span>
            Sorry, your message couldn&apos;t be sent. Please try again or email me directly at{" "}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </span>
        </p>
      )}

      <div className="form-foot">
        <span className="form-note">I usually reply within 24–48 hours.</span>
        <button type="submit" disabled={sending} className="btn btn-primary">
          {sending ? (
            <>
              <LoaderCircle className="spin" /> Sending…
            </>
          ) : (
            <>
              Send message <Send />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
