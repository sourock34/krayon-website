import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import {
  Brain, LineChart, Boxes, Users, Target, ShieldCheck, Calculator, FileSearch, ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Corporate Training in Supply Chain",
  description:
    "Enterprise-grade supply chain and procurement training programs. Strategic sourcing, negotiation skills, analytics, and RFQ best practices for Indian enterprises.",
};

const programs = [
  {
    icon: Brain,
    title: "Advanced Negotiation Skills",
    desc: "High-stakes simulation-based training covering buyer psychology, BATNA analysis, and multi-party negotiation frameworks for procurement professionals.",
    duration: "2–3 days",
    format: "Workshop + Simulations",
  },
  {
    icon: LineChart,
    title: "Procurement Analytics",
    desc: "Master spend-cube analysis, statistical forecasting, and dashboard interpretation. Turn procurement data into actionable business intelligence.",
    duration: "2 days",
    format: "Hands-on Lab",
  },
  {
    icon: Target,
    title: "Strategic Sourcing",
    desc: "End-to-end sourcing methodology from category analysis through supplier selection, contract negotiation, and performance management.",
    duration: "3 days",
    format: "Workshop + Case Studies",
  },
  {
    icon: Users,
    title: "Vendor Evaluation & SRM",
    desc: "Systematic vendor evaluation frameworks, scorecard design, and strategic supplier relationship management for long-term value creation.",
    duration: "2 days",
    format: "Workshop",
  },
  {
    icon: Boxes,
    title: "Supply Chain Risk Management",
    desc: "Identify, assess, and mitigate supply chain risks. Build resilient sourcing strategies and business continuity plans.",
    duration: "1–2 days",
    format: "Workshop + Exercises",
  },
  {
    icon: Calculator,
    title: "Cost Analysis & Should-Cost Modeling",
    desc: "Total cost of ownership analysis, should-cost models, and landed cost calculations for informed procurement decisions.",
    duration: "2 days",
    format: "Hands-on Lab",
  },
  {
    icon: FileSearch,
    title: "RFQ Best Practices",
    desc: "Design effective RFQs, evaluate supplier responses objectively, and manage the quotation process for optimal outcomes.",
    duration: "1 day",
    format: "Workshop",
  },
  {
    icon: ShieldCheck,
    title: "Procurement Compliance & Ethics",
    desc: "Navigate Indian regulatory requirements, ethical procurement standards, and build governance frameworks that ensure transparency.",
    duration: "1 day",
    format: "Seminar",
  },
];

export default function TrainingPage() {
  return (
    <div className="pt-[72px]">
      {/* Header */}
      <section
        className="py-24 px-6 md:px-8 bg-inverse-surface relative overflow-hidden"
      >
        <div className="max-w-[1280px] mx-auto text-center relative z-10">
          <ScrollReveal>
            <span
              className="inline-block text-xs font-bold uppercase tracking-[0.1em] px-3.5 py-1 rounded-full border text-primary-container border-[rgba(6,182,212,0.2)] bg-[rgba(6,182,212,0.1)] mb-4"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Corporate Capability Building
            </span>
            <h1
              className="text-[clamp(2rem,4vw,3.5rem)] font-black tracking-[-0.04em] leading-tight text-white mb-4"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Supply Chain Training Programs
            </h1>
            <p className="text-lg text-white/65 max-w-2xl mx-auto leading-relaxed">
              Elite procurement teams are built, not born. Our immersive workshops
              are designed for India&apos;s industrial landscape and delivered by
              practitioners with decades of sourcing experience.
            </p>
          </ScrollReveal>
        </div>
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-[rgba(6,182,212,0.08)] rounded-full blur-[80px] pointer-events-none" />
      </section>

      {/* Stats */}
      <section className="py-12 px-6 md:px-8 bg-surface-low border-b border-[rgba(188,201,205,0.4)]">
        <div className="max-w-[1280px] mx-auto flex flex-wrap justify-center gap-12">
          {[
            { num: "500+", label: "Professionals Trained" },
            { num: "4.9/5", label: "Average Rating" },
            { num: "50+", label: "Workshops Delivered" },
            { num: "30+", label: "Enterprise Clients" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div
                className="text-2xl font-extrabold text-primary"
                style={{ fontFamily: "var(--font-headline)" }}
              >
                {s.num}
              </div>
              <div className="text-xs font-semibold text-on-surface-variant uppercase tracking-[0.07em] mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Programs */}
      <section className="py-24 px-6 md:px-8">
        <div className="max-w-[1280px] mx-auto">
          <ScrollReveal>
            <h2
              className="text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold text-on-background tracking-[-0.02em] mb-12"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Training Programs
            </h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-6">
            {programs.map((p, i) => (
              <ScrollReveal key={p.title} delay={i * 0.06}>
                <div className="p-8 bg-white rounded-xl border border-[rgba(188,201,205,0.4)] shadow-sm hover:-translate-y-1 hover:shadow-md transition-all h-full flex flex-col">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-[rgba(6,182,212,0.1)] flex items-center justify-center flex-shrink-0">
                      <p.icon size={24} className="text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3
                        className="text-lg font-bold text-on-background mb-1"
                        style={{ fontFamily: "var(--font-headline)" }}
                      >
                        {p.title}
                      </h3>
                      <div className="flex gap-3 text-xs text-on-surface-variant">
                        <span className="bg-surface-low px-2 py-0.5 rounded-md font-semibold">
                          {p.duration}
                        </span>
                        <span className="bg-surface-low px-2 py-0.5 rounded-md font-semibold">
                          {p.format}
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 md:px-8 bg-surface-low">
        <div className="max-w-2xl mx-auto text-center">
          <ScrollReveal>
            <h2
              className="text-3xl font-extrabold text-on-background tracking-[-0.02em] mb-4"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Request a Training Consultation
            </h2>
            <p className="text-on-surface-variant mb-8 leading-relaxed">
              Tell us about your team&apos;s needs and we&apos;ll design a
              customized training program for your organization.
            </p>
            <Link
              href="/book-demo"
              className="inline-flex items-center gap-2 px-10 py-4 bg-gradient-primary text-white rounded-md font-bold text-sm tracking-[0.08em] uppercase hover:shadow-xl active:scale-[0.97] transition-all shadow-[var(--shadow-primary)]"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Request Training Consultation
              <ArrowRight size={16} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
