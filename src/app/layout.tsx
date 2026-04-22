import type { Metadata } from "next";

import "@fontsource/outfit/400.css";
import "@fontsource/outfit/500.css";
import "@fontsource/outfit/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";

import "./globals.css";

export const metadata: Metadata = {
  title: "Arcoistry | artismchemcoder",
  description:
    "Arcoistry by artismchemcoder: a futuristic retro-pop portfolio blending chemistry, code, art, and Doraemon-inspired interaction design inside a cinematic Next.js experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full bg-[#030712] text-white antialiased">{children}</body>
    </html>
  );
}
