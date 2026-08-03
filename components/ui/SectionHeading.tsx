interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${centered ? "text-center" : ""}`}>
      {subtitle && (
        <p
          className="text-sm mb-2 font-mono"
          style={{ color: "var(--accent-green)" }}
        >
          {subtitle}
        </p>
      )}
      <h2
        className="text-3xl md:text-4xl font-bold"
        style={{ color: "var(--text-primary)" }}
      >
        {title}
      </h2>
      <div
        className="mt-3 h-px w-16"
        style={{
          background:
            "linear-gradient(to right, var(--accent-green), transparent)",
        }}
      />
    </div>
  );
}
