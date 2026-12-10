// Contenido de la home. Los textos entre corchetes son datos a completar.

export const funciones = [
  { n: "01", t: "Aula propia por grupo", d: "Un espacio fijo para tu grupo, con su link de Meet o Teams que no cambia." },
  { n: "02", t: "Clases en vivo", d: "Grupos de hasta 8 personas para que hables en todas las clases." },
  { n: "03", t: "Grabaciones", d: "Si faltás, ves la clase completa cuando quieras." },
  { n: "04", t: "Material por unidad", d: "Fichas, audios y videos ordenados semana a semana." },
  { n: "05", t: "Tareas con corrección", d: "Ejercicios escritos y audios con devolución de tu docente." },
  { n: "06", t: "Progreso visible", d: "Seguís tu avance en las cuatro habilidades del idioma." },
  { n: "07", t: "Mensajes con tu docente", d: "Consultas entre clases, sin salir del aula." },
  { n: "08", t: "Certificado por nivel", d: "Al aprobar cada nivel, descargás tu certificado." },
];

export const menuAula = ["Inicio", "Mis clases", "Materiales", "Tareas", "Grabaciones", "Mensajes", "Certificados"];

export const semana = [
  { d: "Lun", t: "Clase en vivo · 19:00" },
  { d: "Mié", t: "Clase en vivo · 19:00" },
  { d: "Vie", t: "Club de conversación · 18:00" },
];

export const tareas = [
  { t: "Audio: presentate en 1 minuto", e: "Mañana", estado: "pendiente" },
  { t: "Ficha · Il passato prossimo", e: "Entregada", estado: "entregada" },
  { t: "Lectura · Una gita a Roma", e: "Corregida", estado: "corregida" },
] as const;

export const habilidades = [
  { t: "Comprensión oral", v: 72 },
  { t: "Expresión oral", v: 58 },
  { t: "Lectura", v: 70 },
  { t: "Escritura", v: 55 },
];

export const pasos = [
  { n: "1", t: "Prueba de nivel", d: "Online y gratis, en unos 20 minutos." },
  { n: "2", t: "Elegís tu grupo", d: "Nivel, horario y plataforma: Meet o Teams." },
  { n: "3", t: "Recibís tu aula", d: "Acceso con tu correo y el link fijo de tu grupo." },
  { n: "4", t: "Empezás a hablar", d: "Desde la primera clase, en italiano." },
];

export const niveles = [
  { badge: "A1 · A2", t: "Básico", d: "Para empezar de cero: presentarte, pedir, preguntar y contar tu día.", meta: "4 meses por nivel · 2 clases por semana" },
  { badge: "B1 · B2", t: "Intermedio", d: "Para conversar con soltura, dar tu opinión y entender series y noticias.", meta: "5 meses por nivel · 2 clases por semana" },
  { badge: "C1 · C2", t: "Avanzado", d: "Para dominar el idioma, escribir textos formales y captar matices.", meta: "6 meses por nivel · 1 clase semanal de 2 h" },
];

export const especiales = ["Conversación", "Italiano para viajar", "Preparación CILS y CELI", "Italiano para el trabajo", "Ciudadanía"];

export const modalidades = [
  { t: "Grupal", d: "Grupos de hasta 8 personas, dos veces por semana, con aula compartida.", x: "La más elegida" },
  { t: "Individual", d: "Clases uno a uno, con horario flexible y aula personal.", x: "Ritmo propio" },
  { t: "Empresas", d: "Grupos cerrados para equipos de trabajo, con reportes de avance.", x: "A medida" },
];

export const docentes = [
  {
    nombre: "Matteo Conti",
    niveles: "Niveles A1 – A2 (Principiante y Elemental)",
    foto: "/img/docente-matteo.webp",
    encuadre: "50% 20%",
    bio: "Originario de Bolonia, Matteo se especializa en sentar bases sólidas de pronunciación y gramática cotidiana desde la primera clase. Sus lecciones dinámicas y estructuradas están pensadas para quienes empiezan desde cero o buscan ganar confianza para viajar y desenvolverse en situaciones reales.",
  },
  {
    nombre: "Giulia Marchetti",
    niveles: "Niveles A1 – A2 (Principiante y Elemental)",
    foto: "/img/docente-giulia.webp",
    encuadre: "50% 38%",
    bio: "Nacida en Florencia y apasionada por el cine y la cultura contemporánea italiana, Giulia ayuda a sus estudiantes a dar el salto hacia la fluidez natural. Enfoca sus clases en conversación práctica, expresiones idiomáticas y comprensión auditiva para que dejes de traducir mentalmente al hablar.",
  },
  {
    nombre: "Lorenzo Bellini",
    niveles: "Niveles C1 – C2 (Avanzado y Maestría)",
    foto: "/img/docente-lorenzo.webp",
    encuadre: "50% 17%",
    bio: "Con más de 15 años de experiencia docente en Milán, Lorenzo acompaña a alumnos avanzados en el perfeccionamiento estilístico, el italiano profesional y la preparación para certificaciones oficiales (CILS y CELI). Sus encuentros combinan literatura, actualidad y debate profundo para alcanzar un dominio nativo.",
  },
];

export const planes = [
  { nombre: "Grupal", precio: "$85.000", unidad: "/ mes", items: ["2 clases en vivo por semana", "Aula del grupo con link fijo", "Grabaciones y material", "Tareas con corrección"], cta: "Elegir Grupal", destacado: false },
  { nombre: "Grupal + tutorías", precio: "$120.000", unidad: "/ mes", items: ["Todo lo del plan Grupal", "2 tutorías individuales al mes", "Chat directo con tu docente", "Preparación de exámenes"], cta: "Elegir este plan", destacado: true },
  { nombre: "Individual", precio: "$150.000", unidad: "/ clase", items: ["Horario a tu medida", "Aula personal", "Plan de estudio propio", "Ideal para viajes o trabajo"], cta: "Elegir Individual", destacado: false },
];

export const faq = [
  { q: "¿Necesito instalar algo?", a: "No. Entrás al aula desde el navegador y la clase se abre en Google Meet o Microsoft Teams, según el grupo que elijas." },
  { q: "¿Qué pasa si falto a una clase?", a: "La grabación queda en tu aula, junto con el material de la unidad, para que te pongas al día." },
  { q: "¿Puedo cambiar de grupo o de horario?", a: "Sí, si hay lugar en otro grupo de tu nivel. Lo pedís desde el aula." },
  { q: "¿Los certificados son oficiales?", a: "Son certificados de la escuela. Para una certificación oficial te preparamos para rendir CILS o CELI." },
  { q: "¿Cómo pago?", a: "[MEDIOS DE PAGO]" },
];
