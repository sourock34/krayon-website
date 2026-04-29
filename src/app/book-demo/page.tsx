import type { Metadata } from "next";
import { BookDemoForm } from "./BookDemoForm";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { CalendarCheck, Clock, Shield, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Book a Free Demo",
  description:
    "Schedule a 30-minute discovery call with Krayan's procurement experts. Get a customized savings roadmap for your business.",
};

export default function BookDemoPage() {
  return (
    <div className="pt-[72px]">
      {/* Header */}
      <section
        className="py-20 px-6 md:px-8 relative overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 70% 0%, var(--color-surface-high) 0%, var(--color-background) 70%)",
        }}
      >
        <div className="max-w-[1280px] mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal>
            <div>
              <span
                className="inline-block text-xs font-bold uppercase tracking-[0.1em] px-3.5 py-1 rounded-full border text-primary border-[rgba(6,182,212,0.2)] bg-[rgba(6,182,212,0.1)] mb-4"
                style={{ fontFamily: "var(--font-headline)" }}
              >
                Free Consultation
              </span>
              <h1
                className="text-[clamp(2rem,4vw,3.5rem)] font-black tracking-[-0.04em] leading-tight text-on-background mb-4"
                style={{ fontFamily: "var(--font-headline)" }}
              >
                Book Your <span className="text-gradient">Free Discovery Call</span>
              </h1>
              <p className="text-lg text-on-surface-variant max-w-xl leading-relaxed mb-8">
                30 minutes. No obligation. Our procurement experts will map out a
                savings roadmap tailored specifically for your business.
              </p>

              <div className="flex flex-col gap-4">
                {[
                  { icon: CalendarCheck, text: "30-minute focused consultation" },
                  { icon: Shield, text: "100% confidential discussion" },
                  { icon: Sparkles, text: "Customized savings roadmap" },
                  { icon: Clock, text: "Response within 24 hours" },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-md bg-[rgba(6,182,212,0.1)] flex items-center justify-center flex-shrink-0">
                      <item.icon size={16} className="text-primary" />
                    </div>
                    <span className="text-sm font-medium text-on-background">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <BookDemoForm />
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
