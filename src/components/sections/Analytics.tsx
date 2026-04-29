"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { CheckCircle2 } from "lucide-react";
import { useRef } from "react";
import { useInView } from "framer-motion";

export function Analytics() {
  return (
    <section id="analytics" className="py-24 px-6 md:px-8 bg-surface-low">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Visual */}
          <ScrollReveal>
            <div>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <KPICard value="14%" label="Avg. Spend Savings" />
                <KPICard value="3.2 Days" label="RFQ Turnaround" />
              </div>
              <SpendCard />
            </div>
          </ScrollReveal>

          {/* Content */}
          <ScrollReveal delay={0.15}>
            <div className="flex flex-col">
              <span
                className="inline-block w-fit text-xs font-bold uppercase tracking-[0.1em] px-3.5 py-1 rounded-full border text-primary border-[rgba(6,182,212,0.2)] bg-[rgba(6,182,212,0.1)] mb-4"
                style={{ fontFamily: "var(--font-headline)" }}
              >
                Spend Intelligence
              </span>
              <h2
                className="text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-tight tracking-[-0.02em] text-on-background mb-4"
                style={{ fontFamily: "var(--font-headline)" }}
              >
                Unrivaled Spend Intelligence
              </h2>
              <p className="text-lg text-on-surface-variant leading-relaxed mb-7">
                Data is the bedrock of procurement. We provide real-time
                dashboards that track every rupee from intent to invoice.
              </p>
              <ul className="flex flex-col gap-5">
                {[
                  {
                    title: "RFQ Performance Tracking",
                    desc: "Monitor every request for quotation through its full lifecycle.",
                  },
                  {
                    title: "Category-wise Savings Dashboards",
                    desc: "Deep-dive savings attribution by commodity, category, and department.",
                  },
                  {
                    title: "Vendor Risk Scores",
                    desc: "Algorithmic reliability analytics across your supplier base.",
                  },
                ].map((item) => (
                  <li key={item.title} className="flex gap-4 items-start">
                    <CheckCircle2
                      size={22}
                      className="text-primary-container flex-shrink-0 mt-0.5"
                      fill="currentColor"
                      strokeWidth={0}
                    />
                    <div>
                      <strong
                        className="block text-sm font-bold mb-0.5"
                        style={{ fontFamily: "var(--font-headline)" }}
                      >
                        {item.title}
                      </strong>
                      <p className="text-sm text-on-surface-variant">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              <Link
                href="/book-demo"
                className="mt-8 w-fit px-8 py-3.5 bg-gradient-primary text-white rounded-md font-bold text-sm tracking-[0.08em] uppercase hover:shadow-xl hover:-translate-y-0.5 active:scale-[0.97] transition-all shadow-[var(--shadow-primary)]"
                style={{ fontFamily: "var(--font-headline)" }}
              >
                See Analytics Demo
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

function KPICard({ value, label }: { value: string; label: string }) {
  return (
    <div className="p-6 bg-surface-container rounded-xl">
      <div
        className="text-2xl md:text-3xl font-extrabold text-primary tracking-[-0.03em]"
        style={{ fontFamily: "var(--font-headline)" }}
      >
        {value}
      </div>
      <div className="text-[0.7rem] font-bold text-on-surface-variant uppercase tracking-[0.08em] mt-1.5">
        {label}
      </div>
    </div>
  );
}

function SpendCard() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const items = [
    { label: "Raw Materials", pct: 45 },
    { label: "Logistics", pct: 22 },
    { label: "Packaging", pct: 18 },
    { label: "Services", pct: 15 },
  ];

  return (
    <div
      ref={ref}
      className="bg-white rounded-xl p-7 shadow-lg border border-[rgba(188,201,205,0.4)]"
    >
      <div className="flex justify-between items-start mb-6">
        <div>
          <div className="text-xs text-on-surface-variant font-medium">
            Monthly Spend Analysis
          </div>
          <div
            className="text-xl font-bold text-on-background mt-1"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            ₹12.4 Cr{" "}
            <span className="text-xs text-green-600 font-normal">↑ 4.2%</span>
          </div>
        </div>
        <div className="flex items-end gap-1 h-14">
          {[40, 55, 70, 100].map((h, i) => (
            <div
              key={i}
              className="w-2 rounded-full bg-primary-container"
              style={{ height: `${h}%`, opacity: 0.2 + i * 0.25 }}
            />
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <div key={item.label}>
            <div className="flex justify-between text-xs text-on-surface-variant mb-1">
              <span>{item.label}</span>
              <span className="font-bold text-on-background">{item.pct}%</span>
            </div>
            <div className="h-1.5 bg-surface-container rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-primary rounded-full transition-all duration-1000 ease-out"
                style={{ width: isInView ? `${item.pct}%` : "0%" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
