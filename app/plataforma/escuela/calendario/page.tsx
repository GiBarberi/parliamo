"use client";

import Shell from "@/components/plataforma/Shell";
import { useDemo } from "@/components/plataforma/Demo";
import { Encabezado, Tabla, Tarjeta } from "@/components/plataforma/ui";
import { feriados } from "@/lib/demo";
import s from "@/components/plataforma/plataforma.module.scss";
import u from "@/components/plataforma/ui.module.scss";

export default function CalendarioEscuela() {
  const { estado, set, aviso } = useDemo();
  return (
    <Shell rol="escuela">
      <Encabezado fecha="Ciclo lectivo 2026 · Argentina e Italia" titulo="Calendario escolar">
        <button type="button" className={s.boton} onClick={() => aviso("Simulación: agregar feriado o receso")}>+ Agregar fecha</button>
      </Encabezado>
      <Tarjeta titulo="Feriados y recesos">
        <Tabla etiqueta="Feriados">
          <thead>
            <tr><th scope="col">Fecha</th><th scope="col">Motivo</th><th scope="col">Clases afectadas</th><th scope="col">Acción</th></tr>
          </thead>
          <tbody>
            {feriados.map((f) => {
              const listo = estado.feriadosResueltos.includes(f.t);
              return (
                <tr key={f.t}>
                  <td><strong>{f.f}</strong></td>
                  <td>{f.t}</td>
                  <td>{f.afectadas}</td>
                  <td>
                    {f.accion === "Reprogramar" && !listo ? (
                      <button
                        type="button"
                        className={u.botonChicoAzul}
                        onClick={() => { set((e) => ({ feriadosResueltos: [...e.feriadosResueltos, f.t] })); aviso(`Reprogramamos ${f.afectadas} clases y avisamos a docentes y alumnos`); }}
                      >
                        Reprogramar automáticamente
                      </button>
                    ) : (
                      <span className={s.chipVerde}>{listo ? "Reprogramadas · avisado" : f.accion}</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Tabla>
      </Tarjeta>
      <Tarjeta titulo="Cambios de horario">
        <ul className={u.listaSimple}>
          <li><span>Italia pasa a horario de verano</span><b>Domingo 28 de marzo · las clases con docentes en Italia se ajustan solas</b></li>
          <li><span>Inicio del ciclo 2027</span><b>Lunes 1 de febrero</b></li>
          <li><span>Intensivo de verano</span><b>5 al 30 de enero</b></li>
        </ul>
      </Tarjeta>
    </Shell>
  );
}
