"use client";

import Shell from "@/components/plataforma/Shell";
import { useDemo } from "@/components/plataforma/Demo";
import { Encabezado, Tabla, Tarjeta } from "@/components/plataforma/ui";
import { grabaciones } from "@/lib/demo";
import s from "@/components/plataforma/plataforma.module.scss";
import u from "@/components/plataforma/ui.module.scss";

export default function GrabacionesDocente() {
  const { estado, set, aviso } = useDemo();
  const oculta = (id: string) => estado.grabacionesOcultas.includes(id);
  return (
    <Shell rol="docente">
      <Encabezado fecha="Se vinculan solas desde Meet y Teams al terminar cada clase" titulo="Grabaciones">
        <button type="button" className={s.boton} onClick={() => aviso("Simulación: elegí un video de tu equipo o de Drive")}>Subir a mano</button>
      </Encabezado>
      <Tarjeta titulo="Últimas grabaciones">
        <Tabla etiqueta="Grabaciones">
          <thead>
            <tr><th scope="col">Clase</th><th scope="col">Grupo</th><th scope="col">Duración</th><th scope="col">Visibilidad</th><th scope="col"><span style={{ position: "absolute", left: -9999 }}>Acción</span></th></tr>
          </thead>
          <tbody>
            {grabaciones.map((g) => (
              <tr key={g.id}>
                <td><strong>{g.t}</strong><small>{g.f}</small></td>
                <td>{g.grupo}</td>
                <td>{g.dur}</td>
                <td><span className={oculta(g.id) ? s.chipGris : s.chipVerde}>{oculta(g.id) ? "Oculta" : "Publicada"}</span></td>
                <td>
                  <button
                    type="button"
                    className={u.botonChico}
                    onClick={() => {
                      set((e) => ({ grabacionesOcultas: oculta(g.id) ? e.grabacionesOcultas.filter((x) => x !== g.id) : [...e.grabacionesOcultas, g.id] }));
                      aviso(oculta(g.id) ? "Grabación publicada para el grupo" : "Grabación oculta: los alumnos ya no la ven");
                    }}
                  >
                    {oculta(g.id) ? "Publicar" : "Ocultar"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </Tabla>
      </Tarjeta>
      <p className={s.notaAmbar}>Antes de grabar, Meet y Teams avisan a todos los participantes. Los alumnos aceptaron el consentimiento de grabación al inscribirse.</p>
    </Shell>
  );
}
