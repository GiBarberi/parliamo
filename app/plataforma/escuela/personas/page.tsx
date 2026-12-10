"use client";

import { useState } from "react";
import Shell from "@/components/plataforma/Shell";
import { useDemo } from "@/components/plataforma/Demo";
import { Campo, Encabezado, Modal, Pestanas, Tabla, Tarjeta, Vacio } from "@/components/plataforma/ui";
import { personas } from "@/lib/demo";
import s from "@/components/plataforma/plataforma.module.scss";
import u from "@/components/plataforma/ui.module.scss";

export default function Personas() {
  const { aviso } = useDemo();
  const [rol, setRol] = useState<"Todos" | "Alumno" | "Docente" | "Administración">("Todos");
  const [busca, setBusca] = useState("");
  const [invitar, setInvitar] = useState(false);
  const lista = personas.filter((p) => (rol === "Todos" || p.rol === rol) && `${p.n} ${p.email}`.toLowerCase().includes(busca.toLowerCase()));

  return (
    <Shell rol="escuela">
      <Encabezado fecha="Alumnos, docentes y administradores" titulo="Personas">
        <button type="button" className={`${s.boton} ${s.botonAzul}`} onClick={() => setInvitar(true)}>+ Invitar persona</button>
      </Encabezado>
      <div className={u.filtros}>
        <Pestanas etiqueta="Rol" valor={rol} onChange={setRol} opciones={["Todos", "Alumno", "Docente", "Administración"].map((r) => ({ id: r as typeof rol, t: r }))} />
        <label htmlFor="bp" style={{ position: "absolute", left: -9999 }}>Buscar persona</label>
        <input id="bp" className={u.buscador} placeholder="Buscar por nombre o email…" value={busca} onChange={(e) => setBusca(e.target.value)} />
      </div>
      <Tarjeta>
        {lista.length === 0 ? (
          <Vacio icono="🔍" titulo="Sin resultados" texto="Probá con otro nombre o email." />
        ) : (
          <Tabla etiqueta="Personas">
            <thead>
              <tr><th scope="col">Nombre</th><th scope="col">Rol</th><th scope="col">Grupo</th><th scope="col">Estado</th><th scope="col"><span style={{ position: "absolute", left: -9999 }}>Acción</span></th></tr>
            </thead>
            <tbody>
              {lista.map((p) => (
                <tr key={p.email}>
                  <td><strong>{p.n}</strong><small>{p.email}</small></td>
                  <td><span className={p.rol === "Docente" ? s.chipVerde : p.rol === "Alumno" ? s.chipAzul : s.chipAmbar}>{p.rol}</span></td>
                  <td>{p.grupo}</td>
                  <td>{p.estado}</td>
                  <td><button type="button" className={u.botonChico} onClick={() => aviso(`Simulación: ficha completa de ${p.n}`)}>Ver ficha</button></td>
                </tr>
              ))}
            </tbody>
          </Tabla>
        )}
      </Tarjeta>

      <Modal
        titulo="Invitar persona"
        abierto={invitar}
        onCerrar={() => setInvitar(false)}
        pie={
          <>
            <button type="button" className={u.botonChico} onClick={() => setInvitar(false)}>Cancelar</button>
            <button type="button" className={u.botonChicoAzul} onClick={() => { setInvitar(false); aviso("Invitación enviada. El link vence en 7 días."); }}>Enviar invitación</button>
          </>
        }
      >
        <Campo etiqueta="Email">{(id) => <input id={id} type="email" placeholder="nombre@mail.com" />}</Campo>
        <Campo etiqueta="Rol" ayuda="Cada rol ve solo lo suyo. Administración tiene acceso a cobros y reportes.">
          {(id) => <select id={id}><option>Alumno</option><option>Docente</option><option>Administración</option></select>}
        </Campo>
        <Campo etiqueta="¿Es menor de edad?" ayuda="Si es menor, pedimos la autorización de un adulto responsable.">
          {(id) => <select id={id}><option>No</option><option>Sí</option></select>}
        </Campo>
      </Modal>
    </Shell>
  );
}
