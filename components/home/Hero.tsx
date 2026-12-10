import s from "./home.module.scss";

export default function Hero() {
  return (
    <div className={s.heroFondo}>
    <section className={s.hero} aria-labelledby="titulo-principal">
      <div className={s.heroTexto}>
        <span className={s.pildora}>Escuela de italiano 100% online · clases en vivo</span>
        <h1 id="titulo-principal" className={s.h1}>Tu aula de italiano, siempre abierta.</h1>
        <p className={s.heroBajada}>
          Cada grupo tiene su aula virtual con link fijo de Google Meet o Microsoft Teams, materiales, tareas,
          grabaciones y progreso. Entrás, tocás “Unirme” y empezás a hablar.
        </p>
        <div className={s.acciones}>
          <a href="#empezar" className={`${s.boton} ${s.botonPrimario}`}>Empezar con una clase gratis</a>
          <a href="#aula" className={`${s.boton} ${s.botonBorde}`}>Conocer el aula virtual</a>
        </div>
        <div className={s.cifras}>
          <div><strong>8</strong><span>alumnos máximo por grupo</span></div>
          <div><strong>A1–C2</strong><span>seis niveles del MCER</span></div>
          <div><strong>24/7</strong><span>acceso a grabaciones y material</span></div>
        </div>
      </div>

      <div className={s.panel} aria-label="Vista de ejemplo del aula virtual">
        <div className={s.panelCabecera}>
          <div>
            <div className={s.chico}>Mi aula · Grupo B1 · Lun y mié</div>
            <div className={s.saludo}>Buongiorno, Laura</div>
          </div>
          <span className={s.avatar} aria-hidden="true">L</span>
        </div>
        <div className={s.proxima}>
          <div className={s.proximaMeta}>
            <span className={s.enVivo}>● Empieza en 12 minutos</span>
            <span>Hoy · 19:00 a 20:30</span>
          </div>
          <div className={s.proximaTitulo}>Unidad 6 · Raccontare un viaggio</div>
          <div className={s.acciones}>
            <a href="#aula" className={`${s.boton} ${s.botonMenta}`}>Unirme con Google Meet</a>
          </div>
        </div>
        <div className={s.dosColumnas}>
          <div className={s.tarjetaBlanca}>
            <div className={s.chico}>Progreso del nivel</div>
            <div className={s.cifraGrande}>64%</div>
            <div className={s.barra} role="progressbar" aria-valuenow={64} aria-valuemin={0} aria-valuemax={100} aria-label="Progreso del nivel">
              <span style={{ width: "64%" }} />
            </div>
          </div>
          <div className={s.tarjetaBlanca}>
            <div className={s.chico}>Tarea pendiente</div>
            <strong>Audio: presentate en 1 minuto</strong>
            <span className={s.alerta}>Vence mañana</span>
          </div>
        </div>
      </div>
    </section>
    </div>
  );
}
