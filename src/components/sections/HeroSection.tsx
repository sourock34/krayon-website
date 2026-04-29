"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Verified, TrendingUp, CheckCircle } from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative pt-[calc(72px+4rem)] pb-20 px-6 md:px-8 overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 70% 0%, var(--color-surface-high) 0%, var(--color-background) 70%)",
      }}
    >
      {/* Background orbs */}
      <div className="absolute top-[-200px] right-[-100px] w-[600px] h-[600px] rounded-full bg-[rgba(6,182,212,0.08)] blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[-100px] left-[-50px] w-[400px] h-[400px] rounded-full bg-[rgba(0,104,122,0.04)] blur-[80px] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* Content */}
        <div className="flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0 }}
          >
            <span
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[rgba(6,182,212,0.1)] border border-[rgba(6,182,212,0.2)] text-primary text-[0.6875rem] font-bold uppercase tracking-[0.1em]"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              <span className="relative w-2 h-2 flex-shrink-0">
                <span className="absolute inset-0 rounded-full bg-primary-container animate-ping" />
                <span className="absolute inset-0 rounded-full bg-primary-container" />
              </span>
              India&apos;s Premier Procurement Partner
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-[clamp(2.5rem,5vw,4.25rem)] font-black tracking-[-0.04em] leading-[1.07] text-on-background"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            Managed procurement execution for{" "}
            <span className="text-gradient">better buying outcomes.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg text-on-surface-variant max-w-xl leading-relaxed"
          >
            Sourcing smarter, negotiating harder, onboarding better vendors, and
            training stronger supply chain teams for the modern Indian enterprise.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap gap-4 items-center"
          >
            <Link
              href="/book-demo"
              className="px-8 py-4 bg-gradient-primary text-white rounded-md font-bold text-sm tracking-[0.08em] uppercase hover:shadow-xl hover:-translate-y-0.5 active:scale-[0.97] transition-all shadow-[var(--shadow-primary)]"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Book a Procurement Consultation
            </Link>
            <Link
              href="/book-demo"
              className="px-8 py-4 bg-white text-primary border border-[rgba(188,201,205,0.4)] rounded-md font-bold text-sm tracking-[0.08em] uppercase hover:bg-surface-container transition-all"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Call for a Free Demo
            </Link>
            <Link
              href="/vendor-registration"
              className="flex items-center gap-1.5 text-on-surface-variant font-medium text-sm hover:text-primary transition-colors"
            >
              Vendor Registration
              <ArrowRight size={16} />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex items-center gap-8 pt-4 border-t border-[rgba(188,201,205,0.4)] flex-wrap"
          >
            {[
              { num: "15K+", label: "Pre-vetted Vendors" },
              { num: "14%", label: "Avg. Spend Savings" },
              { num: "50+", label: "Enterprise Clients" },
            ].map((stat, i) => (
              <div key={stat.label} className="flex items-center gap-8">
                {i > 0 && (
                  <div className="w-px h-10 bg-[rgba(188,201,205,0.4)] hidden sm:block" />
                )}
                <div className="flex flex-col gap-0.5">
                  <span
                    className="text-[1.625rem] font-extrabold text-primary tracking-[-0.03em]"
                    style={{ fontFamily: "var(--font-headline)" }}
                  >
                    {stat.num}
                  </span>
                  <span className="text-xs font-medium text-on-surface-variant uppercase tracking-[0.05em]">
                    {stat.label}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 hover:scale-[1.01] transition-transform duration-500">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCG2bIuVt0NMcOfEvXXAewT3LK6bu_E46Tubqfswp71Wqu5jvPzvwOoBuPD_nA_CfZOG3VMC6SCgKByfdcKeLCAN8tmxGFrXmFjZvW1N-a6U-ParE8fUDC9g-4_eRyvxFykJUs6wtYeT7DP5SyLqF50oq7-e32qSBztiruawhrSv_8g4ImCtiD0JWn5pd5vea9euhh_vLVOjQrHo-83vMCAw0OePIiWRJ9SKw2_0yQ8559Rvek3jnQN5fTX9poIx3UaBLyYrgRYIac"
              alt="High-end corporate warehouse with organized shelving and logistics staff"
              width={600}
              height={440}
              className="w-full h-[440px] object-cover"
              priority
            />
            <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-white/92 backdrop-blur-xl px-4 py-2 rounded-full text-xs font-semibold shadow-lg">
              <Verified size={16} className="text-primary" />
              ISO 9001 Compliant Process
            </div>
          </div>

          {/* Floating cards */}
          <div
            className="absolute -top-4 -left-8 flex items-center gap-3 bg-white/92 backdrop-blur-2xl border border-[rgba(188,201,205,0.4)] rounded-xl px-5 py-3.5 shadow-lg"
            style={{ animation: "float 4s ease-in-out infinite" }}
          >
            <TrendingUp size={20} className="text-primary-container" />
            <div>
              <div
                className="text-base font-extrabold text-on-background"
                style={{ fontFamily: "var(--font-headline)" }}
              >
                ₹1.42L
              </div>
              <div className="text-xs text-on-surface-variant font-medium">
                Est. savings today
              </div>
            </div>
          </div>

          <div
            className="absolute bottom-12 -right-8 flex items-center gap-3 bg-white/92 backdrop-blur-2xl border border-[rgba(188,201,205,0.4)] rounded-xl px-5 py-3.5 shadow-lg"
            style={{ animation: "float 4s ease-in-out infinite 1.5s" }}
          >
            <CheckCircle size={20} className="text-green-500" />
            <div>
              <div
                className="text-base font-extrabold text-on-background"
                style={{ fontFamily: "var(--font-headline)" }}
              >
                3.2 Days
              </div>
              <div className="text-xs text-on-surface-variant font-medium">
                RFQ Turnaround
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
