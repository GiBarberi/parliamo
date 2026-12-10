"use client";

import { useState } from "react";
import Shell from "@/components/plataforma/Shell";
import { useDemo } from "@/components/plataforma/Demo";
import { descargar, Encabezado, Pestanas, Tabla, Tarjeta, Vacio } from "@/components/plataforma/ui";
import { cobros, cupones, movimientos } from "@/lib/demo";
import s from "@/components/plataforma/plataforma.module.scss";
import u from "@/components/plataforma/ui.module.scss";

export default function Cobros() {
  const { estado, set, aviso } = useDemo();
  const [vista, setVista] = useState<"vencidos" | "movimientos" | "cupones">("vencidos");
  const vencidos = cobros.filter((c) => !estado.cobrosPagados.includes(c.id));

  return (
    <Shell rol="escuela">
      <Encabezado fecha="Cobro recurrente con Mercado Pago y Stripe · facturación electrónica" titulo="Cobros y facturación">
        <button
          type="button"
          className={s.boton}
          onClick={() => {
            descargar("movimientos-diciembre.csv", ["Fecha;Alumno;Concepto;Monto;Medio", ...movimientos.map((m) => `${m.f};${m.n};${m.c};${m.m};${m.medio}`)].join("\n"));
            aviso("Descargaste los movimientos de diciembre");
          }}
        >
          Exportar
        </button>
      </Encabezado>
      <div className={s.kpis}>
        <div className={s.kpi}><span>Cobrado en diciembre</span><strong>$ 18,4 M</strong><small className={s.kpiBien}>92% de lo previsto</small></div>
        <div className={s.kpi}><span>Pagos vencidos</span><strong>{vencidos.length}</strong><small>Recordatorio automático activo</small></div>
        <div className={s.kpi}><span>Becas y descuentos</span><strong>$ 1,1 M</strong><small>3 cupones activos</small></div>
      </div>
      <Pestanas
        etiqueta="Vista de cobros"
        valor={vista}
        onChange={setVista}
        opciones={[{ id: "vencidos", t: "Vencidos", n: vencidos.length }, { id: "movimientos", t: "Últimos pagos" }, { id: "cupones", t: "Cupones y becas" }]}
      />
      <Tarjeta>
        {vista === "vencidos" &&
          (vencidos.length === 0 ? (
            <Vacio icono="✅" titulo="No hay pagos vencidos" texto="Todos al día." />
          ) : (
            <Tabla etiqueta="Pagos vencidos">
              <thead>
                <tr><th scope="col">Alumno</th><th scope="col">Plan</th><th scope="col">Monto</th><th scope="col">Venció</th><th scope="col"><span style={{ position: "absolute", left: -9999 }}>Acciones</span></th></tr>
              </thead>
              <tbody>
                {vencidos.map((c) => (
                  <tr key={c.id}>
                    <td><strong>{c.n}</strong></td>
                    <td>{c.plan}</td>
                    <td>{c.monto}</td>
                    <td><span className={c.dias > 7 ? s.chipRojo : s.chipAmbar}>{c.vence} · hace {c.dias} días</span></td>
                    <td>
                      <div className={u.filtros}>
                        <button
                          type="button"
                          className={u.botonChico}
                          disabled={estado.cobrosRecordados.includes(c.id)}
                          onClick={() => { set((e) => ({ cobrosRecordados: [...e.cobrosRecordados, c.id] })); aviso(`Recordatorio enviado a ${c.n} con el link de pago`); }}
                        >
                          {estado.cobrosRecordados.includes(c.id) ? "Recordado" : "Recordar"}
                        </button>
                        <button type="button" className={u.botonChicoVerde} onClick={() => { set((e) => ({ cobrosPagados: [...e.cobrosPagados, c.id] })); aviso(`Pago de ${c.n} registrado y factura emitida`); }}>
                          Registrar pago
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Tabla>
          ))}
        {vista === "movimientos" && (
          <Tabla etiqueta="Últimos pagos">
            <thead>
              <tr><th scope="col">Fecha</th><th scope="col">Alumno</th><th scope="col">Concepto</th><th scope="col">Monto</th><th scope="col">Medio</th></tr>
            </thead>
            <tbody>
              {movimientos.map((m) => (
                <tr key={m.f + m.n}>
                  <td>{m.f}</td>
                  <td><strong>{m.n}</strong></td>
                  <td>{m.c}</td>
                  <td>{m.m}</td>
                  <td>{m.medio}</td>
                </tr>
              ))}
            </tbody>
          </Tabla>
        )}
        {vista === "cupones" && (
          <ul className={u.listaSimple}>
            {cupones.map((c) => (
              <li key={c.c}>
                <span><b>{c.c}</b> · {c.d}</span>
                <span className={s.chipGris}>{c.usos}</span>
              </li>
            ))}
          </ul>
        )}
      </Tarjeta>
    </Shell>
  );
}
