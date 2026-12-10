"use client";

import Shell from "@/components/plataforma/Shell";
import { Chat } from "@/components/plataforma/compartidos";
import { Encabezado } from "@/components/plataforma/ui";
import { conversacionesDocente } from "@/lib/demo";

export default function MensajesDocente() {
  return (
    <Shell rol="docente">
      <Encabezado fecha="Mensajes individuales y de grupo" titulo="Mensajes" />
      <Chat conversaciones={conversacionesDocente} yo="Giulia" />
    </Shell>
  );
}
