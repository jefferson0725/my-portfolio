"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";

export default function LocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const otherLocale = locale === "es" ? "en" : "es";

  function handleSwitch() {
    // Replace the locale prefix in the current path
    const newPath = pathname.replace(`/${locale}`, `/${otherLocale}`);
    startTransition(() => {
      router.replace(newPath);
    });
  }

  return (
    <button
      onClick={handleSwitch}
      disabled={isPending}
      className="flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono border transition-all"
      style={{
        color: isPending ? "var(--text-muted)" : "var(--accent-green)",
        borderColor: "var(--border)",
        background: "transparent",
      }}
      aria-label={`Switch to ${otherLocale.toUpperCase()}`}
    >
      <span style={{ color: "var(--text-muted)" }}>$</span>
      <span>lang:</span>
      <span
        className="font-bold"
        style={{ color: "var(--accent-cyan)" }}
      >
        {otherLocale.toUpperCase()}
      </span>
    </button>
  );
}
