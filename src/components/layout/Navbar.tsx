"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Vendors", href: "/#vendors" },
  { label: "Analytics", href: "/#analytics" },
  { label: "Consulting", href: "/consulting" },
  { label: "Training", href: "/training" },
  { label: "Plans", href: "/plans" },
  { label: "Commodity", href: "/#commodity" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300",
        scrolled
          ? "bg-white/95 border-gray-200/60 shadow-sm backdrop-blur-xl"
          : "bg-[#f8f9ff]/85 border-[rgba(188,201,205,0.4)] backdrop-blur-xl"
      )}
    >
      <div className="max-w-[1280px] mx-auto px-8 flex items-center justify-between h-[72px]">
        {/* Logo */}
        <Link
          href="/"
          className="font-[var(--font-headline)] text-[1.625rem] font-black tracking-[-0.04em] text-on-background hover:text-primary transition-colors"
          style={{ fontFamily: "var(--font-headline)" }}
        >
          Krayan
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors relative group"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary-container rounded-full scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/book-demo"
            className="px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-primary border border-[rgba(188,201,205,0.4)] rounded-md hover:bg-surface-container transition-colors"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            Free Demo
          </Link>
          <Link
            href="/book-demo"
            className="px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-white bg-gradient-primary rounded-md shadow-[var(--shadow-primary)] hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.97] transition-all"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            Book Consultation
          </Link>
        </div>

        {/* Hamburger */}
        <button
          className="lg:hidden p-2 text-on-background"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div
        className={cn(
          "lg:hidden flex-col gap-1 px-8 pb-6 border-t border-[rgba(188,201,205,0.4)] bg-white/97",
          mobileOpen ? "flex" : "hidden"
        )}
      >
        {navLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            onClick={() => setMobileOpen(false)}
            className="py-3 text-base font-semibold text-on-surface-variant hover:text-primary border-b border-[rgba(188,201,205,0.4)] transition-colors"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            {link.label}
          </Link>
        ))}
        <Link
          href="/book-demo"
          onClick={() => setMobileOpen(false)}
          className="mt-4 w-full py-3 text-center text-xs font-bold uppercase tracking-[0.08em] text-white bg-gradient-primary rounded-md"
          style={{ fontFamily: "var(--font-headline)" }}
        >
          Book Consultation
        </Link>
      </div>
    </nav>
  );
}
