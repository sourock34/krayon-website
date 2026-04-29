import Link from "next/link";
import { Globe, MessageCircle, Mail } from "lucide-react";

const solutions = [
  { label: "Vendor Management", href: "/#vendors" },
  { label: "Analytics", href: "/#analytics" },
  { label: "Consulting", href: "/consulting" },
  { label: "Training", href: "/training" },
];

const resources = [
  { label: "Commodity Prices", href: "/#commodity" },
  { label: "Cost Simulator", href: "/#calculator" },
  { label: "Engagement Models", href: "/plans" },
];

const legal = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Cookie Policy", href: "#" },
];

export function Footer() {
  return (
    <footer className="bg-[#f1f5f9] border-t border-[rgba(188,201,205,0.4)]">
      <div className="max-w-[1280px] mx-auto px-8 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12">
        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-1">
          <div
            className="text-xl font-black tracking-[-0.04em] text-on-background mb-4"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            Krayan
          </div>
          <p className="text-sm text-[#64748b] leading-relaxed mb-6">
            Transforming industrial procurement with technology and strategy.
          </p>
          <div className="flex gap-3">
            {[
              { Icon: Globe, label: "Website" },
              { Icon: MessageCircle, label: "Chat" },
              { Icon: Mail, label: "Email" },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="w-9 h-9 rounded-md bg-surface-low border border-[rgba(188,201,205,0.4)] flex items-center justify-center text-primary hover:bg-primary hover:text-white hover:border-primary transition-all"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Solutions */}
        <FooterColumn title="Solutions" links={solutions} />

        {/* Resources */}
        <FooterColumn title="Resources" links={resources} />

        {/* Contact */}
        <div>
          <div
            className="text-xs font-bold text-on-background mb-5 tracking-wide"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            Contact
          </div>
          <ul className="flex flex-col gap-2.5">
            <li>
              <a
                href="mailto:hello@krayanprocurement.com"
                className="text-sm text-[#64748b] hover:text-primary hover:translate-x-1 transition-all inline-block"
              >
                hello@krayanprocurement.com
              </a>
            </li>
            <li>
              <a
                href="tel:+919876543210"
                className="text-sm text-[#64748b] hover:text-primary hover:translate-x-1 transition-all inline-block"
              >
                +91 98765 43210
              </a>
            </li>
            <li>
              <span className="text-sm text-[#64748b]">Mumbai, Maharashtra</span>
            </li>
          </ul>
        </div>

        {/* Legal */}
        <FooterColumn title="Legal" links={legal} />
      </div>

      {/* Bottom bar */}
      <div className="max-w-[1280px] mx-auto px-8 py-5 border-t border-[rgba(188,201,205,0.4)] flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-[#94a3b8]">
        <span>© 2025 Krayan Procurement Consultancy. Empowering India&apos;s B2B Ecosystem.</span>
        <span>Made with precision in India 🇮🇳</span>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <div
        className="text-xs font-bold text-on-background mb-5 tracking-wide"
        style={{ fontFamily: "var(--font-headline)" }}
      >
        {title}
      </div>
      <ul className="flex flex-col gap-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-sm text-[#64748b] hover:text-primary hover:translate-x-1 transition-all inline-block"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
