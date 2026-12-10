"use client";

import { useState } from "react";
import Shell from "@/components/plataforma/Shell";
import { useDemo } from "@/components/plataforma/Demo";
import { Encabezado, Modal, Tabla, Tarjeta } from "@/components/plataforma/ui";
import { alumnosB1, gruposDocente } from "@/lib/demo";
import s from "@/components/plataforma/plataforma.module.scss";
import u from "@/components/plataforma/ui.module.scss";

export default function Grupos() {
  const { aviso } = useDemo();
  const [abierto, setAbierto] = useState("b1");
  const [aviso2, setAviso2] = useState(false);
  const [texto, setTexto] = useState("");
  const g = gruposDocente.find((x) => x.id === abierto)!;

  return (
    <Shell rol="docente">
      <Encabezado fecha="4 grupos · 28 alumnos" titulo="Mis grupos" />
      <div className={u.grillaAuto}>
        {gruposDocente.map((x) => (
          <button
            key={x.id}
            type="button"
            aria-pressed={abierto === x.id}
            onClick={() => setAbierto(x.id)}
            className={s.claseHoy}
            style={{ font: "inherit", textAlign: "left", cursor: "pointer", color: "inherit", outline: abierto === x.id ? "2px solid #1D4ED8" : undefined }}
          >
            <div>
              <strong>{x.t}</strong>
              <span className={x.plataforma === "Meet" ? s.chipAzul : s.chipVioleta}>{x.plataforma}</span>
            </div>
            <p>{x.h} · {x.alumnos} alumnos</p>
            <p>{x.unidad} · asistencia {x.asistencia}%</p>
          </button>
        ))}
      </div>

      <Tarjeta
        titulo={`Ficha del grupo ${g.t}`}
        extra={
          <div className={u.filtros}>
            <button type="button" className={u.botonChico} onClick={() => setAviso2(true)}>Enviar aviso</button>
            <a className={u.botonChicoAzul} href="https://meet.google.com/" target="_blank" rel="noopener noreferrer">Abrir aula</a>
          </div>
        }
      >
        <ul className={u.listaSimple}>
          <li><span>Link fijo de la reunión</span>
            <span style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <code>{g.link}</code>
              <button type="button" className={u.botonChico} onClick={() => { navigator.clipboard?.writeText(g.link).catch(() => {}); aviso("Link copiado"); }}>Copiar</button>
            </span>
          </li>
          <li><span>Plan B si falla</span><b>{g.plataforma === "Meet" ? "Sala de Teams de respaldo" : "Sala de Meet de respaldo"}</b></li>
          <li><span>Grabación automática</span><b>Activada · se publica sola al terminar</b></li>
        </ul>
        {g.id === "b1" && (
          <Tabla etiqueta="Alumnos del grupo">
            <thead>
              <tr><th scope="col">Alumno</th><th scope="col">Asistencia</th><th scope="col">Promedio</th><th scope="col">Estado</th></tr>
            </thead>
            <tbody>
              {alumnosB1.map((a) => {
                const notas = a.notas.filter((n) => n > 0);
                const prom = notas.reduce((x, y) => x + y, 0) / notas.length;
                return (
                  <tr key={a.id}>
                    <td><strong>{a.n}</strong></td>
                    <td>{a.asistencia}%</td>
                    <td>{prom.toFixed(1).replace(".", ",")}</td>
                    <td>
                      <span className={a.estado === "riesgo" ? s.chipRojo : a.estado === "atrasada" ? s.chipAmbar : s.chipVerde}>
                        {a.estado === "riesgo" ? "Faltas seguidas" : a.estado === "atrasada" ? "Tareas atrasadas" : "Al día"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Tabla>
        )}
      </Tarjeta>

      <Modal
        titulo={`Aviso al grupo ${g.t}`}
        abierto={aviso2}
        onCerrar={() => setAviso2(false)}
        pie={
          <>
            <button type="button" className={u.botonChico} onClick={() => setAviso2(false)}>Cancelar</button>
            <button
              type="button"
              className={u.botonChicoAzul}
              onClick={() => {
                if (!texto.trim()) return;
                setAviso2(false);
                setTexto("");
                aviso(`Aviso enviado a ${g.alumnos} alumnos por la plataforma y por mail`);
              }}
            >
              Enviar
            </button>
          </>
        }
      >
        <div className={u.campo}>
          <label htmlFor="av">Mensaje</label>
          <textarea id="av" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Ej.: Hoy arrancamos 10 minutos más tarde…" />
          <small>Les llega por la campanita, por mail y, a quien lo tenga activado, por WhatsApp.</small>
        </div>
      </Modal>
    </Shell>
  );
}
