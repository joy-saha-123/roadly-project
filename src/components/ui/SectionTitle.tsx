interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  theme?: "light" | "dark" | "red";
  className?: string;
}

const EYEBROW_STYLES = {
  light: "bg-white text-[#E53922] shadow-xs",
  dark: "bg-white/10 text-white",
  red: "bg-white/15 text-white backdrop-blur-xs",
} as const;

const LINE_STYLES = {
  light: "bg-[#E53922]",
  dark: "bg-[#E53922]",
  red: "bg-white/80",
} as const;

const TITLE_STYLES = {
  light: "text-[#0B192C]",
  dark: "text-white",
  red: "text-white",
} as const;

const SUBTITLE_STYLES = {
  light: "text-[#64748B]",
  dark: "text-white/70",
  red: "text-white/85",
} as const;

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = "center",
  theme = "light",
  className = "",
}: SectionTitleProps) {
  const isCenter = align === "center";

  return (
    <div
      className={`min-w-0 max-w-2xl ${
        isCenter ? "mx-auto text-center" : "text-left"
      } ${className}`}
    >
      {eyebrow && (
        <span
          className={`inline-flex max-w-full items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase ${EYEBROW_STYLES[theme]}`}
        >
          <span className={`h-px w-4 shrink-0 ${LINE_STYLES[theme]}`} />
          <span className="truncate">{eyebrow}</span>
        </span>
      )}

      <h2
        className={`mt-3 text-2xl font-bold tracking-tight break-words sm:text-4xl lg:text-[42px] ${TITLE_STYLES[theme]}`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-3 text-sm leading-relaxed break-words sm:text-base ${SUBTITLE_STYLES[theme]}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}