"use client";

// Piezas de interfaz compartidas por todas las pantallas de la plataforma.

import { useEffect, useId, useRef } from "react";
import s from "./plataforma.module.scss";
import u from "./ui.module.scss";

export function Encabezado({ fecha, titulo, children }: { fecha?: string; titulo: string; children?: React.ReactNode }) {
  return (
    <header className={s.encabezado}>
      <div>
        {fecha && <span className={s.fecha}>{fecha}</span>}
        <h1 className={s.titulo}>{titulo}</h1>
      </div>
      {children && <div className={s.acciones}>{children}</div>}
    </header>
  );
}

export function Tarjeta({
  titulo,
  extra,
  children,
  className = "",
}: {
  titulo?: string;
  extra?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  const id = useId();
  return (
    <section className={`${s.tarjeta} ${className}`} aria-labelledby={titulo ? id : undefined}>
      {titulo && (
        <div className={s.tarjetaTitulo}>
          <h2 id={id}>{titulo}</h2>
          {extra}
        </div>
      )}
      {children}
    </section>
  );
}

export function Pestanas<T extends string>({
  opciones,
  valor,
  onChange,
  etiqueta,
}: {
  opciones: { id: T; t: string; n?: number }[];
  valor: T;
  onChange: (v: T) => void;
  etiqueta: string;
}) {
  return (
    <div className={u.pestanas} role="group" aria-label={etiqueta}>
      {opciones.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={valor === o.id}
          className={valor === o.id ? u.pestanaActiva : ""}
          onClick={() => onChange(o.id)}
        >
          {o.t}
          {o.n !== undefined && <span>{o.n}</span>}
        </button>
      ))}
    </div>
  );
}

export function Modal({
  titulo,
  abierto,
  onCerrar,
  children,
  pie,
}: {
  titulo: string;
  abierto: boolean;
  onCerrar: () => void;
  children: React.ReactNode;
  pie?: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (abierto && !d.open) d.showModal();
    if (!abierto && d.open) d.close();
  }, [abierto]);
  return (
    <dialog ref={ref} className={u.modal} onClose={onCerrar} aria-labelledby={`${titulo}-t`}>
      <div className={u.modalCabecera}>
        <h2 id={`${titulo}-t`}>{titulo}</h2>
        <button type="button" onClick={onCerrar} aria-label="Cerrar">
          ✕
        </button>
      </div>
      <div className={u.modalCuerpo}>{children}</div>
      {pie && <div className={u.modalPie}>{pie}</div>}
    </dialog>
  );
}

export function Campo({
  etiqueta,
  children,
  ayuda,
}: {
  etiqueta: string;
  children: (id: string) => React.ReactNode;
  ayuda?: string;
}) {
  const id = useId();
  return (
    <div className={u.campo}>
      <label htmlFor={id}>{etiqueta}</label>
      {children(id)}
      {ayuda && <small>{ayuda}</small>}
    </div>
  );
}

export function Interruptor({
  etiqueta,
  detalle,
  valor,
  onChange,
}: {
  etiqueta: string;
  detalle?: string;
  valor: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className={u.interruptor}>
      <span>
        <strong>{etiqueta}</strong>
        {detalle && <small>{detalle}</small>}
      </span>
      <input type="checkbox" role="switch" checked={valor} onChange={(e) => onChange(e.target.checked)} />
      <i aria-hidden="true" />
    </label>
  );
}

export function Vacio({ icono, titulo, texto }: { icono: string; titulo: string; texto: string }) {
  return (
    <div className={u.vacio}>
      <span aria-hidden="true">{icono}</span>
      <strong>{titulo}</strong>
      <p>{texto}</p>
    </div>
  );
}

export function Tabla({ etiqueta, children }: { etiqueta: string; children: React.ReactNode }) {
  return (
    <div className={s.tablaScroll} tabIndex={0} role="region" aria-label={etiqueta}>
      <table className={s.tabla}>{children}</table>
    </div>
  );
}

export function Barras({ datos, sufijo = "", max }: { datos: { t: string; v: number }[]; sufijo?: string; max?: number }) {
  const tope = max ?? Math.max(...datos.map((d) => d.v));
  return (
    <ul className={u.barrasH}>
      {datos.map((d) => (
        <li key={d.t}>
          <span>{d.t}</span>
          <div className={s.barraFondo}>
            <span style={{ width: `${(d.v / tope) * 100}%` }} />
          </div>
          <b>
            {d.v.toLocaleString("es-AR")}
            {sufijo}
          </b>
        </li>
      ))}
    </ul>
  );
}

export function descargar(nombre: string, contenido: string, tipo = "text/csv;charset=utf-8") {
  const blob = new Blob(["﻿" + contenido], { type: tipo });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = nombre;
  a.click();
  URL.revokeObjectURL(url);
}
