"use client";

import Shell from "@/components/plataforma/Shell";
import { Perfil } from "@/components/plataforma/compartidos";
import { Encabezado } from "@/components/plataforma/ui";

export default function PerfilEscuela() {
  return (
    <Shell rol="escuela">
      <Encabezado titulo="Mi perfil" fecha="Tus datos, avisos y seguridad" />
      <Perfil rol="escuela" />
    </Shell>
  );
}
