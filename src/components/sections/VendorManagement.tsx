import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Package, ShieldCheck, Handshake, FileCheck2, Leaf } from "lucide-react";
import Link from "next/link";

export function VendorManagement() {
  return (
    <section id="vendors" className="py-24 px-6 md:px-8">
      <div className="max-w-[1280px] mx-auto">
        <ScrollReveal>
          <SectionHeader tag="Vendor Management" title="Sophisticated Vendor Management" />
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-5">
          {/* Featured card */}
          <ScrollReveal className="md:col-span-2">
            <div className="p-8 rounded-xl bg-surface-low border-l-4 border-primary shadow-sm hover:shadow-md transition-all h-full">
              <Package size={40} className="text-primary mb-4" strokeWidth={1.5} />
              <h3
                className="text-xl font-bold text-on-background mb-3"
                style={{ fontFamily: "var(--font-headline)" }}
              >
                End-to-End Governance
              </h3>
              <p className="text-on-surface-variant leading-relaxed">
                We handle the full lifecycle from strategic sourcing to qualification.
                Our framework ensures every supplier meets rigorous Indian compliance
                standards and ESG benchmarks.
              </p>
              <Link
                href="/consulting"
                className="mt-6 inline-flex items-center gap-1.5 text-on-surface-variant font-medium text-sm hover:text-primary transition-colors"
              >
                Learn more →
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <BentoCard
              icon={<ShieldCheck size={36} className="text-primary-container" strokeWidth={1.5} />}
              title="Qualification"
              text="Automated verification of GST, MSME status, and financial health."
            />
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <BentoCard
              icon={<Handshake size={36} className="text-primary-container" strokeWidth={1.5} />}
              title="Sourcing"
              text="Access to a pre-vetted database of 15,000+ industrial vendors across India."
            />
          </ScrollReveal>

          {/* Dark card */}
          <ScrollReveal delay={0.2} className="md:col-span-2">
            <div className="p-8 rounded-xl bg-gradient-primary text-white relative overflow-hidden group h-full flex items-center">
              <div className="relative z-10">
                <h3
                  className="text-2xl font-bold mb-4"
                  style={{ fontFamily: "var(--font-headline)" }}
                >
                  Compliance &amp; Onboarding
                </h3>
                <p className="text-white/80 max-w-lg">
                  Streamlined digital onboarding workflows that reduce vendor setup
                  time by 70% while maintaining absolute transparency.
                </p>
                <Link
                  href="/vendor-registration"
                  className="mt-6 inline-block px-6 py-2.5 bg-white/15 text-white border border-white/30 rounded-md backdrop-blur-sm text-sm font-bold uppercase tracking-[0.08em] hover:bg-white/25 transition-colors"
                  style={{ fontFamily: "var(--font-headline)" }}
                >
                  Start Onboarding
                </Link>
              </div>
              <FileCheck2
                size={140}
                className="absolute -right-4 -bottom-4 text-white/10 rotate-12 group-hover:scale-110 transition-transform duration-500"
                strokeWidth={0.8}
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.25}>
            <BentoCard
              icon={<Leaf size={36} className="text-primary-container" strokeWidth={1.5} />}
              title="ESG Compliance"
              text="Environmental and social governance checks integrated into the vendor lifecycle."
            />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

function BentoCard({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="p-8 rounded-xl bg-white border border-[rgba(188,201,205,0.4)] shadow-sm hover:-translate-y-1 hover:shadow-md transition-all h-full flex flex-col">
      <div className="mb-4">{icon}</div>
      <h3
        className="text-lg font-bold text-on-background mb-2"
        style={{ fontFamily: "var(--font-headline)" }}
      >
        {title}
      </h3>
      <p className="text-sm text-on-surface-variant leading-relaxed">{text}</p>
    </div>
  );
}
