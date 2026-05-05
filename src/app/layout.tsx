import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kronos — Все заявки на самосвалы в одном месте",
  description:
    "Агрегатор заявок для владельцев самосвалов. Все грузы, маршруты и ставки из Telegram, Авито и сайтов — в одной таблице. AI-помощник, комьюнити, корпоративные закупки.",
  keywords: [
    "самосвал",
    "заявки на самосвалы",
    "перевозка грунта",
    "работа самосвал",
    "грузы для самосвалов",
    "Москва",
  ],
  openGraph: {
    title: "Kronos — Все заявки на самосвалы в одном месте",
    description:
      "Агрегатор заявок для владельцев самосвалов. AI-помощник, комьюнити, корпоративные закупки.",
    type: "website",
    locale: "ru_RU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
