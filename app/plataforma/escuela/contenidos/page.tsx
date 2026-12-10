"use client";

import { useState } from "react";
import Shell from "@/components/plataforma/Shell";
import { useDemo } from "@/components/plataforma/Demo";
import { Encabezado, Tabla, Tarjeta } from "@/components/plataforma/ui";
import { biblioteca } from "@/lib/demo";
import s from "@/components/plataforma/plataforma.module.scss";
import u from "@/components/plataforma/ui.module.scss";

export default function Contenidos() {
  const { aviso } = useDemo();
  const [nivel, setNivel] = useState("Todos");
  const lista = biblioteca.filter((b) => nivel === "Todos" || b.nivel === nivel);
  return (
    <Shell rol="escuela">
      <Encabezado fecha="Materiales oficiales compartidos entre docentes" titulo="Biblioteca de contenidos">
        <button type="button" className={`${s.boton} ${s.botonAzul}`} onClick={() => aviso("Simulación: subir material a la biblioteca")}>+ Subir material</button>
      </Encabezado>
      <div className={u.filtros}>
        <label htmlFor="nv" style={{ fontWeight: 800, fontSize: 14 }}>Nivel</label>
        <select id="nv" className={u.buscador} style={{ minWidth: 140 }} value={nivel} onChange={(e) => setNivel(e.target.value)}>
          {["Todos", "A1", "A2", "B1", "B2", "C1"].map((n) => <option key={n}>{n}</option>)}
        </select>
      </div>
      <Tarjeta>
        <Tabla etiqueta="Biblioteca">
          <thead>
            <tr><th scope="col">Material</th><th scope="col">Tipo</th><th scope="col">Nivel</th><th scope="col">Autor</th><th scope="col">Usado en</th></tr>
          </thead>
          <tbody>
            {lista.map((b) => (
              <tr key={b.t}>
                <td><strong>{b.t}</strong></td>
                <td>{b.tipo}</td>
                <td><span className={s.chipAzul}>{b.nivel}</span></td>
                <td>{b.autor}</td>
                <td>{b.usos} grupos</td>
              </tr>
            ))}
          </tbody>
        </Tabla>
      </Tarjeta>
    </Shell>
  );
}
