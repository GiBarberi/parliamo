import Header from "@/components/home/Header";
import Hero from "@/components/home/Hero";
import {
  Integraciones, Funciones, AulaVirtual, Pasos, Cursos, Modalidades,
  Docentes, Precios, PreguntasFrecuentes, Cierre, Footer,
} from "@/components/home/Secciones";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Integraciones />
        <Funciones />
        <AulaVirtual />
        <Pasos />
        <Cursos />
        <Modalidades />
        <Docentes />
        <Precios />
        <PreguntasFrecuentes />
        <Cierre />
      </main>
      <Footer />
    </>
  );
}
