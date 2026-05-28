import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/client/SmoothScroll";
import { Cursor } from "@/components/client/Cursor";
import { PageIntro } from "@/components/client/PageIntro";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tanushi Gupta — Frontend-Heavy Engineer",
  description:
    "Frontend-heavy engineer building production web and mobile platforms — React, Next.js, React Native, Nest.js. Frontend, mobile and backend across six shipped products.",
  metadataBase: new URL("https://tanushi.dev"),
  openGraph: {
    title: "Tanushi Gupta — Frontend-Heavy Engineer",
    description:
      "Frontend-Heavy Engineer · React · Next.js · React Native. Building production interfaces end-to-end.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="font-sans antialiased">
        <SmoothScroll />
        <Cursor />
        <PageIntro />
        {children}
      </body>
    </html>
  );
}
