import Link from "next/link";
import Shell from "@/components/plataforma/Shell";
import { alumno } from "@/lib/plataforma";
import s from "@/components/plataforma/plataforma.module.scss";

const chipTareas = alumno.tareas.filter((t) => t.estado !== "ok").length;

export default function InicioAlumno() {
  const p = alumno.proximaClase;
  return (
    <Shell rol="alumno" pie={<><span>¿Necesitás ayuda?</span><b style={{ color: "#fff" }}>Centro de ayuda y soporte</b></>}>
      <header className={s.encabezado}>
        <div>
          <span className={s.fecha}>Jueves 10 de diciembre · Buenos Aires (GMT-3)</span>
          <h1 className={s.titulo}>Ciao, {alumno.nombre} 👋</h1>
        </div>
        <span className={s.avatar} aria-hidden="true">{alumno.iniciales}</span>
      </header>

      <section className={s.proxima} aria-labelledby="proxima-titulo">
        <div className={s.proximaTexto}>
          <div className={s.proximaMeta}>
            <span className={s.chipMenta}>{p.cuando}</span>
            <span>{p.falta}</span>
          </div>
          <h2 id="proxima-titulo">{p.titulo}</h2>
          <span>{p.detalle}</span>
          <div className={s.previos}>
            {p.previos.map((x) => <span key={x}>{x}</span>)}
          </div>
        </div>
        <div className={s.proximaAcciones}>
          <a href="https://meet.google.com/" target="_blank" rel="noopener noreferrer" className={s.botonBlanco}>
            Unirme por Google Meet
          </a>
          <div className={s.botonesFila}>
            <button type="button" className={s.botonBorde}>Probar audio</button>
            <button type="button" className={s.botonBorde}>Avisar que falto</button>
          </div>
          <span className={s.planB}>
            ¿No abre? <a href="https://teams.microsoft.com/" target="_blank" rel="noopener noreferrer">Entrar por Microsoft Teams</a>
          </span>
        </div>
      </section>

      <div className={s.grilla3}>
        <section className={s.tarjeta} aria-labelledby="t-clases">
          <div className={s.tarjetaTitulo}>
            <h2 id="t-clases">Próximas clases</h2>
            <a href="#">Ver calendario</a>
          </div>
          <ul className={s.lista}>
            {alumno.clases.map((c) => (
              <li key={c.dia + c.num + c.t} className={s.clase}>
                <span className={s.calendarioDia}>
                  <small>{c.dia}</small>
                  <strong>{c.num}</strong>
                </span>
                <span className={s.claseTexto}>
                  <strong>{c.t}</strong>
                  <span>{c.d}</span>
                </span>
                {c.tipo === "reprogramar" ? (
                  <Link href="/plataforma/alumno/reprogramar" className={`${s.accionClase} ${s["accion-reprogramar"]}`}>
                    {c.accion}
                  </Link>
                ) : (
                  <span className={`${s.accionClase} ${s[`accion-${c.tipo}`]}`}>{c.accion}</span>
                )}
              </li>
            ))}
          </ul>
          <p className={s.notaAmbar}>
            Las clases individuales se pueden reprogramar sin costo hasta 24 h antes. Te quedan <b>2 cambios</b> este mes.
          </p>
        </section>

        <section className={s.tarjeta} aria-labelledby="t-tareas">
          <div className={s.tarjetaTitulo}>
            <h2 id="t-tareas">Tareas</h2>
            <span className={s.chipRojo}>{chipTareas} pendientes</span>
          </div>
          {alumno.tareas.map((t) => (
            <article key={t.t} className={s.tarea}>
              <div>
                <strong>{t.t}</strong>
                <span className={s[`estado-${t.estado}`]}>{t.e}</span>
              </div>
              <p>{t.d}</p>
            </article>
          ))}
          <div className={s.avisoDocente}>
            <strong>Aviso de Giulia · hace 2 h</strong>
            <p>{alumno.aviso}</p>
          </div>
        </section>

        <section className={s.tarjeta} aria-labelledby="t-progreso">
          <div className={s.tarjetaTitulo}>
            <h2 id="t-progreso">Mi progreso · B1</h2>
            <a href="#">Detalle</a>
          </div>
          <div className={s.anillo}>
            <div
              className={s.anilloGrafico}
              style={{ "--p": `${alumno.progreso.total}%` } as React.CSSProperties}
              role="img"
              aria-label={`${alumno.progreso.total}% del nivel completado`}
            >
              <span>{alumno.progreso.total}%</span>
            </div>
            <div className={s.anilloDatos}>
              <strong>{alumno.progreso.unidad}</strong>
              <span>{alumno.progreso.asistencia}</span>
              <span>{alumno.progreso.entregas}</span>
            </div>
          </div>
          {alumno.habilidades.map((h) => (
            <div key={h.t} className={s.barra}>
              <div>
                <span>{h.t}</span>
                <span>{h.p}%</span>
              </div>
              <div className={s.barraFondo}>
                <span style={{ width: `${h.p}%` }} />
              </div>
            </div>
          ))}
          <p className={s.notaVerde}>{alumno.ultimaGrabacion}</p>
        </section>
      </div>
    </Shell>
  );
}
