import Link from "next/link";
import s from "@/components/plataforma/plataforma.module.scss";

const roles = [
  {
    href: "/plataforma/alumno",
    t: "Alumno",
    d: "Próxima clase con un clic, tareas, grabaciones, progreso y cambios de horario.",
  },
  {
    href: "/plataforma/docente",
    t: "Docente",
    d: "Clases del día, corrección de entregas, pedidos de cambio y alumnos para mirar.",
  },
  {
    href: "/plataforma/escuela",
    t: "Escuela",
    d: "Números del mes, grupos y ocupación, cobros, inscripciones e integraciones.",
  },
];

export default function Entrada() {
  return (
    <main className={s.entrada}>
      <div className={s.entradaCaja}>
        <Link href="/" className={s.logo}>
          <span className={s.logoMarca}>P</span>Parliamo
        </Link>
        <h1>Entrá a tu aula</h1>
        <p>
          Esta es una demo con datos de ejemplo. En la versión real cada persona inicia sesión con su
          cuenta de Google o Microsoft y ve solo lo suyo.
        </p>
        <div className={s.roles}>
          {roles.map((r) => (
            <Link key={r.href} href={r.href} className={s.rolTarjeta}>
              <strong>{r.t}</strong>
              <p>{r.d}</p>
              <span>Entrar como {r.t.toLowerCase()} →</span>
            </Link>
          ))}
        </div>
        <Link href="/" className={s.volverSitio}>
          ← Volver al sitio
        </Link>
      </div>
    </main>
  );
}
