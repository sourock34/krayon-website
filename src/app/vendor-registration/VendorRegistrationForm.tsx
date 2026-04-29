"use client";

import { useState } from "react";
import { Upload, CheckCircle2, Send } from "lucide-react";

export function VendorRegistrationForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="text-center py-20">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={40} className="text-green-600" />
        </div>
        <h2
          className="text-3xl font-extrabold text-on-background mb-3"
          style={{ fontFamily: "var(--font-headline)" }}
        >
          Registration Submitted!
        </h2>
        <p className="text-on-surface-variant max-w-md mx-auto leading-relaxed">
          Thank you for registering. Our vendor onboarding team will review your
          submission and reach out within 2 business days.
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
      className="bg-white rounded-2xl border border-[rgba(188,201,205,0.4)] shadow-xl p-8 md:p-10 flex flex-col gap-6"
    >
      <h2
        className="text-2xl font-extrabold text-on-background pb-4 border-b border-[rgba(188,201,205,0.4)]"
        style={{ fontFamily: "var(--font-headline)" }}
      >
        Vendor Registration Form
      </h2>

      <div className="grid md:grid-cols-2 gap-5">
        <Field label="Company Name" name="company" required placeholder="e.g., ABC Manufacturing Pvt. Ltd." />
        <Field label="Contact Person" name="contact" required placeholder="Full name" />
        <Field label="Email" name="email" type="email" required placeholder="business@company.com" />
        <Field label="Phone" name="phone" type="tel" required placeholder="+91 98765 43210" />
        <Field label="City" name="city" required placeholder="City name" />
        <Field label="State" name="state" required placeholder="State" />
      </div>

      <Field label="Product / Service Category" name="category" required placeholder="e.g., Fasteners, CNC Machining, Packaging Materials" />

      <div className="grid md:grid-cols-2 gap-5">
        <Field label="Certifications" name="certs" placeholder="ISO 9001, MSME, etc." />
        <Field label="GST / Compliance Information" name="gst" placeholder="GSTIN number" />
      </div>

      {/* File upload */}
      <div className="flex flex-col gap-1.5">
        <label className="text-[0.7rem] font-bold text-on-surface-variant uppercase tracking-[0.08em]">
          Supporting Documents (Optional)
        </label>
        <div className="border-2 border-dashed border-[rgba(188,201,205,0.6)] rounded-xl p-8 text-center hover:border-primary-container transition-colors cursor-pointer">
          <Upload size={32} className="text-on-surface-variant mx-auto mb-2" />
          <p className="text-sm text-on-surface-variant">
            Drag and drop files here, or{" "}
            <span className="text-primary font-semibold">browse</span>
          </p>
          <p className="text-xs text-on-surface-variant mt-1">
            PDF, JPG, PNG up to 10MB each
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-[0.7rem] font-bold text-on-surface-variant uppercase tracking-[0.08em]">
          Notes / Capabilities
        </label>
        <textarea
          name="notes"
          rows={4}
          placeholder="Describe your company's key capabilities, production capacity, and any other relevant information..."
          className="px-3.5 py-3 bg-surface-low border-2 border-transparent rounded-md text-sm text-on-background focus:border-primary-container focus:bg-white focus:shadow-[0_0_0_3px_rgba(6,182,212,0.1)] transition-all outline-none resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full mt-2 flex items-center justify-center gap-2 py-4 bg-gradient-primary text-white rounded-md font-bold text-sm tracking-[0.08em] uppercase hover:shadow-xl active:scale-[0.97] transition-all shadow-[var(--shadow-primary)]"
        style={{ fontFamily: "var(--font-headline)" }}
      >
        <Send size={16} />
        Submit Registration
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
