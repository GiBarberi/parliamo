"use client";

import { useState } from "react";
import Shell from "@/components/plataforma/Shell";
import { useDemo } from "@/components/plataforma/Demo";
import { Encabezado, Pestanas, Tarjeta, Vacio } from "@/components/plataforma/ui";
import { entregasDocente, tareasAlumno, type Entrega } from "@/lib/demo";
import s from "@/components/plataforma/plataforma.module.scss";
import u from "@/components/plataforma/ui.module.scss";

const iconos = { audio: "🎧", texto: "✍️", archivo: "📄" };

export default function Correccion() {
  const { estado, set, aviso } = useDemo();
  const [filtro, setFiltro] = useState<"pendientes" | "corregidas">("pendientes");
  // Las entregas que hizo Sofía en su cuenta de alumna aparecen acá primero.
  const deSofia: Entrega[] = Object.entries(estado.entregas).map(([id, e]) => ({
    id: `al-${id}`,
    alumno: "Sofía Ríos",
    i: "SR",
    tarea: tareasAlumno.find((t) => t.id === id)?.t ?? "Tarea",
    tipo: e.tipo === "texto" ? "texto" : e.tipo === "audio" ? "audio" : "archivo",
    contenido: e.contenido,
    enviada: "Hoy, recién",
  }));
  const todas = [...deSofia, ...entregasDocente];
  const pendientes = todas.filter((e) => !estado.correcciones[e.id]);
  const lista = filtro === "pendientes" ? pendientes : todas.filter((e) => estado.correcciones[e.id]);
  const [sel, setSel] = useState<string | null>(null);
  const actual = lista.find((e) => e.id === sel) ?? lista[0];
  const [nota, setNota] = useState("");
  const [comentario, setComentario] = useState("");
  const [error, setError] = useState("");

  const guardar = (reentrega: boolean) => {
    if (!actual) return;
    if (!reentrega && !nota) return setError("Poné una nota de 1 a 10.");
    set((e) => ({ correcciones: { ...e.correcciones, [actual.id]: { nota, comentario, reentrega } } }));
    setNota("");
    setComentario("");
    setError("");
    setSel(null);
    aviso(reentrega ? `Le pediste a ${actual.alumno} que la vuelva a entregar` : `Corrección enviada a ${actual.alumno}`);
  };

  return (
    <Shell rol="docente">
      <Encabezado fecha={`${pendientes.length} entregas esperando corrección`} titulo="Bandeja de corrección" />
      <Pestanas
        etiqueta="Filtrar entregas"
        valor={filtro}
        onChange={(v) => { setFiltro(v); setSel(null); }}
        opciones={[{ id: "pendientes", t: "Para corregir", n: pendientes.length }, { id: "corregidas", t: "Corregidas" }]}
      />
      {lista.length === 0 ? (
        <Vacio icono={filtro === "pendientes" ? "🎉" : "📭"} titulo={filtro === "pendientes" ? "¡Bandeja vacía!" : "Todavía no corregiste nada hoy"} texto="Las entregas nuevas aparecen acá apenas las envían los alumnos." />
      ) : (
        <div className={u.lateralYContenido}>
          <Tarjeta titulo="Entregas">
            <ul className={s.lista} style={{ gap: 0 }}>
              {lista.map((e) => (
                <li key={e.id}>
                  <button
                    type="button"
                    className={s.entrega}
                    aria-pressed={actual?.id === e.id}
                    onClick={() => setSel(e.id)}
                    style={{ font: "inherit", width: "100%", background: actual?.id === e.id ? "#EAF0FF" : "transparent", border: 0, borderRadius: 10, padding: 10, cursor: "pointer", textAlign: "left", color: "inherit" }}
                  >
                    <span className={s.iniciales} aria-hidden="true">{e.i}</span>
                    <div>
                      <strong>{e.alumno}</strong>
                      <span>{e.tarea}</span>
                    </div>
                    <span className={s.tipo} aria-hidden="true">{iconos[e.tipo]}</span>
                  </button>
                </li>
              ))}
            </ul>
          </Tarjeta>
          {actual && (
            <Tarjeta titulo={`${actual.alumno} · ${actual.tarea}`} extra={<span className={s.chipGris}>Enviada {actual.enviada.toLowerCase()}</span>}>
              {actual.tipo === "audio" && (
                <div className={u.grabadora}>
                  <button type="button" className={u.botonChicoAzul} onClick={() => aviso("Reproduciendo el audio del alumno (simulado)")}>▶ Escuchar</button>
                  <span className={u.texto}>{actual.contenido} · podés escucharlo a 1,25x</span>
                </div>
              )}
              {actual.tipo === "texto" && <blockquote className={u.texto} style={{ margin: 0, padding: 14, background: "#F7F9FC", borderRadius: 12 }}>{actual.contenido}</blockquote>}
              {actual.tipo === "archivo" && (
                <div className={u.fichaLinea}>
                  <span className={u.fichaIcono}>📄</span>
                  <span className={u.fichaTexto}><strong>{actual.contenido}</strong><span>Archivo adjunto</span></span>
                  <button type="button" className={u.botonChico} onClick={() => aviso("Abriendo el archivo (simulado)")}>Abrir</button>
                </div>
              )}
              {estado.correcciones[actual.id] ? (
                <p className={s.notaVerde} style={{ margin: 0 }}>
                  {estado.correcciones[actual.id].reentrega ? "Pediste reentrega." : `Nota ${estado.correcciones[actual.id].nota}.`} {estado.correcciones[actual.id].comentario}
                </p>
              ) : (
                <>
                  <div className={u.campo}>
                    <label htmlFor="com">Devolución</label>
                    <textarea id="com" value={comentario} onChange={(e) => setComentario(e.target.value)} placeholder="Qué estuvo bien y qué mejorar…" />
                  </div>
                  <div className={u.filtros}>
                    <button type="button" className={u.botonChico} onClick={() => setComentario((c) => `${c}${c ? " " : ""}🎙️ [Comentario en audio adjunto]`)}>🎙️ Grabar comentario</button>
                    <button type="button" className={u.botonChico} onClick={() => setComentario((c) => `${c}${c ? " " : ""}¡Muy buena pronunciación!`)}>+ “¡Muy buena pronunciación!”</button>
                    <button type="button" className={u.botonChico} onClick={() => setComentario((c) => `${c}${c ? " " : ""}Revisá la concordancia de género y número.`)}>+ “Revisá la concordancia”</button>
                  </div>
                  <div className={u.filtros}>
                    <div className={u.campo} style={{ width: 120 }}>
                      <label htmlFor="nota">Nota</label>
                      <input id="nota" type="number" min={1} max={10} step={0.5} value={nota} onChange={(e) => setNota(e.target.value)} />
                    </div>
                  </div>
                  {error && <p className={s.error} role="alert">{error}</p>}
                  <div className={u.filtros}>
                    <button type="button" className={`${s.boton} ${s.botonAzul}`} onClick={() => guardar(false)}>Enviar corrección</button>
                    <button type="button" className={s.boton} onClick={() => guardar(true)}>Pedir reentrega</button>
                  </div>
                </>
              )}
            </Tarjeta>
          )}
        </div>
      )}
    </Shell>
  );
}
