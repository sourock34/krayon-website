import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Shield, Droplets, Gavel, BarChart3 } from "lucide-react";

const pillars = [
  {
    icon: Shield,
    title: "Authorization Shield",
    text: "Every transaction is validated through your internal hierarchy before execution.",
  },
  {
    icon: Droplets,
    title: "Zero-Leakage Framework",
    text: "Eliminating systemic waste through standardized procurement policies.",
  },
  {
    icon: Gavel,
    title: "Legal Compliance",
    text: "Full adherence to Indian procurement law, MSME obligations, and contract standards.",
  },
  {
    icon: BarChart3,
    title: "ROI Reporting",
    text: "Monthly savings attribution reports that prove procurement value to leadership.",
  },
];

export function Consulting() {
  return (
    <section id="consulting" className="py-24 px-6 md:px-8">
      <div className="max-w-[1280px] mx-auto">
        <ScrollReveal>
          <div className="relative rounded-3xl overflow-hidden bg-inverse-surface p-8 md:p-16">
            {/* Background image */}
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-15 pointer-events-none hidden md:block">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCt8RZLgyIH7Y_FwEDXqoNJXggSbVtOE5ph9-USlRYi_gtb5o4mx4trGNHD0iNRe6FWOp96RxEBfdI7t9QmXkre7wy6nAwQ1dVGefdtmvrvcAEHLkIL2p53hTt72ht9q7eoVDxwywO6xiBm8ggc335D_3z3Lp1_E_vjBK5QFh-6D2dD1nYMJeEmOjAG5nB7ZUamx0pw5vgUCfqpod_HY6ToaeaMNf70X6Fp1FKkJ4EzZStuW6tjgFu51pDvnpFgwsAFBMaz0RXszL8"
                alt="Professional consulting session"
                fill
                className="object-cover"
              />
            </div>

            <div className="relative z-10 max-w-2xl flex flex-col gap-6">
              <span
                className="inline-block w-fit text-xs font-bold uppercase tracking-[0.1em] px-3.5 py-1 rounded-full border text-primary-container border-[rgba(6,182,212,0.2)] bg-[rgba(6,182,212,0.1)]"
                style={{ fontFamily: "var(--font-headline)" }}
              >
                Your Procurement Partner
              </span>

              <h2
                className="text-[clamp(2rem,3.5vw,3rem)] font-extrabold text-white tracking-[-0.03em] leading-tight"
                style={{ fontFamily: "var(--font-headline)" }}
              >
                Your Managed Procurement Agent
              </h2>

              <p className="text-lg text-white/75 leading-relaxed">
                Krayan operates as an extension of your company. Within a strict
                authorization framework, we execute negotiations and onboarding
                while you maintain ultimate strategic control.
              </p>

              <div className="grid sm:grid-cols-2 gap-6 mt-2">
                {pillars.map((p) => (
                  <div key={p.title} className="flex gap-3.5 items-start">
                    <div className="w-10 h-10 rounded-md bg-[rgba(6,182,212,0.2)] flex items-center justify-center flex-shrink-0">
                      <p.icon size={20} className="text-primary-container" />
                    </div>
                    <div>
                      <div
                        className="text-sm font-bold text-primary-container mb-1"
                        style={{ fontFamily: "var(--font-headline)" }}
                      >
                        {p.title}
                      </div>
                      <p className="text-xs text-white/50 leading-relaxed">
                        {p.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href="/book-demo"
                className="mt-4 w-fit px-8 py-3.5 bg-gradient-primary text-white rounded-md font-bold text-sm tracking-[0.08em] uppercase hover:shadow-xl hover:-translate-y-0.5 transition-all shadow-[var(--shadow-primary)]"
                style={{ fontFamily: "var(--font-headline)" }}
              >
                Book a Consultation
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
