import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dimension — Landing Clone",
  description: "Assignment landing page clone built with Next.js + Tailwind + Framer Motion",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      {/* Put Tailwind utilities on the body in markup, not via @apply */}
      <body className="antialiased overflow-x-hidden">{children}</body>
    </html>
  );
}
