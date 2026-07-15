import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "CyberCorrelate AI - Banking Threat Intelligence Platform",
  description:
    "AI-Driven Correlation of Cybersecurity Telemetry & Transactional Behaviour for Banking Security",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen">{children}</body>
    </html>
  );
}
