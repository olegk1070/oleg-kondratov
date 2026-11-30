import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Олег Кондратов — ИТ-руководитель / CIO / PM",
  description: "Олег Кондратов — ИТ-руководитель. Управление ИТ, цифровая трансформация, корпоративные системы и инфраструктура.",
    icons: {
      icon: `${process.env.GITHUB_PAGES === "true" ? "/oleg-kondratov" : ""}/icon.svg`,
    },
  openGraph: {
    title: "Олег Кондратов — ИТ-руководитель / CIO / PM",
    description: "Технологии, команды и проекты — с фокусом на бизнес-результат.",
    siteName: "Олег Кондратов",
    locale: "ru_RU",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
