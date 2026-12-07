"use client";

import { useState, type FormEvent } from "react";
import { CircleCheck, LoaderCircle, Send } from "lucide-react";
import { enquiryTypes, interestOptions } from "@/lib/contact";
import { site } from "@/content/site";

type Status = { state: "idle" | "sending" | "sent" | "mailto" } | { state: "error"; message: string };

function buildMailto(p: Record<string, FormDataEntryValue>) {
  const v = (k: string) => String(p[k] ?? "").trim();
  const subject = `Enquiry: ${v("type") || "Website"}${v("organization") ? ` – ${v("organization")}` : ""}`;
  const body = [
    `Name: ${v("name")}`,
    `Email: ${v("email")}`,
    `Phone: ${v("phone")}`,
    `Organisation: ${v("organization") || "—"}`,
    `I am a: ${v("type")}`,
    `Interested in: ${v("interest") || "—"}`,
    "",
    v("message"),
  ].join("\n");
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const field =
  "w-full rounded-xl border-0 bg-white px-4 py-3 text-ink border border-slate-200 placeholder:text-slate-400 focus:ring-2 focus:focus:outline-none";

export function ContactForm({ defaultType }: { defaultType?: (typeof enquiryTypes)[number] }) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    setStatus({ state: "sending" });
    setErrors({});
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; errors?: Record<string, string>; message?: string };
      if (res.ok && json.ok) {
        form.reset();
        setStatus({ state: "sent" });
        return;
      }
      if (res.status === 503) {
        // Server email isn't configured: hand the enquiry to the visitor's own email app instead.
        window.location.href = buildMailto(payload);
        setStatus({ state: "mailto" });
        return;
      }
      if (json.errors) setErrors(json.errors);
      setStatus({ state: "error", message: json.message ?? "Please check the highlighted fields." });
    } catch {
      setStatus({ state: "error", message: "Network error. Please try again or reach us on WhatsApp." });
    }
  }

  if (status.state === "sent") {
    return (
      <div role="status" className="flex flex-col items-center gap-4  bg-emerald-50 p-10 text-center border border-emerald-200">
        <CircleCheck aria-hidden className="size-12 text-emerald-600" />
        <h3 className="text-2xl font-bold text-ink">Thank you! We’ve received your message.</h3>
        <p className="text-slate-600">Our team will get back to you within one working day.</p>
        <button type="button" onClick={() => setStatus({ state: "idle" })} className="text-sm font-semibold text-brand-700">
          Send another message
        </button>
      </div>
    );
  }

  if (status.state === "mailto") {
    return (
      <div role="status" className="flex flex-col items-center gap-4  bg-brand-50 p-10 text-center">
        <Send aria-hidden className="size-12 text-brand-600" />
        <h3 className="text-2xl font-bold text-ink">Your email app should open now</h3>
        <p className="text-slate-600">
          Your message is ready to send to{" "}
          <a href={`mailto:${site.email}`} className="font-semibold text-brand-700">
            {site.email}
          </a>
          . Just press send. If nothing opened, email us directly at that address.
        </p>
        <button type="button" onClick={() => setStatus({ state: "idle" })} className="text-sm font-semibold text-brand-700">
          Back to the form
        </button>
      </div>
    );
  }

  const err = (k: string) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 text-sm text-red-600">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: string) => ({ "aria-invalid": Boolean(errors[k]), "aria-describedby": errors[k] ? `${k}-error` : undefined });

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-ink">
          Full name *
        </label>
        <input id="name" name="name" required autoComplete="name" className={field} {...aria("name")} />
        {err("name")}
      </div>
      <div>
        <label htmlFor="organization" className="mb-1.5 block text-sm font-semibold text-ink">
          College / Organisation
        </label>
        <input id="organization" name="organization" autoComplete="organization" className={field} {...aria("organization")} />
        {err("organization")}
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-ink">
          Email *
        </label>
        <input id="email" name="email" type="email" required autoComplete="email" className={field} {...aria("email")} />
        {err("email")}
      </div>
      <div>
        <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-ink">
          Phone *
        </label>
        <input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder="+91" className={field} {...aria("phone")} />
        {err("phone")}
      </div>
      <div>
        <label htmlFor="type" className="mb-1.5 block text-sm font-semibold text-ink">
          I am a *
        </label>
        <select id="type" name="type" required defaultValue={defaultType ?? ""} className={field} {...aria("type")}>
          <option value="" disabled>
            Select one
          </option>
          {enquiryTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        {err("type")}
      </div>
      <div>
        <label htmlFor="interest" className="mb-1.5 block text-sm font-semibold text-ink">
          Interested in
        </label>
        <select id="interest" name="interest" defaultValue="Not sure yet" className={field} {...aria("interest")}>
          {interestOptions.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        {err("interest")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-ink">
          Tell us about your requirement
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Number of students, departments, preferred schedule, target companies…"
          className={field}
          {...aria("message")}
        />
        {err("message")}
      </div>
      {/* Honeypot field: hidden from people, filled by bots */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-500">We usually reply within one working day.</p>
        <button
          type="submit"
          disabled={status.state === "sending"}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white transition hover:bg-brand-700 disabled:opacity-70"
        >
          {status.state === "sending" ? (
            <>
              <LoaderCircle aria-hidden className="size-4 animate-spin" /> Sending…
            </>
          ) : (
            <>
              <Send aria-hidden className="size-4" /> Send message
            </>
          )}
        </button>
      </div>
      {status.state === "error" && (
        <p role="alert" className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-700 border border-red-200 sm:col-span-2">
          {status.message}
        </p>
      )}
    </form>
  );
}
