import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Star } from "lucide-react";

export function Testimonials() {
  return (
    <section className="py-24 px-6 md:px-8 bg-surface-low">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Quote */}
          <ScrollReveal>
            <div>
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className="text-primary-container"
                    fill="currentColor"
                  />
                ))}
              </div>
              <blockquote
                className="text-[clamp(1.25rem,2.5vw,1.75rem)] font-semibold text-on-surface leading-snug italic mb-8"
                style={{ fontFamily: "var(--font-headline)" }}
              >
                &ldquo;Krayan transformed our supply chain from a cost center
                into a strategic lever. Their metals intelligence alone saved us
                8% on annual procurement.&rdquo;
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-surface-highest flex items-center justify-center">
                  <span className="text-primary font-bold text-lg">DO</span>
                </div>
                <div>
                  <div
                    className="font-bold text-sm"
                    style={{ fontFamily: "var(--font-headline)" }}
                  >
                    Director of Operations
                  </div>
                  <div className="text-xs text-on-surface-variant mt-0.5">
                    Leading EPC Firm, Maharashtra
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* CTA Card */}
          <ScrollReveal delay={0.15}>
            <div className="bg-surface border border-[rgba(6,182,212,0.2)] rounded-3xl p-12 text-center relative overflow-hidden">
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-[rgba(6,182,212,0.1)] rounded-full blur-[40px] pointer-events-none" />
              <h3
                className="text-2xl font-extrabold text-on-background tracking-[-0.02em] relative mb-4"
                style={{ fontFamily: "var(--font-headline)" }}
              >
                Ready to optimize your procurement?
              </h3>
              <p className="text-on-surface-variant relative mb-8">
                Join 50+ Indian enterprises sourcing smarter with Krayan.
              </p>
              <Link
                href="/book-demo"
                className="w-full block py-4 bg-gradient-primary text-white rounded-md font-bold text-sm tracking-[0.08em] uppercase hover:shadow-xl active:scale-[0.97] transition-all shadow-[var(--shadow-primary)] relative"
                style={{ fontFamily: "var(--font-headline)" }}
              >
                Call for a Free Demo
              </Link>
              <p className="text-xs text-on-surface-variant mt-4 relative">
                No commitment required. 30-min discovery call.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
