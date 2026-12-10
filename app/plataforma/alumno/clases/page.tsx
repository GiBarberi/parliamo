"use client";

import Link from "next/link";
import { useState } from "react";
import Shell from "@/components/plataforma/Shell";
import { useDemo } from "@/components/plataforma/Demo";
import { CalendarioSemana, enlaceCalendario } from "@/components/plataforma/compartidos";
import { Encabezado, Modal, Pestanas, Tarjeta } from "@/components/plataforma/ui";
import { clasesAlumno, proximasAlumno, type Clase } from "@/lib/demo";
import s from "@/components/plataforma/plataforma.module.scss";
import u from "@/components/plataforma/ui.module.scss";

export default function MisClases() {
  const { aviso, estado, set } = useDemo();
  const [vista, setVista] = useState<"semana" | "lista">("semana");
  const [elegida, setElegida] = useState<Clase | null>(null);
  const [falta, setFalta] = useState<string | null>(null);
  const avisadas = (estado.ajustes.faltas as string) ?? "";

  return (
    <Shell rol="alumno">
      <Encabezado fecha="Semana del 7 al 12 de diciembre · horarios de Buenos Aires" titulo="Mis clases">
        <a className={s.boton} href={enlaceCalendario({ titulo: "Clases de italiano", detalle: "Grupo B1" })} target="_blank" rel="noopener noreferrer">
          Sincronizar con Google Calendar
        </a>
        <button type="button" className={s.boton} onClick={() => aviso("Descargaste el calendario .ics para Outlook")}>Agregar a Outlook</button>
      </Encabezado>

      <Pestanas etiqueta="Vista" valor={vista} onChange={setVista} opciones={[{ id: "semana", t: "Semana" }, { id: "lista", t: "Próximas" }]} />

      {vista === "semana" ? (
        <CalendarioSemana clases={clasesAlumno} onClase={setElegida} />
      ) : (
        <Tarjeta titulo="Próximas clases">
          <ul className={u.listaSimple}>
            {proximasAlumno.map((c) => (
              <li key={c.id}>
                <span>
                  <b>{c.fecha}</b> · {c.hora}
                  <br />
                  <span style={{ color: "#5B6B80" }}>{c.titulo}</span>
                </span>
                {c.tipo === "individual" && <Link href="/plataforma/alumno/reprogramar" className={u.botonChico}>Reprogramar</Link>}
                {c.tipo === "grupo" &&
                  (avisadas.includes(c.id) ? (
                    <span className={s.chipGris}>Ausencia avisada</span>
                  ) : (
                    <button type="button" className={u.botonChico} onClick={() => setFalta(c.id)}>Avisar que falto</button>
                  ))}
                {c.tipo === "receso" && <span className={s.chipAmbar}>Receso</span>}
              </li>
            ))}
          </ul>
        </Tarjeta>
      )}

      <p className={s.notaAmbar}>
        Política de la escuela: las clases individuales se reprograman sin costo hasta 24 h antes (2 cambios por mes). Si falta tu docente, la clase se repone o queda como crédito.
      </p>

      <Modal
        titulo={elegida ? `${elegida.titulo} · ${elegida.fecha}` : ""}
        abierto={!!elegida}
        onCerrar={() => setElegida(null)}
        pie={
          elegida && elegida.estado !== "pasada" ? (
            <>
              {elegida.tipo === "individual" ? (
                <Link href="/plataforma/alumno/reprogramar" className={u.botonChico}>Reprogramar</Link>
              ) : (
                <button type="button" className={u.botonChico} onClick={() => { setElegida(null); setFalta("p1"); }}>Avisar que falto</button>
              )}
              <a href="https://meet.google.com/" target="_blank" rel="noopener noreferrer" className={u.botonChicoAzul}>Unirme por {elegida.plataforma}</a>
            </>
          ) : (
            <Link href="/plataforma/alumno/grabaciones" className={u.botonChicoAzul}>Ver la grabación</Link>
          )
        }
      >
        {elegida && (
          <ul className={u.listaSimple}>
            <li><span>Horario</span><b>{elegida.inicio} a {elegida.fin}</b></li>
            <li><span>Tema</span><b>{elegida.detalle}</b></li>
            <li><span>Plataforma</span><b>{elegida.plataforma} · link fijo del grupo</b></li>
            <li><span>Estado</span><b>{elegida.estado === "pasada" ? "Dictada · grabación disponible" : elegida.estado === "hoy" ? "Hoy" : "Programada"}</b></li>
          </ul>
        )}
      </Modal>

      <Modal
        titulo="Avisar que no voy a la clase"
        abierto={!!falta}
        onCerrar={() => setFalta(null)}
        pie={
          <>
            <button type="button" className={u.botonChico} onClick={() => setFalta(null)}>Cancelar</button>
            <button
              type="button"
              className={u.botonChicoAzul}
              onClick={() => {
                set((e) => ({ ajustes: { ...e.ajustes, faltas: `${avisadas},${falta}` } }));
                setFalta(null);
                aviso("Le avisamos a Giulia. La grabación te va a quedar en tu aula.");
              }}
            >
              Avisar a mi docente
            </button>
          </>
        }
      >
        <p className={u.texto}>Tu docente recibe el aviso. Después de la clase vas a tener la grabación y el material para ponerte al día.</p>
        <div className={u.campo}>
          <label htmlFor="recup">¿Querés recuperarla en otro grupo?</label>
          <select id="recup" defaultValue="no">
            <option value="no">No, miro la grabación</option>
            <option value="sab">Grupo B1 · Sábado 19 a las 10:00 (2 lugares)</option>
            <option value="mie">Grupo B1 · Miércoles 16 a las 18:30 (1 lugar)</option>
          </select>
        </div>
      </Modal>
    </Shell>
  );
}
