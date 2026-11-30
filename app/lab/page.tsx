// app/lab/page.tsx
import type { Metadata } from "next";
import OrbitLab from "./OrbitLab";

export const metadata: Metadata = {
  title: "Orbit Lab — направления работы | Олег Кондратов",
  description:
    "Живое превью трёх схем размещения направлений работы: треугольник, бока + низ, ядро. Радиусы, вращение, свечение и экспорт JSX."
};

export default function LabPage() {
  return <OrbitLab />;
}