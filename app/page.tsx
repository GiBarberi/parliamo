import Header from "@/components/home/Header";
import Hero from "@/components/home/Hero";
import {
  Integraciones, Funciones, AulaVirtual, Pasos, Cursos, Modalidades,
  Docentes, Precios, PreguntasFrecuentes, Footer, FotoClase,
} from "@/components/home/Secciones";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Integraciones />
        <Funciones />
        <FotoClase />
        <AulaVirtual />
        <Pasos />
        <Cursos />
        <Modalidades />
        <Docentes />
        <Precios />
        <PreguntasFrecuentes />
      </main>
      <Footer />
    </>
  );
}
