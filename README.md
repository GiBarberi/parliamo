# Parliamo · Scuola di italiano online

Escuela de italiano 100% online con **aula virtual por grupo**: cada grupo tiene su link fijo de Google Meet o Microsoft Teams, materiales, tareas, grabaciones y progreso, en un solo lugar.

Proyecto de portfolio de **Graciela Barberi** (diseño y desarrollo).

**🌐 Sitio publicado:** https://parliamo-bay.vercel.app/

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
- [x] Plataforma interna (demo en `/plataforma`): inicio del alumno, reprogramar clase, inicio del docente y panel de la escuela
- [ ] Resto de pantallas internas: calendario, corrección, grabaciones, materiales, pagos
- [ ] Páginas internas: cursos, docentes, precios, inscripción
- [ ] Imágenes propias
- [ ] Login de alumnos y docentes
- [ ] Integración real con Google Meet (Google Calendar API) y Microsoft Teams (Microsoft Graph)
