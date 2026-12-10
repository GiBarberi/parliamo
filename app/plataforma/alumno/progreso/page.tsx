"use client";

import Shell from "@/components/plataforma/Shell";
import { Barras, Encabezado, Tarjeta } from "@/components/plataforma/ui";
import { alumno } from "@/lib/plataforma";
import { historialNotas, objetivosNivel } from "@/lib/demo";
import s from "@/components/plataforma/plataforma.module.scss";
import u from "@/components/plataforma/ui.module.scss";

export default function Progreso() {
  const cumplidos = objetivosNivel.filter((o) => o.ok).length;
  return (
    <Shell rol="alumno">
      <Encabezado fecha="Nivel B1 · Intermedio · termina en marzo" titulo="Mi progreso" />
      <div className={s.kpis}>
        <div className={s.kpi}><span>Avance del nivel</span><strong>{alumno.progreso.total}%</strong><small>Unidad 6 de 10</small></div>
        <div className={s.kpi}><span>Asistencia</span><strong>92%</strong><small className={s.kpiBien}>23 de 25 clases</small></div>
        <div className={s.kpi}><span>Tareas entregadas</span><strong>14/15</strong><small>1 pendiente</small></div>
        <div className={s.kpi}><span>Promedio</span><strong>8,2</strong><small className={s.kpiBien}>▲ 0,6 vs. el A2</small></div>
      </div>
      <div className={u.grilla2}>
        <Tarjeta titulo="Las 4 habilidades">
          <Barras datos={alumno.habilidades.map((h) => ({ t: h.t, v: h.p }))} sufijo="%" max={100} />
          <p className={u.texto}>Según tus tareas, cuestionarios y la evaluación de Giulia en clase.</p>
        </Tarjeta>
        <Tarjeta titulo="Notas por unidad">
          <Barras datos={historialNotas.map((n) => ({ t: n.u, v: n.nota }))} max={10} />
        </Tarjeta>
        <Tarjeta titulo={`Objetivos del B1 · ${cumplidos} de ${objetivosNivel.length}`}>
          <ul className={u.listaSimple}>
            {objetivosNivel.map((o) => (
              <li key={o.t}>
                <span>{o.t}</span>
                <span className={o.ok ? s.chipVerde : s.chipGris}>{o.ok ? "✓ Logrado" : "En camino"}</span>
              </li>
            ))}
          </ul>
        </Tarjeta>
        <Tarjeta titulo="Comentario de tu docente">
          <p className={u.texto}>
            “Sofía avanza muy bien en lectura y comprensión. Para el cierre del nivel, el desafío es animarse a hablar más en clase: los audios semanales la están
            ayudando mucho.” — Giulia, 1 de diciembre
          </p>
          <p className={s.notaVerde} style={{ margin: 0 }}>Próximo hito: examen de cierre del B1 · marzo 2027</p>
        </Tarjeta>
      </div>
    </Shell>
  );
}
