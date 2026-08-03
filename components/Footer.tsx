import { useTranslations } from "next-intl";
import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon, TwitterIcon } from "./ui/SocialIcons";
import { profile } from "@/content/profile";

export default function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t py-10 mt-20"
      style={{
        background: "var(--bg-secondary)",
        borderColor: "var(--border)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Brand */}
          <p className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
            <span style={{ color: "var(--accent-green)" }}>~/</span>
            {profile.name.toLowerCase().replaceAll(" ", "-")} &mdash; {year}
          </p>

          {/* Built with */}
          <p className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
            {t("built_with")}{" "}
            <span style={{ color: "var(--accent-blue)" }}>Next.js</span>{" "}
            {t("and")}{" "}
            <span style={{ color: "var(--accent-cyan)" }}>Tailwind CSS</span>
          </p>

          {/* Socials */}
          <div className="flex items-center gap-4">
            {profile.socials.github && (
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                style={{ color: "var(--text-muted)" }}
                className="transition-colors hover:text-white"
              >
                <GitHubIcon size={16} />
              </a>
            )}
            {profile.socials.linkedin && (
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                style={{ color: "var(--text-muted)" }}
                className="transition-colors hover:text-white"
              >
                <LinkedInIcon size={16} />
              </a>
            )}
            {profile.socials.twitter && (
              <a
                href={profile.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                style={{ color: "var(--text-muted)" }}
                className="transition-colors hover:text-white"
              >
                <TwitterIcon size={16} />
              </a>
            )}
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              style={{ color: "var(--text-muted)" }}
              className="transition-colors hover:text-white"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
