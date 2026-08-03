"use client";

interface TerminalWindowProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
}

export default function TerminalWindow({
  children,
  title = "bash",
  className = "",
}: TerminalWindowProps) {
  return (
    <div
      className={`rounded-xl overflow-hidden border ${className}`}
      style={{
        background: "var(--bg-secondary)",
        borderColor: "var(--border)",
      }}
    >
      {/* Title bar */}
      <div
        className="flex items-center gap-2 px-4 py-3 border-b"
        style={{ background: "var(--bg-tertiary)", borderColor: "var(--border)" }}
      >
        <span
          className="w-3 h-3 rounded-full"
          style={{ background: "var(--terminal-red)" }}
        />
        <span
          className="w-3 h-3 rounded-full"
          style={{ background: "var(--terminal-yellow)" }}
        />
        <span
          className="w-3 h-3 rounded-full"
          style={{ background: "var(--terminal-green)" }}
        />
        <span
          className="ml-2 text-xs"
          style={{ color: "var(--text-muted)" }}
        >
          {title}
        </span>
      </div>
      {/* Content */}
      <div className="p-5 text-sm leading-relaxed">{children}</div>
    </div>
  );
}
