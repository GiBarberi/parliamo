"use client";

import Shell from "@/components/plataforma/Shell";
import { useDemo } from "@/components/plataforma/Demo";
import { Encabezado, Tabla, Tarjeta } from "@/components/plataforma/ui";
import { cursos } from "@/lib/demo";
import s from "@/components/plataforma/plataforma.module.scss";
import u from "@/components/plataforma/ui.module.scss";

export default function Cursos() {
  const { aviso } = useDemo();
  return (
    <Shell rol="escuela">
      <Encabezado fecha="Niveles del Marco Común Europeo y cursos especiales" titulo="Cursos y niveles">
        <button type="button" className={`${s.boton} ${s.botonAzul}`} onClick={() => aviso("Simulación: formulario de nuevo curso")}>+ Nuevo curso</button>
      </Encabezado>
      <Tarjeta titulo="Catálogo">
        <Tabla etiqueta="Cursos">
          <thead>
            <tr><th scope="col">Curso</th><th scope="col">Duración</th><th scope="col">Clases</th><th scope="col">Precio</th><th scope="col">Grupos</th><th scope="col">Alumnos</th><th scope="col"><span style={{ position: "absolute", left: -9999 }}>Acción</span></th></tr>
          </thead>
          <tbody>
            {cursos.map((c) => (
              <tr key={c.n}>
                <td><strong>{c.n}</strong></td>
                <td>{c.dur}</td>
                <td>{c.clases}</td>
                <td>{c.precio}</td>
                <td>{c.grupos}</td>
                <td>{c.alumnos}</td>
                <td><button type="button" className={u.botonChico} onClick={() => aviso(`Simulación: programa y unidades de ${c.n}`)}>Programa</button></td>
              </tr>
            ))}
          </tbody>
        </Tabla>
      </Tarjeta>
    </Shell>
  );
}
