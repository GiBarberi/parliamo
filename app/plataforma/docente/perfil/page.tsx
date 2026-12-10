"use client";

import Shell from "@/components/plataforma/Shell";
import { Perfil } from "@/components/plataforma/compartidos";
import { Encabezado } from "@/components/plataforma/ui";

export default function PerfilDocente() {
  return (
    <Shell rol="docente">
      <Encabezado titulo="Mi perfil" fecha="Tus datos, avisos y seguridad" />
      <Perfil rol="docente" />
    </Shell>
  );
}
