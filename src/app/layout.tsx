import type { Metadata } from "next";
import "./globals.css";
import { SITE } from "@/lib/constants";
import { getAnnouncementSettings } from "@/lib/data";
import { getSession } from "@/lib/auth";
import { PreferencesProvider } from "@/components/providers/PreferencesProvider";
import { MotionRoot } from "@/components/providers/MotionRoot";
import { ScrollProgressBar } from "@/components/motion/MotionPrimitives";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CommandPalette } from "@/components/search/CommandPalette";
import { ConsentBanner } from "@/components/privacy/ConsentBanner";

export const metadata: Metadata = {
  title: {
    default: `Online AI, Science & Technology Courses | ${SITE.name}`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Explore online AI, programming, mathematics, physics, chemistry and rational inquiry courses with expert mentors. Learn at your own pace or book personalised online tuition.",
  metadataBase: new URL(SITE.defaultUrl),
  openGraph: {
    title: `Learn Beyond the Boundaries | ${SITE.name}`,
    description:
      "Explore AI, science, technology and mathematics through practical courses and expert online mentoring.",
    type: "website",
    siteName: SITE.name,
    images: [
      {
        url: "/brand/og-cover.png",
        width: 1200,
        height: 630,
        alt: `${SITE.name} — ${SITE.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Learn Beyond the Boundaries | ${SITE.name}`,
    description:
      "Explore AI, science, technology and mathematics through practical courses and expert online mentoring.",
    images: ["/brand/og-cover.png"],
  },
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/brand/logo.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: "/brand/apple-touch-icon.png",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [announcement, session] = await Promise.all([
    getAnnouncementSettings(),
    getSession(),
  ]);

  return (
    <html lang="en" data-theme="azure" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("qca_theme");var n=(t==="amber"||t==="prism")?"amber":"azure";document.documentElement.dataset.theme=n;}catch(e){}`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Manrope:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-screen flex-col font-sans">
        <MotionRoot>
          <PreferencesProvider>
            <ScrollProgressBar />
            <SiteHeader
              announcement={announcement}
              user={session ? { fullName: session.fullName, role: session.role } : null}
            />
            <CommandPalette />
            <ConsentBanner />
            <div className="flex-1">{children}</div>
            <SiteFooter />
          </PreferencesProvider>
        </MotionRoot>
      </body>
    </html>
  );
}
