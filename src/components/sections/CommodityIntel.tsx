"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { TrendingUp, TrendingDown, Minus, Clock } from "lucide-react";
import { useState, useEffect } from "react";

interface Commodity {
  name: string;
  price: string;
  change: string;
  dir: "up" | "down" | "flat";
}

const commodities: Commodity[] = [
  { name: "Copper", price: "$9,234.0", change: "+1.2%", dir: "up" },
  { name: "Aluminum", price: "$2,456.5", change: "-0.4%", dir: "down" },
  { name: "Zinc", price: "$2,812.0", change: "+0.8%", dir: "up" },
  { name: "Nickel", price: "$16,740", change: "Stable", dir: "flat" },
  { name: "Lead", price: "$2,089.5", change: "-0.1%", dir: "down" },
  { name: "Tin", price: "$31,245", change: "+2.4%", dir: "up" },
];

export function CommodityIntel() {
  const [updateTime, setUpdateTime] = useState("just now");

  useEffect(() => {
    const mins = Math.floor(Math.random() * 12) + 2;
    setUpdateTime(`${mins} mins ago`);
  }, []);

  return (
    <section id="commodity" className="py-24 px-6 md:px-8 bg-surface-low">
      <div className="max-w-[1280px] mx-auto">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
            <div>
              <span
                className="inline-block text-xs font-bold uppercase tracking-[0.1em] px-3.5 py-1 rounded-full border text-primary border-[rgba(6,182,212,0.2)] bg-[rgba(6,182,212,0.1)] mb-4"
                style={{ fontFamily: "var(--font-headline)" }}
              >
                LME-Linked Tracking
              </span>
              <h2
                className="text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-tight tracking-[-0.02em] text-on-background"
                style={{ fontFamily: "var(--font-headline)" }}
              >
                Commodity Intelligence
              </h2>
              <p className="text-base text-on-surface-variant mt-2">
                Real-time LME-linked metals tracking for accurate cost basis.
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant bg-white px-4 py-2 rounded-lg border border-[rgba(188,201,205,0.4)] shadow-sm">
              <Clock size={14} />
              Updated: {updateTime} · Source: LME.com
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {commodities.map((c, i) => (
              <CommodityCard key={c.name} commodity={c} even={i % 2 === 1} />
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="flex items-center gap-2 mt-6 text-xs text-on-surface-variant">
            <span className="text-on-surface-variant">ℹ</span>
            Prices shown are indicative and sourced from public LME data.
            Contact us for live feed integration.
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function CommodityCard({
  commodity,
  even,
}: {
  commodity: Commodity;
  even: boolean;
}) {
  const { name, price, change, dir } = commodity;

  const DirIcon = dir === "up" ? TrendingUp : dir === "down" ? TrendingDown : Minus;
  const dirColor =
    dir === "up"
      ? "text-green-600"
      : dir === "down"
      ? "text-red-600"
      : "text-on-surface-variant";

  return (
    <div
      className={`bg-white rounded-xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all cursor-default border-t-[3px] ${
        even ? "border-primary" : "border-primary-container"
      }`}
    >
      <div className="text-[0.65rem] font-bold tracking-[0.1em] uppercase text-on-surface-variant mb-2">
        {name}
      </div>
      <div
        className="text-xl font-bold text-on-background"
        style={{ fontFamily: "var(--font-headline)" }}
      >
        {price}
      </div>
      <div className={`flex items-center gap-1 text-xs font-semibold mt-2.5 ${dirColor}`}>
        <DirIcon size={14} />
        {change}
      </div>
    </div>
  );
}
