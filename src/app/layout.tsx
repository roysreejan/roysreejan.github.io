import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { profile } from "@/content/profile";
import { revealInitScript } from "@/lib/reveal-script";
import { themeInitScript } from "@/lib/theme-script";
import "./globals.css";

// Type pairing: Space Grotesk for everything (body + headings), JetBrains Mono for the name,
// labels and code-like details. See DESIGN.md §2.
const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"] });
const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"], weight: ["300", "400", "500"] });

const description = `${profile.name} — ${profile.role} in ${profile.location}. ${profile.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title: { default: `${profile.name} — ${profile.role}`, template: `%s — ${profile.name}` },
  description,
  keywords: ["Sreejan Roy", "Software Engineer", "Frontend Developer", "React", "Next.js", "TypeScript", "Dhaka"],
  authors: [{ name: profile.name, url: profile.site }],
  openGraph: {
    type: "website",
    url: profile.site,
    title: `${profile.name} — ${profile.role}`,
    description,
    siteName: profile.name,
  },
  twitter: { card: "summary_large_image", title: `${profile.name} — ${profile.role}`, description },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0c0b" },
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-theme is set by themeInitScript before paint, so the server markup differs on purpose.
    <html lang="en" suppressHydrationWarning className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script dangerouslySetInnerHTML={{ __html: revealInitScript }} />
      </head>
      {/* Browser extensions (Grammarly, ColorZilla…) add attributes to <body> before React loads.
          This only ignores <body>'s own attributes; mismatches inside the page are still reported. */}
      <body suppressHydrationWarning>
        {children}
        <RevealObserver />
      </body>
    </html>
  );
}
