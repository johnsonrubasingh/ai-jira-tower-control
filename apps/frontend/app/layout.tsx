import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "AI Jira Tower Control",
  description: "Executive reporting and risk prediction cockpit for Jira",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}


