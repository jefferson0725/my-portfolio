"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import TerminalWindow from "./ui/TerminalWindow";
import { profile } from "@/content/profile";

// Typing effect hook
function useTypingEffect(text: string, speed = 40, startDelay = 0) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    let i = 0;
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(interval);
          setDone(true);
        }
      }, speed);
      return () => clearInterval(interval);
    }, startDelay);
    return () => clearTimeout(timeout);
  }, [text, speed, startDelay]);

  return { displayed, done };
}

function Cursor({ visible }: { visible: boolean }) {
  return (
    <span
      className="inline-block w-2 h-4 ml-0.5 align-middle animate-pulse"
      style={{
        background: visible ? "var(--accent-green)" : "transparent",
      }}
    />
  );
}

export default function Hero() {
  const t = useTranslations("hero");

  const line1 = `$ whoami`;
  const line2 = t("terminal_whoami");
  const line3 = `$ echo $LOCATION`;
  const line4 = t("terminal_location");
  const line5 = `$ cat status.txt`;
  const line6 = t("terminal_status");

  const { displayed: d1, done: done1 } = useTypingEffect(line1, 60, 400);
  const { displayed: d2, done: done2 } = useTypingEffect(done1 ? line2 : "", 35, 200);
  const { displayed: d3, done: done3 } = useTypingEffect(done2 ? line3 : "", 60, 300);
  const { displayed: d4, done: done4 } = useTypingEffect(done3 ? line4 : "", 40, 200);
  const { displayed: d5, done: done5 } = useTypingEffect(done4 ? line5 : "", 60, 300);
  const { displayed: d6, done: done6 } = useTypingEffect(done5 ? line6 : "", 35, 200);

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center relative px-4 sm:px-6 pt-16 md:pt-8"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(var(--accent-green) 1px, transparent 1px), linear-gradient(to right, var(--accent-green) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p
              className="text-sm font-mono mb-3"
              style={{ color: "var(--accent-green)" }}
            >
              <span style={{ color: "var(--text-muted)" }}>$ </span>
              {t("greeting")}
            </p>

            <h1
              className="text-4xl md:text-6xl font-bold mb-4 leading-tight"
              style={{ color: "var(--text-primary)" }}
            >
              {profile.name}
            </h1>

            <h2
              className="text-xl md:text-2xl font-mono mb-6"
              style={{ color: "var(--accent-cyan)" }}
            >
              &lt;{t("role")} /&gt;
            </h2>

            <p
              className="text-base leading-relaxed mb-10 max-w-lg"
              style={{ color: "var(--text-secondary)", fontFamily: "sans-serif" }}
            >
              {t("tagline")}
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="px-5 py-2.5 rounded-lg text-sm font-mono font-medium transition-all"
                style={{
                  background: "var(--accent-green)",
                  color: "#0d1117",
                }}
              >
                {t("cta_projects")} →
              </a>
              <a
                href="#contact"
                className="px-5 py-2.5 rounded-lg text-sm font-mono font-medium border transition-all"
                style={{
                  color: "var(--text-primary)",
                  borderColor: "var(--border)",
                  background: "transparent",
                }}
              >
                {t("cta_contact")}
              </a>
            </div>
          </motion.div>

          {/* Right: terminal */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            <TerminalWindow title={`${profile.name.toLowerCase().replace(" ", "")}.sh`}>
              <div className="space-y-1.5 text-sm" style={{ fontFamily: "monospace" }}>
                <div style={{ color: "var(--accent-green)" }}>
                  {d1}
                  {!done1 && <Cursor visible />}
                </div>
                {done1 && (
                  <div style={{ color: "var(--text-secondary)" }}>
                    {d2}
                    {!done2 && <Cursor visible />}
                  </div>
                )}
                {done2 && <div className="mt-2" style={{ color: "var(--accent-green)" }}>
                  {d3}
                  {!done3 && <Cursor visible />}
                </div>}
                {done3 && (
                  <div style={{ color: "var(--text-secondary)" }}>
                    {d4}
                    {!done4 && <Cursor visible />}
                  </div>
                )}
                {done4 && <div className="mt-2" style={{ color: "var(--accent-green)" }}>
                  {d5}
                  {!done5 && <Cursor visible />}
                </div>}
                {done5 && (
                  <div style={{ color: "var(--accent-cyan)" }}>
                    {d6}
                    {!done6 && <Cursor visible />}
                  </div>
                )}
                {done6 && (
                  <div className="mt-3" style={{ color: "var(--accent-green)" }}>
                    <span style={{ color: "var(--text-muted)" }}>$ </span>
                    <span className="animate-pulse">▋</span>
                  </div>
                )}
              </div>
            </TerminalWindow>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
        >
          <a href="#about" aria-label="Scroll down">
            <ArrowDown
              size={20}
              className="animate-bounce"
              style={{ color: "var(--text-muted)" }}
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
