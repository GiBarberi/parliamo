"use client";

import { useState } from "react";
import Shell from "@/components/plataforma/Shell";
import { docente } from "@/lib/plataforma";
import s from "@/components/plataforma/plataforma.module.scss";

const respuestas = {
  aceptado: "✓ Aceptado. Le avisamos al alumno y actualizamos el calendario.",
  otro: "Le enviamos tus horarios libres para que elija otro.",
  rechazado: "Rechazado. El alumno recibió el aviso.",
};

type Respuesta = keyof typeof respuestas;

const chipHoy: Record<string, string> = { terminada: "chipGris", pronto: "chipAmbar", destacada: "chipMenta" };

export default function InicioDocente() {
  const [resueltos, setResueltos] = useState<Record<string, Respuesta>>({});
  const nuevos = docente.pedidos.filter((p) => !resueltos[p.id]).length;
  const responder = (id: string, r: Respuesta) => setResueltos((prev) => ({ ...prev, [id]: r }));

  return (
    <Shell rol="docente" pie={<><span>Este mes</span><strong>{docente.horasMes}</strong><span>Se liquidan el 31/12</span></>}>
      <header className={s.encabezado}>
        <div>
          <span className={s.fecha}>Jueves 10 de diciembre · 3 clases hoy</span>
          <h1 className={s.titulo}>Buongiorno, {docente.nombre}</h1>
        </div>
        <div className={s.acciones}>
          <button type="button" className={s.boton}>+ Aviso al grupo</button>
          <button type="button" className={s.boton}>+ Nueva tarea</button>
          <span className={s.avatar} aria-hidden="true">{docente.iniciales}</span>
        </div>
      </header>

      <section aria-labelledby="t-hoy">
        <h2 id="t-hoy" className={s.seccionTitulo}>Clases de hoy</h2>
        <div className={s.clasesHoy}>
          {docente.hoy.map((c) => (
            <article key={c.h} className={`${s.claseHoy} ${c.estado === "destacada" ? s.claseDestacada : ""}`}>
              <div>
                <span className={s.hora}>{c.h}</span>
                <span className={s[chipHoy[c.estado]]}>{c.tag}</span>
              </div>
              <strong>{c.t}</strong>
              <p>{c.d}</p>
              <div className={s.claseBotones}>
                <button type="button" className={`${s.boton} ${s.botonPrincipal}`}>{c.btn}</button>
                {c.estado !== "terminada" && <button type="button" className={s.boton}>Reprogramar</button>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className={s.grilla3Docente}>
        <section className={s.tarjeta} aria-labelledby="t-corregir">
          <div className={s.tarjetaTitulo}>
            <h2 id="t-corregir">Para corregir</h2>
            <span className={s.chipAmbar}>7 entregas</span>
          </div>
          <ul className={s.lista} style={{ gap: 0 }}>
            {docente.correcciones.map((e) => (
              <li key={e.n + e.t} className={s.entrega}>
                <span className={s.iniciales} aria-hidden="true">{e.i}</span>
                <div>
                  <strong>{e.n}</strong>
                  <span>{e.t}</span>
                </div>
                <span className={s.tipo}>{e.tipo}</span>
              </li>
            ))}
          </ul>
          <button type="button" className={`${s.boton} ${s.botonOscuro}`} style={{ marginTop: "auto" }}>
            Abrir bandeja de corrección
          </button>
        </section>

        <section className={s.tarjeta} aria-labelledby="t-pedidos">
          <div className={s.tarjetaTitulo}>
            <h2 id="t-pedidos">Pedidos de cambio</h2>
            <span className={s.chipAzul}>{nuevos === 0 ? "Al día" : `${nuevos} nuevos`}</span>
          </div>
          {docente.pedidos.map((p) => (
            <article key={p.id} className={s.pedido}>
              <strong>{p.n}</strong>
              <p>{p.d}</p>
              <small>Motivo: {p.m}</small>
              {resueltos[p.id] ? (
                <p className={s.pedidoResuelto} aria-live="polite">{respuestas[resueltos[p.id]]}</p>
              ) : (
                <div className={s.pedidoBotones}>
                  <button type="button" className={s.btnAceptar} onClick={() => responder(p.id, "aceptado")}>Aceptar</button>
                  <button type="button" className={s.btnOtro} onClick={() => responder(p.id, "otro")}>Otro horario</button>
                  <button type="button" className={s.btnRechazar} onClick={() => responder(p.id, "rechazado")}>Rechazar</button>
                </div>
              )}
            </article>
          ))}
        </section>

        <section className={s.tarjeta} aria-labelledby="t-alertas">
          <div className={s.tarjetaTitulo}>
            <h2 id="t-alertas">Alumnos para mirar</h2>
          </div>
          {docente.alertas.map((a) => (
            <div key={a.n} className={`${s.alerta} ${s[`alerta-${a.nivel}`]}`}>
              <div>
                <strong>{a.n}</strong>
                <p>{a.d}</p>
              </div>
            </div>
          ))}
          <div className={s.avisoDocente}>
            <strong>Asistencia de la última clase</strong>
            <p>Grupo B1 · martes 8: 8 de 9 presentes, tomada sola desde Meet. <a href="#">Revisar</a></p>
          </div>
        </section>
      </div>
    </Shell>
  );
}
