import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OpenIntel Collector",
  description: "Personal OSINT collection and material management system.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
