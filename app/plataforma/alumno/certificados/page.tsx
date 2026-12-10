"use client";

import Shell from "@/components/plataforma/Shell";
import { useDemo } from "@/components/plataforma/Demo";
import { Encabezado, Tarjeta } from "@/components/plataforma/ui";
import { certificados } from "@/lib/demo";
import s from "@/components/plataforma/plataforma.module.scss";
import u from "@/components/plataforma/ui.module.scss";

export default function Certificados() {
  const { aviso } = useDemo();
  return (
    <Shell rol="alumno">
      <Encabezado fecha="Cada certificado tiene un código público para verificarlo" titulo="Certificados" />
      <div className={u.grillaAuto}>
        {certificados.map((c) => (
          <article key={c.id} className={u.certificado}>
            <span>Certificado de nivel · Parliamo</span>
            <strong>{c.nivel}</strong>
            <span>Aprobado en {c.fecha} · nota final {c.nota}</span>
            <span>Código: {c.codigo}</span>
            <div className={u.filtros} style={{ marginTop: 8 }}>
              <button type="button" className={u.botonChicoVerde} onClick={() => aviso(`Descargando ${c.codigo}.pdf (simulado)`)}>Descargar PDF</button>
              <button
                type="button"
                className={u.botonChico}
                onClick={() => {
                  navigator.clipboard?.writeText(`https://parliamo-bay.vercel.app/verificar/${c.codigo}`).catch(() => {});
                  aviso("Copiamos el link de verificación");
                }}
              >
                Copiar link para LinkedIn
              </button>
            </div>
          </article>
        ))}
      </div>
      <Tarjeta titulo="B1 · Intermedio">
        <div className={s.barra}>
          <div><span>Te falta para el certificado</span><span>58%</span></div>
          <div className={s.barraFondo}><span style={{ width: "58%" }} /></div>
        </div>
        <p className={u.texto}>Se emite al aprobar el examen de cierre con 6 o más y tener al menos 75% de asistencia.</p>
      </Tarjeta>
    </Shell>
  );
}
