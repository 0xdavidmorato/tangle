// © 2026 David Morato. Todos os direitos reservados. Ver LICENSE.

import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import authorship from "../authorship.json";

export const metadata: Metadata = {
  title: "TANGLE — Tudo está ligado",
  description: "Uma experiência interativa de conhecimento organizacional.",
  authors: [{ name: authorship.author }],
  creator: authorship.author,
  other: {
    copyright: `© ${authorship.year} ${authorship.author}. Todos os direitos reservados.`,
    "authorship-id": authorship.identifier,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  );
}
