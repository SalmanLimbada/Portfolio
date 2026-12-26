import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://salmanlimbada.vercel.app"),
  title: "Salman Limbada",
  description:
    "CS @ Ontario Tech University. Incoming Data Engineer Intern at TD Bank. Full-stack software engineering & data pipelines.",
  openGraph: {
    title: "Salman Limbada",
    description:
      "CS @ Ontario Tech University. Incoming Data Engineer Intern at TD Bank. Full-stack software engineering & data pipelines.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Salman Limbada",
    description:
      "CS @ Ontario Tech University. Incoming Data Engineer Intern at TD Bank. Full-stack software engineering & data pipelines.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen font-sans bg-[#0b1120] text-slate-100"
      >
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
