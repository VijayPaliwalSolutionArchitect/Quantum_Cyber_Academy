import type { Metadata } from "next";
import "./globals.css";
import { SITE } from "@/lib/constants";
import { getAnnouncementSettings } from "@/lib/data";
import { PreferencesProvider } from "@/components/providers/PreferencesProvider";
import { ScrollProgressBar } from "@/components/motion/MotionPrimitives";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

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
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const announcement = await getAnnouncementSettings();

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Manrope:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-screen flex-col font-sans">
        <PreferencesProvider>
          <ScrollProgressBar />
          <SiteHeader announcement={announcement} />
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </PreferencesProvider>
      </body>
    </html>
  );
}
