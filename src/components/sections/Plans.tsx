import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { TrendingUp, Star, Building2, Check } from "lucide-react";

const plans = [
  {
    name: "Savings-linked",
    icon: TrendingUp,
    desc: "A performance-first model where we earn only when you save. Purely success-fee based.",
    features: [
      "Spot Sourcing",
      "Negotiation Service",
      "Basic Analytics Report",
      "Email Support",
    ],
    featured: false,
  },
  {
    name: "Hybrid Retainer",
    icon: Star,
    desc: "Monthly retainer plus a reduced savings share. Ideal for mid-market manufacturing.",
    features: [
      "Monthly Spend Review",
      "Vendor Management",
      "Market Intel Access",
      "Dedicated Account Manager",
      "Priority Support",
    ],
    featured: true,
  },
  {
    name: "Enterprise Desk",
    icon: Building2,
    desc: "Your dedicated procurement outsourcing partner. Full integration and on-site support.",
    features: [
      "Dedicated Buyer Team",
      "Custom API Integration",
      "On-site Workshops",
      "24/7 Support",
    ],
    featured: false,
  },
];

export function Plans() {
  return (
    <section id="plans" className="py-24 px-6 md:px-8">
      <div className="max-w-[1280px] mx-auto">
        <ScrollReveal>
          <div className="text-center max-w-xl mx-auto mb-14">
            <span
              className="inline-block text-xs font-bold uppercase tracking-[0.1em] px-3.5 py-1 rounded-full border text-primary border-[rgba(6,182,212,0.2)] bg-[rgba(6,182,212,0.1)] mb-4"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Flexible Models
            </span>
            <h2
              className="text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-tight tracking-[-0.02em] text-on-background"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Engagement Models
            </h2>
            <p className="text-base text-on-surface-variant mt-3 leading-relaxed">
              Flexible structures built to align our incentives with your savings
              targets.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <ScrollReveal key={plan.name} delay={i * 0.1}>
              <div
                className={`rounded-2xl p-8 flex flex-col h-full relative transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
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
                  className={`w-12 h-12 rounded-lg flex items-center justify-center mb-6 ${
                    plan.featured
                      ? "bg-[rgba(6,182,212,0.1)]"
                      : "bg-surface-low"
                  }`}
                >
                  <plan.icon size={22} className="text-primary" />
                </div>

                <h3
                  className="text-xl font-extrabold text-on-background mb-3"
                  style={{ fontFamily: "var(--font-headline)" }}
                >
                  {plan.name}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-6 flex-grow">
                  {plan.desc}
                </p>

                <ul className="flex flex-col gap-3 mb-8">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2.5 text-sm font-medium text-on-background"
                    >
                      <Check size={16} className="text-primary flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/book-demo"
                  className={`w-full py-3.5 text-center rounded-md font-bold text-sm tracking-[0.08em] uppercase transition-all ${
                    plan.featured
                      ? "bg-gradient-primary text-white shadow-[var(--shadow-primary)] hover:shadow-xl"
                      : "border-2 border-primary text-primary hover:bg-[rgba(6,182,212,0.05)]"
                  }`}
                  style={{ fontFamily: "var(--font-headline)" }}
                >
                  {plan.featured
                    ? "Start Hybrid"
                    : plan.name === "Enterprise Desk"
                    ? "Request Quote"
                    : "Select Model"}
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
