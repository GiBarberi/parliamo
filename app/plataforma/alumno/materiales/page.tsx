"use client";

import { useState } from "react";
import Shell from "@/components/plataforma/Shell";
import { useDemo } from "@/components/plataforma/Demo";
import { Encabezado, Pestanas, Tarjeta, Vacio } from "@/components/plataforma/ui";
import { unidades } from "@/lib/demo";
import s from "@/components/plataforma/plataforma.module.scss";
import u from "@/components/plataforma/ui.module.scss";

const iconos: Record<string, string> = { Ficha: "📄", Audio: "🎧", Video: "🎬", Link: "🔗" };

export default function Materiales() {
  const { estado, set, aviso } = useDemo();
  const [tipo, setTipo] = useState<"todos" | "Ficha" | "Audio" | "Video">("todos");
  const [busca, setBusca] = useState("");
  const visto = (id: string) => estado.vistos.includes(id);
  const total = unidades.flatMap((x) => x.items).length;

  return (
    <Shell rol="alumno">
      <Encabezado fecha={`${estado.vistos.length} de ${total} materiales vistos`} titulo="Materiales" />
      <div className={u.filtros}>
        <Pestanas
          etiqueta="Tipo de material"
          valor={tipo}
          onChange={setTipo}
          opciones={[{ id: "todos", t: "Todos" }, { id: "Ficha", t: "Fichas" }, { id: "Audio", t: "Audios" }, { id: "Video", t: "Videos" }]}
        />
        <label htmlFor="bm" style={{ position: "absolute", left: -9999 }}>Buscar material</label>
        <input id="bm" className={u.buscador} placeholder="Buscar…" value={busca} onChange={(e) => setBusca(e.target.value)} />
      </div>
      {unidades.map((un) => {
        const items = un.items.filter((i) => (tipo === "todos" || i.tipo === tipo) && i.t.toLowerCase().includes(busca.toLowerCase()));
        if (items.length === 0) return null;
        return (
          <Tarjeta key={un.id} titulo={un.t} extra={<span className={un.estado === "En curso" ? s.chipVerde : s.chipGris}>{un.estado}</span>}>
            {items.map((i) => (
              <div key={i.id} className={u.fichaLinea}>
                <span className={u.fichaIcono} aria-hidden="true">{iconos[i.tipo]}</span>
                <span className={u.fichaTexto}>
                  <strong>{i.t}</strong>
                  <span>{i.tipo} · {i.peso}</span>
                </span>
                <button type="button" className={u.botonChico} onClick={() => aviso(`Descargando “${i.t}” (simulado)`)}>Descargar</button>
                <button
                  type="button"
                  aria-pressed={visto(i.id)}
                  className={visto(i.id) ? u.botonChicoVerde : u.botonChico}
                  onClick={() => set((e) => ({ vistos: visto(i.id) ? e.vistos.filter((v) => v !== i.id) : [...e.vistos, i.id] }))}
                >
                  {visto(i.id) ? "✓ Visto" : "Marcar como visto"}
                </button>
              </div>
            ))}
          </Tarjeta>
        );
      })}
      {unidades.every((un) => un.items.every((i) => !((tipo === "todos" || i.tipo === tipo) && i.t.toLowerCase().includes(busca.toLowerCase())))) && (
        <Vacio icono="📚" titulo="Sin resultados" texto="No hay materiales con ese filtro." />
      )}
      <p className={s.notaVerde} style={{ margin: 0 }}>💡 Todos los materiales se pueden descargar para verlos sin conexión.</p>
    </Shell>
  );
}
