"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { menus, type Rol } from "@/lib/plataforma";
import s from "./plataforma.module.scss";

const etiquetas: Record<Rol, string> = { alumno: "Alumno", docente: "Docente", escuela: "Escuela" };

type Props = {
  rol: Rol;
  pie?: React.ReactNode;
  children: React.ReactNode;
};

export default function Shell({ rol, pie, children }: Props) {
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);
  const menu = menus[rol];

  return (
    <div className={`${s.shell} ${s[rol] ?? ""}`}>
      <section className={s.aviso} aria-label="Aviso de demo">
        Demo de portfolio con datos de ejemplo · <Link href="/plataforma">Cambiar de rol</Link>
      </section>

      <header className={s.barraMovil}>
        <Link href="/" className={s.logo}>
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
          <Link href="/" className={s.logo}>
            <span className={s.logoMarca}>P</span>Parliamo
          </Link>
          <span className={s.chipRol}>{etiquetas[rol]}</span>
        </div>
        <nav aria-label="Secciones de la plataforma">
          <ul className={s.menu}>
            {menu.map((it) => {
              const activo = it.href === ruta;
              return (
                <li key={it.t}>
                  <Link
                    href={it.href}
                    className={`${s.menuItem} ${activo ? s.menuActivo : ""}`}
                    aria-current={activo ? "page" : undefined}
                    onClick={() => setAbierto(false)}
                  >
                    <span>{it.t}</span>
                    {it.n && <span className={s.badge}>{it.n}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        {pie && <div className={s.lateralPie}>{pie}</div>}
      </aside>

      <main className={s.principal}>{children}</main>
    </div>
  );
}
