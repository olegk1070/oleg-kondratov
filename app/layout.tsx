import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Олег Кондратов — ИТ-директор / CIO",
  description: "Олег Кондратов — ИТ-руководитель. Управление ИТ, цифровая трансформация, корпоративные системы и инфраструктура.",
  metadataBase: new URL("https://paulislava.space"),
  openGraph: {
    title: "Олег Кондратов — ИТ-директор / CIO",
    description: "Технологии, команды и проекты — с фокусом на бизнес-результат.",
    url: "https://paulislava.space",
    siteName: "Олег Кондратов",
    locale: "ru_RU",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
