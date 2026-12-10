"use client";

import Shell from "@/components/plataforma/Shell";
import { useDemo } from "@/components/plataforma/Demo";
import { Barras, descargar, Encabezado, Tarjeta } from "@/components/plataforma/ui";
import { escuela } from "@/lib/plataforma";
import { reportes } from "@/lib/demo";
import s from "@/components/plataforma/plataforma.module.scss";
import u from "@/components/plataforma/ui.module.scss";

export default function Reportes() {
  const { aviso } = useDemo();
  return (
    <Shell rol="escuela">
      <Encabezado fecha="Julio a diciembre 2026" titulo="Reportes">
        <button
          type="button"
          className={s.boton}
          onClick={() => {
            descargar(
              "reporte-semestral.csv",
              ["Mes;Ingresos (millones);Retención %", ...escuela.ingresos.map((m, i) => `${m.m};${String(m.v).replace(".", ",")};${reportes.retencion[i].v}`)].join("\n"),
            );
            aviso("Descargaste el reporte del semestre");
          }}
        >
          Exportar a Excel
        </button>
      </Encabezado>
      <div className={u.grilla2}>
        <Tarjeta titulo="Ingresos por mes (millones de $)">
          <Barras datos={escuela.ingresos.map((m) => ({ t: m.m, v: m.v }))} />
        </Tarjeta>
        <Tarjeta titulo="Retención de alumnos">
          <Barras datos={reportes.retencion.map((m) => ({ t: m.m, v: m.v }))} sufijo="%" max={100} />
        </Tarjeta>
        <Tarjeta titulo="Horas dictadas en diciembre">
          <Barras datos={reportes.horasDocente.map((d) => ({ t: d.n, v: d.h }))} sufijo=" h" />
        </Tarjeta>
        <Tarjeta titulo="Satisfacción (encuesta de noviembre, de 1 a 5)">
          <Barras datos={reportes.satisfaccion.map((d) => ({ t: d.t, v: d.v }))} max={5} />
        </Tarjeta>
      </div>
    </Shell>
  );
}
