"use client";

import { useState, useCallback, useEffect } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Calculator } from "lucide-react";
import Link from "next/link";

function formatINR(n: number) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
}

function toShortINR(n: number) {
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2)} Cr`;
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(2)} Lacs`;
  return `₹${formatINR(n)}`;
}

interface SimRow {
  label: string;
  current: number;
  opt: number;
  bold?: boolean;
}

export function CostSimulator() {
  const [basePrice, setBasePrice] = useState(150000);
  const [qty, setQty] = useState(10);
  const [freight, setFreight] = useState(2.5);
  const [gst, setGst] = useState(18);
  const [insurance, setInsurance] = useState(0.5);
  const [krayanDiscount, setKrayanDiscount] = useState(5);

  const calculate = useCallback(() => {
    const totalBase = basePrice * qty;
    const freightAmt = totalBase * (freight / 100);
    const insAmt = totalBase * (insurance / 100);
    const gstAmt = (totalBase + freightAmt) * (gst / 100);
    const currentTotal = totalBase + freightAmt + insAmt + gstAmt;

    const kBase = totalBase * (1 - krayanDiscount / 100);
    const kFreight = freightAmt * 0.85;
    const kIns = insAmt * 0.95;
    const kGst = (kBase + kFreight) * (gst / 100);
    const kTotal = kBase + kFreight + kIns + kGst;

    const savings = currentTotal - kTotal;

    const rows: SimRow[] = [
      { label: "Base Material", current: totalBase, opt: kBase },
      { label: "Inbound Freight", current: freightAmt, opt: kFreight },
      { label: "Insurance", current: insAmt, opt: kIns },
      { label: "GST", current: gstAmt, opt: kGst },
      { label: "Total Landed Cost", current: currentTotal, opt: kTotal, bold: true },
    ];

    return { rows, savings, currentTotal, kTotal };
  }, [basePrice, qty, freight, gst, insurance, krayanDiscount]);

  const [result, setResult] = useState(() => calculate());

  useEffect(() => {
    setResult(calculate());
  }, [calculate]);

  return (
    <section id="calculator" className="py-24 px-6 md:px-8">
      <div className="max-w-[1280px] mx-auto">
        <ScrollReveal>
          <div className="max-w-xl mb-12">
            <span
              className="inline-block text-xs font-bold uppercase tracking-[0.1em] px-3.5 py-1 rounded-full border text-primary border-[rgba(6,182,212,0.2)] bg-[rgba(6,182,212,0.1)] mb-4"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Cost Intelligence
            </span>
            <h2
              className="text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-tight tracking-[-0.02em] text-on-background"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Landed Cost Simulator
            </h2>
            <p className="text-base text-on-surface-variant mt-3 leading-relaxed">
              Analyze total cost of ownership including logistics and statutory
              duties. Calculate instant savings scenarios.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Form */}
            <div className="lg:col-span-5">
              <div className="bg-background border border-[rgba(188,201,205,0.4)] rounded-2xl p-8 shadow-xl flex flex-col gap-5">
                <h3
                  className="text-base font-bold text-on-background pb-4 border-b border-[rgba(188,201,205,0.4)]"
                  style={{ fontFamily: "var(--font-headline)" }}
                >
                  Input Parameters
                </h3>

                <FormField
                  label="Base Material Price (INR)"
                  value={basePrice}
                  onChange={setBasePrice}
                  min={0}
                />
                <FormField
                  label="Quantity (MT)"
                  value={qty}
                  onChange={setQty}
                  min={0.1}
                  step={0.1}
                />
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    label="Freight (%)"
                    value={freight}
                    onChange={setFreight}
                    min={0}
                    step={0.1}
                  />
                  <FormField
                    label="GST (%)"
                    value={gst}
                    onChange={setGst}
                    min={0}
                    step={0.5}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    label="Insurance (%)"
                    value={insurance}
                    onChange={setInsurance}
                    min={0}
                    step={0.1}
                  />
                  <FormField
                    label="Krayan Saving (%)"
                    value={krayanDiscount}
                    onChange={setKrayanDiscount}
                    min={0}
                    max={30}
                    step={0.5}
                  />
                </div>

                <button
                  className="w-full mt-2 flex items-center justify-center gap-2 py-3.5 bg-gradient-primary text-white rounded-md font-bold text-sm tracking-[0.08em] uppercase hover:shadow-xl transition-all shadow-[var(--shadow-primary)]"
                  style={{ fontFamily: "var(--font-headline)" }}
                  onClick={() => setResult(calculate())}
                >
                  <Calculator size={16} />
                  Recalculate Savings
                </button>
              </div>
            </div>

            {/* Result */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-2xl border border-[rgba(188,201,205,0.4)] overflow-hidden flex flex-col h-full">
                <div className="flex justify-between items-center px-7 py-5 border-b border-[rgba(188,201,205,0.4)]">
                  <span
                    className="font-bold text-sm text-primary"
                    style={{ fontFamily: "var(--font-headline)" }}
                  >
                    Simulation Result
                  </span>
                  <span className="text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-200">
                    Est. Savings: {toShortINR(result.savings)}
                  </span>
                </div>

                {/* Table */}
                <div className="flex-grow overflow-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-on-surface-variant border-b border-[rgba(188,201,205,0.4)]">
                        <th className="text-left py-3 px-7 text-xs font-bold uppercase tracking-[0.06em]">
                          Component
                        </th>
                        <th className="text-right py-3 px-7 text-xs font-bold uppercase tracking-[0.06em]">
                          Current (INR)
                        </th>
                        <th className="text-right py-3 px-7 text-xs font-bold uppercase tracking-[0.06em] text-primary">
                          Krayan Opt. (INR)
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.rows.map((r) => (
                        <tr
                          key={r.label}
                          className={`border-b border-[rgba(188,201,205,0.15)] ${
                            r.bold ? "bg-surface-low font-bold" : ""
                          }`}
                        >
                          <td className={`py-4 px-7 ${r.bold ? "font-bold" : ""}`}>
                            {r.label}
                          </td>
                          <td className={`text-right py-4 px-7 ${r.bold ? "font-bold" : ""}`}>
                            {formatINR(r.current)}
                          </td>
                          <td
                            className={`text-right py-4 px-7 text-primary ${
                              r.bold ? "font-bold" : "font-semibold"
                            }`}
                          >
                            {formatINR(r.opt)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Bar chart */}
                <div className="px-7 py-6 flex flex-col gap-3.5">
                  <BarRow
                    label="Current"
                    value={result.currentTotal}
                    max={result.currentTotal}
                    variant="muted"
                  />
                  <BarRow
                    label="Krayan"
                    value={result.kTotal}
                    max={result.currentTotal}
                    variant="primary"
                  />
                </div>

                <p className="text-[0.7rem] text-on-surface-variant px-7 py-3 border-t border-[rgba(188,201,205,0.4)]">
                  * Estimates based on typical Krayan engagements. Actual savings
                  vary by category and volume.
                </p>

                <div className="px-7 py-4 border-t border-[rgba(188,201,205,0.4)]">
                  <Link
                    href="/book-demo"
                    className="w-full block text-center py-3 bg-gradient-primary text-white rounded-md font-bold text-sm tracking-[0.08em] uppercase hover:shadow-xl transition-all"
                    style={{ fontFamily: "var(--font-headline)" }}
                  >
                    Get a Detailed Savings Report
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function FormField({
  label,
  value,
  onChange,
  min,
  max,
  step,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[0.7rem] font-bold text-on-surface-variant uppercase tracking-[0.08em]">
        {label}
      </label>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        min={min}
        max={max}
        step={step}
        className="px-3.5 py-2.5 bg-surface-low border-2 border-transparent rounded-md text-sm text-on-background focus:border-primary-container focus:bg-white focus:shadow-[0_0_0_3px_rgba(6,182,212,0.1)] transition-all w-full outline-none"
      />
    </div>
  );
}

function BarRow({
  label,
  value,
  max,
  variant,
}: {
  label: string;
  value: number;
  max: number;
  variant: "muted" | "primary";
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs font-semibold text-on-surface-variant w-20 flex-shrink-0">
        {label}
      </span>
      <div className="flex-1 h-2 bg-surface-container rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-800 ${
            variant === "primary" ? "bg-gradient-primary" : "bg-surface-highest"
          }`}
          style={{ width: `${((value / max) * 100).toFixed(1)}%` }}
        />
      </div>
      <span className="text-xs font-bold text-on-background w-24 text-right flex-shrink-0">
        {toShortINR(value)}
      </span>
    </div>
  );
}
