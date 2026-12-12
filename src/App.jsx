import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { CONTACTO, DESTACADO, OTROS, CICLO, MODULOS, DATOS, TECNOLOGIAS } from "./datos.js";

// Etiquetas de colores por tecnología (las mismas del perfil de GitHub).
const INSIGNIAS = {
  ".NET": "https://img.shields.io/badge/.NET-512BD4?style=flat-square&logo=dotnet&logoColor=white",
  React: "https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB",
  PostgreSQL: "https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white",
  Docker: "https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white",
  JavaScript: "https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=000",
  PWA: "https://img.shields.io/badge/PWA-5A0FC8?style=flat-square&logo=pwa&logoColor=white",
};
const ICONOS = [
  ["cs", "C#"], ["dotnet", ".NET"], ["postgres", "PostgreSQL"], ["react", "React"], ["js", "JavaScript"],
  ["html", "HTML"], ["css", "CSS"], ["vite", "Vite"], ["docker", "Docker"], ["linux", "Linux"],
  ["git", "Git"], ["github", "GitHub"], ["kotlin", "Kotlin"], ["androidstudio", "Android"], ["vscode", "VS Code"],
];

function Insignias({ lista }) {
  return (
    <p className="insignias">
      {lista.map((t) => (INSIGNIAS[t] ? <img key={t} src={INSIGNIAS[t]} alt={t} height="22" /> : <span key={t}>{t}</span>))}
    </p>
  );
}

function Encabezado() {
  return (
    <header className="encabezado">
      <a href="#inicio" className="marca">Cristian Valdez</a>
      <nav>
        <a href="#proyectos">Proyectos</a>
        <a href="#como-trabajo">Cómo trabajo</a>
        <a href="#contacto">Contacto</a>
      </nav>
    </header>
  );
}

function Portada() {
  return (
    <section className="portada" id="inicio">
      <div className="portada-texto">
        <p className="rotulo">Desarrollador Full Stack · .NET y React · Perú</p>
        <h1>Hago sistemas de venta, caja e inventario que un negocio usa todos los días.</h1>
        <p className="bajada">
          Mi sistema principal funciona en una tienda agropecuaria con dinero real: cobra, emite boletas y facturas electrónicas y lleva el stock al día.
        </p>
        <div className="acciones">
          <a className="boton" href={DESTACADO.demo} target="_blank" rel="noreferrer">Probar la demo <ArrowUpRight size={18} /></a>
          <a className="enlace" href="#contacto">Escribirme <ArrowRight size={18} /></a>
        </div>
      </div>
      <figure className="portada-foto">
        <img src="/img/05-agro-tablero-admin.png" alt="Tablero del administrador en AgroCaja" />
        <figcaption>AgroCaja · tablero del administrador</figcaption>
      </figure>
    </section>
  );
}

function Datos() {
  return (
    <section className="datos">
      {DATOS.map((d) => (
        <div key={d.valor}>
          <b>{d.valor.replace("+", "")}{d.valor.includes("+") && <i>+</i>}</b>
          <span>{d.texto}</span>
        </div>
      ))}
    </section>
  );
}

function Destacado() {
  const [actual, setActual] = useState(DESTACADO.pantallas[0].id);
  const p = DESTACADO.pantallas.find((x) => x.id === actual);
  return (
    <section className="banda clara" id="proyectos">
      <div className="contenido">
        <div className="cabeza">
          <p className="rotulo">Proyecto principal</p>
          <h2>{DESTACADO.nombre}, {DESTACADO.tipo.toLowerCase()}</h2>
          <p className="bajada">{DESTACADO.resumen}</p>
        </div>

        <div className="pestanas" role="tablist" aria-label="Pantallas del sistema">
          {DESTACADO.pantallas.map((x) => (
            <button key={x.id} role="tab" aria-selected={x.id === actual} className={x.id === actual ? "on" : ""} onClick={() => setActual(x.id)}>
              {x.nombre}
            </button>
          ))}
        </div>

        <div className="vitrina">
          <figure className="pantalla" key={p.id}>
            <img src={p.img} alt={`Pantalla ${p.nombre} de AgroCaja`} />
          </figure>
          <aside>
            <p className="explica">{p.texto}</p>
            <ul className="puntos">
              {DESTACADO.puntos.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <Insignias lista={DESTACADO.tecnologias} />
            <div className="acciones">
              <a className="boton oscuro" href={DESTACADO.demo} target="_blank" rel="noreferrer">Probar la demo <ArrowUpRight size={18} /></a>
              <a className="enlace" href={DESTACADO.repo} target="_blank" rel="noreferrer">Ver en GitHub <ArrowRight size={18} /></a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Otros() {
  return (
    <section className="banda">
      <div className="contenido">
        <p className="rotulo">Otros proyectos</p>
        <div className="otros">
          {OTROS.map((o) => (
            <a key={o.nombre} className="otro" href={o.repo} target="_blank" rel="noreferrer">
              <figure><img src={o.img} alt={o.nombre} loading="lazy" /></figure>
              <h3>{o.nombre} <ArrowUpRight size={22} /></h3>
              <p>{o.texto}</p>
              <Insignias lista={o.tecnologias} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function ComoTrabajo() {
  const lista = useRef(null);
  const [avance, setAvance] = useState(0);
  // Los módulos se van marcando como entregados mientras bajas: el sistema crece por partes.
  useEffect(() => {
    const calc = () => {
      const el = lista.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setAvance(Math.max(0, Math.min(1, (innerHeight * 0.7 - r.top) / r.height)));
    };
    calc();
    addEventListener("scroll", calc, { passive: true });
    addEventListener("resize", calc);
    return () => { removeEventListener("scroll", calc); removeEventListener("resize", calc); };
  }, []);
  const hechos = Math.round(avance * MODULOS.length);

  return (
    <section className="banda" id="como-trabajo">
      <div className="contenido">
        <div className="cabeza">
          <p className="rotulo">Cómo trabajo</p>
          <h2>Por módulos, uno a la vez, cada uno probado.</h2>
          <p className="bajada">No entrego todo al final. El sistema crece por partes, y cada parte pasa por el mismo ciclo antes de seguir con la siguiente.</p>
        </div>

        <ol className="ciclo">
          {CICLO.map((c, i) => (
            <li key={c.titulo}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <h3>{c.titulo}</h3>
              <p>{c.texto}</p>
            </li>
          ))}
        </ol>

        <ol className="modulos" ref={lista}>
          {MODULOS.map((m, i) => (
            <li key={m.nombre} className={i < hechos ? "listo" : ""}>
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{m.nombre}</h3>
              <p>{m.texto}</p>
              <span className="estado">{i < hechos ? "✓ Probado y entregado" : "En cola"}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Herramientas() {
  return (
    <section className="banda clara">
      <div className="contenido herramientas">
        <p className="rotulo">Con qué trabajo</p>
        <ul className="iconos">
          {ICONOS.map(([id, nombre]) => (
            <li key={id} className="icono" tabIndex={0}>
              <img src={`https://skillicons.dev/icons?i=${id}`} alt="" width="56" height="56" loading="lazy" />
              <span>{nombre}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// El formulario lo recibe Netlify Forms y lo reenvía al correo del dueño del sitio.
function VentanaContacto({ abierta, cerrar }) {
  const ref = useRef(null);
  const [estado, setEstado] = useState("listo");
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (abierta && !d.open) { setEstado("listo"); d.showModal(); }
    if (!abierta && d.open) d.close();
  }, [abierta]);

  async function enviar(e) {
    e.preventDefault();
    const datos = new FormData(e.target);
    setEstado("enviando");
    try {
      const r = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(datos).toString(),
      });
      if (!r.ok) throw new Error(r.status);
      setEstado("enviado");
      e.target.reset();
    } catch {
      setEstado("error");
    }
  }

  return (
    <dialog ref={ref} className="dialogo" onClose={cerrar} onClick={(e) => e.target === ref.current && cerrar()}>
      <form name="contacto" method="POST" onSubmit={enviar}>
        <input type="hidden" name="form-name" value="contacto" />
        <p className="oculto"><label>No llenar <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
        <div className="dialogo-cabeza">
          <h3>Escríbeme</h3>
          <button type="button" className="cerrar" aria-label="Cerrar" onClick={cerrar}><X size={22} /></button>
        </div>
        <label className="campo" htmlFor="c-nombre">Tu nombre
          <input id="c-nombre" name="nombre" required autoComplete="name" />
        </label>
        <label className="campo" htmlFor="c-correo">Tu correo
          <input id="c-correo" name="correo" type="email" required autoComplete="email" />
        </label>
        <label className="campo" htmlFor="c-mensaje">¿Qué necesitas?
          <textarea id="c-mensaje" name="mensaje" required placeholder="Cuéntame de tu negocio y qué te gustaría que haga el sistema." />
        </label>
        {estado === "enviado" && <p className="aviso ok" role="status">Mensaje enviado. Te respondo pronto a tu correo.</p>}
        {estado === "error" && <p className="aviso error" role="alert">No se pudo enviar. Escríbeme directo a {CONTACTO.correo}.</p>}
        <button className="boton oscuro" type="submit" disabled={estado === "enviando"}>
          {estado === "enviando" ? "Enviando…" : "Enviar mensaje"} <ArrowRight size={18} />
        </button>
      </form>
    </dialog>
  );
}

function Contacto() {
  const [abierta, setAbierta] = useState(false);
  return (
    <section className="banda oscura" id="contacto">
      <div className="contenido">
        <p className="rotulo">Contacto</p>
        <h2>¿Tu negocio necesita un sistema propio?</h2>
        <p className="bajada">Cuéntame cómo trabajas hoy. Te respondo con cómo lo resolvería, cuánto tiempo toma y qué hace falta.</p>
        <div className="acciones-contacto">
          <button className="boton" onClick={() => setAbierta(true)}>Contáctame <ArrowRight size={18} /></button>
          <a className="enlace" href={`mailto:${CONTACTO.correo}`}>{CONTACTO.correo}</a>
          <a className="enlace" href={CONTACTO.github} target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
      <VentanaContacto abierta={abierta} cerrar={() => setAbierta(false)} />
    </section>
  );
}

export default function App() {
  return (
    <>
      <Encabezado />
      <main>
        <Portada />
        <Datos />
        <Destacado />
        <Otros />
        <ComoTrabajo />
        <Herramientas />
        <Contacto />
      </main>
      <footer className="pie">
        <span>© {new Date().getFullYear()} Cristian Valdez</span>
        <span>Hecho con React</span>
      </footer>
    </>
  );
}
