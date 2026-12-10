"use client";

import { useState } from "react";
import Shell from "@/components/plataforma/Shell";
import { useDemo } from "@/components/plataforma/Demo";
import { Campo, Encabezado, Modal, Tabla, Tarjeta } from "@/components/plataforma/ui";
import { escuela } from "@/lib/plataforma";
import s from "@/components/plataforma/plataforma.module.scss";
import u from "@/components/plataforma/ui.module.scss";

export default function GruposEscuela() {
  const { estado, set, aviso } = useDemo();
  const [nuevo, setNuevo] = useState(false);
  const [f, setF] = useState({ nivel: "A1", dias: "Martes y jueves", hora: "18:00", docente: "Matteo Conti", plataforma: "Meet", cupo: "8" });
  const cambiar = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

  const crear = () => {
    set((e) => ({ gruposNuevos: [{ n: `${f.nivel} · ${f.dias}`, h: f.hora, d: f.docente, p: f.plataforma, cupo: `0/${f.cupo}` }, ...e.gruposNuevos] }));
    setNuevo(false);
    aviso(`Grupo creado. Generamos el link fijo de ${f.plataforma === "Meet" ? "Google Meet" : "Microsoft Teams"} y los eventos del calendario.`);
  };

  return (
    <Shell rol="escuela">
      <Encabezado fecha={`${escuela.grupos.length + estado.gruposNuevos.length} grupos activos`} titulo="Grupos">
        <button type="button" className={`${s.boton} ${s.botonAzul}`} onClick={() => setNuevo(true)}>+ Nuevo grupo</button>
      </Encabezado>
      <Tarjeta titulo="Todos los grupos">
        <Tabla etiqueta="Grupos">
          <thead>
            <tr><th scope="col">Grupo</th><th scope="col">Docente</th><th scope="col">Plataforma</th><th scope="col">Cupo</th><th scope="col">Lista de espera</th></tr>
          </thead>
          <tbody>
            {estado.gruposNuevos.map((g) => (
              <tr key={g.n + g.h}>
                <td><strong>{g.n}</strong><small>{g.h} · nuevo</small></td>
                <td>{g.d}</td>
                <td><span className={g.p === "Meet" ? s.chipAzul : s.chipVioleta}>{g.p}</span></td>
                <td>{g.cupo}</td>
                <td>—</td>
              </tr>
            ))}
            {escuela.grupos.map((g) => (
              <tr key={g.n}>
                <td><strong>{g.n}</strong><small>{g.h}</small></td>
                <td>{g.d}</td>
                <td><span className={g.p === "Meet" ? s.chipAzul : s.chipVioleta}>{g.p}</span></td>
                <td>
                  <div className={`${s.ocupacion} ${g.o >= 100 ? s.barraLlena : ""}`}>
                    <div className={s.barraFondo}><span style={{ width: `${g.o}%` }} /></div>
                    <b>{g.cupo}</b>
                  </div>
                </td>
                <td>{g.e}</td>
              </tr>
            ))}
          </tbody>
        </Tabla>
      </Tarjeta>

      <Modal
        titulo="Nuevo grupo"
        abierto={nuevo}
        onCerrar={() => setNuevo(false)}
        pie={
          <>
            <button type="button" className={u.botonChico} onClick={() => setNuevo(false)}>Cancelar</button>
            <button type="button" className={u.botonChicoAzul} onClick={crear}>Crear grupo</button>
          </>
        }
      >
        <div className={u.fila}>
          <Campo etiqueta="Nivel">{(id) => <select id={id} value={f.nivel} onChange={cambiar("nivel")}>{["A1", "A2", "B1", "B2", "C1", "C2"].map((n) => <option key={n}>{n}</option>)}</select>}</Campo>
          <Campo etiqueta="Días">{(id) => <select id={id} value={f.dias} onChange={cambiar("dias")}><option>Lunes y miércoles</option><option>Martes y jueves</option><option>Sábados</option></select>}</Campo>
          <Campo etiqueta="Horario">{(id) => <input id={id} type="time" value={f.hora} onChange={cambiar("hora")} />}</Campo>
          <Campo etiqueta="Cupo">{(id) => <input id={id} type="number" min={1} max={12} value={f.cupo} onChange={cambiar("cupo")} />}</Campo>
          <Campo etiqueta="Docente">{(id) => <select id={id} value={f.docente} onChange={cambiar("docente")}><option>Matteo Conti</option><option>Giulia Marchetti</option><option>Lorenzo Bellini</option></select>}</Campo>
          <Campo etiqueta="Plataforma">{(id) => <select id={id} value={f.plataforma} onChange={cambiar("plataforma")}><option value="Meet">Google Meet</option><option value="Teams">Microsoft Teams</option></select>}</Campo>
        </div>
        <p className={s.notaVerde} style={{ margin: 0 }}>Al crearlo se genera el link fijo de la reunión y los eventos en el calendario de cada alumno.</p>
      </Modal>
    </Shell>
  );
}
