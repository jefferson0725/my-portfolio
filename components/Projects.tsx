"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "./ui/SocialIcons";
import SectionHeading from "./ui/SectionHeading";
import Badge from "./ui/Badge";
import { projects } from "@/content/projects";

export default function Projects() {
  const t = useTranslations("projects");
  const locale = useLocale() as "es" | "en";

  return (
    <section
      id="projects"
      className="py-24 px-4 sm:px-6"
      style={{ background: "var(--bg-primary)" }}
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

        {projects.length === 0 ? (
          <p style={{ color: "var(--text-muted)" }} className="font-mono text-sm">
            {t("no_projects")}
          </p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group rounded-xl border overflow-hidden flex flex-col transition-all duration-300"
                style={{
                  background: "var(--bg-card)",
                  borderColor: "var(--border)",
                }}
              >
                {/* Card header — simulates a file tab */}
                <div
                  className="px-4 py-3 border-b flex items-center gap-2"
                  style={{
                    background: "var(--bg-tertiary)",
                    borderColor: "var(--border)",
                  }}
                >
                  <span
                    className="text-xs font-mono truncate"
                    style={{ color: "var(--accent-green)" }}
                  >
                    {project.title.toLowerCase().replace(/\s/g, "-")}.tsx
                  </span>
                </div>

                {/* Card body */}
                <div className="p-5 flex flex-col flex-1">
                  <h3
                    className="text-base font-bold mb-2 group-hover:text-white transition-colors"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {project.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed mb-4 flex-1"
                    style={{
                      color: "var(--text-secondary)",
                      fontFamily: "sans-serif",
                    }}
                  >
                    {project.description[locale]}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="cyan">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-3 pt-3 border-t" style={{ borderColor: "var(--border-muted)" }}>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-mono transition-colors"
                        style={{ color: "var(--accent-green)" }}
                      >
                        <ExternalLink size={13} />
                        {t("demo")}
                      </a>
                    )}
                    {project.repo && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-mono transition-colors"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        <GitHubIcon size={13} />
                        {t("repo")}
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
