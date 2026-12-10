"use client";

import { useState } from "react";
import Shell from "@/components/plataforma/Shell";
import { useDemo } from "@/components/plataforma/Demo";
import { Campo, Encabezado, Tabla, Tarjeta } from "@/components/plataforma/ui";
import { enviosRecientes, plantillas } from "@/lib/demo";
import s from "@/components/plataforma/plataforma.module.scss";
import u from "@/components/plataforma/ui.module.scss";

const destinos: Record<string, number> = { "Todos los alumnos": 248, "Todos los docentes": 3, "Grupo B1 · Martes y jueves": 9, "Pagos vencidos": 6, Interesados: 320 };

export default function Comunicaciones() {
  const { estado, set, aviso } = useDemo();
  const [para, setPara] = useState("Todos los alumnos");
  const [asunto, setAsunto] = useState("");
  const [cuerpo, setCuerpo] = useState("");
  const [canal, setCanal] = useState({ email: true, plataforma: true, whatsapp: false });
  const [error, setError] = useState("");

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!asunto.trim() || !cuerpo.trim()) return setError("Completá el asunto y el mensaje.");
    set((x) => ({ enviosNuevos: [{ t: asunto.trim(), para: `${para} (${destinos[para]})`, f: "Hoy", abiertos: "—" }, ...x.enviosNuevos] }));
    setAsunto("");
    setCuerpo("");
    setError("");
    aviso(`Enviado a ${destinos[para]} personas`);
  };

  return (
    <Shell rol="escuela">
      <Encabezado fecha="Avisos masivos y mails automáticos" titulo="Comunicaciones" />
      <div className={u.grilla2}>
        <Tarjeta titulo="Nuevo aviso">
          <form onSubmit={enviar} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <Campo etiqueta="Para">
              {(id) => (
                <select id={id} value={para} onChange={(e) => setPara(e.target.value)}>
                  {Object.entries(destinos).map(([k, n]) => <option key={k} value={k}>{k} ({n})</option>)}
                </select>
              )}
            </Campo>
            <Campo etiqueta="Asunto">{(id) => <input id={id} value={asunto} onChange={(e) => setAsunto(e.target.value)} />}</Campo>
            <Campo etiqueta="Mensaje" ayuda="Podés usar {nombre} y {grupo}: se completan solos.">
              {(id) => <textarea id={id} value={cuerpo} onChange={(e) => setCuerpo(e.target.value)} />}
            </Campo>
            <fieldset style={{ border: 0, padding: 0, margin: 0, display: "flex", gap: 16, flexWrap: "wrap", fontSize: 14 }}>
              <legend style={{ fontWeight: 800, marginBottom: 6 }}>Canales</legend>
              {(Object.keys(canal) as (keyof typeof canal)[]).map((k) => (
                <label key={k} style={{ display: "flex", gap: 6, alignItems: "center" }}>
                  <input type="checkbox" checked={canal[k]} onChange={(e) => setCanal({ ...canal, [k]: e.target.checked })} />
                  {k === "email" ? "Email" : k === "plataforma" ? "Plataforma" : "WhatsApp"}
                </label>
              ))}
            </fieldset>
            {error && <p className={s.error} role="alert">{error}</p>}
            <div className={u.filtros}>
              <button type="submit" className={`${s.boton} ${s.botonAzul}`}>Enviar ahora</button>
              <button type="button" className={s.boton} onClick={() => aviso("Programado para mañana a las 9:00")}>Programar</button>
            </div>
          </form>
        </Tarjeta>
        <Tarjeta titulo="Mails automáticos">
          <ul className={u.listaSimple}>
            {plantillas.map((p) => (
              <li key={p.t}>
                <span><b>{p.t}</b><br /><span style={{ color: "#5B6B80" }}>{p.d}</span></span>
                <button type="button" className={u.botonChico} onClick={() => aviso(`Simulación: editor de la plantilla “${p.t}”`)}>Editar</button>
              </li>
            ))}
          </ul>
        </Tarjeta>
      </div>
      <Tarjeta titulo="Enviados">
        <Tabla etiqueta="Envíos recientes">
          <thead>
            <tr><th scope="col">Asunto</th><th scope="col">Para</th><th scope="col">Fecha</th><th scope="col">Abiertos</th></tr>
          </thead>
          <tbody>
            {[...estado.enviosNuevos, ...enviosRecientes].map((e) => (
              <tr key={e.t + e.f}>
                <td><strong>{e.t}</strong></td>
                <td>{e.para}</td>
                <td>{e.f}</td>
                <td>{e.abiertos}</td>
              </tr>
            ))}
          </tbody>
        </Tabla>
      </Tarjeta>
    </Shell>
  );
}
