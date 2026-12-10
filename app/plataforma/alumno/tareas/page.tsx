"use client";

import { useEffect, useRef, useState } from "react";
import Shell from "@/components/plataforma/Shell";
import { useDemo } from "@/components/plataforma/Demo";
import { Encabezado, Modal, Pestanas, Vacio } from "@/components/plataforma/ui";
import { tareasAlumno, type TareaAlumno } from "@/lib/demo";
import s from "@/components/plataforma/plataforma.module.scss";
import u from "@/components/plataforma/ui.module.scss";

function Grabadora({ onListo }: { onListo: (url: string, seg: number) => void }) {
  const [estado, setEstado] = useState<"quieto" | "grabando" | "error">("quieto");
  const [seg, setSeg] = useState(0);
  const rec = useRef<MediaRecorder | null>(null);
  const partes = useRef<Blob[]>([]);

  useEffect(() => {
    if (estado !== "grabando") return;
    const t = setInterval(() => setSeg((x) => x + 1), 1000);
    return () => clearInterval(t);
  }, [estado]);

  const empezar = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const r = new MediaRecorder(stream);
      partes.current = [];
      r.ondataavailable = (e) => partes.current.push(e.data);
      r.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        onListo(URL.createObjectURL(new Blob(partes.current, { type: r.mimeType })), seg);
      };
      rec.current = r;
      r.start();
      setSeg(0);
      setEstado("grabando");
    } catch {
      setEstado("error");
    }
  };

  const mmss = `${Math.floor(seg / 60)}:${String(seg % 60).padStart(2, "0")}`;

  return (
    <div className={u.grabadora}>
      {estado === "grabando" ? (
        <>
          <span className={u.grabando} aria-hidden="true" />
          <b aria-live="polite">Grabando {mmss}</b>
          <button
            type="button"
            className={u.botonChicoAzul}
            onClick={() => {
              rec.current?.stop();
              setEstado("quieto");
            }}
          >
            Detener
          </button>
        </>
      ) : (
        <>
          <button type="button" className={u.botonChicoAzul} onClick={empezar}>🎙️ Grabar audio</button>
          <span className={u.texto}>
            {estado === "error" ? "No pudimos usar el micrófono. Revisá los permisos del navegador o subí un archivo." : "Funciona desde el navegador y el celular."}
          </span>
        </>
      )}
    </div>
  );
}

export default function Tareas() {
  const { estado, set, aviso } = useDemo();
  const [filtro, setFiltro] = useState<"pendientes" | "entregadas" | "todas">("pendientes");
  const [abierta, setAbierta] = useState<TareaAlumno | null>(null);
  const [texto, setTexto] = useState("");
  const [archivo, setArchivo] = useState("");
  const [audio, setAudio] = useState<{ url: string; seg: number } | null>(null);
  const [error, setError] = useState("");

  const corr = (t: TareaAlumno) => estado.correcciones[`al-${t.id}`];
  const estadoDe = (t: TareaAlumno) => {
    const c = corr(t);
    if (c) return c.reentrega ? "pendiente" : "corregida";
    return estado.entregas[t.id] ? "entregada" : t.estado;
  };
  const lista = tareasAlumno.filter((t) => {
    const e = estadoDe(t);
    return filtro === "todas" || (filtro === "pendientes" ? e === "pendiente" : e !== "pendiente");
  });
  const pendientes = tareasAlumno.filter((t) => estadoDe(t) === "pendiente").length;

  const abrir = (t: TareaAlumno) => {
    setAbierta(t);
    setTexto("");
    setArchivo("");
    setAudio(null);
    setError("");
  };

  const entregar = () => {
    if (!abierta) return;
    const contenido = abierta.tipo === "audio" ? (audio ? `Audio de ${audio.seg} s` : archivo) : abierta.tipo === "texto" ? texto.trim() : archivo;
    if (!contenido) return setError(abierta.tipo === "audio" ? "Grabá o subí un audio antes de entregar." : abierta.tipo === "texto" ? "Escribí tu respuesta." : "Elegí un archivo.");
    set((e) => ({ entregas: { ...e.entregas, [abierta.id]: { tipo: abierta.tipo, contenido, fecha: "Hoy" } } }));
    setAbierta(null);
    aviso("¡Entregada! Giulia ya la tiene en su bandeja.");
  };

  return (
    <Shell rol="alumno">
      <Encabezado fecha={pendientes ? `Tenés ${pendientes} para entregar` : "¡Estás al día!"} titulo="Tareas" />
      <Pestanas
        etiqueta="Filtrar tareas"
        valor={filtro}
        onChange={setFiltro}
        opciones={[{ id: "pendientes", t: "Pendientes", n: pendientes }, { id: "entregadas", t: "Entregadas y corregidas" }, { id: "todas", t: "Todas" }]}
      />
      {lista.length === 0 ? (
        <Vacio icono="🎉" titulo="No tenés tareas pendientes" texto="Cuando tu docente publique una nueva te avisamos por la campanita y por mail." />
      ) : (
        <div className={u.grillaAuto}>
          {lista.map((t) => {
            const e = estadoDe(t);
            return (
              <article key={t.id} className={s.tarea} style={{ background: "#fff" }}>
                <div>
                  <strong>{t.t}</strong>
                  <span className={e === "pendiente" ? s.chipRojo : e === "entregada" ? s.chipAzul : s.chipVerde}>
                    {e === "pendiente" ? (corr(t)?.reentrega ? "Rehacer" : "Pendiente") : e === "entregada" ? "Entregada" : `Nota ${corr(t)?.nota || t.nota}`}
                  </span>
                </div>
                <p>{t.consigna}</p>
                <p style={{ fontWeight: 700 }}>{e === "entregada" ? `Entregada ${estado.entregas[t.id]?.fecha.toLowerCase() ?? ""} · esperando corrección` : t.vence}</p>
                {(corr(t)?.comentario || t.devolucion) && (
                  <p className={s.notaVerde} style={{ margin: 0 }}>
                    <b>Devolución:</b> {corr(t)?.comentario || t.devolucion}
                  </p>
                )}
                {e === "pendiente" && (
                  <button type="button" className={`${s.boton} ${s.botonAzul}`} onClick={() => abrir(t)}>Entregar</button>
                )}
              </article>
            );
          })}
        </div>
      )}

      <Modal
        titulo={abierta?.t ?? ""}
        abierto={!!abierta}
        onCerrar={() => setAbierta(null)}
        pie={
          <>
            <button type="button" className={u.botonChico} onClick={() => setAbierta(null)}>Guardar para después</button>
            <button type="button" className={u.botonChicoAzul} onClick={entregar}>Entregar tarea</button>
          </>
        }
      >
        {abierta && (
          <>
            <p className={u.texto}>{abierta.consigna}</p>
            {abierta.tipo === "audio" && (
              <>
                <Grabadora onListo={(url, seg) => setAudio({ url, seg })} />
                {audio && (
                  <audio controls src={audio.url} style={{ width: "100%" }}>
                    Tu navegador no reproduce audio.
                  </audio>
                )}
              </>
            )}
            {abierta.tipo === "texto" && (
              <div className={u.campo}>
                <label htmlFor="resp">Tu respuesta</label>
                <textarea id="resp" value={texto} onChange={(e) => setTexto(e.target.value)} />
                <small>{texto.trim() ? texto.trim().split(/\s+/).length : 0} palabras</small>
              </div>
            )}
            {(abierta.tipo === "archivo" || abierta.tipo === "audio") && (
              <div className={u.campo}>
                <label htmlFor="arch">{abierta.tipo === "audio" ? "O subí un audio" : "Archivo (PDF, foto o Word)"}</label>
                <input
                  id="arch"
                  type="file"
                  accept={abierta.tipo === "audio" ? "audio/*" : ".pdf,.jpg,.jpeg,.png,.doc,.docx"}
                  onChange={(e) => setArchivo(e.target.files?.[0]?.name ?? "")}
                />
                <small>Máximo 20 MB.</small>
              </div>
            )}
            {error && <p className={s.error} role="alert">{error}</p>}
          </>
        )}
      </Modal>
    </Shell>
  );
}
