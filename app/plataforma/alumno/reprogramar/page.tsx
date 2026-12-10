"use client";

import Link from "next/link";
import { useState } from "react";
import Shell from "@/components/plataforma/Shell";
import { useDemo } from "@/components/plataforma/Demo";
import { reprogramar as r } from "@/lib/plataforma";
import s from "@/components/plataforma/plataforma.module.scss";

export default function Reprogramar() {
  const { set } = useDemo();
  const [dia, setDia] = useState("lun14");
  const [hora, setHora] = useState("18:00");
  const [estado, setEstado] = useState<"elegir" | "movida" | "cancelada">("elegir");

  const diaElegido = r.dias.find((d) => d.id === dia)!;
  const textoNuevo = `${diaElegido.largo} · ${hora}`;

  if (estado !== "elegir") {
    const movida = estado === "movida";
    return (
      <Shell rol="alumno">
        <div className={s.reprogramar}>
          <section className={s.exito} aria-live="polite">
            <span className={s.exitoIcono} aria-hidden="true">✓</span>
            <h1>{movida ? "¡Listo, clase movida!" : "Clase cancelada"}</h1>
            <p>
              {movida ? (
                <>Tu clase con Lorenzo ahora es el <b>{textoNuevo}</b>. Le avisamos y el link de Meet es el mismo de siempre.</>
              ) : (
                <>Le avisamos a Lorenzo. Como cancelaste con más de 24 h, la clase te queda como <b>crédito</b> para usar cuando quieras.</>
              )}
            </p>
            <div className={s.resumen}>
              <div><span>Antes</span><s>Sáb 12 · 10:30</s></div>
              <div><span>Ahora</span><b>{movida ? textoNuevo : "Crédito disponible"}</b></div>
              <div><span>Cambios restantes</span><b>{r.cambiosRestantes - 1} este mes</b></div>
            </div>
            {movida && <button type="button" className={`${s.botonGrande} ${s.botonOscuro}`}>Agregar a mi calendario</button>}
            <Link href="/plataforma/alumno" className={s.volver}>Volver al inicio</Link>
          </section>
        </div>
      </Shell>
    );
  }

  return (
    <Shell rol="alumno">
      <div className={s.reprogramar}>
        <Link href="/plataforma/alumno" className={s.volver}>← Volver</Link>
        <h1 className={s.titulo}>Reprogramar clase</h1>

        <section className={s.tarjeta}>
          <span className={s.fecha}>CLASE ACTUAL</span>
          <strong style={{ fontSize: 17 }}>{r.actual.cuando}</strong>
          <span style={{ color: "#5B6B80", fontSize: 14 }}>{r.actual.con}</span>
        </section>

        <p className={s.notaVerde} style={{ margin: 0 }}>
          ✓ Faltan más de 24 h: el cambio es <b>sin costo</b>. Te quedan {r.cambiosRestantes} cambios este mes.
        </p>

        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className={s.etiqueta}>Horarios libres de Lorenzo</legend>
          <div className={s.dias}>
            {r.dias.map((d) => (
              <button
                key={d.id}
                type="button"
                disabled={!d.libre}
                aria-pressed={dia === d.id}
                className={`${s.opcion} ${dia === d.id ? s.opcionElegida : ""}`}
                onClick={() => setDia(d.id)}
              >
                <small>{d.d}</small>
                <span className={s.opcionDia}>{d.n}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className={s.etiqueta}>Hora</legend>
          <div className={s.horas}>
            {r.horas.map((h) => (
              <button
                key={h.h}
                type="button"
                disabled={!h.libre}
                aria-pressed={hora === h.h}
                className={`${s.opcion} ${hora === h.h ? s.opcionElegida : ""}`}
                onClick={() => setHora(h.h)}
              >
                {h.h}
              </button>
            ))}
          </div>
        </fieldset>
        <p className={s.ayuda}>Horarios en tu zona: Buenos Aires (GMT-3).</p>

        <div>
          <label htmlFor="motivo" className={s.etiqueta}>Motivo (opcional)</label>
          <input id="motivo" className={s.campo} placeholder="Ej.: tengo un viaje de trabajo" />
        </div>

        <button type="button" className={`${s.botonGrande} ${s.botonAzul}`} onClick={() => setEstado("movida")}>
          Pasar al {textoNuevo}
        </button>
        <button type="button" className={s.botonTextoRojo} onClick={() => { set((e) => ({ ajustes: { ...e.ajustes, credito: true } })); setEstado("cancelada"); }}>
          Cancelar la clase sin reprogramar
        </button>
      </div>
    </Shell>
  );
}
