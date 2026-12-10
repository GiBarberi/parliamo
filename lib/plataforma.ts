// Datos de ejemplo de la plataforma interna (demo de portfolio).
// En la versión real llegan del backend según el usuario que inició sesión.

export type Rol = "alumno" | "docente" | "escuela";

export type ItemMenu = { t: string; href: string; n?: string };

export const menus: Record<Rol, ItemMenu[]> = {
  alumno: [
    { t: "Inicio", href: "/plataforma/alumno" },
    { t: "Mis clases", href: "/plataforma/alumno/clases" },
    { t: "Grabaciones", href: "/plataforma/alumno/grabaciones" },
    { t: "Materiales", href: "/plataforma/alumno/materiales" },
    { t: "Tareas", href: "/plataforma/alumno/tareas", n: "2" },
    { t: "Mi progreso", href: "/plataforma/alumno/progreso" },
    { t: "Mensajes", href: "/plataforma/alumno/mensajes", n: "3" },
    { t: "Certificados", href: "/plataforma/alumno/certificados" },
    { t: "Pagos", href: "/plataforma/alumno/pagos" },
    { t: "Perfil", href: "/plataforma/alumno/perfil" },
  ],
  docente: [
    { t: "Inicio", href: "/plataforma/docente" },
    { t: "Mis grupos", href: "/plataforma/docente/grupos" },
    { t: "Calendario", href: "/plataforma/docente/calendario" },
    { t: "Asistencia", href: "/plataforma/docente/asistencia" },
    { t: "Planificación", href: "/plataforma/docente/planificacion" },
    { t: "Tareas", href: "/plataforma/docente/tareas" },
    { t: "Corrección", href: "/plataforma/docente/correccion", n: "7" },
    { t: "Calificaciones", href: "/plataforma/docente/calificaciones" },
    { t: "Mensajes", href: "/plataforma/docente/mensajes", n: "4" },
    { t: "Grabaciones", href: "/plataforma/docente/grabaciones" },
    { t: "Disponibilidad", href: "/plataforma/docente/disponibilidad" },
    { t: "Perfil", href: "/plataforma/docente/perfil" },
  ],
  escuela: [
    { t: "Panel", href: "/plataforma/escuela" },
    { t: "Cursos y niveles", href: "/plataforma/escuela/cursos" },
    { t: "Grupos", href: "/plataforma/escuela/grupos" },
    { t: "Inscripciones", href: "/plataforma/escuela/inscripciones", n: "5" },
    { t: "Personas", href: "/plataforma/escuela/personas" },
    { t: "Cobros", href: "/plataforma/escuela/cobros", n: "6" },
    { t: "Calendario", href: "/plataforma/escuela/calendario" },
    { t: "Comunicaciones", href: "/plataforma/escuela/comunicaciones" },
    { t: "Contenidos", href: "/plataforma/escuela/contenidos" },
    { t: "Certificados", href: "/plataforma/escuela/certificados" },
    { t: "Reportes", href: "/plataforma/escuela/reportes" },
    { t: "Configuración", href: "/plataforma/escuela/configuracion" },
  ],
};

// ---------- Alumno ----------
export const alumno = {
  nombre: "Sofía",
  iniciales: "SR",
  proximaClase: {
    cuando: "HOY · 19:00",
    falta: "Empieza en 4 h 52 min",
    titulo: "Unidad 6 · Al ristorante",
    detalle: "Grupo B1 · Martes y jueves · con Giulia Marchetti · 8 compañeros",
    previos: ["📄 Ficha previa: vocabulario del menú", "🎧 Audio: ordinare al ristorante (4 min)"],
  },
  clases: [
    { dia: "JUE", num: "10", t: "Grupo B1 · Unidad 6", d: "19:00 a 20:30 · Google Meet", accion: "Hoy", tipo: "hoy" },
    { dia: "SÁB", num: "12", t: "Conversación individual", d: "10:30 a 11:15 · con Lorenzo Bellini", accion: "Reprogramar", tipo: "reprogramar" },
    { dia: "MAR", num: "15", t: "Grupo B1 · Unidad 6", d: "19:00 a 20:30 · Google Meet", accion: "Avisar falta", tipo: "falta" },
    { dia: "JUE", num: "17", t: "Grupo B1 · Repaso", d: "19:00 a 20:30 · Google Meet", accion: "Avisar falta", tipo: "falta" },
  ],
  tareas: [
    { t: "Audio: presentate en un restaurante", d: "Grabá 1 minuto desde el navegador o el celular.", e: "Vence mañana", estado: "urgente" },
    { t: "Ficha 6.2 · Articoli partitivi", d: "12 ejercicios autocorregidos.", e: "Vence el lun 14", estado: "pronto" },
    { t: "Redacción: la mia città", d: "Corregida por Giulia, con 2 comentarios.", e: "Nota 8,5", estado: "ok" },
  ],
  aviso: "“Para hoy traigan pensado qué pedirían en una trattoria. ¡Vale todo, hasta el tiramisú!”",
  progreso: { total: 58, unidad: "Unidad 6 de 10", asistencia: "Asistencia 92% · 23 de 25", entregas: "Tareas entregadas 14 de 15" },
  habilidades: [
    { t: "Escuchar", p: 78 },
    { t: "Hablar", p: 64 },
    { t: "Leer", p: 82 },
    { t: "Escribir", p: 70 },
  ],
  ultimaGrabacion: "Última grabación: Unidad 5 · Il passato prossimo (58 min)",
};

export const reprogramar = {
  actual: { cuando: "Sábado 12 · 10:30 a 11:15", con: "Conversación con Lorenzo Bellini" },
  cambiosRestantes: 2,
  dias: [
    { id: "dom13", d: "DOM", n: "13", libre: false, largo: "domingo 13" },
    { id: "lun14", d: "LUN", n: "14", libre: true, largo: "lunes 14" },
    { id: "mar15", d: "MAR", n: "15", libre: true, largo: "martes 15" },
    { id: "mie16", d: "MIÉ", n: "16", libre: true, largo: "miércoles 16" },
    { id: "jue17", d: "JUE", n: "17", libre: true, largo: "jueves 17" },
  ],
  horas: [
    { h: "09:00", libre: true },
    { h: "10:30", libre: false },
    { h: "12:00", libre: true },
    { h: "16:00", libre: true },
    { h: "18:00", libre: true },
    { h: "19:30", libre: false },
  ],
};

// ---------- Docente ----------
export const docente = {
  nombre: "Giulia",
  iniciales: "GM",
  horasMes: "46 h dictadas",
  hoy: [
    { h: "10:00", tag: "Terminada", estado: "terminada", t: "Individual · Martín Pérez (A2)", d: "Teams · 45 min · grabación ya publicada", btn: "Ver resumen" },
    { h: "17:00", tag: "En 2 h 45 min", estado: "pronto", t: "Grupo A1 · Lunes y jueves", d: "Meet · 10 alumnos · Unidad 3: La famiglia", btn: "Preparar clase" },
    { h: "19:00", tag: "En 4 h 45 min", estado: "destacada", t: "Grupo B1 · Martes y jueves", d: "Meet · 9 alumnos · Unidad 6: Al ristorante", btn: "Iniciar clase" },
  ],
  correcciones: [
    { i: "SR", n: "Sofía Ríos", t: "Audio: presentate en un restaurante", tipo: "🎧 1:04" },
    { i: "TL", n: "Tomás Lagos", t: "Ficha 6.1 · Vocabulario", tipo: "📄 PDF" },
    { i: "LM", n: "Lucía Méndez", t: "Redacción: la mia città", tipo: "✍️ Texto" },
    { i: "JC", n: "Juan Cruz", t: "Audio: presentate en un restaurante", tipo: "🎧 0:52" },
    { i: "AV", n: "Ana Vidal", t: "Redacción: la mia città", tipo: "✍️ Texto" },
  ],
  pedidos: [
    { id: "p1", n: "Martín Pérez · individual", d: "Pide pasar la clase del lun 14 a las 10:00 al mar 15 a las 18:00 (horario libre tuyo).", m: "viaje de trabajo" },
    { id: "p2", n: "Ana Vidal · grupo B1", d: "Pide recuperar la clase del jue 17 en el grupo B1 de los sábados (quedan 2 lugares).", m: "examen en la facultad" },
  ],
  alertas: [
    { n: "Tomás Lagos", d: "Faltó a 3 clases seguidas. No vio las grabaciones.", nivel: "rojo" },
    { n: "Lucía Méndez", d: "No entrega tareas desde la Unidad 4.", nivel: "ambar" },
    { n: "Juan Cruz", d: "Subió 20 puntos en comprensión oral. ¡Felicitalo!", nivel: "verde" },
  ],
};

// ---------- Escuela ----------
export const escuela = {
  kpis: [
    { t: "Alumnos activos", v: "248", d: "▲ 18 este mes", bien: true },
    { t: "Ingresos de diciembre", v: "$ 18,4 M", d: "▲ 12% vs. noviembre", bien: true },
    { t: "Ocupación de grupos", v: "86%", d: "3 grupos completos", bien: false },
    { t: "Bajas del mes", v: "3", d: "▼ 2 menos que noviembre", bien: true },
  ],
  grupos: [
    { n: "B1 · Martes y jueves", h: "19:00 a 20:30", d: "Giulia Marchetti", p: "Meet", o: 90, cupo: "9/10", e: "—" },
    { n: "A1 · Lunes y jueves", h: "17:00 a 18:30", d: "Giulia Marchetti", p: "Meet", o: 100, cupo: "10/10", e: "4 personas" },
    { n: "A2 · Lunes y miércoles", h: "20:00 a 21:30", d: "Matteo Conti", p: "Teams", o: 70, cupo: "7/10", e: "—" },
    { n: "C1 · Sábados", h: "10:00 a 12:00", d: "Lorenzo Bellini", p: "Meet", o: 100, cupo: "8/8", e: "2 personas" },
    { n: "A1 · Intensivo de verano", h: "Lun a vie · 9:00", d: "Matteo Conti", p: "Teams", o: 40, cupo: "4/10", e: "Inicia 5/1" },
    { n: "B2 · Miércoles", h: "18:30 a 20:00", d: "Lorenzo Bellini", p: "Meet", o: 80, cupo: "8/10", e: "—" },
    { n: "Conversación · Viernes", h: "19:00 a 20:00", d: "Giulia Marchetti", p: "Meet", o: 100, cupo: "6/6", e: "3 personas" },
  ],
  pendientes: [
    { i: "💳", t: "6 pagos vencidos", d: "Recordatorio automático enviado ayer", a: "Ver" , href: "/plataforma/escuela/cobros" },
    { i: "📝", t: "5 pruebas de nivel nuevas", d: "Asignar grupo a cada interesado", a: "Asignar" , href: "/plataforma/escuela/inscripciones" },
    { i: "📅", t: "Feriado el 25 de diciembre", d: "4 clases para reprogramar", a: "Resolver" , href: "/plataforma/escuela/calendario" },
    { i: "🔁", t: "Matteo pidió reemplazo", d: "Lunes 21 · grupo A2", a: "Asignar" , href: "/plataforma/escuela/personas" },
  ],
  ingresos: [
    { m: "Jul", v: 12.1 },
    { m: "Ago", v: 13.0 },
    { m: "Sep", v: 14.2 },
    { m: "Oct", v: 15.5 },
    { m: "Nov", v: 16.4 },
    { m: "Dic", v: 18.4 },
  ],
};
