"use client";

// Estado simulado de la plataforma: sesión, entregas, mensajes, configuraciones.
// Se guarda en el navegador para que la demo "recuerde" lo que hiciste.
// En producción esto lo resuelve el backend (base de datos + autenticación con Google o Microsoft).

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { Rol } from "@/lib/plataforma";
import { asistenciaAutomatica, disponibilidadInicial, inscripcionesIniciales, mensajesIniciales, type Mensaje } from "@/lib/demo";

export type Sesion = { email: string; nombre: string; rol: Rol; iniciales: string; recordar: boolean };

export type Estado = {
  sesion: Sesion | null;
  entregas: Record<string, { tipo: string; contenido: string; fecha: string }>;
  correcciones: Record<string, { nota: string; comentario: string; reentrega: boolean }>;
  mensajes: Record<string, Mensaje[]>;
  asistencia: Record<string, "presente" | "tarde" | "ausente">;
  asistenciaGuardada: boolean;
  disponibilidad: string[];
  vistos: string[];
  notifLeidas: Rol[];
  inscripciones: Record<string, string>;
  cobrosRecordados: string[];
  cobrosPagados: string[];
  gruposNuevos: { n: string; h: string; d: string; p: string; cupo: string }[];
  tareasNuevas: { id: string; t: string; grupo: string; vence: string; entregas: string }[];
  planPublicado: string[];
  grabacionesOcultas: string[];
  enviosNuevos: { t: string; para: string; f: string; abiertos: string }[];
  feriadosResueltos: string[];
  plan: "activo" | "pausado";
  integraciones: { google: boolean; microsoft: boolean };
  ajustes: Record<string, string | boolean>;
};

const inicial: Estado = {
  sesion: null,
  entregas: {},
  correcciones: {},
  mensajes: mensajesIniciales,
  asistencia: asistenciaAutomatica,
  asistenciaGuardada: false,
  disponibilidad: disponibilidadInicial,
  vistos: ["m5", "m6", "m7", "m8", "m9"],
  notifLeidas: [],
  inscripciones: Object.fromEntries(inscripcionesIniciales.map((i) => [i.id, i.estado])),
  cobrosRecordados: [],
  cobrosPagados: [],
  gruposNuevos: [],
  tareasNuevas: [],
  planPublicado: [],
  grabacionesOcultas: [],
  enviosNuevos: [],
  feriadosResueltos: [],
  plan: "activo",
  integraciones: { google: true, microsoft: true },
  ajustes: {
    zona: "America/Buenos_Aires",
    idioma: "es",
    notifEmail: true,
    notifWhatsapp: false,
    notifPlataforma: true,
    recordatorio24: true,
    recordatorio15: true,
    oscuro: false,
    textoGrande: false,
    horasCambio: "24",
    cambiosMes: "2",
    cancelaEscuela: "credito",
    graba: true,
    dosPasos: false,
  },
};

const CLAVE = "parliamo-demo-v1";

type Ctx = {
  estado: Estado;
  listo: boolean;
  set: (fn: (e: Estado) => Partial<Estado>) => void;
  aviso: (texto: string) => void;
  salir: () => void;
  reiniciar: () => void;
};

const Contexto = createContext<Ctx | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [estado, setEstado] = useState<Estado>(inicial);
  const [listo, setListo] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const guardado = localStorage.getItem(CLAVE) ?? sessionStorage.getItem(CLAVE);
      if (guardado) setEstado({ ...inicial, ...JSON.parse(guardado) });
    } catch {
      // Sin almacenamiento disponible: la demo funciona igual, sin recordar.
    }
    setListo(true);
  }, []);

  useEffect(() => {
    if (!listo) return;
    try {
      const datos = JSON.stringify(estado);
      // "Recordarme" guarda la sesión aunque se cierre el navegador; si no, solo mientras dure la pestaña.
      if (estado.sesion?.recordar === false) {
        sessionStorage.setItem(CLAVE, datos);
        localStorage.removeItem(CLAVE);
      } else {
        localStorage.setItem(CLAVE, datos);
      }
    } catch {
      // Ignorado a propósito.
    }
  }, [estado, listo]);

  const set = useCallback((fn: (e: Estado) => Partial<Estado>) => {
    setEstado((e) => ({ ...e, ...fn(e) }));
  }, []);

  const aviso = useCallback((texto: string) => {
    setToast(texto);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const salir = useCallback(() => setEstado((e) => ({ ...e, sesion: null })), []);
  const reiniciar = useCallback(() => setEstado({ ...inicial, sesion: null }), []);

  const valor = useMemo(() => ({ estado, listo, set, aviso, salir, reiniciar }), [estado, listo, set, aviso, salir, reiniciar]);

  return (
    <Contexto.Provider value={valor}>
      {children}
      <div
        role="status"
        aria-live="polite"
        style={{
          position: "fixed",
          left: "50%",
          bottom: 24,
          transform: `translate(-50%, ${toast ? "0" : "calc(100% + 40px)"})`,
          visibility: toast ? "visible" : "hidden",
          transition: "transform 0.25s, visibility 0.25s",
          background: "#0B1F3A",
          color: "#fff",
          padding: "14px 20px",
          borderRadius: 14,
          fontSize: 14,
          fontWeight: 700,
          boxShadow: "0 16px 40px rgba(11,31,58,0.3)",
          zIndex: 100,
          maxWidth: "calc(100vw - 32px)",
        }}
      >
        {toast}
      </div>
    </Contexto.Provider>
  );
}

export function useDemo() {
  const c = useContext(Contexto);
  if (!c) throw new Error("useDemo debe usarse dentro de DemoProvider");
  return c;
}
