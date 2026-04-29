import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Brain, LineChart, Boxes, Users } from "lucide-react";

const modules = [
  {
    icon: Brain,
    title: "Advanced Negotiation",
    desc: "High-stakes simulation-based programs for buyer psychology.",
  },
  {
    icon: LineChart,
    title: "Analytics Literacy",
    desc: "Mastering spend-cube analysis and statistical forecasting.",
  },
  {
    icon: Boxes,
    title: "Inventory Optimization",
    desc: "EOQ models, safety stock, and lean inventory methodologies.",
  },
  {
    icon: Users,
    title: "Supplier Relationship",
    desc: "Strategic SRM frameworks for long-term partnership value.",
  },
];

export function Training() {
  return (
    <section id="training" className="py-24 px-6 md:px-8 bg-inverse-surface relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* Content */}
        <ScrollReveal>
          <div className="flex flex-col gap-2 relative z-10">
            <span
              className="inline-block w-fit text-xs font-bold uppercase tracking-[0.1em] px-3.5 py-1 rounded-full border text-primary-container border-[rgba(6,182,212,0.2)] bg-[rgba(6,182,212,0.1)] mb-3"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Corporate Capability
            </span>
            <h2
              className="text-[clamp(1.75rem,3vw,2.75rem)] font-extrabold text-white tracking-[-0.03em] leading-tight mb-3"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Upskilling for Supply Chain Excellence
            </h2>
            <p className="text-lg text-white/65 leading-relaxed mb-6">
              Elite procurement teams are built, not born. Krayan provides
              immersive workshops and analytics literacy programs designed for the
              Indian industrial landscape.
            </p>

            <div className="flex flex-col gap-0">
              {modules.map((m) => (
                <div
                  key={m.title}
                  className="flex gap-4 items-start p-4 rounded-xl border border-transparent hover:bg-white/[0.06] hover:border-white/10 transition-colors"
                >
                  <div className="w-12 h-12 rounded-lg bg-[rgba(6,182,212,0.2)] flex items-center justify-center flex-shrink-0">
                    <m.icon size={22} className="text-primary-container" />
                  </div>
                  <div>
                    <h4
                      className="text-sm font-bold text-white mb-1"
                      style={{ fontFamily: "var(--font-headline)" }}
                    >
                      {m.title}
                    </h4>
                    <p className="text-xs text-white/50">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/book-demo"
              className="mt-6 w-fit px-8 py-3.5 bg-gradient-primary text-white rounded-md font-bold text-sm tracking-[0.08em] uppercase hover:shadow-xl hover:-translate-y-0.5 transition-all shadow-[var(--shadow-primary)]"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Enquire About Training
            </Link>
          </div>
        </ScrollReveal>

        {/* Visual */}
        <ScrollReveal delay={0.15} className="hidden lg:block">
          <div className="relative">
            <div className="rounded-2xl border-[6px] border-white/10 overflow-hidden shadow-2xl">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJ9ovkZROtz_THDmBPvk86hwSJ8Y-nfVcb7Z7N6KSpfXMGkXlEbFDRaZ8yivhNJvPpfk9UnnV6ImYOugaRisyN1uiwcieOaYN-pCJB4QPaK-mgrWsogndqL8GN6AHxGFai6e4JX4vRLvrRb5ZJI_KXatlXUeF4SoLUwhg7ZFsUDT3AxsOpzWXA_dEsnsxzr7zpZRCocxHQT7z4fcSDfPjtZcq2-WeUmtzyDNgwUdbp464HlAznT3usVJRB4U5R0IDOF13dwPjF998"
                alt="Modern corporate workshop with professional mentors"
                width={600}
                height={420}
                className="w-full h-[420px] object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-700"
              />
            </div>
            {/* Stats badge */}
            <div className="absolute -bottom-4 left-8 right-8 bg-white/95 backdrop-blur-2xl rounded-xl px-6 py-4 flex items-center gap-6 shadow-xl">
              <div className="flex-1 flex flex-col items-center">
                <span
                  className="text-2xl font-extrabold text-primary"
                  style={{ fontFamily: "var(--font-headline)" }}
                >
                  500+
                </span>
                <span className="text-[0.7rem] font-semibold text-on-surface-variant uppercase tracking-[0.07em]">
                  Professionals Trained
                </span>
              </div>
              <div className="w-px h-10 bg-[rgba(188,201,205,0.4)]" />
              <div className="flex-1 flex flex-col items-center">
                <span
                  className="text-2xl font-extrabold text-primary"
                  style={{ fontFamily: "var(--font-headline)" }}
                >
                  4.9/5
                </span>
                <span className="text-[0.7rem] font-semibold text-on-surface-variant uppercase tracking-[0.07em]">
                  Avg. Rating
                </span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
