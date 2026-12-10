import Link from "next/link";
import Shell from "@/components/plataforma/Shell";
import { escuela } from "@/lib/plataforma";
import s from "@/components/plataforma/plataforma.module.scss";

const maxIngreso = Math.max(...escuela.ingresos.map((m) => m.v));

export default function PanelEscuela() {
  return (
    <Shell rol="escuela">
      <header className={s.encabezado}>
        <div>
          <span className={s.fecha}>Diciembre 2026 · actualizado hace 5 min</span>
          <h1 className={s.titulo}>Panel general</h1>
        </div>
        <div className={s.acciones}>
          <Link href="/plataforma/escuela/reportes" className={s.boton}>Ver reportes</Link>
          <Link href="/plataforma/escuela/grupos" className={`${s.boton} ${s.botonAzul}`}>+ Nuevo grupo</Link>
        </div>
      </header>

      <div className={s.kpis}>
        {escuela.kpis.map((k) => (
          <div key={k.t} className={s.kpi}>
            <span>{k.t}</span>
            <strong>{k.v}</strong>
            <small className={k.bien ? s.kpiBien : undefined}>{k.d}</small>
          </div>
        ))}
      </div>

      <div className={s.grillaEscuela}>
        <section className={s.tarjeta} aria-labelledby="t-grupos">
          <div className={s.tarjetaTitulo}>
            <h2 id="t-grupos">Grupos activos</h2>
            <Link href="/plataforma/escuela/grupos">Ver todos</Link>
          </div>
          <div className={s.tablaScroll} tabIndex={0} role="region" aria-label="Tabla de grupos activos">
            <table className={s.tabla}>
              <thead>
                <tr>
                  <th scope="col">Grupo</th>
                  <th scope="col">Docente</th>
                  <th scope="col">Plataforma</th>
                  <th scope="col">Ocupación</th>
                  <th scope="col">Lista de espera</th>
                </tr>
              </thead>
              <tbody>
                {escuela.grupos.map((g) => (
                  <tr key={g.n}>
                    <td>
                      <strong>{g.n}</strong>
                      <small>{g.h}</small>
                    </td>
                    <td>{g.d}</td>
                    <td>
                      <span className={g.p === "Meet" ? s.chipAzul : s.chipVioleta}>{g.p}</span>
                    </td>
                    <td>
                      <div className={`${s.ocupacion} ${g.o >= 100 ? s.barraLlena : ""}`}>
                        <div className={s.barraFondo}>
                          <span style={{ width: `${g.o}%` }} />
                        </div>
                        <b>{g.cupo}</b>
                      </div>
                    </td>
                    <td>{g.e}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className={s.columna}>
          <section className={s.tarjeta} aria-labelledby="t-atencion">
            <div className={s.tarjetaTitulo}>
              <h2 id="t-atencion">Requiere tu atención</h2>
            </div>
            {escuela.pendientes.map((p) => (
              <div key={p.t} className={s.pendiente}>
                <span aria-hidden="true">{p.i}</span>
                <div>
                  <strong>{p.t}</strong>
                  <small>{p.d}</small>
                </div>
                <Link href={p.href}>{p.a}</Link>
              </div>
            ))}
          </section>

          <section className={s.ingresos} aria-labelledby="t-ingresos">
            <h2 id="t-ingresos">Ingresos · últimos 6 meses (millones de $)</h2>
            <ul className={s.barras}>
              {escuela.ingresos.map((m) => (
                <li key={m.m}>
                  <span>{m.v.toLocaleString("es-AR", { minimumFractionDigits: 1 })}</span>
                  <i style={{ height: `${(m.v / maxIngreso) * 90}px` }} aria-hidden="true" />
                  <b>{m.m}</b>
                </li>
              ))}
            </ul>
            <div className={s.conexiones}>
              <span>Google Workspace conectado</span>
              <span>Microsoft 365 conectado</span>
            </div>
          </section>
        </div>
      </div>
    </Shell>
  );
}
