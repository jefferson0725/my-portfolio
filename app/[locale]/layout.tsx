import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import "../globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Jefferson Martinez Guillot | Full-Stack Developer",
    template: "%s | Jefferson Martinez Guillot",
  },
  description:
    "Desarrollador Full-Stack especializado en JavaScript, React, Node.js y NestJS. Barranquilla, Colombia.",
  keywords: ["desarrollador web", "full stack", "react", "node.js", "nestjs", "barranquilla", "colombia"],
  authors: [{ name: "Jefferson Martinez Guillot" }],
  openGraph: {
    type: "website",
    siteName: "Jefferson Martinez Guillot",
  },
};

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "es" | "en")) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} className={jetbrainsMono.variable}>
      <body className="font-mono antialiased">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}
