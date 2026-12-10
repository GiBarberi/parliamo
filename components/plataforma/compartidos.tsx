"use client";

// Pantallas que comparten alumno, docente y escuela: calendario semanal, mensajes y perfil.

import { useEffect, useRef, useState } from "react";
import type { Rol } from "@/lib/plataforma";
import { semana, type Clase } from "@/lib/demo";
import { useDemo } from "./Demo";
import { Campo, Interruptor, Modal, Tarjeta } from "./ui";
import s from "./plataforma.module.scss";
import u from "./ui.module.scss";

// ---------- Calendario ----------
export function CalendarioSemana({ clases, onClase }: { clases: Clase[]; onClase?: (c: Clase) => void }) {
  return (
    <div className={u.semana}>
      {semana.map((d) => {
        const del = clases.filter((c) => c.dia === d.id);
        return (
          <div key={d.id} className={`${u.dia} ${d.id === "jue" ? u.diaHoy : ""}`}>
            <div className={u.diaTitulo}>
              <span>{d.d}{d.id === "jue" ? " · hoy" : ""}</span>
              <b>{d.f}</b>
            </div>
            {del.length === 0 && <span className={u.texto} style={{ fontSize: 13 }}>Sin clases</span>}
            {del.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => onClase?.(c)}
                className={`${u.evento} ${c.tipo === "individual" ? u.eventoIndividual : ""} ${c.estado === "pasada" ? u.eventoPasado : ""}`}
                style={{ font: "inherit", textAlign: "left", border: 0, cursor: onClase ? "pointer" : "default", color: "inherit" }}
              >
                <strong>{c.inicio} · {c.titulo}</strong>
                <span>{c.detalle} · {c.plataforma}</span>
              </button>
            ))}
          </div>
        );
      })}
    </div>
  );
}

export function enlaceCalendario(c: { titulo: string; detalle: string }) {
  const texto = encodeURIComponent(`Parliamo · ${c.titulo}`);
  const detalle = encodeURIComponent(`${c.detalle} · Entrá desde parliamo-bay.vercel.app/plataforma`);
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${texto}&details=${detalle}`;
}

// ---------- Mensajes ----------
export function Chat({ conversaciones, yo }: { conversaciones: { id: string; t: string; sub: string; iniciales: string }[]; yo: string }) {
  const { estado, set } = useDemo();
  const [activa, setActiva] = useState(conversaciones[0].id);
  const [texto, setTexto] = useState("");
  const fin = useRef<HTMLDivElement>(null);
  const msgs = estado.mensajes[activa] ?? [];
  const conv = conversaciones.find((c) => c.id === activa)!;

  useEffect(() => {
    fin.current?.scrollIntoView({ block: "nearest" });
  }, [msgs.length, activa]);

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    const t = texto.trim();
    if (!t) return;
    const ahora = new Date().toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit" });
    set((e2) => ({ mensajes: { ...e2.mensajes, [activa]: [...(e2.mensajes[activa] ?? []), { de: yo, yo: true, texto: t, hora: `Hoy ${ahora}` }] } }));
    setTexto("");
    setTimeout(() => {
      set((e2) => ({
        mensajes: {
          ...e2.mensajes,
          [activa]: [
            ...(e2.mensajes[activa] ?? []),
            { de: conv.t.split(" ")[0], yo: false, texto: "¡Recibido! Te respondo en un ratito. 🙂", hora: "Hoy, recién" },
          ],
        },
      }));
    }, 1600);
  };

  return (
    <div className={u.chat}>
      <div className={u.chatLista} role="tablist" aria-label="Conversaciones">
        {conversaciones.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={activa === c.id}
            className={activa === c.id ? u.chatActivo : ""}
            onClick={() => setActiva(c.id)}
          >
            <span className={u.inicialesChat} aria-hidden="true">{c.iniciales}</span>
            <span>
              <strong>{c.t}</strong>
              <small>{c.sub}</small>
            </span>
          </button>
        ))}
      </div>
      <div className={u.chatHilo} role="tabpanel" aria-label={conv.t}>
        <div className={u.chatCabecera}>{conv.t}</div>
        <div className={u.chatMensajes} aria-live="polite">
          {msgs.map((m, i) => (
            <div key={i} className={`${u.burbuja} ${m.yo ? u.burbujaMia : ""}`}>
              {!m.yo && conv.id.startsWith("grupo") && <b>{m.de}</b>}
              {m.texto}
              <small>{m.hora}</small>
            </div>
          ))}
          <div ref={fin} />
        </div>
        <form className={u.chatForm} onSubmit={enviar}>
          <label htmlFor="msg" className="sr-only" style={{ position: "absolute", left: -9999 }}>Mensaje</label>
          <input id="msg" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Escribí un mensaje…" autoComplete="off" />
          <button type="submit" className={u.botonChicoAzul}>Enviar</button>
        </form>
      </div>
    </div>
  );
}

// ---------- Perfil ----------
const zonas = [
  ["America/Buenos_Aires", "Buenos Aires (GMT-3)"],
  ["America/Montevideo", "Montevideo (GMT-3)"],
  ["America/Santiago", "Santiago de Chile (GMT-3)"],
  ["America/Mexico_City", "Ciudad de México (GMT-6)"],
  ["Europe/Rome", "Roma (GMT+1)"],
  ["Europe/Madrid", "Madrid (GMT+1)"],
];

export function Perfil({ rol }: { rol: Rol }) {
  const { estado, set, aviso } = useDemo();
  const a = estado.ajustes;
  const sesion = estado.sesion!;
  const [nombre, setNombre] = useState(sesion.nombre);
  const [borrar, setBorrar] = useState(false);
  const ajustar = (k: string, v: string | boolean) => set((e) => ({ ajustes: { ...e.ajustes, [k]: v } }));

  return (
    <div className={u.grilla2}>
      <Tarjeta titulo="Datos personales">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const iniciales = nombre.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();
            set((e2) => ({ sesion: { ...e2.sesion!, nombre, iniciales } }));
            aviso("Guardamos tus datos");
          }}
          style={{ display: "flex", flexDirection: "column", gap: 14 }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span className={s.avatar} style={{ width: 64, height: 64, fontSize: 22 }} aria-hidden="true">{sesion.iniciales}</span>
            <button type="button" className={u.botonChico} onClick={() => aviso("Simulación: acá elegís una foto de tu equipo")}>Cambiar foto</button>
          </div>
          <Campo etiqueta="Nombre y apellido">{(id) => <input id={id} value={nombre} onChange={(e) => setNombre(e.target.value)} />}</Campo>
          <Campo etiqueta="Email" ayuda="Para cambiarlo, escribí a soporte.">{(id) => <input id={id} value={sesion.email} readOnly />}</Campo>
          <div className={u.fila}>
            <Campo etiqueta="Zona horaria" ayuda="Todos los horarios se muestran en tu zona.">
              {(id) => (
                <select id={id} value={String(a.zona)} onChange={(e) => ajustar("zona", e.target.value)}>
                  {zonas.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
                </select>
              )}
            </Campo>
            <Campo etiqueta="Idioma de la plataforma">
              {(id) => (
                <select id={id} value={String(a.idioma)} onChange={(e) => ajustar("idioma", e.target.value)}>
                  <option value="es">Español</option>
                  <option value="it">Italiano</option>
                  <option value="en">English</option>
                </select>
              )}
            </Campo>
          </div>
          {rol === "alumno" && (
            <Campo etiqueta="Plataforma preferida para clases individuales">
              {(id) => (
                <select id={id} defaultValue="meet">
                  <option value="meet">Google Meet</option>
                  <option value="teams">Microsoft Teams</option>
                </select>
              )}
            </Campo>
          )}
          <button type="submit" className={`${s.boton} ${s.botonAzul}`} style={{ alignSelf: "flex-start" }}>Guardar cambios</button>
        </form>
      </Tarjeta>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <Tarjeta titulo="Notificaciones">
          <div>
            <Interruptor etiqueta="En la plataforma" detalle="La campanita de arriba" valor={!!a.notifPlataforma} onChange={(v) => ajustar("notifPlataforma", v)} />
            <Interruptor etiqueta="Por email" valor={!!a.notifEmail} onChange={(v) => ajustar("notifEmail", v)} />
            <Interruptor etiqueta="Por WhatsApp" detalle="Solo recordatorios y cambios de horario" valor={!!a.notifWhatsapp} onChange={(v) => ajustar("notifWhatsapp", v)} />
            <Interruptor etiqueta="Recordatorio 24 h antes de cada clase" valor={!!a.recordatorio24} onChange={(v) => ajustar("recordatorio24", v)} />
            <Interruptor etiqueta="Recordatorio 15 min antes" valor={!!a.recordatorio15} onChange={(v) => ajustar("recordatorio15", v)} />
          </div>
        </Tarjeta>
        <Tarjeta titulo="Accesibilidad">
          <Interruptor etiqueta="Texto más grande" detalle="Agranda toda la plataforma" valor={!!a.textoGrande} onChange={(v) => ajustar("textoGrande", v)} />
        </Tarjeta>
        <Tarjeta titulo="Seguridad y privacidad">
          <Interruptor etiqueta="Verificación en dos pasos" detalle="Te pedimos un código al entrar desde un equipo nuevo" valor={!!a.dosPasos} onChange={(v) => ajustar("dosPasos", v)} />
          <ul className={u.listaSimple}>
            <li><span>💻 Chrome en Windows · Buenos Aires</span><b>Este equipo</b></li>
            <li><span>📱 Safari en iPhone · Buenos Aires</span><button type="button" className={u.botonChico} onClick={() => aviso("Cerramos la sesión del iPhone")}>Cerrar sesión</button></li>
          </ul>
          <div className={u.filtros}>
            <button type="button" className={u.botonChico} onClick={() => aviso("Te enviamos un mail para cambiar la contraseña")}>Cambiar contraseña</button>
            <button type="button" className={u.botonChico} onClick={() => aviso("Preparando la descarga de tus datos (simulado)")}>Descargar mis datos</button>
            <button type="button" className={u.botonChico} style={{ color: "#B91C1C" }} onClick={() => setBorrar(true)}>Eliminar mi cuenta</button>
          </div>
        </Tarjeta>
      </div>

      <Modal
        titulo="¿Eliminar tu cuenta?"
        abierto={borrar}
        onCerrar={() => setBorrar(false)}
        pie={
          <>
            <button type="button" className={u.botonChico} onClick={() => setBorrar(false)}>Cancelar</button>
            <button
              type="button"
              className={u.botonChico}
              style={{ background: "#B91C1C", color: "#fff", borderColor: "#B91C1C" }}
              onClick={() => {
                setBorrar(false);
                aviso("Simulación: la escuela recibe el pedido y lo confirma por mail");
              }}
            >
              Sí, pedir la baja
            </button>
          </>
        }
      >
        <p className={u.texto}>
          Se borran tus datos personales, entregas y mensajes. Tus certificados siguen siendo verificables con su código. Esta acción no se puede deshacer.
        </p>
      </Modal>
    </div>
  );
}
