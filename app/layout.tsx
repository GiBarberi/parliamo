import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@/styles/globals.scss";

export const metadata: Metadata = {
  metadataBase: new URL("https://parliamo-bay.vercel.app"),
  title: "Parliamo · Escuela de italiano online con aula virtual",
  description:
    "Clases de italiano en vivo por Google Meet o Microsoft Teams. Cada grupo tiene su aula virtual con link fijo, materiales, tareas, grabaciones y progreso. Niveles A1 a C2.",
  keywords: [
    "escuela de italiano online",
    "clases de italiano en vivo",
    "curso de italiano",
    "aula virtual",
    "Google Meet",
    "Microsoft Teams",
  ],
  openGraph: {
    title: "Parliamo · Tu aula de italiano, siempre abierta",
    description: "Clases en vivo, aula virtual por grupo y seguimiento de tu progreso, del A1 al C2.",
    locale: "es_AR",
    type: "website",
    siteName: "Parliamo",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Parliamo · escuela de italiano online con aula propia" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Parliamo · Tu aula de italiano, siempre abierta",
    description: "Clases en vivo, aula virtual por grupo y seguimiento de tu progreso, del A1 al C2.",
    images: ["/og.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR">
      <body>{children}</body>
    </html>
  );
}
