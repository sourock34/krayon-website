interface SectionHeaderProps {
  tag: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}

export function SectionHeader({ tag, title, subtitle, center, light }: SectionHeaderProps) {
  return (
    <div className={center ? "text-center max-w-2xl mx-auto mb-14" : "mb-14"}>
      <span
        className={`inline-block text-xs font-bold uppercase tracking-[0.1em] px-3.5 py-1 rounded-full border mb-4 ${
          light
            ? "text-primary-container border-[rgba(6,182,212,0.2)] bg-[rgba(6,182,212,0.1)]"
            : "text-primary border-[rgba(6,182,212,0.2)] bg-[rgba(6,182,212,0.1)]"
        }`}
        style={{ fontFamily: "var(--font-headline)" }}
      >
        {tag}
      </span>
      <h2
        className={`text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-tight tracking-[-0.02em] ${
          light ? "text-white" : "text-on-background"
        }`}
        style={{ fontFamily: "var(--font-headline)" }}
      >
        {title}
      </h2>
      {!subtitle && (
        <div className="w-12 h-1 bg-gradient-primary rounded-full mt-4" />
      )}
      {subtitle && (
        <p
          className={`text-lg leading-relaxed mt-4 max-w-2xl ${
            light ? "text-white/65" : "text-on-surface-variant"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
