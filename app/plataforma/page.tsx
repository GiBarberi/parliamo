"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDemo } from "@/components/plataforma/Demo";
import { Modal } from "@/components/plataforma/ui";
import { CLAVE_DEMO, cuentas, type Cuenta } from "@/lib/demo";
import s from "@/components/plataforma/plataforma.module.scss";
import u from "@/components/plataforma/ui.module.scss";

const MAX_INTENTOS = 5;

export default function Ingresar() {
  const router = useRouter();
  const { estado, listo, set } = useDemo();
  const [email, setEmail] = useState("");
  const [clave, setClave] = useState("");
  const [ver, setVer] = useState(false);
  const [recordar, setRecordar] = useState(true);
  const [error, setError] = useState("");
  const [intentos, setIntentos] = useState(0);
  const [bloqueo, setBloqueo] = useState(0);
  const [proveedor, setProveedor] = useState<"Google" | "Microsoft" | null>(null);

  useEffect(() => {
    if (!listo || !estado.sesion) return;
    const rol = estado.sesion.rol;
    const volver = new URLSearchParams(window.location.search).get("volver");
    router.replace(volver?.startsWith(`/plataforma/${rol}`) ? volver : `/plataforma/${rol}`);
  }, [listo, estado.sesion, router]);

  useEffect(() => {
    if (bloqueo <= 0) return;
    const t = setTimeout(() => setBloqueo((b) => b - 1), 1000);
    return () => clearTimeout(t);
  }, [bloqueo]);

  const entrar = (c: Cuenta, rec = recordar) => {
    // La redirección la hace el efecto de arriba apenas hay sesión.
    set(() => ({ sesion: { email: c.email, nombre: c.nombre, rol: c.rol, iniciales: c.iniciales, recordar: rec } }));
  };

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    if (bloqueo > 0) return;
    const cuenta = cuentas.find((c) => c.email === email.trim().toLowerCase());
    if (!email.includes("@")) return setError("Escribí un email válido.");
    if (!cuenta || clave !== CLAVE_DEMO) {
      const n = intentos + 1;
      setIntentos(n);
      if (n >= MAX_INTENTOS) {
        setBloqueo(30);
        setIntentos(0);
        return setError("Demasiados intentos. Por seguridad, esperá 30 segundos.");
      }
      return setError(`El email o la contraseña no coinciden. Te quedan ${MAX_INTENTOS - n} intentos.`);
    }
    setError("");
    entrar(cuenta);
  };

  return (
    <main className={s.ingreso}>
      <div className={s.ingresoForm}>
        <Link href="/" className={s.logo}>
          <span className={s.logoMarca}>P</span>Parliamo
        </Link>
        <div>
          <h1>Entrá a tu aula</h1>
          <p className={u.texto}>Alumnos, docentes y administración entran por acá.</p>
        </div>

        <button type="button" className={s.botonSocial} onClick={() => setProveedor("Google")}>
          <b aria-hidden="true" style={{ color: "#1D4ED8" }}>G</b> Continuar con Google
        </button>
        <button type="button" className={s.botonSocial} onClick={() => setProveedor("Microsoft")}>
          <b aria-hidden="true" style={{ color: "#5B21B6" }}>⊞</b> Continuar con Microsoft
        </button>

        <div className={s.separador}>o con tu email</div>

        <form onSubmit={enviar} noValidate style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className={u.campo}>
            <label htmlFor="email">Email</label>
            <input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className={u.campo}>
            <label htmlFor="clave">Contraseña</label>
            <div style={{ display: "flex", gap: 8 }}>
              <input
                id="clave"
                type={ver ? "text" : "password"}
                autoComplete="current-password"
                value={clave}
                onChange={(e) => setClave(e.target.value)}
                required
              />
              <button type="button" className={u.botonChico} onClick={() => setVer(!ver)} aria-pressed={ver}>
                {ver ? "Ocultar" : "Mostrar"}
              </button>
            </div>
          </div>
          <div className={s.fila2}>
            <label>
              <input type="checkbox" checked={recordar} onChange={(e) => setRecordar(e.target.checked)} /> Recordarme en este equipo
            </label>
            <Link href="/plataforma/recuperar">¿Olvidaste tu contraseña?</Link>
          </div>
          {error && (
            <p className={s.error} role="alert">
              {bloqueo > 0 ? `Demasiados intentos. Probá de nuevo en ${bloqueo} s.` : error}
            </p>
          )}
          <button type="submit" className={`${s.botonGrande} ${s.botonAzul}`} disabled={bloqueo > 0}>
            Ingresar
          </button>
        </form>

        <div className={s.cuentasDemo}>
          <span>
            <b>Cuentas de prueba</b> · contraseña: <code>{CLAVE_DEMO}</code>
          </span>
          {cuentas.map((c) => (
            <button
              key={c.email}
              type="button"
              onClick={() => {
                setEmail(c.email);
                setClave(CLAVE_DEMO);
                setError("");
              }}
            >
              <b>{c.detalle}</b>
              <span>{c.email}</span>
            </button>
          ))}
        </div>
      </div>

      <aside className={s.ingresoMarca} aria-hidden="true">
        <span className={s.logo}>
          <span className={s.logoMarca}>P</span>Parliamo
        </span>
        <div className={s.ingresoFoto}>
          <Image src="/img/clase-en-casa.webp" alt="" fill sizes="560px" style={{ objectFit: "cover", objectPosition: "70% 50%" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <h2>Tu clase, tus tareas y tu progreso en un solo lugar.</h2>
          <p>Un clic para entrar a Meet o Teams, grabaciones de cada clase y todo lo que necesitás para avanzar de nivel.</p>
        </div>
      </aside>

      <Modal titulo={`Elegí una cuenta de ${proveedor ?? ""}`} abierto={proveedor !== null} onCerrar={() => setProveedor(null)}>
        <p className={u.texto}>
          Simulación: en la versión real se abre la ventana de {proveedor} para confirmar tu identidad, y la escuela solo deja entrar a cuentas
          dadas de alta.
        </p>
        {cuentas.map((c) => (
          <button
            key={c.email}
            type="button"
            className={u.fichaLinea}
            style={{ cursor: "pointer", font: "inherit", textAlign: "left" }}
            onClick={() => {
              setProveedor(null);
              entrar(c, true);
            }}
          >
            <span className={u.inicialesChat}>{c.iniciales}</span>
            <span className={u.fichaTexto}>
              <strong>{c.nombre}</strong>
              <span>
                {c.email} · {c.detalle}
              </span>
            </span>
          </button>
        ))}
      </Modal>
    </main>
  );
}
