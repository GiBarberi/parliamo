"use client";

import { useState } from "react";
import Shell from "@/components/plataforma/Shell";
import { useDemo } from "@/components/plataforma/Demo";
import { Encabezado, Tabla, Tarjeta } from "@/components/plataforma/ui";
import { certificadosEmitidos } from "@/lib/demo";
import s from "@/components/plataforma/plataforma.module.scss";
import u from "@/components/plataforma/ui.module.scss";

export default function CertificadosEscuela() {
  const { aviso } = useDemo();
  const [codigo, setCodigo] = useState("");
  const [resultado, setResultado] = useState<string | null>(null);

  return (
    <Shell rol="escuela">
      <Encabezado fecha="Emisión y verificación pública" titulo="Certificados">
        <button type="button" className={`${s.boton} ${s.botonAzul}`} onClick={() => aviso("Emitimos 9 certificados del cierre de nivel (simulado)")}>Emitir cierre de nivel</button>
      </Encabezado>
      <div className={u.grilla2}>
        <Tarjeta titulo="Verificar un certificado">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const c = certificadosEmitidos.find((x) => x.codigo.toLowerCase() === codigo.trim().toLowerCase());
              setResultado(c ? `✓ Válido: ${c.n} aprobó el nivel ${c.nivel} el ${c.f}.` : "✕ No encontramos un certificado con ese código.");
            }}
            style={{ display: "flex", gap: 8, flexWrap: "wrap" }}
          >
            <label htmlFor="cod" style={{ position: "absolute", left: -9999 }}>Código</label>
            <input id="cod" className={u.buscador} placeholder="Ej.: PRL-A2-2026-0877" value={codigo} onChange={(e) => setCodigo(e.target.value)} />
            <button type="submit" className={u.botonChicoAzul}>Verificar</button>
          </form>
          {resultado && <p className={resultado.startsWith("✓") ? s.notaVerde : s.error} role="status" style={{ margin: 0 }}>{resultado}</p>}
          <p className={u.texto}>Esta misma verificación está en una página pública para empresas y universidades.</p>
        </Tarjeta>
        <Tarjeta titulo="Diseño del certificado">
          <div className={u.certificado}>
            <span>Certificado de nivel · Parliamo</span>
            <strong>B1 · Intermedio</strong>
            <span>Firma: Dirección académica · código QR de verificación</span>
          </div>
        </Tarjeta>
      </div>
      <Tarjeta titulo="Emitidos">
        <Tabla etiqueta="Certificados emitidos">
          <thead>
            <tr><th scope="col">Alumno</th><th scope="col">Nivel</th><th scope="col">Fecha</th><th scope="col">Código</th></tr>
          </thead>
          <tbody>
            {certificadosEmitidos.map((c) => (
              <tr key={c.codigo}>
                <td><strong>{c.n}</strong></td>
                <td>{c.nivel}</td>
                <td>{c.f}</td>
                <td><code>{c.codigo}</code></td>
              </tr>
            ))}
          </tbody>
        </Tabla>
      </Tarjeta>
    </Shell>
  );
}
