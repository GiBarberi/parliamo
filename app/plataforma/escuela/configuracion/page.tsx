"use client";

import Shell from "@/components/plataforma/Shell";
import { useDemo } from "@/components/plataforma/Demo";
import { Campo, Encabezado, Interruptor, Tarjeta } from "@/components/plataforma/ui";
import s from "@/components/plataforma/plataforma.module.scss";
import u from "@/components/plataforma/ui.module.scss";

export default function Configuracion() {
  const { estado, set, aviso } = useDemo();
  const a = estado.ajustes;
  const ajustar = (k: string, v: string | boolean) => set((e) => ({ ajustes: { ...e.ajustes, [k]: v } }));
  const integrar = (k: "google" | "microsoft", v: boolean) => {
    set((e) => ({ integraciones: { ...e.integraciones, [k]: v } }));
    aviso(v ? `Conectaste ${k === "google" ? "Google Workspace" : "Microsoft 365"}` : "Integración desconectada: los grupos nuevos no van a tener link automático");
  };

  return (
    <Shell rol="escuela">
      <Encabezado fecha="Reglas de la escuela, integraciones y marca" titulo="Configuración" />
      <div className={u.grilla2}>
        <Tarjeta titulo="Integraciones">
          <Interruptor
            etiqueta="Google Workspace"
            detalle="Crea el link de Meet de cada grupo, los eventos del calendario y guarda las grabaciones en Drive"
            valor={estado.integraciones.google}
            onChange={(v) => integrar("google", v)}
          />
          <Interruptor
            etiqueta="Microsoft 365"
            detalle="Crea reuniones de Teams, eventos de Outlook y guarda las grabaciones en OneDrive"
            valor={estado.integraciones.microsoft}
            onChange={(v) => integrar("microsoft", v)}
          />
          <Interruptor etiqueta="Grabar todas las clases" detalle="Con aviso de consentimiento al inicio" valor={!!a.graba} onChange={(v) => ajustar("graba", v)} />
          <p className={u.texto}>En la versión real, al activarlas se abre la autorización de Google o Microsoft (OAuth) con la cuenta de la escuela.</p>
        </Tarjeta>
        <Tarjeta titulo="Política de cambios y cancelaciones">
          <div className={u.fila}>
            <Campo etiqueta="Aviso mínimo para reprogramar sin costo">
              {(id) => (
                <select id={id} value={String(a.horasCambio)} onChange={(e) => ajustar("horasCambio", e.target.value)}>
                  <option value="12">12 horas</option>
                  <option value="24">24 horas</option>
                  <option value="48">48 horas</option>
                </select>
              )}
            </Campo>
            <Campo etiqueta="Cambios por mes (individuales)">
              {(id) => (
                <select id={id} value={String(a.cambiosMes)} onChange={(e) => ajustar("cambiosMes", e.target.value)}>
                  {["1", "2", "3", "4"].map((n) => <option key={n}>{n}</option>)}
                </select>
              )}
            </Campo>
          </div>
          <Campo etiqueta="Si cancela el docente o la escuela">
            {(id) => (
              <select id={id} value={String(a.cancelaEscuela)} onChange={(e) => ajustar("cancelaEscuela", e.target.value)}>
                <option value="credito">La clase queda como crédito</option>
                <option value="repone">Se repone en otra fecha</option>
                <option value="reintegro">Se reintegra el dinero</option>
              </select>
            )}
          </Campo>
          <p className={s.notaVerde} style={{ margin: 0 }}>
            Hoy: reprogramar sin costo hasta {String(a.horasCambio)} h antes, {String(a.cambiosMes)} cambios por mes. Los alumnos ven estas reglas antes de confirmar.
          </p>
        </Tarjeta>
        <Tarjeta titulo="Marca y dominio">
          <Campo etiqueta="Nombre de la escuela">{(id) => <input id={id} defaultValue="Parliamo" />}</Campo>
          <Campo etiqueta="Dominio" ayuda="Para que tus alumnos entren a aula.tuescuela.com">{(id) => <input id={id} defaultValue="aula.parliamo.com" />}</Campo>
          <button type="button" className={u.botonChico} style={{ alignSelf: "flex-start" }} onClick={() => aviso("Guardamos la configuración")}>Guardar</button>
        </Tarjeta>
        <Tarjeta titulo="Seguridad y respaldo">
          <ul className={u.listaSimple}>
            <li><span>Copia de seguridad automática</span><b>Todos los días a las 3:00 · última hoy</b></li>
            <li><span>Registro de cambios</span><b>Quién cambió qué y cuándo</b></li>
            <li><span>Datos personales</span><b>Exportar o borrar a pedido (Ley 25.326)</b></li>
          </ul>
          <button type="button" className={u.botonChico} style={{ alignSelf: "flex-start" }} onClick={() => aviso("Simulación: registro de cambios de los últimos 30 días")}>Ver registro de cambios</button>
        </Tarjeta>
      </div>
    </Shell>
  );
}
