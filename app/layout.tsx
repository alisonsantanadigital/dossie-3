import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dossiê Terceiro Mandato | 100 notícias em contexto",
  description:
    "Uma reportagem documental e o dossiê digital com 100 notícias organizadas em cinco capítulos.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
