"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

export function BookDemoForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl border border-[rgba(188,201,205,0.4)] shadow-xl p-10 text-center">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 size={32} className="text-green-600" />
        </div>
        <h2
          className="text-2xl font-extrabold text-on-background mb-2"
          style={{ fontFamily: "var(--font-headline)" }}
        >
          Request Received!
        </h2>
        <p className="text-on-surface-variant max-w-md mx-auto">
          Thank you for your interest. A procurement consultant will reach out
          within 24 hours to schedule your discovery call.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="bg-white rounded-2xl border border-[rgba(188,201,205,0.4)] shadow-xl p-8 md:p-10 flex flex-col gap-5"
    >
      <h2
        className="text-xl font-extrabold text-on-background pb-4 border-b border-[rgba(188,201,205,0.4)]"
        style={{ fontFamily: "var(--font-headline)" }}
      >
        Schedule Your Call
      </h2>

      <div className="grid md:grid-cols-2 gap-5">
        <Field label="Full Name" name="name" required placeholder="Priya Sharma" />
        <Field label="Company" name="company" required placeholder="Company name" />
        <Field label="Work Email" name="email" type="email" required placeholder="priya@company.com" />
        <Field label="Phone" name="phone" type="tel" placeholder="+91 98765 43210" />
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label className="text-[0.7rem] font-bold text-on-surface-variant uppercase tracking-[0.08em]">
            Industry
          </label>
          <select
            name="industry"
            className="px-3.5 py-2.5 bg-surface-low border-2 border-transparent rounded-md text-sm text-on-background focus:border-primary-container focus:bg-white focus:shadow-[0_0_0_3px_rgba(6,182,212,0.1)] transition-all outline-none w-full"
          >
            <option>Manufacturing</option>
            <option>Engineering & Construction</option>
            <option>Automotive</option>
            <option>Chemicals & Pharma</option>
            <option>Energy & Utilities</option>
            <option>FMCG</option>
            <option>Other</option>
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-[0.7rem] font-bold text-on-surface-variant uppercase tracking-[0.08em]">
            Annual Procurement Spend
          </label>
          <select
            name="spend"
            className="px-3.5 py-2.5 bg-surface-low border-2 border-transparent rounded-md text-sm text-on-background focus:border-primary-container focus:bg-white focus:shadow-[0_0_0_3px_rgba(6,182,212,0.1)] transition-all outline-none w-full"
          >
            <option>Under ₹1 Cr</option>
            <option>₹1–5 Cr</option>
            <option>₹5–25 Cr</option>
            <option>₹25–100 Cr</option>
            <option>₹100 Cr+</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-[0.7rem] font-bold text-on-surface-variant uppercase tracking-[0.08em]">
          Preferred Callback Time
        </label>
        <select
          name="callbackTime"
          className="px-3.5 py-2.5 bg-surface-low border-2 border-transparent rounded-md text-sm text-on-background focus:border-primary-container focus:bg-white focus:shadow-[0_0_0_3px_rgba(6,182,212,0.1)] transition-all outline-none w-full"
        >
          <option>Morning (9 AM – 12 PM)</option>
          <option>Afternoon (12 PM – 3 PM)</option>
          <option>Evening (3 PM – 6 PM)</option>
          <option>Any time works</option>
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-[0.7rem] font-bold text-on-surface-variant uppercase tracking-[0.08em]">
          Business Need / Message
        </label>
        <textarea
          name="need"
          rows={3}
          placeholder="Briefly describe your procurement challenges or what you'd like to discuss..."
          className="px-3.5 py-3 bg-surface-low border-2 border-transparent rounded-md text-sm text-on-background focus:border-primary-container focus:bg-white focus:shadow-[0_0_0_3px_rgba(6,182,212,0.1)] transition-all outline-none resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full mt-2 flex items-center justify-center gap-2 py-4 bg-gradient-primary text-white rounded-md font-bold text-sm tracking-[0.08em] uppercase hover:shadow-xl active:scale-[0.97] transition-all shadow-[var(--shadow-primary)]"
        style={{ fontFamily: "var(--font-headline)" }}
      >
        <Send size={16} />
        Schedule My Call
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[0.7rem] font-bold text-on-surface-variant uppercase tracking-[0.08em]">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="px-3.5 py-2.5 bg-surface-low border-2 border-transparent rounded-md text-sm text-on-background focus:border-primary-container focus:bg-white focus:shadow-[0_0_0_3px_rgba(6,182,212,0.1)] transition-all outline-none w-full"
      />
    </div>
  );
}
