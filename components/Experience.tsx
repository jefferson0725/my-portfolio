"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import SectionHeading from "./ui/SectionHeading";
import Badge from "./ui/Badge";
import { experience } from "@/content/experience";

function formatPeriod(
  start: string,
  end: string | undefined,
  presentLabel: string,
  locale: string
): string {
  const dateLocale = locale === "es" ? "es-CO" : "en-US";
  const fmt = (s: string) => {
    const [year, month] = s.split("-");
    return new Date(Number(year), Number(month) - 1).toLocaleDateString(dateLocale, {
      year: "numeric",
      month: "short",
    });
  };
  return `${fmt(start)} — ${end ? fmt(end) : presentLabel}`;
}

export default function Experience() {
  const t = useTranslations("experience");
  const locale = useLocale() as "es" | "en";

  return (
    <section
      id="experience"
      className="py-24 px-4 sm:px-6"
      style={{ background: "var(--bg-secondary)" }}
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading title={t("title")} subtitle={t("subtitle")} />
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-4 top-2 bottom-2 w-px hidden sm:block"
            style={{ background: "var(--border)" }}
          />

          <div className="space-y-8">
            {experience.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="sm:pl-12 relative"
              >
                {/* Dot */}
                <div
                  className="absolute left-2.5 top-3 w-3 h-3 rounded-full border-2 hidden sm:block"
                  style={{
                    background: "var(--bg-primary)",
                    borderColor: "var(--accent-green)",
                  }}
                />

                <div
                  className="p-6 rounded-xl border"
                  style={{
                    background: "var(--bg-card)",
                    borderColor: "var(--border)",
                  }}
                >
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-1">
                    <div>
                      <h3
                        className="text-base font-bold"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {exp.role[locale]}
                      </h3>
                      <p
                        className="text-sm font-mono"
                        style={{ color: "var(--accent-green)" }}
                      >
                        {exp.company}
                      </p>
                    </div>
                    <span
                      className="text-xs font-mono shrink-0"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {formatPeriod(
                        exp.period.start,
                        exp.period.end,
                        t("present"),
                        locale
                      )}
                    </span>
                  </div>

                  {/* Achievements */}
                  <ul className="mt-4 space-y-2">
                    {exp.achievements[locale].map((item, j) => (
                      <li
                        key={j}
                        className="flex gap-2 text-sm"
                        style={{
                          color: "var(--text-secondary)",
                          fontFamily: "sans-serif",
                        }}
                      >
                        <span
                          className="mt-0.5 shrink-0 font-mono text-xs"
                          style={{ color: "var(--accent-green)" }}
                        >
                          ▹
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* Tech */}
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {exp.tech.map((t_) => (
                      <Badge key={t_} variant="default">
                        {t_}
                      </Badge>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
