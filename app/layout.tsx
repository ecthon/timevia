import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Timevia · Oliveira Barbearia",
  description: "Agende seu horário na Oliveira Barbearia em poucos toques, sem cadastro.",
  applicationName: "Timevia",
  appleWebApp: { capable: true, title: "Timevia", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: "#0f766e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${plusJakartaSans.variable} h-full`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
