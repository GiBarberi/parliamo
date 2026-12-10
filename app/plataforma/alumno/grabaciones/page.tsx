"use client";

import { useState } from "react";
import Shell from "@/components/plataforma/Shell";
import { useDemo } from "@/components/plataforma/Demo";
import { Encabezado, Modal, Vacio } from "@/components/plataforma/ui";
import { grabaciones } from "@/lib/demo";
import u from "@/components/plataforma/ui.module.scss";

export default function Grabaciones() {
  const { estado } = useDemo();
  const [busca, setBusca] = useState("");
  const [viendo, setViendo] = useState<(typeof grabaciones)[number] | null>(null);
  const lista = grabaciones
    .filter((g) => !estado.grabacionesOcultas.includes(g.id))
    .filter((g) => g.t.toLowerCase().includes(busca.toLowerCase()));

  return (
    <Shell rol="alumno">
      <Encabezado fecha="Cada clase queda grabada 90 días" titulo="Grabaciones" />
      <div className={u.filtros}>
        <label htmlFor="busca" style={{ position: "absolute", left: -9999 }}>Buscar grabación</label>
        <input id="busca" className={u.buscador} placeholder="Buscar por tema o unidad…" value={busca} onChange={(e) => setBusca(e.target.value)} />
      </div>
      {lista.length === 0 ? (
        <Vacio icono="🎬" titulo="No encontramos grabaciones" texto="Probá con otra palabra. Las grabaciones aparecen acá al terminar cada clase." />
      ) : (
        <div className={u.grillaAuto}>
          {lista.map((g) => (
            <article key={g.id} className={u.fichaLinea} style={{ flexDirection: "column", alignItems: "stretch" }}>
              <button
                type="button"
                onClick={() => setViendo(g)}
                aria-label={`Reproducir ${g.t}`}
                style={{ font: "inherit", aspectRatio: "16 / 9", borderRadius: 12, border: 0, cursor: "pointer", background: "linear-gradient(135deg,#0B1F3A,#1D4ED8)", color: "#fff", fontSize: 34 }}
              >
                ▶
              </button>
              <div className={u.fichaTexto}>
                <strong>{g.t}</strong>
                <span>{g.f} · {g.dur} · {g.grupo}</span>
                <span>{g.vence}</span>
              </div>
            </article>
          ))}
        </div>
      )}
      <Modal titulo={viendo?.t ?? ""} abierto={!!viendo} onCerrar={() => setViendo(null)}>
        <div style={{ aspectRatio: "16 / 9", borderRadius: 14, background: "#0B1F3A", color: "#B9C6D8", display: "grid", placeItems: "center", textAlign: "center", padding: 20 }}>
          Simulación del reproductor.<br />En producción se ve el video guardado en Google Drive o OneDrive.
        </div>
        <ul className={u.listaSimple}>
          <li><span>Capítulos</span><b>00:00 Repaso · 12:40 Tema nuevo · 41:15 Práctica</b></li>
          <li><span>Material de la clase</span><b>Ficha y audio de la unidad</b></li>
        </ul>
      </Modal>
    </Shell>
  );
}
