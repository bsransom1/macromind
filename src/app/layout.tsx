import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import MotionProvider from "@/components/providers/MotionProvider";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Macromind — AI That Cannot Run Without You",
  description:
    "Hardware-anchored, biometrically tethered AI infrastructure for the enterprise. No human heartbeat. No network.",
  keywords:
    "decentralized AI, post-quantum cryptography, hardware security, Silicon Seed, CISO, enterprise AI",
  openGraph: {
    title: "Macromind — AI That Cannot Run Without You",
    description:
      "Hardware-anchored, biometrically tethered AI infrastructure for the enterprise. No human heartbeat. No network.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
