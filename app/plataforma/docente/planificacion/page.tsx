"use client";

import Shell from "@/components/plataforma/Shell";
import { useDemo } from "@/components/plataforma/Demo";
import { Encabezado, Tarjeta } from "@/components/plataforma/ui";
import { planificacion } from "@/lib/demo";
import s from "@/components/plataforma/plataforma.module.scss";
import u from "@/components/plataforma/ui.module.scss";

export default function Planificacion() {
  const { estado, set, aviso } = useDemo();
  return (
    <Shell rol="docente">
      <Encabezado fecha="Grupo B1 · 10 unidades del programa oficial" titulo="Planificación">
        <button type="button" className={s.boton} onClick={() => aviso("Copiamos la planificación del B1 al grupo de los sábados")}>Copiar a otro grupo</button>
      </Encabezado>
      {planificacion.map((p) => {
        const publicado = p.publicado || estado.planPublicado.includes(p.u);
        return (
          <Tarjeta key={p.u} titulo={p.u} extra={<span className={publicado ? s.chipVerde : s.chipGris}>{publicado ? p.estado : estado.planPublicado.includes(p.u) ? "Publicada" : p.estado}</span>}>
            <ul className={u.listaSimple}>
              {p.clases.map((c, i) => (
                <li key={c}>
                  <span><b>Clase {i + 1}</b> · {c}</span>
                  <span className={u.texto}>Ficha · audio · actividad</span>
                </li>
              ))}
            </ul>
            <div className={u.filtros}>
              <button type="button" className={u.botonChico} onClick={() => aviso("Simulación: editor de la clase")}>Editar</button>
              <button type="button" className={u.botonChico} onClick={() => aviso("Simulación: subir ficha, audio o video")}>+ Material</button>
              {!publicado && (
                <button
                  type="button"
                  className={u.botonChicoAzul}
                  onClick={() => {
                    set((e) => ({ planPublicado: [...e.planPublicado, p.u] }));
                    aviso("Unidad publicada: el grupo ya ve los materiales");
                  }}
                >
                  Publicar ahora
                </button>
              )}
            </div>
          </Tarjeta>
        );
      })}
    </Shell>
  );
}
