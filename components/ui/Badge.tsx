interface BadgeProps {
  children: React.ReactNode;
  variant?: "green" | "cyan" | "purple" | "yellow" | "default";
}

const variantStyles: Record<string, { color: string; bg: string; border: string }> = {
  green: {
    color: "var(--accent-green)",
    bg: "rgba(57,211,83,0.08)",
    border: "rgba(57,211,83,0.25)",
  },
  cyan: {
    color: "var(--accent-cyan)",
    bg: "rgba(86,212,221,0.08)",
    border: "rgba(86,212,221,0.25)",
  },
  purple: {
    color: "var(--accent-purple)",
    bg: "rgba(188,140,255,0.08)",
    border: "rgba(188,140,255,0.25)",
  },
  yellow: {
    color: "var(--accent-yellow)",
    bg: "rgba(227,179,65,0.08)",
    border: "rgba(227,179,65,0.25)",
  },
  default: {
    color: "var(--text-secondary)",
    bg: "var(--bg-tertiary)",
    border: "var(--border)",
  },
};

export default function Badge({ children, variant = "default" }: BadgeProps) {
  const s = variantStyles[variant];
  return (
    <span
      className="inline-block px-2.5 py-0.5 rounded text-xs font-mono border"
      style={{
        color: s.color,
        background: s.bg,
        borderColor: s.border,
      }}
    >
      {children}
    </span>
  );
}
