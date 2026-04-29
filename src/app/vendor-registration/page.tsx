import type { Metadata } from "next";
import { VendorRegistrationForm } from "./VendorRegistrationForm";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ShieldCheck, FileCheck, Users, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Vendor Registration",
  description:
    "Join the Krayan supplier network. Register as a vendor to access procurement opportunities across India.",
};

export default function VendorRegistrationPage() {
  return (
    <div className="pt-[72px]">
      {/* Header */}
      <section
        className="py-20 px-6 md:px-8 relative overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 30% 0%, var(--color-surface-high) 0%, var(--color-background) 70%)",
        }}
      >
        <div className="max-w-[1280px] mx-auto text-center">
          <ScrollReveal>
            <span
              className="inline-block text-xs font-bold uppercase tracking-[0.1em] px-3.5 py-1 rounded-full border text-primary border-[rgba(6,182,212,0.2)] bg-[rgba(6,182,212,0.1)] mb-4"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Supplier Network
            </span>
            <h1
              className="text-[clamp(2rem,4vw,3.5rem)] font-black tracking-[-0.04em] leading-tight text-on-background mb-4"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Register as a <span className="text-gradient">Krayan Vendor</span>
            </h1>
            <p className="text-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
              Join India&apos;s fastest-growing procurement network. Get access to
              qualified buyers, streamlined RFQ processes, and transparent
              business opportunities.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-12 px-6 md:px-8 bg-surface-low border-y border-[rgba(188,201,205,0.4)]">
        <div className="max-w-[1280px] mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: ShieldCheck, title: "Verified Buyers", desc: "All buyers on our network are pre-qualified enterprises" },
            { icon: FileCheck, title: "Simple Onboarding", desc: "Register in under 5 minutes with minimal documentation" },
            { icon: Users, title: "Direct Access", desc: "Connect directly with procurement teams across India" },
            { icon: Clock, title: "Fast RFQ Response", desc: "Receive RFQ notifications within 24 hours of registration" },
          ].map((b) => (
            <div key={b.title} className="flex gap-3 items-start">
              <div className="w-10 h-10 rounded-lg bg-[rgba(6,182,212,0.1)] flex items-center justify-center flex-shrink-0">
                <b.icon size={20} className="text-primary" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-on-background" style={{ fontFamily: "var(--font-headline)" }}>
                  {b.title}
                </h3>
                <p className="text-xs text-on-surface-variant mt-0.5">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Form */}
      <section className="py-20 px-6 md:px-8">
        <div className="max-w-3xl mx-auto">
          <VendorRegistrationForm />
        </div>
      </section>
    </div>
  );
}
