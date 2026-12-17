import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

// Recurso 2: layout raiz com metadata e next/font
const fonte = Space_Grotesk({
  subsets: ["latin"],
  variable: "--fonte",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "GitHub Wrapped",
    template: "%s · GitHub Wrapped",
  },
  description: "A sua atividade pública no GitHub virando uma retrospectiva em stories.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={fonte.variable}>
      <body>{children}</body>
    </html>
  );
}
