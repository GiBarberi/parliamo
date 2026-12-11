import Image from "next/image";
import s from "./home.module.scss";
import {
  funciones, menuAula, semana, tareas, habilidades, pasos, niveles, especiales,
  modalidades, docentes, planes, faq,
} from "@/lib/contenido";

export function Integraciones() {
  return (
    <section className={s.integraciones} aria-label="Integraciones">
      <div className={s.integracionesInterior}>
        <span className={s.chico}>Tu aula se conecta con</span>
        <span>Google Meet</span>
        <span>Microsoft Teams</span>
        <span>Google Calendar</span>
        <span>Outlook</span>
      </div>
    </section>
  );
}

export function Funciones() {
  return (
    <section className={s.seccion} aria-labelledby="titulo-funciones">
      <div className={s.encabezadoSeccion}>
        <span className={s.etiqueta}>Todo en un solo lugar</span>
        <h2 id="titulo-funciones" className={s.h2}>Una escuela completa, no solo una videollamada.</h2>
        <p className={s.bajada}>
          Las clases son el centro, pero aprender un idioma pasa también entre clase y clase. Por eso el aula reúne
          todo lo que usás durante la semana.
        </p>
      </div>
      <div className={s.grillaFunciones}>
        {funciones.map((f) => (
          <article key={f.n} className={s.funcion}>
            <span className={s.numero} aria-hidden="true">{f.n}</span>
            <h3>{f.t}</h3>
            <p>{f.d}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function FotoClase() {
  return (
    <section className={s.fotoClase} aria-labelledby="titulo-foto-clase">
      <Image
        src="/img/clase-en-casa.webp"
        alt="Alumna con auriculares hablando con su grupo por videollamada desde su casa"
        fill
        sizes="100vw"
        className={s.fotoClaseImagen}
      />
      <div className={s.fotoClaseContenido}>
        <div className={s.fotoClaseTarjeta}>
          <span className={s.etiqueta}>Así se vive una clase</span>
          <h2 id="titulo-foto-clase" className={s.fotoClaseTitulo}>Italiano de verdad, <br />desde tu casa.</h2>
          <p>Auriculares, tu grupo y una docente nativa. Noventa minutos hablando, escuchando y riéndose en italiano.</p>
        </div>
      </div>
    </section>
  );
}

export function AulaVirtual() {
  return (
    <section id="aula" className={s.bandaOscura} aria-labelledby="titulo-aula">
      <div className={s.seccion}>
        <div className={s.encabezadoFila}>
          <div className={s.encabezadoSeccion}>
            <span className={s.etiqueta}>El aula virtual</span>
            <h2 id="titulo-aula" className={s.h2}>Cada grupo tiene su aula, con su link fijo.</h2>
            <p className={s.bajada}>
              Sin buscar enlaces en el correo: la clase, el material de la semana, las tareas y tu progreso, en una
              sola pantalla.
            </p>
          </div>
          <a href="/plataforma" className={`${s.boton} ${s.botonMenta}`}>Ver una demo del aula</a>
        </div>

        <div className={s.dashboard}>
          <nav aria-label="Menú del aula (ejemplo)" className={s.menuAula}>
            <span className={s.menuTitulo}>Grupo B1 · Firenze</span>
            {menuAula.map((m, i) => (
              <a key={m} href="#aula" className={i === 0 ? s.activo : undefined} aria-current={i === 0 ? "page" : undefined}>{m}</a>
            ))}
          </nav>
          <div className={s.dashboardContenido}>
            <div className={s.claseHoy}>
              <div>
                <div className={s.verde}>● Hoy · 19:00 · empieza en 12 min</div>
                <div className={s.saludo}>Unidad 6 · Raccontare un viaggio</div>
                <div className={s.chico}>Docente: Giulia Rossi · 6 de 8 inscriptos conectados</div>
              </div>
              <div className={s.acciones}>
                <a href="#aula" className={`${s.boton} ${s.botonAzul}`}>Unirme con Google Meet</a>
                <a href="#aula" className={`${s.boton} ${s.botonBorde}`}>Agregar al calendario</a>
              </div>
            </div>
            <div className={s.tarjetaBlanca}>
              <div className={s.tituloTarjeta}>Esta semana</div>
              {semana.map((d) => (
                <div key={d.d} className={s.fila} style={{ justifyContent: "flex-start" }}>
                  <span className={s.dia}>{d.d}</span><span>{d.t}</span>
                </div>
              ))}
            </div>
            <div className={s.tarjetaBlanca}>
              <div className={s.tituloTarjeta}>Tareas</div>
              {tareas.map((t) => (
                <div key={t.t} className={s.fila}>
                  <span>{t.t}</span><span className={`${s.estado} ${s[t.estado]}`}>{t.e}</span>
                </div>
              ))}
            </div>
            <div className={s.tarjetaBlanca}>
              <div className={s.tituloTarjeta}>Progreso B1</div>
              {habilidades.map((h) => (
                <div key={h.t}>
                  <div className={s.fila}><span>{h.t}</span><strong>{h.v}%</strong></div>
                  <div className={s.barra} role="progressbar" aria-valuenow={h.v} aria-valuemin={0} aria-valuemax={100} aria-label={h.t}>
                    <span style={{ width: `${h.v}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className={s.tarjetaBlanca}>
              <div className={s.tituloTarjeta}>Última grabación</div>
              <div className={s.video}>Clase 11 · 1 h 28 min</div>
              <div className={s.chico}>Disponible hasta el cierre del nivel</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Pasos() {
  return (
    <section id="empezar" className={s.seccion} aria-labelledby="titulo-pasos">
      <h2 id="titulo-pasos" className={s.h2}>Empezar es simple</h2>
      <ol className={s.pasos}>
        {pasos.map((p) => (
          <li key={p.n}>
            <span className={s.pasoNumero} aria-hidden="true">{p.n}</span>
            <span className={s.pasoTitulo}>{p.t}</span>
            <span className={s.pasoTexto}>{p.d}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Cursos() {
  return (
    <section id="cursos" className={s.banda} aria-labelledby="titulo-cursos">
      <div className={s.seccion}>
        <div className={s.encabezadoFila}>
          <div className={s.encabezadoSeccion}>
            <span className={s.etiqueta}>Cursos</span>
            <h2 id="titulo-cursos" className={s.h2}>Del primer “ciao” al nivel C2</h2>
          </div>
          <a href="#empezar" className={`${s.boton} ${s.botonBorde}`}>No sé mi nivel</a>
        </div>
        <div className={s.grilla3}>
          {niveles.map((n) => (
            <article key={n.t} className={s.tarjeta}>
              <span className={s.pildora}>{n.badge}</span>
              <h3>{n.t}</h3>
              <p>{n.d}</p>
              <div className={s.meta}>{n.meta}</div>
            </article>
          ))}
        </div>
        <div className={s.chips}>
          <strong>También:</strong>
          {especiales.map((e) => <span key={e}>{e}</span>)}
        </div>
      </div>
    </section>
  );
}

export function Modalidades() {
  return (
    <section className={s.seccion} aria-labelledby="titulo-modalidades">
      <h2 id="titulo-modalidades" className={s.h2}>Elegí cómo estudiar</h2>
      <div className={s.grilla3}>
        {modalidades.map((m) => (
          <article key={m.t} className={s.tarjeta}>
            <h3>{m.t}</h3>
            <p>{m.d}</p>
            <span className={s.destacadoTexto}>{m.x}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Docentes() {
  return (
    <section id="docentes" className={s.banda} aria-labelledby="titulo-docentes">
      <div className={s.seccion}>
        <div className={s.encabezadoSeccion}>
          <span className={s.etiqueta}>Docentes</span>
          <h2 id="titulo-docentes" className={s.h2}>Profes que enseñan hablando</h2>
        </div>
        <div className={s.grilla3}>
          {docentes.map((d) => (
            <article key={d.nombre} className={s.docente}>
              <Image
                src={d.foto}
                alt={`Retrato de ${d.nombre}`}
                width={864}
                height={1152}
                sizes="(min-width: 1024px) 400px, 100vw"
                className={s.foto}
                style={{ objectPosition: d.encuadre }}
              />
              <div className={s.docenteTexto}>
                <h3>{d.nombre}</h3>
                <span className={s.destacadoTexto}>{d.niveles}</span>
                <p className={s.pasoTexto}>{d.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Precios() {
  return (
    <section id="precios" className={s.seccion} aria-labelledby="titulo-precios">
      <div className={s.encabezadoSeccion}>
        <span className={s.etiqueta}>Precios</span>
        <h2 id="titulo-precios" className={s.h2}>Planes mensuales, sin matrícula</h2>
      </div>
      <div className={s.grilla3}>
        {planes.map((p) => (
          <article key={p.nombre} className={`${s.plan} ${p.destacado ? s.planDestacado : ""}`}>
            <div className={s.planCabecera}>
              <h3>{p.nombre}</h3>
              {p.destacado && <span className={s.sello}>Más elegido</span>}
            </div>
            <div className={s.precio}>{p.precio} <span className={s.unidad}>{p.unidad}</span></div>
            <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
            <a href="#empezar" className={`${s.boton} ${p.destacado ? s.botonMenta : s.botonBorde}`}>{p.cta}</a>
          </article>
        ))}
      </div>
    </section>
  );
}

export function PreguntasFrecuentes() {
  return (
    <section id="ayuda" className={s.banda} aria-labelledby="titulo-faq">
      <div className={s.faq}>
        <h2 id="titulo-faq" className={s.h2}>Preguntas frecuentes</h2>
        {faq.map((q) => (
          <details key={q.q}>
            <summary>{q.q}</summary>
            <p>{q.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.footerInterior}>
        <div className={s.footerGrilla}>
          <div>
            <strong className={s.footerMarca}>Parliamo</strong>
            <span>Scuola di italiano online, con clases en vivo y aula virtual para cada grupo.</span>
          </div>
          <div>
            <strong>Escuela</strong>
            <a href="#cursos">Cursos</a>
            <a href="#docentes">Docentes</a>
            <a href="#precios">Precios</a>
          </div>
          <div>
            <strong>Alumnos</strong>
            <a href="/plataforma">Ingresar a mi aula</a>
            <a href="#empezar">Prueba de nivel</a>
            <a href="#ayuda">Ayuda</a>
          </div>
          <div>
            <strong>Contacto</strong>
            <span>[EMAIL DE CONTACTO]</span>
            <span>[WHATSAPP]</span>
          </div>
        </div>
        <div className={s.footerLegal}>
          <span>© 2026 Parliamo</span>
          <span>Diseño y desarrollo: Graciela Barberi · <a href="/caso-de-estudio">Caso de estudio</a></span>
        </div>
      </div>
    </footer>
  );
}
