"use client";

import { useState } from "react";
import Shell from "@/components/plataforma/Shell";
import { useDemo } from "@/components/plataforma/Demo";
import { Encabezado, Modal, Tabla, Tarjeta } from "@/components/plataforma/ui";
import { pagosAlumno } from "@/lib/demo";
import s from "@/components/plataforma/plataforma.module.scss";
import u from "@/components/plataforma/ui.module.scss";

export default function Pagos() {
  const { estado, set, aviso } = useDemo();
  const [modal, setModal] = useState<"cambiar" | "pausar" | "cancelar" | null>(null);
  const pausado = estado.plan === "pausado";

  return (
    <Shell rol="alumno">
      <Encabezado fecha="Los pagos se procesan con Mercado Pago o Stripe" titulo="Pagos" />
      <div className={u.grilla2}>
        <Tarjeta titulo="Tu plan" extra={<span className={pausado ? s.chipAmbar : s.chipVerde}>{pausado ? "Pausado" : "Activo"}</span>}>
          <strong style={{ fontSize: 26 }}>Grupal + tutorías</strong>
          <span className={u.texto}>$120.000 por mes · 2 clases grupales por semana + 2 tutorías individuales</span>
          <ul className={u.listaSimple}>
            <li><span>Próximo cobro</span><b>{pausado ? "Se retoma el 4 de enero" : "5 de enero · $120.000"}</b></li>
            <li><span>Medio de pago</span><b>Visa terminada en 4417</b></li>
            <li><span>Factura a nombre de</span><b>Sofía Ríos · Consumidor final</b></li>
          </ul>
          <div className={u.filtros}>
            <button type="button" className={u.botonChico} onClick={() => setModal("cambiar")}>Cambiar de plan</button>
            <button type="button" className={u.botonChico} onClick={() => (pausado ? (set(() => ({ plan: "activo" })), aviso("Reactivaste tu plan")) : setModal("pausar"))}>
              {pausado ? "Reactivar plan" : "Pausar por vacaciones"}
            </button>
            <button type="button" className={u.botonChico} onClick={() => aviso("Simulación: se abre Mercado Pago para cambiar la tarjeta")}>Cambiar tarjeta</button>
            <button type="button" className={u.botonChico} style={{ color: "#B91C1C" }} onClick={() => setModal("cancelar")}>Dar de baja</button>
          </div>
        </Tarjeta>
        <Tarjeta titulo="Créditos y beneficios">
          <ul className={u.listaSimple}>
            <li><span>Clases a favor</span><b>{estado.ajustes.credito ? "1 clase individual" : "Ninguna"}</b></li>
            <li><span>Cambios de horario disponibles</span><b>2 este mes</b></li>
            <li><span>Código para recomendar</span><b>SOFIA-AMICI · 50% para tu amigo</b></li>
          </ul>
        </Tarjeta>
      </div>
      <Tarjeta titulo="Historial y facturas">
        <Tabla etiqueta="Historial de pagos">
          <thead>
            <tr><th scope="col">Período</th><th scope="col">Monto</th><th scope="col">Estado</th><th scope="col">Medio</th><th scope="col">Factura</th></tr>
          </thead>
          <tbody>
            {pagosAlumno.map((p) => (
              <tr key={p.id}>
                <td><strong>{p.mes}</strong><small>{p.fecha}</small></td>
                <td>{p.monto}</td>
                <td><span className={s.chipVerde}>{p.estado}</span></td>
                <td>{p.medio}</td>
                <td><button type="button" className={u.botonChico} onClick={() => aviso(`Descargando factura de ${p.mes} (simulado)`)}>PDF</button></td>
              </tr>
            ))}
          </tbody>
        </Tabla>
      </Tarjeta>

      <Modal titulo="Cambiar de plan" abierto={modal === "cambiar"} onCerrar={() => setModal(null)}>
        {[
          ["Grupal", "$85.000 / mes", "2 clases grupales por semana"],
          ["Grupal + tutorías", "$120.000 / mes", "Tu plan actual"],
          ["Individual", "$150.000 / clase", "Horario a tu medida"],
        ].map(([n, p, d]) => (
          <button
            key={n}
            type="button"
            className={u.fichaLinea}
            style={{ font: "inherit", textAlign: "left", cursor: "pointer" }}
            onClick={() => {
              setModal(null);
              aviso(n === "Grupal + tutorías" ? "Ya tenés este plan" : `Pediste pasar al plan ${n} desde enero`);
            }}
          >
            <span className={u.fichaTexto}><strong>{n}</strong><span>{d}</span></span>
            <b>{p}</b>
          </button>
        ))}
        <p className={u.texto}>El cambio se aplica desde el próximo mes, sin costo.</p>
      </Modal>

      <Modal
        titulo="Pausar tu plan"
        abierto={modal === "pausar"}
        onCerrar={() => setModal(null)}
        pie={
          <>
            <button type="button" className={u.botonChico} onClick={() => setModal(null)}>Cancelar</button>
            <button type="button" className={u.botonChicoAzul} onClick={() => { set(() => ({ plan: "pausado" })); setModal(null); aviso("Plan pausado. Tu lugar en el grupo queda guardado."); }}>
              Pausar hasta el 4 de enero
            </button>
          </>
        }
      >
        <p className={u.texto}>Podés pausar hasta 30 días por año sin perder tu lugar en el grupo. No se te cobra mientras dure la pausa y las grabaciones siguen disponibles.</p>
      </Modal>

      <Modal
        titulo="¿Seguro que querés darte de baja?"
        abierto={modal === "cancelar"}
        onCerrar={() => setModal(null)}
        pie={
          <>
            <button type="button" className={u.botonChicoAzul} onClick={() => setModal(null)}>Me quedo</button>
            <button type="button" className={u.botonChico} style={{ color: "#B91C1C" }} onClick={() => { setModal(null); aviso("Recibimos tu pedido de baja. Te escribimos para confirmarla."); }}>
              Pedir la baja
            </button>
          </>
        }
      >
        <p className={u.texto}>La baja se hace efectiva al terminar el mes pagado. ¿Sabías que podés pausar el plan en lugar de darte de baja?</p>
        <div className={u.campo}>
          <label htmlFor="motivo">Contanos por qué (opcional)</label>
          <select id="motivo" defaultValue="">
            <option value="">Elegí un motivo</option>
            <option>Me cambiaron los horarios</option>
            <option>El precio</option>
            <option>Viaje o mudanza</option>
            <option>No me sentí cómoda en el grupo</option>
            <option>Otro</option>
          </select>
        </div>
      </Modal>
    </Shell>
  );
}
