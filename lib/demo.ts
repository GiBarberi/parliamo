// Datos simulados de la plataforma (demo de portfolio).
// En producción todo esto llega de la base de datos y de las APIs de Google y Microsoft.

import type { Rol } from "./plataforma";

export const HOY = "Jueves 10 de diciembre";

export type Cuenta = { email: string; nombre: string; rol: Rol; iniciales: string; detalle: string };

export const cuentas: Cuenta[] = [
  { email: "sofia@parliamo.com", nombre: "Sofía Ríos", rol: "alumno", iniciales: "SR", detalle: "Alumna · Grupo B1" },
  { email: "giulia@parliamo.com", nombre: "Giulia Marchetti", rol: "docente", iniciales: "GM", detalle: "Docente · A1 y B1" },
  { email: "escuela@parliamo.com", nombre: "Grace Barberi", rol: "escuela", iniciales: "GB", detalle: "Administración" },
];

export const CLAVE_DEMO = "parliamo";

export const notificaciones: Record<Rol, { t: string; d: string; hace: string }[]> = {
  alumno: [
    { t: "Tu clase empieza hoy a las 19:00", d: "Grupo B1 · Unidad 6", hace: "hace 10 min" },
    { t: "Giulia corrigió tu redacción", d: "La mia città · nota 8,5", hace: "hace 2 h" },
    { t: "Nueva grabación disponible", d: "Unidad 5 · Il passato prossimo", hace: "ayer" },
    { t: "Tu pago de diciembre fue acreditado", d: "Plan Grupal + tutorías", hace: "hace 3 días" },
  ],
  docente: [
    { t: "Martín Pérez pidió un cambio de horario", d: "Clase individual del lunes 14", hace: "hace 25 min" },
    { t: "3 entregas nuevas para corregir", d: "Grupo B1 · Audio del restaurante", hace: "hace 1 h" },
    { t: "Tomás Lagos faltó 3 clases seguidas", d: "Te sugerimos escribirle", hace: "ayer" },
  ],
  escuela: [
    { t: "5 pruebas de nivel nuevas", d: "Esperan asignación de grupo", hace: "hace 40 min" },
    { t: "6 pagos vencidos", d: "Se envió el recordatorio automático", hace: "ayer" },
    { t: "Matteo pidió reemplazo", d: "Lunes 21 · grupo A2", hace: "ayer" },
  ],
};

// ---------- Calendario ----------
export type Clase = {
  id: string;
  dia: string; // lun, mar, ...
  fecha: string; // "10 dic"
  inicio: string;
  fin: string;
  titulo: string;
  detalle: string;
  plataforma: "Meet" | "Teams";
  tipo: "grupo" | "individual";
  estado?: "hoy" | "pasada" | "cancelada";
};

export const semana = [
  { id: "lun", d: "Lun", f: "7" },
  { id: "mar", d: "Mar", f: "8" },
  { id: "mie", d: "Mié", f: "9" },
  { id: "jue", d: "Jue", f: "10" },
  { id: "vie", d: "Vie", f: "11" },
  { id: "sab", d: "Sáb", f: "12" },
];

export const clasesAlumno: Clase[] = [
  { id: "c1", dia: "mar", fecha: "8 dic", inicio: "19:00", fin: "20:30", titulo: "Grupo B1", detalle: "Unidad 5 · repaso", plataforma: "Meet", tipo: "grupo", estado: "pasada" },
  { id: "c2", dia: "jue", fecha: "10 dic", inicio: "19:00", fin: "20:30", titulo: "Grupo B1", detalle: "Unidad 6 · Al ristorante", plataforma: "Meet", tipo: "grupo", estado: "hoy" },
  { id: "c3", dia: "sab", fecha: "12 dic", inicio: "10:30", fin: "11:15", titulo: "Conversación individual", detalle: "con Lorenzo Bellini", plataforma: "Meet", tipo: "individual" },
];

export const proximasAlumno = [
  { id: "p1", fecha: "Mar 15 dic", hora: "19:00 a 20:30", titulo: "Grupo B1 · Unidad 6", tipo: "grupo" },
  { id: "p2", fecha: "Jue 17 dic", hora: "19:00 a 20:30", titulo: "Grupo B1 · Repaso", tipo: "grupo" },
  { id: "p3", fecha: "Sáb 19 dic", hora: "10:30 a 11:15", titulo: "Conversación individual", tipo: "individual" },
  { id: "p4", fecha: "Mar 22 dic", hora: "19:00 a 20:30", titulo: "Grupo B1 · Unidad 7", tipo: "grupo" },
  { id: "p5", fecha: "Jue 24 dic", hora: "—", titulo: "Receso de fin de año (sin clase)", tipo: "receso" },
];

export const clasesDocente: Clase[] = [
  { id: "d1", dia: "lun", fecha: "7 dic", inicio: "10:00", fin: "10:45", titulo: "Individual · Martín", detalle: "A2", plataforma: "Teams", tipo: "individual", estado: "pasada" },
  { id: "d2", dia: "lun", fecha: "7 dic", inicio: "17:00", fin: "18:30", titulo: "Grupo A1", detalle: "Unidad 3", plataforma: "Meet", tipo: "grupo", estado: "pasada" },
  { id: "d3", dia: "mar", fecha: "8 dic", inicio: "19:00", fin: "20:30", titulo: "Grupo B1", detalle: "Unidad 5", plataforma: "Meet", tipo: "grupo", estado: "pasada" },
  { id: "d4", dia: "jue", fecha: "10 dic", inicio: "10:00", fin: "10:45", titulo: "Individual · Martín", detalle: "A2", plataforma: "Teams", tipo: "individual", estado: "pasada" },
  { id: "d5", dia: "jue", fecha: "10 dic", inicio: "17:00", fin: "18:30", titulo: "Grupo A1", detalle: "Unidad 3", plataforma: "Meet", tipo: "grupo", estado: "hoy" },
  { id: "d6", dia: "jue", fecha: "10 dic", inicio: "19:00", fin: "20:30", titulo: "Grupo B1", detalle: "Unidad 6", plataforma: "Meet", tipo: "grupo", estado: "hoy" },
  { id: "d7", dia: "vie", fecha: "11 dic", inicio: "19:00", fin: "20:00", titulo: "Conversación", detalle: "Club de los viernes", plataforma: "Meet", tipo: "grupo" },
  { id: "d8", dia: "sab", fecha: "12 dic", inicio: "11:00", fin: "11:45", titulo: "Individual · Paula", detalle: "B2 · CILS", plataforma: "Meet", tipo: "individual" },
];

// ---------- Grabaciones y materiales ----------
export const grabaciones = [
  { id: "g1", t: "Unidad 5 · Il passato prossimo", f: "Mar 8 dic", dur: "58 min", vence: "Disponible hasta el 8 de marzo", grupo: "B1" },
  { id: "g2", t: "Unidad 5 · Raccontare il weekend", f: "Jue 3 dic", dur: "1 h 12 min", vence: "Disponible hasta el 3 de marzo", grupo: "B1" },
  { id: "g3", t: "Unidad 4 · I verbi riflessivi", f: "Mar 1 dic", dur: "1 h 05 min", vence: "Disponible hasta el 1 de marzo", grupo: "B1" },
  { id: "g4", t: "Unidad 4 · La routine quotidiana", f: "Jue 26 nov", dur: "1 h 20 min", vence: "Disponible hasta el 26 de febrero", grupo: "B1" },
  { id: "g5", t: "Conversación individual · viajes", f: "Sáb 5 dic", dur: "44 min", vence: "Disponible hasta el 5 de marzo", grupo: "Individual" },
];

export const unidades = [
  {
    id: "u6",
    t: "Unidad 6 · Al ristorante",
    estado: "En curso",
    items: [
      { id: "m1", tipo: "Ficha", t: "Vocabulario del menú", peso: "PDF · 1,2 MB" },
      { id: "m2", tipo: "Audio", t: "Ordinare al ristorante", peso: "MP3 · 4 min" },
      { id: "m3", tipo: "Video", t: "Una cena a Roma", peso: "Video · 6 min" },
      { id: "m4", tipo: "Ficha", t: "Articoli partitivi", peso: "PDF · 800 KB" },
    ],
  },
  {
    id: "u5",
    t: "Unidad 5 · Il passato prossimo",
    estado: "Terminada",
    items: [
      { id: "m5", tipo: "Ficha", t: "Essere o avere?", peso: "PDF · 950 KB" },
      { id: "m6", tipo: "Audio", t: "Il mio weekend", peso: "MP3 · 3 min" },
      { id: "m7", tipo: "Link", t: "Ejercicios interactivos", peso: "Sitio externo" },
    ],
  },
  {
    id: "u4",
    t: "Unidad 4 · La routine",
    estado: "Terminada",
    items: [
      { id: "m8", tipo: "Ficha", t: "Verbi riflessivi", peso: "PDF · 1 MB" },
      { id: "m9", tipo: "Video", t: "Una giornata a Milano", peso: "Video · 5 min" },
    ],
  },
];

// ---------- Tareas ----------
export type TareaAlumno = {
  id: string;
  t: string;
  consigna: string;
  tipo: "audio" | "texto" | "archivo" | "cuestionario";
  vence: string;
  estado: "pendiente" | "entregada" | "corregida";
  nota?: string;
  devolucion?: string;
};

export const tareasAlumno: TareaAlumno[] = [
  { id: "t1", t: "Audio: presentate en un restaurante", consigna: "Grabá 1 minuto pidiendo una entrada, un plato principal y un postre. Usá “vorrei” y “per me”.", tipo: "audio", vence: "Vence mañana, 23:59", estado: "pendiente" },
  { id: "t2", t: "Ficha 6.2 · Articoli partitivi", consigna: "Completá la ficha y subila en PDF o foto.", tipo: "archivo", vence: "Vence el lun 14", estado: "pendiente" },
  { id: "t3", t: "Redacción: la mia città", consigna: "Escribí 120 palabras sobre tu ciudad.", tipo: "texto", vence: "Vencía el 4 dic", estado: "corregida", nota: "8,5", devolucion: "Muy buen uso de los adjetivos. Ojo con la concordancia en “le strade sono bello” → “belle”." },
  { id: "t4", t: "Cuestionario Unidad 5", consigna: "15 preguntas autocorregidas.", tipo: "cuestionario", vence: "Vencía el 1 dic", estado: "corregida", nota: "9", devolucion: "¡Excelente! Solo un error con el auxiliar de “piacere”." },
];

// ---------- Progreso ----------
export const historialNotas = [
  { u: "Unidad 1", nota: 8 },
  { u: "Unidad 2", nota: 7.5 },
  { u: "Unidad 3", nota: 8.5 },
  { u: "Unidad 4", nota: 8 },
  { u: "Unidad 5", nota: 9 },
];

export const objetivosNivel = [
  { t: "Pedir en un restaurante y en un bar", ok: true },
  { t: "Contar lo que hiciste el fin de semana", ok: true },
  { t: "Describir tu ciudad y tu casa", ok: true },
  { t: "Dar tu opinión sobre una película", ok: false },
  { t: "Escribir un mail formal sencillo", ok: false },
];

// ---------- Mensajes ----------
export type Mensaje = { de: string; yo: boolean; texto: string; hora: string };

export const conversacionesAlumno = [
  { id: "giulia", t: "Giulia Marchetti", sub: "Tu docente", iniciales: "GM" },
  { id: "grupoB1", t: "Grupo B1 · Martes y jueves", sub: "9 participantes", iniciales: "B1" },
  { id: "lorenzo", t: "Lorenzo Bellini", sub: "Clases individuales", iniciales: "LB" },
  { id: "soporte", t: "Soporte Parliamo", sub: "Respondemos en el día", iniciales: "PA" },
];

export const conversacionesDocente = [
  { id: "sofia", t: "Sofía Ríos", sub: "Grupo B1", iniciales: "SR" },
  { id: "grupoB1", t: "Grupo B1 · Martes y jueves", sub: "9 participantes", iniciales: "B1" },
  { id: "martin", t: "Martín Pérez", sub: "Individual A2", iniciales: "MP" },
  { id: "tomas", t: "Tomás Lagos", sub: "Grupo B1", iniciales: "TL" },
];

export const mensajesIniciales: Record<string, Mensaje[]> = {
  giulia: [
    { de: "Giulia", yo: false, texto: "Ciao Sofía! Te dejé la devolución de la redacción. ¡Muy bien!", hora: "Ayer 18:02" },
    { de: "Sofía", yo: true, texto: "Grazie mille! Tengo una duda con los partitivos, ¿lo vemos hoy?", hora: "Ayer 18:40" },
    { de: "Giulia", yo: false, texto: "Certo! Arrancamos la clase con eso.", hora: "Ayer 19:05" },
  ],
  sofia: [
    { de: "Giulia", yo: true, texto: "Ciao Sofía! Te dejé la devolución de la redacción. ¡Muy bien!", hora: "Ayer 18:02" },
    { de: "Sofía", yo: false, texto: "Grazie mille! Tengo una duda con los partitivos, ¿lo vemos hoy?", hora: "Ayer 18:40" },
    { de: "Giulia", yo: true, texto: "Certo! Arrancamos la clase con eso.", hora: "Ayer 19:05" },
  ],
  grupoB1: [
    { de: "Giulia", yo: false, texto: "Ragazzi, para hoy piensen qué pedirían en una trattoria 🍝", hora: "Hoy 12:10" },
    { de: "Juan", yo: false, texto: "¡Yo voy directo al tiramisú!", hora: "Hoy 12:31" },
    { de: "Ana", yo: false, texto: "¿Alguien tiene la ficha 6.1? No la encuentro.", hora: "Hoy 13:02" },
  ],
  lorenzo: [{ de: "Lorenzo", yo: false, texto: "Nos vemos el sábado. Traé fotos de tu último viaje para conversar.", hora: "Mar 15:20" }],
  soporte: [{ de: "Soporte", yo: false, texto: "¡Hola Sofía! Cualquier problema para entrar a clase escribinos por acá.", hora: "1 dic" }],
  martin: [{ de: "Martín", yo: false, texto: "Giulia, te mandé un pedido para mover la clase del lunes. ¡Gracias!", hora: "Hoy 13:45" }],
  tomas: [{ de: "Giulia", yo: true, texto: "Tomás, ¿todo bien? Te extrañamos en las últimas clases.", hora: "Ayer 20:40" }],
};

// ---------- Certificados y pagos ----------
export const certificados = [
  { id: "A1", nivel: "A1 · Principiante", fecha: "Marzo 2026", nota: "8,7", codigo: "PRL-A1-2026-0412" },
  { id: "A2", nivel: "A2 · Elemental", fecha: "Agosto 2026", nota: "8,9", codigo: "PRL-A2-2026-0877" },
];

export const pagosAlumno = [
  { id: "f12", mes: "Diciembre 2026", monto: "$120.000", estado: "Pagado", fecha: "Pagado el 5 dic", medio: "Mercado Pago · Visa terminada en 4417" },
  { id: "f11", mes: "Noviembre 2026", monto: "$120.000", estado: "Pagado", fecha: "Pagado el 5 nov", medio: "Mercado Pago · Visa terminada en 4417" },
  { id: "f10", mes: "Octubre 2026", monto: "$110.000", estado: "Pagado", fecha: "Pagado el 6 oct", medio: "Transferencia" },
  { id: "f09", mes: "Septiembre 2026", monto: "$110.000", estado: "Pagado", fecha: "Pagado el 5 sep", medio: "Transferencia" },
];

// ---------- Docente ----------
export const gruposDocente = [
  { id: "b1", t: "B1 · Martes y jueves", h: "19:00 a 20:30", plataforma: "Meet", link: "meet.google.com/pqr-stuv-wxy", alumnos: 9, unidad: "Unidad 6 de 10", asistencia: 91 },
  { id: "a1", t: "A1 · Lunes y jueves", h: "17:00 a 18:30", plataforma: "Meet", link: "meet.google.com/abc-defg-hij", alumnos: 10, unidad: "Unidad 3 de 10", asistencia: 94 },
  { id: "conv", t: "Conversación · Viernes", h: "19:00 a 20:00", plataforma: "Meet", link: "meet.google.com/klm-nopq-rst", alumnos: 6, unidad: "Temas libres", asistencia: 88 },
  { id: "ind", t: "Individuales", h: "Horarios a convenir", plataforma: "Teams", link: "Link por alumno", alumnos: 3, unidad: "Plan propio", asistencia: 97 },
];

export type AlumnoB1 = { id: string; n: string; i: string; asistencia: number; notas: number[]; habla: number; estado?: string };

export const alumnosB1: AlumnoB1[] = [
  { id: "sofia", n: "Sofía Ríos", i: "SR", asistencia: 92, notas: [8, 7.5, 8.5, 8, 9], habla: 64 },
  { id: "tomas", n: "Tomás Lagos", i: "TL", asistencia: 68, notas: [7, 6, 6.5, 5, 0], habla: 48, estado: "riesgo" },
  { id: "lucia", n: "Lucía Méndez", i: "LM", asistencia: 85, notas: [8, 8, 7, 0, 0], habla: 70, estado: "atrasada" },
  { id: "juan", n: "Juan Cruz", i: "JC", asistencia: 96, notas: [7, 8, 8.5, 9, 9.5], habla: 82 },
  { id: "ana", n: "Ana Vidal", i: "AV", asistencia: 100, notas: [9, 9, 8.5, 9.5, 9], habla: 77 },
  { id: "pedro", n: "Pedro Sosa", i: "PS", asistencia: 88, notas: [6.5, 7, 7, 7.5, 8], habla: 58 },
  { id: "carla", n: "Carla Ibáñez", i: "CI", asistencia: 94, notas: [8, 8.5, 9, 8.5, 8], habla: 73 },
  { id: "diego", n: "Diego Ferrari", i: "DF", asistencia: 90, notas: [7.5, 7, 8, 8, 8.5], habla: 66 },
  { id: "mora", n: "Mora Quiroga", i: "MQ", asistencia: 97, notas: [9, 9.5, 9, 9, 10], habla: 85 },
];

export const asistenciaAutomatica: Record<string, "presente" | "tarde" | "ausente"> = {
  sofia: "presente", tomas: "ausente", lucia: "presente", juan: "presente", ana: "tarde",
  pedro: "presente", carla: "presente", diego: "presente", mora: "presente",
};

export const planificacion = [
  { u: "Unidad 5 · Il passato prossimo", estado: "Dictada", clases: ["Essere o avere", "Raccontare il weekend"], publicado: true },
  { u: "Unidad 6 · Al ristorante", estado: "En curso", clases: ["Vocabulario del menú", "Ordinare e chiedere il conto"], publicado: true },
  { u: "Unidad 7 · In viaggio", estado: "Programada · se publica el 21 dic", clases: ["Prenotare un albergo", "Indicazioni stradali"], publicado: false },
  { u: "Unidad 8 · La salute", estado: "Borrador", clases: ["Dal medico", "Consigli"], publicado: false },
];

export type Entrega = { id: string; alumno: string; i: string; tarea: string; tipo: "audio" | "texto" | "archivo"; contenido: string; enviada: string };

export const entregasDocente: Entrega[] = [
  { id: "e1", alumno: "Sofía Ríos", i: "SR", tarea: "Audio: presentate en un restaurante", tipo: "audio", contenido: "Audio de 1:04", enviada: "Hoy 11:20" },
  { id: "e2", alumno: "Tomás Lagos", i: "TL", tarea: "Ficha 6.1 · Vocabulario", tipo: "archivo", contenido: "ficha-6-1-tomas.pdf", enviada: "Hoy 09:15" },
  { id: "e3", alumno: "Lucía Méndez", i: "LM", tarea: "Redacción: la mia città", tipo: "texto", contenido: "La mia città è Rosario. È una città grande e bella, vicino al fiume Paraná. Mi piace camminare sul lungofiume la domenica...", enviada: "Ayer 22:41" },
  { id: "e4", alumno: "Juan Cruz", i: "JC", tarea: "Audio: presentate en un restaurante", tipo: "audio", contenido: "Audio de 0:52", enviada: "Ayer 20:03" },
  { id: "e5", alumno: "Ana Vidal", i: "AV", tarea: "Redacción: la mia città", tipo: "texto", contenido: "Abito a Córdoba da cinque anni. La città ha molte chiese antiche e la gente è molto simpatica...", enviada: "Ayer 18:30" },
  { id: "e6", alumno: "Carla Ibáñez", i: "CI", tarea: "Ficha 6.1 · Vocabulario", tipo: "archivo", contenido: "carla-ficha61.jpg", enviada: "Mar 21:10" },
  { id: "e7", alumno: "Diego Ferrari", i: "DF", tarea: "Audio: presentate en un restaurante", tipo: "audio", contenido: "Audio de 1:12", enviada: "Mar 19:55" },
];

export const tareasDocente = [
  { id: "td1", t: "Audio: presentate en un restaurante", grupo: "B1", vence: "Vie 11 dic", entregas: "4 de 9" },
  { id: "td2", t: "Ficha 6.1 · Vocabulario", grupo: "B1", vence: "Mié 9 dic", entregas: "7 de 9" },
  { id: "td3", t: "Redacción: la mia città", grupo: "B1", vence: "Vie 4 dic", entregas: "9 de 9" },
  { id: "td4", t: "La mia famiglia (audio)", grupo: "A1", vence: "Lun 14 dic", entregas: "2 de 10" },
];

export const bancoTareas = ["Presentarse en un bar", "Describir una foto", "Mail a un hotel", "Opinión sobre una película", "Receta favorita en audio"];

export const franjas = ["09:00", "10:00", "11:00", "12:00", "16:00", "17:00", "18:00", "19:00", "20:00"];
export const disponibilidadInicial = ["lun-09:00", "lun-10:00", "mar-16:00", "mar-17:00", "mar-18:00", "mie-09:00", "mie-10:00", "mie-11:00", "jue-11:00", "vie-16:00", "vie-17:00", "sab-11:00", "sab-12:00"];

// ---------- Escuela ----------
export const cursos = [
  { n: "A1 · Principiante", dur: "4 meses", clases: "2 por semana", precio: "$85.000/mes", grupos: 5, alumnos: 46 },
  { n: "A2 · Elemental", dur: "4 meses", clases: "2 por semana", precio: "$85.000/mes", grupos: 4, alumnos: 37 },
  { n: "B1 · Intermedio", dur: "5 meses", clases: "2 por semana", precio: "$85.000/mes", grupos: 4, alumnos: 35 },
  { n: "B2 · Intermedio alto", dur: "5 meses", clases: "2 por semana", precio: "$85.000/mes", grupos: 3, alumnos: 26 },
  { n: "C1 · Avanzado", dur: "6 meses", clases: "1 de 2 h", precio: "$85.000/mes", grupos: 2, alumnos: 15 },
  { n: "C2 · Maestría", dur: "6 meses", clases: "1 de 2 h", precio: "$85.000/mes", grupos: 1, alumnos: 6 },
  { n: "Preparación CILS / CELI", dur: "3 meses", clases: "1 por semana", precio: "$95.000/mes", grupos: 2, alumnos: 14 },
  { n: "Italiano para empresas", dur: "A medida", clases: "A medida", precio: "Cotización", grupos: 3, alumnos: 27 },
];

export const inscripcionesIniciales = [
  { id: "i1", n: "Valentina Ruiz", email: "vale.ruiz@mail.com", nivel: "A2", pref: "Lun y mié · noche", origen: "Instagram", estado: "nueva" },
  { id: "i2", n: "Federico Paz", email: "fpaz@mail.com", nivel: "B1", pref: "Mar y jue · noche", origen: "Google", estado: "nueva" },
  { id: "i3", n: "Romina Gil", email: "romi.gil@mail.com", nivel: "A1", pref: "Sábados", origen: "Recomendación", estado: "nueva" },
  { id: "i4", n: "Lautaro Benítez", email: "lautib@mail.com", nivel: "C1", pref: "Individual", origen: "Google", estado: "nueva" },
  { id: "i5", n: "Camila Torres", email: "cami.t@mail.com", nivel: "A1", pref: "Lun y jue · tarde", origen: "Instagram", estado: "nueva" },
  { id: "i6", n: "Bruno Herrera", email: "bruno.h@mail.com", nivel: "B2", pref: "Miércoles", origen: "Web", estado: "prueba" },
  { id: "i7", n: "Julieta Sanz", email: "juli.sanz@mail.com", nivel: "A2", pref: "Lun y mié · noche", origen: "Web", estado: "asignada" },
];

export const personas = [
  { n: "Sofía Ríos", email: "sofia@parliamo.com", rol: "Alumno", grupo: "B1 · Mar y jue", estado: "Activo" },
  { n: "Tomás Lagos", email: "tomas.lagos@mail.com", rol: "Alumno", grupo: "B1 · Mar y jue", estado: "Activo" },
  { n: "Martín Pérez", email: "martin.perez@mail.com", rol: "Alumno", grupo: "Individual A2", estado: "Activo" },
  { n: "Paula Núñez", email: "paula.n@mail.com", rol: "Alumno", grupo: "Individual B2", estado: "Pausado" },
  { n: "Ana Vidal", email: "ana.vidal@mail.com", rol: "Alumno", grupo: "B1 · Mar y jue", estado: "Activo" },
  { n: "Giulia Marchetti", email: "giulia@parliamo.com", rol: "Docente", grupo: "4 grupos", estado: "Activo" },
  { n: "Matteo Conti", email: "matteo@parliamo.com", rol: "Docente", grupo: "6 grupos", estado: "Activo" },
  { n: "Lorenzo Bellini", email: "lorenzo@parliamo.com", rol: "Docente", grupo: "5 grupos", estado: "Licencia 21 al 27 dic" },
  { n: "Grace Barberi", email: "escuela@parliamo.com", rol: "Administración", grupo: "—", estado: "Activo" },
];

export const cobros = [
  { id: "x1", n: "Pedro Sosa", plan: "Grupal", monto: "$85.000", vence: "5 dic", dias: 5 },
  { id: "x2", n: "Lucía Méndez", plan: "Grupal", monto: "$85.000", vence: "5 dic", dias: 5 },
  { id: "x3", n: "Hernán Díaz", plan: "Individual", monto: "$150.000", vence: "1 dic", dias: 9 },
  { id: "x4", n: "Marina López", plan: "Grupal + tutorías", monto: "$120.000", vence: "5 dic", dias: 5 },
  { id: "x5", n: "Ezequiel Rey", plan: "Grupal", monto: "$85.000", vence: "28 nov", dias: 12 },
  { id: "x6", n: "Sol Acosta", plan: "Grupal", monto: "$85.000", vence: "5 dic", dias: 5 },
];

export const movimientos = [
  { f: "10 dic", n: "Carla Ibáñez", c: "Grupal · diciembre", m: "$85.000", medio: "Mercado Pago" },
  { f: "9 dic", n: "Juan Cruz", c: "Grupal + tutorías · diciembre", m: "$120.000", medio: "Stripe" },
  { f: "9 dic", n: "Empresa Arinco", c: "Italiano para empresas · diciembre", m: "$640.000", medio: "Transferencia" },
  { f: "8 dic", n: "Mora Quiroga", c: "Grupal · diciembre", m: "$85.000", medio: "Mercado Pago" },
  { f: "5 dic", n: "Sofía Ríos", c: "Grupal + tutorías · diciembre", m: "$120.000", medio: "Mercado Pago" },
];

export const cupones = [
  { c: "VERANO15", d: "15% en el intensivo de enero", usos: "12 de 50" },
  { c: "AMIGO", d: "Un mes al 50% por recomendación", usos: "31 usos" },
  { c: "BECA-UBA", d: "Beca del 40% para estudiantes", usos: "8 de 10" },
];

export const feriados = [
  { f: "Vie 25 dic", t: "Navidad", afectadas: 4, accion: "Reprogramar" },
  { f: "Jue 24 dic al Dom 3 ene", t: "Receso de fin de año", afectadas: 18, accion: "Sin clases · avisado" },
  { f: "Vie 1 ene", t: "Año nuevo", afectadas: 0, accion: "Dentro del receso" },
  { f: "Lun 16 y Mar 17 feb", t: "Carnaval", afectadas: 9, accion: "Reprogramar" },
];

export const plantillas = [
  { t: "Bienvenida", d: "Se envía al dar de alta a un alumno, con el link de su aula." },
  { t: "Recordatorio de clase", d: "Automático 24 h y 15 min antes de cada clase." },
  { t: "Vencimiento de pago", d: "3 días antes y el día del vencimiento." },
  { t: "Cambio de horario", d: "Cuando se reprograma o cancela una clase." },
  { t: "Fin de nivel", d: "Felicitación con certificado y oferta del nivel siguiente." },
];

export const enviosRecientes = [
  { t: "Horarios del receso de fin de año", para: "Todos los alumnos (248)", f: "8 dic", abiertos: "71%" },
  { t: "Nuevo intensivo de verano A1", para: "Interesados (320)", f: "2 dic", abiertos: "54%" },
  { t: "Encuesta de satisfacción de noviembre", para: "Todos los alumnos (241)", f: "30 nov", abiertos: "63%" },
];

export const biblioteca = [
  { t: "Fichas de vocabulario A1", tipo: "Ficha", nivel: "A1", usos: 14, autor: "Matteo Conti" },
  { t: "Audios de situaciones cotidianas", tipo: "Audio", nivel: "A2", usos: 9, autor: "Escuela" },
  { t: "Il passato prossimo · presentación", tipo: "Presentación", nivel: "B1", usos: 11, autor: "Giulia Marchetti" },
  { t: "Modelos de examen CILS B2", tipo: "Examen", nivel: "B2", usos: 6, autor: "Lorenzo Bellini" },
  { t: "Cortos del cine italiano con guía", tipo: "Video", nivel: "B2", usos: 8, autor: "Giulia Marchetti" },
  { t: "Lecturas de actualidad", tipo: "Lectura", nivel: "C1", usos: 5, autor: "Lorenzo Bellini" },
];

export const certificadosEmitidos = [
  { n: "Mora Quiroga", nivel: "A2", f: "28 ago", codigo: "PRL-A2-2026-0871" },
  { n: "Sofía Ríos", nivel: "A2", f: "28 ago", codigo: "PRL-A2-2026-0877" },
  { n: "Hernán Díaz", nivel: "B2", f: "15 jul", codigo: "PRL-B2-2026-0640" },
  { n: "Paula Núñez", nivel: "B1", f: "30 jun", codigo: "PRL-B1-2026-0533" },
];

export const reportes = {
  retencion: [
    { m: "Jul", v: 91 },
    { m: "Ago", v: 93 },
    { m: "Sep", v: 92 },
    { m: "Oct", v: 94 },
    { m: "Nov", v: 95 },
    { m: "Dic", v: 96 },
  ],
  horasDocente: [
    { n: "Matteo Conti", h: 58 },
    { n: "Giulia Marchetti", h: 46 },
    { n: "Lorenzo Bellini", h: 39 },
  ],
  satisfaccion: [
    { t: "Docentes", v: 4.9 },
    { t: "Plataforma", v: 4.6 },
    { t: "Materiales", v: 4.5 },
    { t: "Horarios", v: 4.3 },
  ],
};
