"use client";

import { useState } from "react";
import Shell from "@/components/plataforma/Shell";
import { useDemo } from "@/components/plataforma/Demo";
import { Campo, Encabezado, Modal, Tarjeta } from "@/components/plataforma/ui";
import { franjas, semana } from "@/lib/demo";
import s from "@/components/plataforma/plataforma.module.scss";
import u from "@/components/plataforma/ui.module.scss";

export default function Disponibilidad() {
  const { estado, set, aviso } = useDemo();
  const [licencia, setLicencia] = useState(false);
  const libre = (k: string) => estado.disponibilidad.includes(k);
  const alternar = (k: string) => set((e) => ({ disponibilidad: libre(k) ? e.disponibilidad.filter((x) => x !== k) : [...e.disponibilidad, k] }));

  return (
    <Shell rol="docente">
      <Encabezado fecha={`${estado.disponibilidad.length} horarios libres para clases individuales`} titulo="Disponibilidad">
        <button type="button" className={s.boton} onClick={() => setLicencia(true)}>Pedir licencia o reemplazo</button>
      </Encabezado>
      <Tarjeta titulo="Horarios libres por semana">
        <p style={{ margin: 0, fontSize: 14, color: "#3A4A5F" }}>Tocá un horario para abrirlo o cerrarlo. Los alumnos solo pueden reprogramar a horarios en verde.</p>
        <div className={s.tablaScroll} tabIndex={0} role="region" aria-label="Grilla de disponibilidad">
          <table className={u.disponibilidad}>
            <thead>
              <tr>
                <th scope="col"><span style={{ position: "absolute", left: -9999 }}>Hora</span></th>
                {semana.map((d) => <th key={d.id} scope="col">{d.d}</th>)}
              </tr>
            </thead>
            <tbody>
              {franjas.map((h) => (
                <tr key={h}>
                  <th scope="row">{h}</th>
                  {semana.map((d) => {
                    const k = `${d.id}-${h}`;
                    return (
                      <td key={k}>
                        <button type="button" aria-pressed={libre(k)} className={libre(k) ? u.libre : ""} onClick={() => alternar(k)}>
                          <span style={{ position: "absolute", left: -9999 }}>{d.d} {h} </span>
                          {libre(k) ? "Libre" : "—"}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Tarjeta>

      <Modal
        titulo="Pedir licencia o reemplazo"
        abierto={licencia}
        onCerrar={() => setLicencia(false)}
        pie={
          <>
            <button type="button" className={u.botonChico} onClick={() => setLicencia(false)}>Cancelar</button>
            <button type="button" className={u.botonChicoAzul} onClick={() => { setLicencia(false); aviso("Pedido enviado a la escuela. Te avisamos cuando asignen reemplazo."); }}>Enviar pedido</button>
          </>
        }
      >
        <div className={u.fila}>
          <Campo etiqueta="Desde">{(id) => <input id={id} type="date" defaultValue="2026-12-21" />}</Campo>
          <Campo etiqueta="Hasta">{(id) => <input id={id} type="date" defaultValue="2026-12-23" />}</Campo>
        </div>
        <Campo etiqueta="Motivo">{(id) => <select id={id}><option>Vacaciones</option><option>Salud</option><option>Trámite personal</option><option>Otro</option></select>}</Campo>
        <Campo etiqueta="Nota para tu reemplazo" ayuda="Se le comparte junto con tu planificación y las notas del grupo.">{(id) => <textarea id={id} placeholder="Dónde quedamos, qué falta ver…" />}</Campo>
      </Modal>
    </Shell>
  );
}
