import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { TrendingUp, Star, Building2, Check, ArrowRight, HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Engagement Models & Plans",
  description:
    "Flexible procurement consulting engagement models. Savings-linked, hybrid retainer, and enterprise desk options for Indian businesses.",
};

const plans = [
  {
    name: "Advisory",
    subtitle: "Savings-Linked",
    icon: TrendingUp,
    desc: "A performance-first model where we earn only when you save. Purely success-fee based. Ideal for organizations looking to explore managed procurement with zero upfront commitment.",
    features: [
      "Spot sourcing & vendor discovery",
      "Negotiation support for active RFQs",
      "Basic spend analytics report",
      "Email-based support",
      "Monthly savings report",
      "No lock-in contract",
    ],
    pricing: "% of documented savings",
    featured: false,
    cta: "Start Advisory",
  },
  {
    name: "Managed Procurement",
    subtitle: "Hybrid Retainer",
    icon: Star,
    desc: "Monthly retainer plus a reduced savings share. Ideal for mid-market manufacturing companies seeking ongoing procurement operations support and market intelligence.",
    features: [
      "Monthly spend review & optimization",
      "Full vendor management lifecycle",
      "LME commodity intelligence access",
      "Dedicated account manager",
      "Priority support (phone + email)",
      "Quarterly business review",
      "Cost breakup analysis for key categories",
    ],
    pricing: "Monthly retainer + reduced savings %",
    featured: true,
    cta: "Start Managed",
  },
  {
    name: "Enterprise Partnership",
    subtitle: "Enterprise Desk",
    icon: Building2,
    desc: "Your dedicated procurement outsourcing partner. Full integration with your operations, on-site team deployment, and custom technology integration.",
    features: [
      "Dedicated buyer team (2-5 members)",
      "Custom API & ERP integration",
      "On-site workshops & training",
      "24/7 priority support",
      "Executive dashboard access",
      "Strategic sourcing roadmap",
      "Compliance & governance framework",
      "Annual contract with SLA guarantees",
    ],
    pricing: "Custom pricing",
    featured: false,
    cta: "Request Custom Quote",
  },
];

const faqs = [
  {
    q: "How is the savings percentage calculated?",
    a: "We benchmark current pricing against market rates and document every negotiated improvement. Savings are calculated on a per-line-item basis and verified by your team before billing.",
  },
  {
    q: "What is the typical contract duration?",
    a: "Advisory engagements have no lock-in. Managed Procurement contracts are typically 6–12 months. Enterprise Partnerships are annual with renewal options.",
  },
  {
    q: "Can I upgrade my plan later?",
    a: "Absolutely. Most clients start with Advisory or Managed Procurement and upgrade to Enterprise Partnership as they see results.",
  },
  {
    q: "Do you work with companies outside manufacturing?",
    a: "Yes. While manufacturing is our strongest segment, we serve EPC, automotive, chemicals, FMCG, and service industries across India.",
  },
];

export default function PlansPage() {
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
              Flexible Engagement
            </span>
            <h1
              className="text-[clamp(2rem,4vw,3.5rem)] font-black tracking-[-0.04em] leading-tight text-on-background mb-4"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Engagement Models That <span className="text-gradient">Align With Your Goals</span>
            </h1>
            <p className="text-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
              Our pricing is designed so we succeed only when you do. Choose the
              model that fits your procurement maturity and scale.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Plans */}
      <section className="py-24 px-6 md:px-8">
        <div className="max-w-[1280px] mx-auto grid md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <ScrollReveal key={plan.name} delay={i * 0.1}>
              <div
                className={`rounded-2xl p-8 flex flex-col h-full relative transition-all duration-300 ${
                  plan.featured
                    ? "border-2 border-primary-container bg-[rgba(6,182,212,0.03)] shadow-[0_0_0_6px_rgba(6,182,212,0.1),var(--shadow-lg)]"
                    : "border border-[rgba(188,201,205,0.4)] bg-white shadow-sm"
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-primary text-white text-[0.625rem] font-bold uppercase tracking-[0.1em] px-4 py-1 rounded-full whitespace-nowrap">
                    Most Popular
                  </div>
                )}

                <div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                    plan.featured ? "bg-[rgba(6,182,212,0.1)]" : "bg-surface-low"
                  }`}
                >
                  <plan.icon size={22} className="text-primary" />
                </div>

                <h3
                  className="text-xl font-extrabold text-on-background mb-1"
                  style={{ fontFamily: "var(--font-headline)" }}
                >
                  {plan.name}
                </h3>
                <p className="text-xs font-semibold text-primary uppercase tracking-[0.08em] mb-3">
                  {plan.subtitle}
                </p>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
                  {plan.desc}
                </p>

                <div className="bg-surface-low rounded-lg p-3 mb-6">
                  <p className="text-xs font-bold text-on-surface-variant uppercase tracking-[0.08em] mb-0.5">
                    Pricing Model
                  </p>
                  <p className="text-sm font-semibold text-on-background">
                    {plan.pricing}
                  </p>
                </div>

                <ul className="flex flex-col gap-2.5 mb-8 flex-grow">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-sm text-on-background"
                    >
                      <Check size={15} className="text-primary flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/book-demo"
                  className={`w-full py-3.5 text-center rounded-md font-bold text-sm tracking-[0.08em] uppercase transition-all block ${
                    plan.featured
                      ? "bg-gradient-primary text-white shadow-[var(--shadow-primary)] hover:shadow-xl"
                      : "border-2 border-primary text-primary hover:bg-[rgba(6,182,212,0.05)]"
                  }`}
                  style={{ fontFamily: "var(--font-headline)" }}
                >
                  {plan.cta}
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6 md:px-8 bg-surface-low">
        <div className="max-w-3xl mx-auto">
          <ScrollReveal>
            <h2
              className="text-2xl font-extrabold text-on-background tracking-[-0.02em] mb-10 text-center"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Frequently Asked Questions
            </h2>
          </ScrollReveal>
          <div className="flex flex-col gap-4">
            {faqs.map((faq, i) => (
              <ScrollReveal key={faq.q} delay={i * 0.08}>
                <div className="bg-white rounded-xl p-6 border border-[rgba(188,201,205,0.4)] shadow-sm">
                  <h3 className="flex items-start gap-3 text-base font-bold text-on-background mb-2">
                    <HelpCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    {faq.q}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed pl-8">
                    {faq.a}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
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
              Not sure which model fits?
            </h2>
            <p className="text-on-surface-variant mb-8 leading-relaxed">
              Book a free 30-minute call with our team. We&apos;ll recommend the
              right engagement model based on your procurement scale and goals.
            </p>
            <Link
              href="/book-demo"
              className="inline-flex items-center gap-2 px-10 py-4 bg-gradient-primary text-white rounded-md font-bold text-sm tracking-[0.08em] uppercase hover:shadow-xl active:scale-[0.97] transition-all shadow-[var(--shadow-primary)]"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Get a Recommendation
              <ArrowRight size={16} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
