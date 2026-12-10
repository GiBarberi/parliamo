"use client";

import Shell from "@/components/plataforma/Shell";
import { useDemo } from "@/components/plataforma/Demo";
import { descargar, Encabezado, Tabla, Tarjeta } from "@/components/plataforma/ui";
import { alumnosB1 } from "@/lib/demo";
import s from "@/components/plataforma/plataforma.module.scss";

const unidades = ["U1", "U2", "U3", "U4", "U5"];
const fmt = (n: number) => (n > 0 ? n.toLocaleString("es-AR") : "—");

export default function Calificaciones() {
  const { aviso } = useDemo();
  const promedio = (n: number[]) => {
    const v = n.filter((x) => x > 0);
    return v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0;
  };

  const exportar = () => {
    const filas = [["Alumno", ...unidades, "Promedio", "Asistencia %", "Habla %"], ...alumnosB1.map((a) => [a.n, ...a.notas.map(fmt), promedio(a.notas).toFixed(1).replace(".", ","), a.asistencia, a.habla])];
    descargar("calificaciones-B1.csv", filas.map((f) => f.join(";")).join("\n"));
    aviso("Descargaste la libreta en formato Excel (CSV)");
  };

  return (
    <Shell rol="docente">
      <Encabezado fecha="Grupo B1 · Martes y jueves" titulo="Libreta de calificaciones">
        <button type="button" className={s.boton} onClick={exportar}>Exportar a Excel</button>
      </Encabezado>
      <Tarjeta titulo="Notas por unidad">
        <Tabla etiqueta="Libreta del grupo B1">
          <thead>
            <tr>
              <th scope="col">Alumno</th>
              {unidades.map((x) => <th key={x} scope="col">{x}</th>)}
              <th scope="col">Promedio</th>
              <th scope="col">Asistencia</th>
            </tr>
          </thead>
          <tbody>
            {alumnosB1.map((a) => {
              const p = promedio(a.notas);
              return (
                <tr key={a.id}>
                  <td><strong>{a.n}</strong></td>
                  {a.notas.map((n, i) => (
                    <td key={i} style={{ color: n === 0 ? "#B91C1C" : n < 6 ? "#B45309" : undefined, fontWeight: n < 6 ? 800 : undefined }}>
                      {n === 0 ? "Sin entregar" : fmt(n)}
                    </td>
                  ))}
                  <td><b>{p.toFixed(1).replace(".", ",")}</b></td>
                  <td><span className={a.asistencia < 75 ? s.chipRojo : s.chipVerde}>{a.asistencia}%</span></td>
                </tr>
              );
            })}
          </tbody>
        </Tabla>
        <p style={{ margin: 0, fontSize: 13, color: "#5B6B80" }}>Para aprobar el nivel: promedio 6 o más y 75% de asistencia.</p>
      </Tarjeta>
    </Shell>
  );
}
