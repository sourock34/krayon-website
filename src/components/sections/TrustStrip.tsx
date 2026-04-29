export function TrustStrip() {
  const logos = [
    "Tata Projects",
    "Ultratech Cement",
    "Thermax Group",
    "Larsen & Toubro",
    "Bharat Forge",
    "JSW Steel",
  ];

  return (
    <section className="bg-surface-low border-y border-[rgba(188,201,205,0.4)] py-8 px-6 text-center overflow-hidden">
      <p className="text-xs font-semibold tracking-[0.1em] uppercase text-on-surface-variant mb-5">
        Trusted by India&apos;s leading manufacturers
      </p>
      <div className="flex gap-12 justify-center flex-wrap">
        {logos.map((name) => (
          <span
            key={name}
            className="text-sm font-bold text-outline tracking-[-0.02em] hover:text-primary transition-colors cursor-default"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            {name}
          </span>
        ))}
      </div>
    </section>
  );
}
