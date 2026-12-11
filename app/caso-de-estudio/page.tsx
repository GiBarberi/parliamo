import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import s from "./caso.module.scss";

export const metadata: Metadata = {
  title: "Caso de estudio · Parliamo, escuela de italiano online",
  description:
    "Cómo diseñé y construí Parliamo: sitio y plataforma para una escuela de italiano online con aulas por Google Meet y Microsoft Teams, para alumnos, docentes y administración.",
  openGraph: {
    title: "Caso de estudio · Parliamo",
    description: "Sitio y plataforma completa para una escuela de italiano online: alumnos, docentes y administración en un solo lugar.",
    type: "article",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Parliamo · caso de estudio" }],
  },
};

const pasos = [
  { t: "Mapa de la plataforma", d: "Qué ve y qué hace cada rol, con lo indispensable para una primera versión y 16 detalles que suelen olvidarse." },
  { t: "Direcciones visuales", d: "Tres caminos de diseño. Elegí “Campus digital”: blanco, azul tinta y un acento menta." },
  { t: "Sitio público", d: "Home completa, con docentes, precios, preguntas frecuentes y una foto de clase real." },
  { t: "Pantallas en el canvas", d: "Inicio del alumno, del docente y de la escuela, más el flujo de reprogramar en el celular." },
  { t: "Plataforma funcionando", d: "38 pantallas navegables, con ingreso por rol y datos que se conectan entre roles." },
];

const decisiones = [
  {
    t: "Un aula fija por grupo",
    d: "Cada grupo tiene un link de reunión que no cambia en todo el curso. El alumno nunca busca el link: entra con un botón desde su inicio.",
  },
  {
    t: "Plan B a un clic",
    d: "Si el link de Meet no abre, el mismo inicio ofrece entrar por Teams. Una clase no se pierde por un problema técnico.",
  },
  {
    t: "Reglas visibles antes de confirmar",
    d: "Al reprogramar, el alumno ve si el cambio tiene costo y cuántos le quedan en el mes. Así se evitan reclamos después.",
  },
  {
    t: "Lo que hace uno, lo ve el otro",
    d: "Una tarea entregada aparece en la bandeja del docente; la corrección vuelve al alumno con su nota. Los tres roles comparten la misma información.",
  },
  {
    t: "La escuela, en tres minutos",
    d: "El panel general responde cómo está la escuela hoy y junta lo que necesita una decisión: pagos, inscripciones, feriados y reemplazos.",
  },
  {
    t: "Pensada para el celular",
    d: "Todo funciona desde el teléfono, incluso grabar y entregar un audio. El menú lateral pasa a un botón y las tablas se deslizan.",
  },
];

const tecnologia = [
  { t: "Next.js 16 y React 19", d: "App Router, páginas estáticas y componentes de cliente donde hay interacción." },
  { t: "TypeScript", d: "Datos y componentes tipados en todo el proyecto." },
  { t: "Sass con CSS Modules", d: "Tokens de diseño, mixins y estilos aislados por componente." },
  { t: "Vercel", d: "Publicación automática con cada cambio en GitHub." },
  { t: "Accesibilidad", d: "HTML semántico, foco visible, diálogos nativos y revisión con axe-core." },
  { t: "Integraciones previstas", d: "Google Calendar API y Microsoft Graph para crear las reuniones de cada grupo." },
];

export default function CasoDeEstudio() {
  return (
    <div className={s.pagina}>
      <header className={s.barra}>
        <div className={s.contenedor}>
          <Link href="/" className={s.marca}>
            <span aria-hidden="true">P</span>Parliamo
          </Link>
          <Link href="/plataforma">Ver la plataforma →</Link>
        </div>
      </header>

      <main>
        <section className={s.portada} aria-labelledby="titulo-caso">
          <div className={s.contenedor}>
            <span className={s.etiqueta}>Caso de estudio · 2026</span>
            <h1 id="titulo-caso">Una escuela de italiano completa, no solo una videollamada.</h1>
            <p>
              Parliamo es el sitio y la plataforma de una escuela de italiano online. Cada grupo tiene su aula con Google Meet o Microsoft Teams, y
              alumnos, docentes y administración trabajan en un mismo lugar.
            </p>
            <div className={s.botones}>
              <Link href="/plataforma" className={s.boton}>Probar la plataforma</Link>
              <Link href="/" className={s.botonBorde}>Ver el sitio</Link>
              <a href="https://github.com/GiBarberi/parliamo" className={s.botonBorde} target="_blank" rel="noopener noreferrer">Código en GitHub</a>
            </div>
            <dl className={s.ficha}>
              <div><dt>Proyecto</dt><dd>Propio, para portfolio</dd></div>
              <div><dt>Rol</dt><dd>Producto, diseño UX/UI y desarrollo</dd></div>
              <div><dt>Alcance</dt><dd>Sitio público + plataforma para 3 roles</dd></div>
              <div><dt>Tecnología</dt><dd>Next.js, TypeScript, Sass, Vercel</dd></div>
            </dl>
            <div className={s.capturaPortada}>
              <Image src="/caso/alumno.webp" alt="Inicio del alumno en la plataforma Parliamo, con la próxima clase y el botón para unirse por Google Meet" width={1440} height={900} priority sizes="(min-width: 1296px) 1248px, 100vw" />
            </div>
          </div>
        </section>

        <section className={s.seccion} aria-labelledby="t-desafio">
          <div className={`${s.contenedor} ${s.dosColumnas}`}>
            <div>
              <span className={s.numero}>01</span>
              <h2 id="t-desafio" className={s.titulo}>El desafío</h2>
            </div>
            <div className={s.texto}>
              <p>
                Muchas escuelas de idiomas online funcionan con un link de videollamada, un grupo de WhatsApp y una planilla. El alumno no
                encuentra el link a horario, el docente corrige por mail y la administración persigue pagos a mano.
              </p>
              <p>
                El objetivo de Parliamo fue resolverlo de punta a punta: <strong>una plataforma donde cada persona entra con su usuario y encuentra
                todo lo suyo</strong>, con las aulas conectadas a las herramientas que la gente ya usa, Google Meet y Microsoft Teams.
              </p>
              <ul className={s.lista}>
                <li><strong>Alumno:</strong> entrar a clase con un clic, estudiar, entregar tareas y ver su progreso.</li>
                <li><strong>Docente:</strong> dar clase, tomar asistencia, corregir y acompañar sin planillas.</li>
                <li><strong>Escuela:</strong> armar grupos, inscribir, cobrar, comunicar y medir el negocio.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className={s.seccionSuave} aria-labelledby="t-proceso">
          <div className={s.contenedor}>
            <span className={s.numero}>02</span>
            <h2 id="t-proceso" className={s.titulo}>El proceso</h2>
            <p className={s.texto} style={{ maxWidth: 720 }}>
              Antes de diseñar una sola pantalla armé el mapa completo de la plataforma. Así nada importante quedó afuera y cada pantalla tuvo un
              motivo.
            </p>
            <ol className={s.pasos}>
              {pasos.map((p) => (
                <li key={p.t}>
                  <strong>{p.t}</strong>
                  <span>{p.d}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={s.seccion} aria-labelledby="t-pantallas">
          <div className={s.contenedor}>
            <span className={s.numero}>03</span>
            <h2 id="t-pantallas" className={s.titulo}>Una plataforma para tres roles</h2>
            <div className={s.galeria}>
              <figure className={s.figura}>
                <Image src="/caso/login.webp" alt="Pantalla de ingreso con Google, Microsoft o email" width={1440} height={900} sizes="(min-width: 900px) 50vw, 100vw" />
                <figcaption><strong>Ingreso.</strong> Con Google, Microsoft o email. Cada cuenta va a su rol y no puede abrir pantallas de otro.</figcaption>
              </figure>
              <figure className={s.figura}>
                <Image src="/caso/tarea-audio.webp" alt="Entrega de una tarea de audio grabada desde el navegador" width={1440} height={900} sizes="(min-width: 900px) 50vw, 100vw" />
                <figcaption><strong>Tareas con audio.</strong> El alumno graba su respuesta con el micrófono, la escucha y la entrega sin salir del aula.</figcaption>
              </figure>
              <figure className={s.figura}>
                <Image src="/caso/docente-correccion.webp" alt="Bandeja de corrección del docente" width={1440} height={900} sizes="(min-width: 900px) 50vw, 100vw" />
                <figcaption><strong>Bandeja de corrección.</strong> Todas las entregas en una lista: devolución escrita o en audio, nota o pedido de reentrega.</figcaption>
              </figure>
              <figure className={s.figura}>
                <Image src="/caso/escuela.webp" alt="Panel general de la escuela con indicadores, grupos e ingresos" width={1440} height={900} sizes="(min-width: 900px) 50vw, 100vw" />
                <figcaption><strong>Panel de la escuela.</strong> Indicadores del mes, ocupación de cada grupo y los pendientes que necesitan una decisión.</figcaption>
              </figure>
            </div>
            <div className={s.movil}>
              <figure className={s.figura}>
                <Image src="/caso/movil-alumno.webp" alt="Inicio del alumno en el celular" width={780} height={1688} sizes="300px" />
                <figcaption><strong>En el celular.</strong> La próxima clase y el botón para entrar, primero.</figcaption>
              </figure>
              <figure className={s.figura}>
                <Image src="/caso/movil-reprogramar.webp" alt="Reprogramar una clase individual en el celular" width={780} height={1688} sizes="300px" />
                <figcaption><strong>Reprogramar.</strong> Solo horarios libres del docente, y las reglas claras antes de confirmar.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className={s.seccionSuave} aria-labelledby="t-decisiones">
          <div className={s.contenedor}>
            <span className={s.numero}>04</span>
            <h2 id="t-decisiones" className={s.titulo}>Decisiones de diseño</h2>
            <div className={s.decisiones}>
              {decisiones.map((d) => (
                <article key={d.t} className={s.decision}>
                  <h3>{d.t}</h3>
                  <p>{d.d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={s.seccion} aria-labelledby="t-tecnologia">
          <div className={`${s.contenedor} ${s.dosColumnas}`}>
            <div>
              <span className={s.numero}>05</span>
              <h2 id="t-tecnologia" className={s.titulo}>Tecnología</h2>
            </div>
            <dl className={s.tecnologia}>
              {tecnologia.map((t) => (
                <div key={t.t}>
                  <dt>{t.t}</dt>
                  <dd>{t.d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className={s.seccionSuave} aria-labelledby="t-resultado">
          <div className={s.contenedor}>
            <span className={s.numero}>06</span>
            <h2 id="t-resultado" className={s.titulo}>Resultado y próximos pasos</h2>
            <dl className={s.cifras}>
              <div><dt>38</dt><dd>pantallas navegables entre sitio, ingreso y plataforma</dd></div>
              <div><dt>3</dt><dd>roles conectados: alumno, docente y escuela</dd></div>
              <div><dt>0</dt><dd>errores de accesibilidad detectados con axe-core</dd></div>
              <div><dt>375–1440</dt><dd>píxeles de ancho probados, del celular a la computadora</dd></div>
            </dl>
            <div className={s.texto} style={{ marginTop: 40, maxWidth: 760 }}>
              <p>
                Hoy la plataforma es una demo completa con datos simulados: se puede recorrer entera y lo que hace cada rol se refleja en los otros.
                El próximo paso es la versión real: ingreso con Google y Microsoft, base de datos y creación automática de las reuniones de Meet y
                Teams para cada grupo.
              </p>
            </div>
          </div>
        </section>

        <section className={s.cierre} aria-labelledby="t-probar">
          <div className={s.contenedor}>
            <h2 id="t-probar">Probala vos</h2>
            <p>Entrá con cualquiera de las cuentas de prueba y recorré la plataforma como alumna, docente o escuela.</p>
            <p className={s.cuentas}>
              <code>sofia@parliamo.com</code> · <code>giulia@parliamo.com</code> · <code>escuela@parliamo.com</code> — contraseña <code>parliamo</code>
            </p>
            <div className={s.botones}>
              <Link href="/plataforma" className={s.boton}>Entrar a la plataforma</Link>
              <a href="https://github.com/GiBarberi/parliamo" className={s.botonBorde} target="_blank" rel="noopener noreferrer">Ver el código</a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
