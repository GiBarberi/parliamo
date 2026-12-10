"use client";

import { useState } from "react";
import s from "./home.module.scss";

const enlaces = [
  { href: "#aula", t: "Aula virtual" },
  { href: "#cursos", t: "Cursos" },
  { href: "#docentes", t: "Docentes" },
  { href: "#precios", t: "Precios" },
  { href: "#ayuda", t: "Ayuda" },
];

export default function Header() {
  const [abierto, setAbierto] = useState(false);
  const cerrar = () => setAbierto(false);

  return (
    <header className={s.header}>
      <div className={s.headerInterior}>
        <a href="/" className={s.marca} aria-label="Parliamo, inicio">
          <span className={s.marcaIcono} aria-hidden="true">P</span>
          Parliamo
        </a>

        <button
          type="button"
          className={s.hamburguesa}
          aria-expanded={abierto}
          aria-controls="menu-principal"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setAbierto(!abierto)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>

        <div id="menu-principal" className={`${s.menu} ${abierto ? s.menuAbierto : ""}`}>
          <nav aria-label="Principal" className={s.nav}>
            {enlaces.map((e) => (
              <a key={e.href} href={e.href} onClick={cerrar}>{e.t}</a>
            ))}
          </nav>
          <div className={s.navAcciones}>
            <a href="/plataforma" className={s.linkAula} onClick={cerrar}>Ingresar a mi aula</a>
            <a href="#empezar" className={`${s.boton} ${s.botonAzul}`} onClick={cerrar}>Prueba de nivel gratis</a>
          </div>
        </div>
      </div>
    </header>
  );
}
