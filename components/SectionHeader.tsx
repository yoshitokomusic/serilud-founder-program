type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  inverted?: boolean;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  inverted = false,
}: SectionHeaderProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brass">
        {eyebrow}
      </p>
      <h2
        className={`mt-3 text-3xl font-semibold leading-tight text-balance sm:text-4xl ${
          inverted ? "text-linen" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 text-base leading-8 sm:text-lg ${
            inverted ? "text-linen/76" : "text-graphite/80"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
