# Parliamo · Scuola di italiano online

Escuela de italiano 100% online con **aula virtual por grupo**: cada grupo tiene su link fijo de Google Meet o Microsoft Teams, materiales, tareas, grabaciones y progreso, en un solo lugar.

Proyecto de portfolio de **Graciela Barberi** (diseño y desarrollo).

**🌐 Sitio publicado:** https://parliamo-bay.vercel.app/

**📄 Caso de estudio:** https://parliamo-bay.vercel.app/caso-de-estudio

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) + React 19 + TypeScript
- Sass con CSS Modules y tokens de diseño (`styles/_tokens.scss`)
- Tipografía Plus Jakarta Sans, autoalojada con Fontsource
- Pensado para desplegarse en [Vercel](https://vercel.com)

## Estructura

```
app/
  layout.tsx          metadatos SEO, fuente y estilos globales
  page.tsx            home
components/home/      secciones de la home y su hoja de estilos
lib/contenido.ts      textos y datos de la home (fácil de editar)
styles/               tokens de diseño y estilos globales
```

Los textos entre corchetes en `lib/contenido.ts` (`[PRECIO]`, `[NOMBRE DOCENTE]`, etc.) son datos a completar.

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de producción
```

## Hoja de ruta

- [x] Home completa (dirección visual "Campus digital")
- [x] Plataforma interna completa (demo en `/plataforma`) con login simulado (email, Google y Microsoft), recuperación de contraseña y rutas protegidas por rol
  - Alumno: clases, reprogramar, grabaciones, materiales, tareas con grabación de audio, progreso, mensajes, certificados, pagos y perfil
  - Docente: grupos, calendario, asistencia, planificación, tareas, corrección, calificaciones (exportables), mensajes, grabaciones y disponibilidad
  - Escuela: cursos, grupos, inscripciones, personas, cobros, calendario escolar, comunicaciones, contenidos, certificados, reportes y configuración
  - Cuentas de prueba: `sofia@parliamo.com`, `giulia@parliamo.com`, `escuela@parliamo.com` · contraseña `parliamo`
- [ ] Páginas internas: cursos, docentes, precios, inscripción
- [ ] Imágenes propias
- [ ] Login de alumnos y docentes
- [ ] Integración real con Google Meet (Google Calendar API) y Microsoft Teams (Microsoft Graph)
