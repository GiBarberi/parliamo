"use client";

import Shell from "@/components/plataforma/Shell";
import { useDemo } from "@/components/plataforma/Demo";
import { Encabezado, Tabla, Tarjeta } from "@/components/plataforma/ui";
import { alumnosB1 } from "@/lib/demo";
import s from "@/components/plataforma/plataforma.module.scss";
import u from "@/components/plataforma/ui.module.scss";

const opciones = [
  { v: "presente", t: "Presente" },
  { v: "tarde", t: "Tarde" },
  { v: "ausente", t: "Ausente" },
] as const;

export default function Asistencia() {
  const { estado, set, aviso } = useDemo();
  const a = estado.asistencia;
  const presentes = Object.values(a).filter((x) => x !== "ausente").length;

  return (
    <Shell rol="docente">
      <Encabezado fecha="Grupo B1 · martes 8 de diciembre · Unidad 5" titulo="Asistencia" />
      <p className={s.notaVerde} style={{ margin: 0 }}>
        ✓ Tomada automáticamente desde Google Meet: quién entró y a qué hora. Revisala y corregí lo que haga falta.
      </p>
      <Tarjeta titulo={`${presentes} de ${alumnosB1.length} presentes`} extra={estado.asistenciaGuardada ? <span className={s.chipVerde}>Guardada</span> : <span className={s.chipAmbar}>Sin confirmar</span>}>
        <Tabla etiqueta="Asistencia de la clase">
          <thead>
            <tr><th scope="col">Alumno</th><th scope="col">Ingreso a Meet</th><th scope="col">Estado</th><th scope="col">Asistencia total</th></tr>
          </thead>
          <tbody>
            {alumnosB1.map((al) => (
              <tr key={al.id}>
                <td><strong>{al.n}</strong></td>
                <td>{a[al.id] === "ausente" ? "—" : a[al.id] === "tarde" ? "19:14" : "18:58"}</td>
                <td>
                  <div role="radiogroup" aria-label={`Asistencia de ${al.n}`} style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {opciones.map((o) => (
                      <button
                        key={o.v}
                        type="button"
                        role="radio"
                        aria-checked={a[al.id] === o.v}
                        className={a[al.id] === o.v ? (o.v === "ausente" ? s.chipRojo : o.v === "tarde" ? s.chipAmbar : s.chipVerde) : s.chipGris}
                        style={{ border: 0, cursor: "pointer", font: "inherit", fontSize: 12, fontWeight: 800 }}
                        onClick={() => set((e) => ({ asistencia: { ...e.asistencia, [al.id]: o.v }, asistenciaGuardada: false }))}
                      >
                        {o.t}
                      </button>
                    ))}
                  </div>
                </td>
                <td>{al.asistencia}%</td>
              </tr>
            ))}
          </tbody>
        </Tabla>
        <div className={u.filtros}>
          <button type="button" className={`${s.boton} ${s.botonAzul}`} onClick={() => { set(() => ({ asistenciaGuardada: true })); aviso("Asistencia guardada. Avisamos a la escuela de las ausencias."); }}>
            Confirmar asistencia
          </button>
          <span className={u.texto}>Al llegar a 3 faltas seguidas, la plataforma te sugiere escribirle al alumno.</span>
        </div>
      </Tarjeta>
    </Shell>
  );
}
