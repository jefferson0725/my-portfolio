"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import SectionHeading from "./ui/SectionHeading";
import Badge from "./ui/Badge";
import { profile } from "@/content/profile";
import { skills } from "@/content/skills";

const badgeVariants = ["green", "cyan", "purple", "yellow"] as const;

export default function About() {
  const t = useTranslations("about");
  const locale = useLocale() as "es" | "en";

  return (
    <section
      id="about"
      className="py-24 px-4 sm:px-6"
      style={{ background: "var(--bg-secondary)" }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading title={t("title")} subtitle={t("subtitle")} />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div
              className="p-6 rounded-xl border"
              style={{
                background: "var(--bg-card)",
                borderColor: "var(--border)",
              }}
            >
              <div className="flex items-center gap-2 mb-4">
                <span
                  className="text-xs font-mono"
                  style={{ color: "var(--accent-green)" }}
                >
                  &gt;
                </span>
                <span
                  className="text-xs font-mono"
                  style={{ color: "var(--text-muted)" }}
                >
                  profile.json
                </span>
              </div>
              <p
                className="leading-relaxed"
                style={{
                  color: "var(--text-secondary)",
                  fontFamily: "sans-serif",
                  fontSize: "0.95rem",
                }}
              >
                {profile.bio[locale]}
              </p>
              <div className="mt-6 space-y-2 text-sm font-mono">
                <div className="flex gap-2">
                  <span style={{ color: "var(--accent-green)" }}>name:</span>
                  <span style={{ color: "var(--accent-cyan)" }}>
                    &quot;{profile.name}&quot;
                  </span>
                </div>
                <div className="flex gap-2">
                  <span style={{ color: "var(--accent-green)" }}>role:</span>
                  <span style={{ color: "var(--accent-cyan)" }}>
                    &quot;{profile.role[locale]}&quot;
                  </span>
                </div>
                <div className="flex gap-2">
                  <span style={{ color: "var(--accent-green)" }}>location:</span>
                  <span style={{ color: "var(--accent-cyan)" }}>
                    &quot;{profile.location}&quot;
                  </span>
                </div>
                <div className="flex gap-2">
                  <span style={{ color: "var(--accent-green)" }}>available:</span>
                  <span
                    style={{
                      color: profile.availableForWork
                        ? "var(--accent-green)"
                        : "var(--accent-red)",
                    }}
                  >
                    {String(profile.availableForWork)}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3
              className="text-base font-mono mb-6"
              style={{ color: "var(--text-primary)" }}
            >
              <span style={{ color: "var(--text-muted)" }}>//</span>{" "}
              {t("skills_title")}
            </h3>
            <div className="space-y-5">
              {skills.map((group, gi) => (
                <div key={group.category}>
                  <p
                    className="text-xs font-mono mb-2"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {group.category}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <Badge
                        key={item}
                        variant={badgeVariants[gi % badgeVariants.length]}
                      >
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
