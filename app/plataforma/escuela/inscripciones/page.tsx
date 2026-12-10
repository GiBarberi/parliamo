"use client";

import { useState } from "react";
import Shell from "@/components/plataforma/Shell";
import { useDemo } from "@/components/plataforma/Demo";
import { Encabezado, Modal, Pestanas, Tabla, Tarjeta, Vacio } from "@/components/plataforma/ui";
import { inscripcionesIniciales } from "@/lib/demo";
import s from "@/components/plataforma/plataforma.module.scss";
import u from "@/components/plataforma/ui.module.scss";

const etapas = [
  { id: "nueva", t: "Nuevas" },
  { id: "prueba", t: "En prueba de nivel" },
  { id: "asignada", t: "Asignadas" },
] as const;

const gruposPara: Record<string, string[]> = {
  A1: ["A1 · Lunes y jueves 17:00 (completo · lista de espera)", "A1 · Intensivo de verano (6 lugares)"],
  A2: ["A2 · Lunes y miércoles 20:00 (3 lugares)"],
  B1: ["B1 · Martes y jueves 19:00 (1 lugar)"],
  B2: ["B2 · Miércoles 18:30 (2 lugares)"],
  C1: ["C1 · Sábados (completo · lista de espera)", "Individual con Lorenzo Bellini"],
};

export default function Inscripciones() {
  const { estado, set, aviso } = useDemo();
  const [etapa, setEtapa] = useState<(typeof etapas)[number]["id"]>("nueva");
  const [asignar, setAsignar] = useState<(typeof inscripcionesIniciales)[number] | null>(null);
  const [grupo, setGrupo] = useState("");
  const de = (id: string) => estado.inscripciones[id];
  const lista = inscripcionesIniciales.filter((i) => de(i.id) === etapa);
  const mover = (id: string, e: string) => set((x) => ({ inscripciones: { ...x.inscripciones, [id]: e } }));

  return (
    <Shell rol="escuela">
      <Encabezado fecha="Interesados, pruebas de nivel y altas" titulo="Inscripciones" />
      <Pestanas
        etiqueta="Etapa"
        valor={etapa}
        onChange={setEtapa}
        opciones={etapas.map((e) => ({ id: e.id, t: e.t, n: inscripcionesIniciales.filter((i) => de(i.id) === e.id).length }))}
      />
      <Tarjeta>
        {lista.length === 0 ? (
          <Vacio icono="📥" titulo="No hay nadie en esta etapa" texto="Las pruebas de nivel nuevas entran solas desde el sitio." />
        ) : (
          <Tabla etiqueta="Inscripciones">
            <thead>
              <tr><th scope="col">Persona</th><th scope="col">Nivel</th><th scope="col">Preferencia</th><th scope="col">Origen</th><th scope="col"><span style={{ position: "absolute", left: -9999 }}>Acciones</span></th></tr>
            </thead>
            <tbody>
              {lista.map((i) => (
                <tr key={i.id}>
                  <td><strong>{i.n}</strong><small>{i.email}</small></td>
                  <td><span className={s.chipAzul}>{i.nivel}</span></td>
                  <td>{i.pref}</td>
                  <td>{i.origen}</td>
                  <td>
                    <div className={u.filtros}>
                      {etapa === "nueva" && (
                        <button type="button" className={u.botonChico} onClick={() => { mover(i.id, "prueba"); aviso(`Le enviamos la prueba de nivel a ${i.n}`); }}>Enviar prueba</button>
                      )}
                      {etapa !== "asignada" && (
                        <button type="button" className={u.botonChicoAzul} onClick={() => { setAsignar(i); setGrupo(gruposPara[i.nivel]?.[0] ?? ""); }}>Asignar grupo</button>
                      )}
                      {etapa === "asignada" && <span className={s.chipVerde}>Alta enviada</span>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Tabla>
        )}
      </Tarjeta>

      <Modal
        titulo={`Asignar grupo a ${asignar?.n ?? ""}`}
        abierto={!!asignar}
        onCerrar={() => setAsignar(null)}
        pie={
          <>
            <button type="button" className={u.botonChico} onClick={() => setAsignar(null)}>Cancelar</button>
            <button
              type="button"
              className={u.botonChicoAzul}
              onClick={() => {
                if (!asignar) return;
                mover(asignar.id, "asignada");
                aviso(grupo.includes("completo") ? `${asignar.n} quedó en lista de espera` : `Alta lista: ${asignar.n} recibió el mail de bienvenida con su aula`);
                setAsignar(null);
              }}
            >
              Confirmar
            </button>
          </>
        }
      >
        <p className={u.texto}>Nivel sugerido por la prueba: <b>{asignar?.nivel}</b> · prefiere {asignar?.pref.toLowerCase()}.</p>
        <div className={u.campo}>
          <label htmlFor="g">Grupo</label>
          <select id="g" value={grupo} onChange={(e) => setGrupo(e.target.value)}>
            {(asignar ? gruposPara[asignar.nivel] ?? [] : []).map((g) => <option key={g}>{g}</option>)}
          </select>
          <small>Si el grupo está completo, la persona queda en lista de espera y le avisamos cuando se libere un lugar.</small>
        </div>
      </Modal>
    </Shell>
  );
}
