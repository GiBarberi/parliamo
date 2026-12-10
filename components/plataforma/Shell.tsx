"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { menus, type Rol } from "@/lib/plataforma";
import { notificaciones } from "@/lib/demo";
import { useDemo } from "./Demo";
import s from "./plataforma.module.scss";

const etiquetas: Record<Rol, string> = { alumno: "Alumno", docente: "Docente", escuela: "Escuela" };

type Props = {
  rol: Rol;
  pie?: React.ReactNode;
  children: React.ReactNode;
};

export default function Shell({ rol, pie, children }: Props) {
  const ruta = usePathname();
  const router = useRouter();
  const { estado, listo, set, salir, reiniciar, aviso } = useDemo();
  const [abierto, setAbierto] = useState(false);
  const [panel, setPanel] = useState<"notif" | "usuario" | null>(null);
  const barra = useRef<HTMLDivElement>(null);
  const saliendo = useRef(false);
  const sesion = estado.sesion;
  const autorizado = listo && sesion?.rol === rol;

  useEffect(() => {
    if (listo && sesion?.rol !== rol && !saliendo.current) {
      router.replace(sesion ? `/plataforma/${sesion.rol}` : `/plataforma?volver=${encodeURIComponent(ruta)}`);
    }
  }, [listo, sesion, rol, router, ruta]);

  useEffect(() => {
    if (!panel) return;
    const cerrar = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !barra.current?.contains(e.target as Node)) setPanel(null);
    };
    document.addEventListener("mousedown", cerrar);
    document.addEventListener("keydown", cerrar);
    return () => {
      document.removeEventListener("mousedown", cerrar);
      document.removeEventListener("keydown", cerrar);
    };
  }, [panel]);

  if (!autorizado || !sesion) {
    return (
      <div className={s.cargando} role="status">
        <span className={s.logoMarca}>P</span>
        Verificando tu sesión…
      </div>
    );
  }

  const menu = menus[rol];
  const notifs = notificaciones[rol];
  const sinLeer = estado.notifLeidas.includes(rol) ? 0 : notifs.length;
  const activo = (href: string) => (href === `/plataforma/${rol}` ? ruta === href : ruta.startsWith(href));

  const cerrarSesion = () => {
    saliendo.current = true;
    salir();
    router.replace("/plataforma");
  };

  return (
    <div className={`${s.shell} ${s[rol] ?? ""} ${estado.ajustes.textoGrande ? s.textoGrande : ""}`}>
      <section className={s.aviso} aria-label="Aviso de demo">
        Demo de portfolio con datos simulados ·{" "}
        <button
          type="button"
          onClick={() => {
            saliendo.current = true;
            reiniciar();
            router.replace("/plataforma");
          }}
        >
          Reiniciar demo
        </button>
      </section>

      <header className={s.barraMovil}>
        <Link href={`/plataforma/${rol}`} className={s.logo}>
          <span className={s.logoMarca}>P</span>Parliamo
        </Link>
        <button
          type="button"
          className={s.botonMenu}
          aria-expanded={abierto}
          aria-controls="menu-plataforma"
          onClick={() => setAbierto(!abierto)}
        >
          {abierto ? "Cerrar" : "Menú"}
        </button>
      </header>

      <aside id="menu-plataforma" className={`${s.lateral} ${abierto ? s.lateralAbierto : ""}`}>
        <div className={s.lateralTope}>
          <Link href={`/plataforma/${rol}`} className={s.logo}>
            <span className={s.logoMarca}>P</span>Parliamo
          </Link>
          <span className={s.chipRol}>{etiquetas[rol]}</span>
        </div>
        <nav aria-label="Secciones de la plataforma">
          <ul className={s.menu}>
            {menu.map((it) => (
              <li key={it.t}>
                <Link
                  href={it.href}
                  className={`${s.menuItem} ${activo(it.href) ? s.menuActivo : ""}`}
                  aria-current={activo(it.href) ? "page" : undefined}
                  onClick={() => setAbierto(false)}
                >
                  <span>{it.t}</span>
                  {it.n && <span className={s.badge}>{it.n}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {pie && <div className={s.lateralPie}>{pie}</div>}
        <button type="button" className={s.salirLateral} onClick={cerrarSesion}>
          Cerrar sesión
        </button>
      </aside>

      <main className={s.principal}>
        <div className={s.barraSuperior} ref={barra}>
          <div className={s.desplegableCaja}>
            <button
              type="button"
              className={s.iconoBoton}
              aria-label={`Notificaciones${sinLeer ? `, ${sinLeer} sin leer` : ""}`}
              aria-expanded={panel === "notif"}
              onClick={() => setPanel(panel === "notif" ? null : "notif")}
            >
              <span aria-hidden="true">🔔</span>
              {sinLeer > 0 && <span className={s.punto} aria-hidden="true" />}
            </button>
            {panel === "notif" && (
              <div className={s.desplegable}>
                <div className={s.desplegableTitulo}>
                  <strong>Notificaciones</strong>
                  <button
                    type="button"
                    onClick={() => {
                      set((e) => ({ notifLeidas: [...e.notifLeidas, rol] }));
                      aviso("Marcaste todo como leído");
                    }}
                  >
                    Marcar como leídas
                  </button>
                </div>
                <ul>
                  {notifs.map((n) => (
                    <li key={n.t} className={sinLeer ? s.noLeida : ""}>
                      <strong>{n.t}</strong>
                      <span>{n.d}</span>
                      <small>{n.hace}</small>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div className={s.desplegableCaja}>
            <button
              type="button"
              className={s.usuarioBoton}
              aria-expanded={panel === "usuario"}
              onClick={() => setPanel(panel === "usuario" ? null : "usuario")}
            >
              <span className={s.avatar} aria-hidden="true">{sesion.iniciales}</span>
              <span className={s.usuarioNombre}>{sesion.nombre}</span>
            </button>
            {panel === "usuario" && (
              <div className={`${s.desplegable} ${s.desplegableChico}`}>
                <div className={s.usuarioDatos}>
                  <strong>{sesion.nombre}</strong>
                  <span>{sesion.email}</span>
                </div>
                <Link href={`/plataforma/${rol}/perfil`} onClick={() => setPanel(null)}>Mi perfil</Link>
                <Link href="/" onClick={() => setPanel(null)}>Ir al sitio de Parliamo</Link>
                <button type="button" onClick={cerrarSesion}>Cerrar sesión</button>
              </div>
            )}
          </div>
        </div>
        {children}
      </main>
    </div>
  );
}
