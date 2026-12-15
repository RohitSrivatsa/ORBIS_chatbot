import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Orbis Helper — StFX Xperience Portal",
  description: "Ask how to do something in Orbis.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
