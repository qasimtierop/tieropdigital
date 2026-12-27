"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { inquirySchema } from "@/lib/inquiry-schema";
import { createRequestId } from "@/lib/request-id";
import { projectEmail, type InquiryEmail } from "@/lib/inquiry-email";
import { EMAIL } from "@/lib/content";
import { currencies, paymentMethods } from "@/lib/prices";
import { Arrow } from "./icons";

type Delivery = { emailReady: boolean; csrf?: string };
type Draft = ReturnType<typeof projectEmail>;

export const ideaNeeds = ["AI consulting", "A new website", "Shopify or online store", "Web app or portal", "Game or 3D world", "AI or automation", "Branding or video", "SEO and growth", "Something else"];

/** "Share your idea": name, email, what they need and the idea itself. */
export function IdeaForm() {
  const [delivery, setDelivery] = useState<Delivery>({ emailReady: false });
  const [draft, setDraft] = useState<Draft | null>(null);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [notice, setNotice] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [count, setCount] = useState(0);
  const lastPayload = useRef("");
  const requestId = useRef("");
  const result = useRef<HTMLDivElement>(null);
  const request = useRef<AbortController | null>(null);
  const alive = useRef(false);

  const needSelect = useRef<HTMLSelectElement>(null);
  useEffect(() => {
    // Links from the Prices page (/contact?need=...) pick what the visitor needs for them.
    const wanted = new URLSearchParams(window.location.search).get("need");
    if (wanted && needSelect.current && ideaNeeds.includes(wanted)) needSelect.current.value = wanted;
  }, []);

  useEffect(() => {
    alive.current = true;
    requestId.current = createRequestId();
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);
    fetch("/api/inquiry", { cache: "no-store", signal: controller.signal })
      .then(async response => { if (!response.ok) throw Error(); return response.json() as Promise<Delivery>; })
      .then(data => { if (alive.current) setDelivery(data); })
      .catch(() => { /* The email draft below still works without the backend. */ })
      .finally(() => clearTimeout(timeout));
    return () => { alive.current = false; clearTimeout(timeout); controller.abort(); request.current?.abort(); };
  }, []);

  useEffect(() => {
    if (!draft && !success && !notice) return;
    const element = result.current;
    if (!element) return;
    element.focus({ preventScroll: true });
    element.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
  }, [draft, success, notice]);

  function prepareDraft(data: InquiryEmail, open = false) {
    const links = projectEmail(data, EMAIL);
    setDraft(links);
    if (open) window.location.assign(links.mailto);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = new FormData(event.currentTarget);
    const need = String(form.get("need") ?? "");
    const amount = String(form.get("amount") ?? "").trim().replace(/[^\d.,]/g, "").slice(0, 14);
    const currency = String(form.get("currency") ?? "");
    const payment = String(form.get("payment") ?? "");
    const budget = [amount && `${amount} ${currency || "USD"}`, payment && `pays by ${payment}`].filter(Boolean).join(", ");
    const parsed = inquirySchema.safeParse({
      name: String(form.get("name") ?? ""), email: form.get("email"), ...(need ? { need } : {}), ...(budget ? { budget } : {}), idea: String(form.get("idea") ?? ""),
      website: form.get("website") ?? "", requestId: requestId.current || createRequestId(),
    });
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0])] ??= issue.message;
      setErrors(fieldErrors);
      const first = ["name", "email", "need", "idea"].find(key => fieldErrors[key]);
      if (first) document.getElementById(`idea-${first}`)?.focus();
      return;
    }
    const data = parsed.data;
    const fingerprint = JSON.stringify([data.name, data.email, data.need, data.budget, data.idea]);
    if (lastPayload.current && lastPayload.current !== fingerprint) data.requestId = createRequestId();
    requestId.current = data.requestId;
    lastPayload.current = fingerprint;
    setErrors({}); setNotice(""); setDraft(null);
    if (!delivery.emailReady) { prepareDraft(data, true); return; }
    setSending(true);
    const controller = new AbortController();
    request.current = controller;
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST", headers: { "Content-Type": "application/json", "X-CSRF-Token": delivery.csrf ?? "" },
        body: JSON.stringify(data), signal: controller.signal,
      });
      const reply = await response.json() as { accepted?: boolean; error?: string };
      if (!response.ok || reply.accepted !== true) throw new Error(reply.error ?? "We couldn’t confirm your idea was sent. Please try again or use the email below.");
      if (alive.current) setSuccess(true);
    } catch (error) {
      if (!alive.current) return;
      setNotice(error instanceof Error && error.name !== "AbortError" ? error.message : "The connection took too long. Your idea is safe below; send it from your email app.");
      prepareDraft(data);
    } finally { clearTimeout(timeout); if (alive.current) setSending(false); }
  }

  const describe = (key: string) => errors[key] ? `idea-error-${key}` : undefined;

  return <div className={`contact-form-panel idea-panel${success ? " has-result" : ""}`}>
    <h2>Share your idea<span>.</span></h2>
    <p className="idea-intro">Tell us what you have in mind. We reply within 24 hours with next steps, and the first call is free.</p>
    {(draft || success || notice) && <div ref={result} className={`inquiry-result${success ? " is-accepted" : ""}`} role="status" aria-live="polite" aria-atomic="true" tabIndex={-1}>
      <span className="inquiry-result-icon" aria-hidden="true">{success ? "✓" : "↗"}</span>
      <h3>{success ? "Got it. Thank you!" : "One last step."}</h3>
      <p>{success ? "Your idea is with our team. We’ll reply by email within 24 hours." : "Your idea is ready as an email. Open it in your email app and press Send."}</p>
      {notice && <p className="inquiry-result-notice">{notice}</p>}
      {draft && <div className="inquiry-result-actions"><a className="button button-primary" href={draft.mailto}>Open email app <Arrow /></a><a className="inquiry-gmail-link" href={draft.gmail} target="_blank" rel="noopener noreferrer">Open in Gmail <Arrow /></a></div>}
      {!success && <span className="inquiry-result-recipient">To {EMAIL}</span>}
    </div>}
    {!success && <form onSubmit={submit} noValidate aria-busy={sending} className="idea-form">
      <fieldset disabled={sending} className="idea-fields">
        <legend className="sr-only">Share your project idea</legend>
        <div className="idea-row">
          <div className="idea-field">
            <label htmlFor="idea-name">Your name</label>
            <input id="idea-name" name="name" autoComplete="name" maxLength={80} aria-invalid={!!errors.name} aria-describedby={describe("name")} placeholder="Full name" required />
            {errors.name && <span id="idea-error-name" className="field-error">{errors.name}</span>}
          </div>
          <div className="idea-field">
            <label htmlFor="idea-email">Your email</label>
            <input id="idea-email" name="email" type="email" inputMode="email" autoComplete="email" maxLength={254} aria-invalid={!!errors.email} aria-describedby={describe("email")} placeholder="you@company.com" required />
            {errors.email && <span id="idea-error-email" className="field-error">{errors.email}</span>}
          </div>
        </div>
        <div className="idea-row">
          <div className="idea-field">
            <label htmlFor="idea-need">What do you need?</label>
            <select ref={needSelect} id="idea-need" name="need" defaultValue="">
              <option value="">Choose one (optional)</option>
              {ideaNeeds.map(need => <option key={need} value={need}>{need}</option>)}
            </select>
          </div>
        </div>
        <div className="idea-row idea-row--budget">
          <div className="idea-field">
            <label htmlFor="idea-amount">Your budget</label>
            <input id="idea-amount" name="amount" inputMode="decimal" maxLength={14} placeholder="e.g. 500" />
          </div>
          <div className="idea-field">
            <label htmlFor="idea-currency">Currency</label>
            <select id="idea-currency" name="currency" defaultValue="USD">
              {currencies.map(option => <option key={option} value={option}>{option}</option>)}
            </select>
          </div>
          <div className="idea-field">
            <label htmlFor="idea-payment">How can you pay?</label>
            <select id="idea-payment" name="payment" defaultValue="">
              <option value="">Choose one (optional)</option>
              {paymentMethods.map(option => <option key={option} value={option}>{option}</option>)}
            </select>
          </div>
        </div>
        <div className="idea-field">
          <label htmlFor="idea-idea">Your idea</label>
          <textarea id="idea-idea" name="idea" rows={5} maxLength={3000} aria-invalid={!!errors.idea} aria-describedby={describe("idea") ?? "idea-count"} placeholder="What are you building, who is it for, and when do you need it?" required onChange={event => setCount(event.currentTarget.value.length)} />
          <span className="idea-count mono" id="idea-count" aria-live="off">{count} / 3000</span>
          {errors.idea && <span id="idea-error-idea" className="field-error">{errors.idea}</span>}
        </div>
        <div className="honeypot" aria-hidden="true"><label htmlFor="idea-website">Leave this field empty</label><input id="idea-website" name="website" tabIndex={-1} autoComplete="off" /></div>
        <button className="button button-primary submit-button idea-submit" type="submit" disabled={sending} aria-busy={sending}>{sending ? "Sending…" : "Send my idea"}<Arrow /></button>
      </fieldset>
      <p className="booking-note">Free call first, then a written plan and quote before any work starts.</p>
    </form>}
  </div>;
}
