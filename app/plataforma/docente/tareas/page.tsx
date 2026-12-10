"use client";

import { useState } from "react";
import Shell from "@/components/plataforma/Shell";
import { useDemo } from "@/components/plataforma/Demo";
import { Campo, Encabezado, Modal, Tabla, Tarjeta } from "@/components/plataforma/ui";
import { bancoTareas, tareasDocente } from "@/lib/demo";
import s from "@/components/plataforma/plataforma.module.scss";
import u from "@/components/plataforma/ui.module.scss";

export default function TareasDocente() {
  const { estado, set, aviso } = useDemo();
  const [nueva, setNueva] = useState(false);
  const [t, setT] = useState("");
  const [grupo, setGrupo] = useState("B1");
  const [tipo, setTipo] = useState("audio");
  const [vence, setVence] = useState("2026-12-17");
  const [error, setError] = useState("");
  const lista = [...estado.tareasNuevas, ...tareasDocente];

  const crear = () => {
    if (!t.trim()) return setError("Poné un título a la tarea.");
    const f = new Date(vence + "T12:00").toLocaleDateString("es-AR", { weekday: "short", day: "numeric", month: "short" });
    set((e) => ({ tareasNuevas: [{ id: `n${Date.now()}`, t: t.trim(), grupo, vence: f, entregas: "0 de 9" }, ...e.tareasNuevas] }));
    setNueva(false);
    setT("");
    setError("");
    aviso(`Tarea publicada en el grupo ${grupo}. Los alumnos ya recibieron el aviso.`);
  };

  return (
    <Shell rol="docente">
      <Encabezado fecha="Consignas publicadas en tus grupos" titulo="Tareas">
        <button type="button" className={`${s.boton} ${s.botonAzul}`} onClick={() => setNueva(true)}>+ Nueva tarea</button>
      </Encabezado>
      <Tarjeta titulo="Publicadas">
        <Tabla etiqueta="Tareas publicadas">
          <thead>
            <tr><th scope="col">Tarea</th><th scope="col">Grupo</th><th scope="col">Vence</th><th scope="col">Entregas</th></tr>
          </thead>
          <tbody>
            {lista.map((x) => (
              <tr key={x.id}>
                <td><strong>{x.t}</strong></td>
                <td><span className={s.chipAzul}>{x.grupo}</span></td>
                <td>{x.vence}</td>
                <td>{x.entregas}</td>
              </tr>
            ))}
          </tbody>
        </Tabla>
      </Tarjeta>
      <Tarjeta titulo="Banco de tareas reutilizables">
        <div className={u.filtros}>
          {bancoTareas.map((b) => (
            <button key={b} type="button" className={u.botonChico} onClick={() => { setT(b); setNueva(true); }}>
              {b}
            </button>
          ))}
        </div>
      </Tarjeta>

      <Modal
        titulo="Nueva tarea"
        abierto={nueva}
        onCerrar={() => setNueva(false)}
        pie={
          <>
            <button type="button" className={u.botonChico} onClick={() => setNueva(false)}>Cancelar</button>
            <button type="button" className={u.botonChicoAzul} onClick={crear}>Publicar</button>
          </>
        }
      >
        <Campo etiqueta="Título">{(id) => <input id={id} value={t} onChange={(e) => setT(e.target.value)} />}</Campo>
        <Campo etiqueta="Consigna">{(id) => <textarea id={id} placeholder="Qué tienen que hacer y cómo se evalúa…" />}</Campo>
        <div className={u.fila}>
          <Campo etiqueta="Grupo">
            {(id) => (
              <select id={id} value={grupo} onChange={(e) => setGrupo(e.target.value)}>
                <option value="B1">B1 · Martes y jueves</option>
                <option value="A1">A1 · Lunes y jueves</option>
                <option value="Conversación">Conversación · Viernes</option>
              </select>
            )}
          </Campo>
          <Campo etiqueta="Tipo de entrega">
            {(id) => (
              <select id={id} value={tipo} onChange={(e) => setTipo(e.target.value)}>
                <option value="audio">Audio</option>
                <option value="texto">Texto</option>
                <option value="archivo">Archivo</option>
                <option value="cuestionario">Cuestionario autocorregido</option>
              </select>
            )}
          </Campo>
        </div>
        <Campo etiqueta="Fecha de entrega" ayuda="Se publica ya y se avisa al grupo.">
          {(id) => <input id={id} type="date" value={vence} onChange={(e) => setVence(e.target.value)} />}
        </Campo>
        {error && <p className={s.error} role="alert">{error}</p>}
      </Modal>
    </Shell>
  );
}
