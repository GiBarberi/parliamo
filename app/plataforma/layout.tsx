import type { Metadata } from "next";
import { DemoProvider } from "@/components/plataforma/Demo";

export const metadata: Metadata = {
  title: "Mi aula · Parliamo",
  description: "Plataforma interna de Parliamo para alumnos, docentes y la escuela.",
  robots: { index: false, follow: false },
};

export default function LayoutPlataforma({ children }: { children: React.ReactNode }) {
  return <DemoProvider>{children}</DemoProvider>;
}
