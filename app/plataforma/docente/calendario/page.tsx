"use client";

import { useState } from "react";
import Shell from "@/components/plataforma/Shell";
import { useDemo } from "@/components/plataforma/Demo";
import { CalendarioSemana } from "@/components/plataforma/compartidos";
import { Encabezado, Modal } from "@/components/plataforma/ui";
import { clasesDocente, type Clase } from "@/lib/demo";
import s from "@/components/plataforma/plataforma.module.scss";
import u from "@/components/plataforma/ui.module.scss";

export default function CalendarioDocente() {
  const { aviso } = useDemo();
  const [c, setC] = useState<Clase | null>(null);
  const [accion, setAccion] = useState<"ver" | "mover" | "cancelar">("ver");
  const [motivo, setMotivo] = useState("Enfermedad");

  const abrir = (x: Clase) => {
    setC(x);
    setAccion("ver");
  };

  return (
    <Shell rol="docente">
      <Encabezado fecha="Semana del 7 al 12 de diciembre" titulo="Calendario">
        <button type="button" className={s.boton} onClick={() => aviso("Calendario sincronizado con Google Calendar")}>Sincronizar</button>
      </Encabezado>
      <CalendarioSemana clases={clasesDocente} onClase={abrir} />
      <p className={u.texto}>Tocá una clase para ver el detalle, moverla o cancelarla. Los alumnos reciben el aviso al instante.</p>

      <Modal
        titulo={c ? `${c.titulo} · ${c.fecha} ${c.inicio}` : ""}
        abierto={!!c}
        onCerrar={() => setC(null)}
        pie={
          c && c.estado !== "pasada" ? (
            accion === "ver" ? (
              <>
                <button type="button" className={u.botonChico} style={{ color: "#B91C1C" }} onClick={() => setAccion("cancelar")}>Cancelar clase</button>
                <button type="button" className={u.botonChico} onClick={() => setAccion("mover")}>Reprogramar</button>
                <a className={u.botonChicoAzul} href="https://meet.google.com/" target="_blank" rel="noopener noreferrer">Iniciar clase</a>
              </>
            ) : (
              <>
                <button type="button" className={u.botonChico} onClick={() => setAccion("ver")}>Volver</button>
                <button
                  type="button"
                  className={u.botonChicoAzul}
                  onClick={() => {
                    setC(null);
                    aviso(accion === "mover" ? "Propuesta enviada: los alumnos eligen el nuevo horario" : "Clase cancelada. Queda a recuperar y avisamos a todos.");
                  }}
                >
                  {accion === "mover" ? "Proponer horarios" : "Confirmar cancelación"}
                </button>
              </>
            )
          ) : null
        }
      >
        {c && accion === "ver" && (
          <ul className={u.listaSimple}>
            <li><span>Horario</span><b>{c.inicio} a {c.fin}</b></li>
            <li><span>Tema</span><b>{c.detalle}</b></li>
            <li><span>Plataforma</span><b>{c.plataforma}</b></li>
            <li><span>Estado</span><b>{c.estado === "pasada" ? "Dictada · asistencia tomada" : "Programada"}</b></li>
          </ul>
        )}
        {c && accion === "mover" && (
          <>
            <p className={u.texto}>Elegí hasta 3 horarios. {c.tipo === "grupo" ? "El grupo vota y gana el más elegido." : "El alumno elige uno."}</p>
            {["Viernes 11 · 18:00", "Sábado 12 · 10:00", "Lunes 14 · 19:00"].map((h) => (
              <label key={h} className={u.fichaLinea} style={{ cursor: "pointer" }}>
                <input type="checkbox" defaultChecked /> {h}
              </label>
            ))}
          </>
        )}
        {c && accion === "cancelar" && (
          <>
            <div className={u.campo}>
              <label htmlFor="mot">Motivo</label>
              <select id="mot" value={motivo} onChange={(e) => setMotivo(e.target.value)}>
                <option>Enfermedad</option>
                <option>Corte de luz o de internet</option>
                <option>Fuerza mayor</option>
                <option>Otro</option>
              </select>
            </div>
            <p className={s.notaAmbar}>Política de la escuela: si cancela el docente, la clase se repone o queda como crédito para cada alumno. La escuela recibe un aviso.</p>
          </>
        )}
      </Modal>
    </Shell>
  );
}
