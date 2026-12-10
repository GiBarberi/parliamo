"use client";

import Link from "next/link";
import { useState } from "react";
import s from "@/components/plataforma/plataforma.module.scss";
import u from "@/components/plataforma/ui.module.scss";

function fuerza(c: string) {
  let p = 0;
  if (c.length >= 8) p++;
  if (/[A-Z]/.test(c) && /[a-z]/.test(c)) p++;
  if (/\d/.test(c)) p++;
  if (/[^A-Za-z0-9]/.test(c)) p++;
  return p;
}

const niveles = ["Muy débil", "Débil", "Aceptable", "Buena", "Muy segura"];
const colores = ["#EF4444", "#F59E0B", "#F59E0B", "#10B981", "#047857"];

export default function Recuperar() {
  const [paso, setPaso] = useState<"pedir" | "enviado" | "nueva" | "listo">("pedir");
  const [email, setEmail] = useState("");
  const [clave, setClave] = useState("");
  const [repite, setRepite] = useState("");
  const [error, setError] = useState("");
  const f = fuerza(clave);

  return (
    <main className={s.ingreso} style={{ gridTemplateColumns: "1fr" }}>
      <div className={s.ingresoForm}>
        <Link href="/" className={s.logo}>
          <span className={s.logoMarca}>P</span>Parliamo
        </Link>

        {paso === "pedir" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!email.includes("@")) return setError("Escribí un email válido.");
              setError("");
              setPaso("enviado");
            }}
            noValidate
            style={{ display: "flex", flexDirection: "column", gap: 16 }}
          >
            <h1>Recuperar contraseña</h1>
            <p className={u.texto}>Te mandamos un link para crear una nueva. Vence en 30 minutos.</p>
            <div className={u.campo}>
              <label htmlFor="email">Email de tu cuenta</label>
              <input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            {error && <p className={s.error} role="alert">{error}</p>}
            <button type="submit" className={`${s.botonGrande} ${s.botonAzul}`}>Enviar link</button>
          </form>
        )}

        {paso === "enviado" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }} aria-live="polite">
            <h1>Revisá tu correo 📬</h1>
            <p className={u.texto}>
              Si <b>{email}</b> tiene una cuenta en Parliamo, en unos minutos te llega el link. Mirá también en spam o promociones.
            </p>
            <button type="button" className={`${s.botonGrande} ${s.botonOscuro}`} onClick={() => setPaso("nueva")}>
              Simular: abrir el link del mail
            </button>
            <button type="button" className={u.botonChico} onClick={() => setPaso("pedir")}>No me llegó, enviar de nuevo</button>
          </div>
        )}

        {paso === "nueva" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (f < 3) return setError("Usá al menos 8 caracteres con mayúsculas, minúsculas y números.");
              if (clave !== repite) return setError("Las contraseñas no coinciden.");
              setError("");
              setPaso("listo");
            }}
            noValidate
            style={{ display: "flex", flexDirection: "column", gap: 16 }}
          >
            <h1>Nueva contraseña</h1>
            <div className={u.campo}>
              <label htmlFor="n1">Contraseña nueva</label>
              <input id="n1" type="password" autoComplete="new-password" value={clave} onChange={(e) => setClave(e.target.value)} aria-describedby="fuerza" />
              <div className={s.barraFondo} aria-hidden="true">
                <span style={{ width: `${(f / 4) * 100}%`, background: colores[f] }} />
              </div>
              <small id="fuerza">Seguridad: {niveles[f]}</small>
            </div>
            <div className={u.campo}>
              <label htmlFor="n2">Repetila</label>
              <input id="n2" type="password" autoComplete="new-password" value={repite} onChange={(e) => setRepite(e.target.value)} />
            </div>
            {error && <p className={s.error} role="alert">{error}</p>}
            <button type="submit" className={`${s.botonGrande} ${s.botonAzul}`}>Guardar contraseña</button>
          </form>
        )}

        {paso === "listo" && (
          <section className={s.exito} aria-live="polite">
            <span className={s.exitoIcono} aria-hidden="true">✓</span>
            <h1>Contraseña actualizada</h1>
            <p>Por seguridad cerramos tu sesión en los otros dispositivos.</p>
            <p className={u.texto}>En esta demo seguís entrando con la contraseña de prueba.</p>
          </section>
        )}

        <Link href="/plataforma" className={s.volver}>← Volver a ingresar</Link>
      </div>
    </main>
  );
}
