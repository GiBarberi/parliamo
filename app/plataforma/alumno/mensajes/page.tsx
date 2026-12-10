"use client";

import Shell from "@/components/plataforma/Shell";
import { Chat } from "@/components/plataforma/compartidos";
import { Encabezado } from "@/components/plataforma/ui";
import { conversacionesAlumno } from "@/lib/demo";

export default function Mensajes() {
  return (
    <Shell rol="alumno">
      <Encabezado fecha="Tu docente responde dentro de las 24 h hábiles" titulo="Mensajes" />
      <Chat conversaciones={conversacionesAlumno} yo="Sofía" />
    </Shell>
  );
}
