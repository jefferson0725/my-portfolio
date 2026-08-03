"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { GitHubIcon, LinkedInIcon, TwitterIcon } from "./ui/SocialIcons";
import SectionHeading from "./ui/SectionHeading";
import { profile } from "@/content/profile";

type FormState = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const t = useTranslations("contact");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [state, setState] = useState<FormState>("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setState("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  }

  const socials = [
    { label: "GitHub", Icon: GitHubIcon, href: profile.socials.github },
    { label: "LinkedIn", Icon: LinkedInIcon, href: profile.socials.linkedin },
    { label: "Twitter", Icon: TwitterIcon, href: profile.socials.twitter },
  ].filter((s) => s.href);

  return (
    <section
      id="contact"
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

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p
              className="mb-8 leading-relaxed"
              style={{
                color: "var(--text-secondary)",
                fontFamily: "sans-serif",
              }}
            >
              {t("description")}
            </p>

            <div
              className="p-4 rounded-lg border mb-6 font-mono text-sm"
              style={{
                background: "var(--bg-card)",
                borderColor: "var(--border)",
              }}
            >
              <span style={{ color: "var(--accent-green)" }}>$ </span>
              <a
                href={`mailto:${profile.email}`}
                style={{ color: "var(--accent-cyan)" }}
                className="hover:underline"
              >
                {profile.email}
              </a>
            </div>

            <p className="text-xs font-mono mb-4" style={{ color: "var(--text-muted)" }}>
              {t("or")}:
            </p>

            <div className="flex items-center gap-4">
              {socials.map(({ label, Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex items-center gap-2 text-sm font-mono transition-colors"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <Icon size={16} />
                  {label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form
              onSubmit={handleSubmit}
              className="space-y-4"
              noValidate
            >
              {[
                {
                  id: "name",
                  label: t("name"),
                  placeholder: t("name_placeholder"),
                  type: "text",
                },
                {
                  id: "email",
                  label: t("email"),
                  placeholder: t("email_placeholder"),
                  type: "email",
                },
              ].map(({ id, label, placeholder, type }) => (
                <div key={id}>
                  <label
                    htmlFor={id}
                    className="block text-xs font-mono mb-1.5"
                    style={{ color: "var(--accent-green)" }}
                  >
                    {label}
                  </label>
                  <input
                    id={id}
                    type={type}
                    required
                    placeholder={placeholder}
                    value={form[id as "name" | "email"]}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, [id]: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-lg border text-sm font-mono outline-none transition-all"
                    style={{
                      background: "var(--bg-card)",
                      color: "var(--text-primary)",
                      borderColor: "var(--border)",
                    }}
                  />
                </div>
              ))}

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-mono mb-1.5"
                  style={{ color: "var(--accent-green)" }}
                >
                  {t("message")}
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  placeholder={t("message_placeholder")}
                  value={form.message}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, message: e.target.value }))
                  }
                  className="w-full px-4 py-2.5 rounded-lg border text-sm font-mono outline-none transition-all resize-none"
                  style={{
                    background: "var(--bg-card)",
                    color: "var(--text-primary)",
                    borderColor: "var(--border)",
                  }}
                />
              </div>

              {/* Feedback messages */}
              {state === "success" && (
                <p className="text-sm font-mono" style={{ color: "var(--accent-green)" }}>
                  ✓ {t("success")}
                </p>
              )}
              {state === "error" && (
                <p className="text-sm font-mono" style={{ color: "var(--accent-red)" }}>
                  ✗ {t("error")}
                </p>
              )}

              <button
                type="submit"
                disabled={state === "sending"}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-mono font-medium transition-all disabled:opacity-50"
                style={{
                  background: "var(--accent-green)",
                  color: "#0d1117",
                }}
              >
                {state === "sending" ? (
                  t("sending")
                ) : (
                  <>
                    <Send size={15} />
                    {t("send")}
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
