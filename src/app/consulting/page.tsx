import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import {
  Target, Handshake, BarChart3, Shield, Users, FileSearch, Layers, ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Consulting Services",
  description:
    "Procurement consulting services including strategic sourcing, supplier rationalization, negotiation support, governance, and managed procurement execution.",
};

const services = [
  {
    icon: Target,
    title: "Strategic Sourcing",
    desc: "End-to-end sourcing strategy that identifies optimal suppliers, negotiates best terms, and reduces total cost of ownership across commodity categories.",
  },
  {
    icon: Users,
    title: "Supplier Rationalization",
    desc: "Consolidate your supplier base to reduce complexity, increase leverage, and build deeper strategic partnerships with fewer, better vendors.",
  },
  {
    icon: Handshake,
    title: "Negotiation Support",
    desc: "Our expert negotiators work alongside your team to achieve aggressive price reductions while maintaining quality and delivery commitments.",
  },
  {
    icon: Shield,
    title: "Governance & Compliance",
    desc: "Establish procurement governance frameworks that ensure transparency, accountability, and compliance with Indian regulatory standards.",
  },
  {
    icon: Layers,
    title: "Category Management",
    desc: "Deep-dive category strategies that align procurement with business objectives, leveraging market intelligence and spend analytics.",
  },
  {
    icon: FileSearch,
    title: "Procurement Transformation",
    desc: "Modernize legacy procurement operations with digital workflows, analytics capabilities, and best-in-class process design.",
  },
];

const outcomes = [
  "8–18% average cost reduction across categories",
  "70% faster vendor onboarding with digital workflows",
  "3.2 day average RFQ turnaround time",
  "Full compliance with MSME, GST, and ESG standards",
  "Monthly ROI attribution reports for leadership",
  "Scalable procurement operations without hiring burden",
];

export default function ConsultingPage() {
  return (
    <div className="pt-[72px]">
      {/* Header */}
      <section
        className="py-24 px-6 md:px-8 relative overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, var(--color-surface-high) 0%, var(--color-background) 70%)",
        }}
      >
        <div className="max-w-[1280px] mx-auto text-center">
          <ScrollReveal>
            <span
              className="inline-block text-xs font-bold uppercase tracking-[0.1em] px-3.5 py-1 rounded-full border text-primary border-[rgba(6,182,212,0.2)] bg-[rgba(6,182,212,0.1)] mb-4"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Procurement Consulting
            </span>
            <h1
              className="text-[clamp(2rem,4vw,3.5rem)] font-black tracking-[-0.04em] leading-tight text-on-background mb-4"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Your <span className="text-gradient">Managed Procurement</span> Partner
            </h1>
            <p className="text-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
              Krayan operates as an extension of your procurement team. We
              deliver advisory, execution, and governance so you can focus on
              core business growth.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-6 md:px-8">
        <div className="max-w-[1280px] mx-auto">
          <ScrollReveal>
            <h2
              className="text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold text-on-background tracking-[-0.02em] mb-12"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              What We Deliver
            </h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 0.08}>
                <div className="p-8 bg-white rounded-xl border border-[rgba(188,201,205,0.4)] shadow-sm hover:-translate-y-1 hover:shadow-md transition-all h-full flex flex-col">
                  <div className="w-12 h-12 rounded-lg bg-[rgba(6,182,212,0.1)] flex items-center justify-center mb-5">
                    <s.icon size={24} className="text-primary" />
                  </div>
                  <h3
                    className="text-lg font-bold text-on-background mb-2"
                    style={{ fontFamily: "var(--font-headline)" }}
                  >
                    {s.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="py-24 px-6 md:px-8 bg-inverse-surface">
        <div className="max-w-[1280px] mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal>
            <div>
              <span
                className="inline-block text-xs font-bold uppercase tracking-[0.1em] px-3.5 py-1 rounded-full border text-primary-container border-[rgba(6,182,212,0.2)] bg-[rgba(6,182,212,0.1)] mb-4"
                style={{ fontFamily: "var(--font-headline)" }}
              >
                Delivered Outcomes
              </span>
              <h2
                className="text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold text-white tracking-[-0.02em] mb-6"
                style={{ fontFamily: "var(--font-headline)" }}
              >
                Measurable Results, Not Just Advice
              </h2>
              <p className="text-white/65 leading-relaxed">
                Our engagement model aligns incentives with your savings targets.
                We earn when you save — that&apos;s the Krayan promise.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <ul className="flex flex-col gap-4">
              {outcomes.map((o) => (
                <li
                  key={o}
                  className="flex items-start gap-3 p-4 rounded-xl border border-white/10 bg-white/[0.04]"
                >
                  <BarChart3 size={18} className="text-primary-container flex-shrink-0 mt-0.5" />
                  <span className="text-white/80 text-sm">{o}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 md:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <ScrollReveal>
            <h2
              className="text-3xl font-extrabold text-on-background tracking-[-0.02em] mb-4"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Ready to transform your procurement?
            </h2>
            <p className="text-on-surface-variant mb-8 leading-relaxed">
              Let&apos;s discuss how Krayan can help your organization achieve
              measurable procurement savings.
            </p>
            <Link
              href="/book-demo"
              className="inline-flex items-center gap-2 px-10 py-4 bg-gradient-primary text-white rounded-md font-bold text-sm tracking-[0.08em] uppercase hover:shadow-xl active:scale-[0.97] transition-all shadow-[var(--shadow-primary)]"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Book a Consultation
              <ArrowRight size={16} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
