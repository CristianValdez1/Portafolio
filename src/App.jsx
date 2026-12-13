import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { CONTACTO, DESTACADO, OTROS, CODIGO, CICLO, MODULOS, DATOS, TECNOLOGIAS } from "./datos.js";

// Etiquetas de colores por tecnología (las mismas del perfil de GitHub).
const INSIGNIAS = {
  ".NET": "https://img.shields.io/badge/.NET-512BD4?style=flat-square&logo=dotnet&logoColor=white",
  React: "https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB",
  PostgreSQL: "https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white",
  Docker: "https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white",
  JavaScript: "https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=000",
  PWA: "https://img.shields.io/badge/PWA-5A0FC8?style=flat-square&logo=pwa&logoColor=white",
  "C#": "https://img.shields.io/badge/C%23-239120?style=flat-square&logo=csharp&logoColor=white",
  xUnit: "https://img.shields.io/badge/xUnit-512BD4?style=flat-square",
};
const ICONOS = [
  ["cs", "C#"], ["dotnet", ".NET"], ["postgres", "PostgreSQL"], ["react", "React"], ["js", "JavaScript"],
  ["html", "HTML"], ["css", "CSS"], ["vite", "Vite"], ["docker", "Docker"], ["linux", "Linux"],
  ["git", "Git"], ["github", "GitHub"], ["kotlin", "Kotlin"], ["androidstudio", "Android"], ["vscode", "VS Code"],
];

// El botón se inclina hacia donde está el mouse: esquina derecha, se va a la derecha; arriba, hacia arriba.
function inclinar(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  el.style.setProperty("--ry", `${(x * 30).toFixed(1)}deg`);
  el.style.setProperty("--rx", `${(-y * 30).toFixed(1)}deg`);
  el.style.setProperty("--brillo-x", `${((x + 0.5) * 100).toFixed(0)}%`);
  el.style.setProperty("--brillo-y", `${((y + 0.5) * 100).toFixed(0)}%`);
}
function soltar(e) {
  const el = e.currentTarget;
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
}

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
        <p className="rotulo">Desarrollador web Full Stack · Perú</p>
        <h1>Construyo sistemas web a la medida de tu negocio.</h1>
        <p className="bajada">
          Trabajo con .NET, React y PostgreSQL y me adapto a lo que necesitas: sistemas de venta, inventarios, paneles de control, facturación electrónica o apps web. Mi sistema principal funciona todos los días en una tienda real, con dinero de verdad.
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
            <article key={o.nombre} className="otro">
              <a className="otro-demo" href={o.demo} target="_blank" rel="noreferrer">
                <figure><img src={o.img} alt={o.nombre} loading="lazy" /></figure>
                <h3>{o.nombre} <ArrowUpRight size={22} /></h3>
                <p>{o.texto}</p>
              </a>
              <Insignias lista={o.tecnologias} />
              <div className="otro-acciones">
                <a className="enlace" href={o.demo} target="_blank" rel="noreferrer">Probar la demo <ArrowUpRight size={16} /></a>
                <a className="enlace" href={o.repo} target="_blank" rel="noreferrer">Ver código <ArrowRight size={16} /></a>
              </div>
            </article>
          ))}
        </div>

        <article className="codigo">
          <div>
            <p className="rotulo">Código para revisar</p>
            <h3>{CODIGO.nombre}</h3>
            <p>{CODIGO.texto}</p>
            <Insignias lista={CODIGO.tecnologias} />
            <div className="otro-acciones">
              <a className="enlace" href={CODIGO.repo} target="_blank" rel="noreferrer">Ver el código <ArrowUpRight size={16} /></a>
            </div>
          </div>
          <ul>
            {CODIGO.puntos.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </article>
      </div>
    </section>
  );
}

function Ciclo() {
  const [activo, setActivo] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActivo((a) => (a + 1) % CICLO.length), 2600);
    return () => clearInterval(t);
  }, []);
  const R = 132;
  const pos = (i) => {
    const ang = (i / CICLO.length) * Math.PI * 2 - Math.PI / 2;
    return [180 + R * Math.cos(ang), 180 + R * Math.sin(ang)];
  };
  const paso = CICLO[activo];
  return (
    <div className="ciclo">
      <p className="ciclo-titulo">Cada módulo pasa por este ciclo</p>
      <svg viewBox="0 0 360 360" className="ciclo-svg" aria-hidden="true">
        <circle cx="180" cy="180" r={R} className="ciclo-riel" />
        <circle cx="180" cy="180" r={R} className="ciclo-avance" style={{ strokeDashoffset: 830 - (830 * (activo + 1)) / CICLO.length }} />
        {CICLO.map((c, i) => {
          const [x, y] = pos(i);
          return (
            <g key={c.titulo} className={"nodo" + (i === activo ? " on" : i < activo ? " hecho" : "")} onClick={() => setActivo(i)}>
              <circle cx={x} cy={y} r="22" />
              <text x={x} y={y + 6} textAnchor="middle">{i + 1}</text>
            </g>
          );
        })}
        <text x="180" y="174" textAnchor="middle" className="ciclo-centro-a">módulo</text>
        <text x="180" y="204" textAnchor="middle" className="ciclo-centro-b">probado</text>
      </svg>
      <div className="ciclo-texto" key={activo}>
        <h3>{paso.titulo}</h3>
        <p>{paso.texto}</p>
      </div>
      <div className="ciclo-botones" role="tablist" aria-label="Pasos del ciclo">
        {CICLO.map((c, i) => (
          <button key={c.titulo} role="tab" aria-selected={i === activo} className={i === activo ? "on" : ""} onClick={() => setActivo(i)}>
            {c.titulo}
          </button>
        ))}
      </div>
    </div>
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


        <div className="trabajo">
        <Ciclo />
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
      </div>
    </section>
  );
}

function Herramientas() {
  return (
    <section className="banda clara">
      <div className="contenido herramientas">
        <p className="rotulo">Con qué trabajo</p>
        <h2>Herramientas que domino y uso en proyectos reales.</h2>
        <ul className="iconos">
          {ICONOS.map(([id, nombre]) => (
            <li key={id} className="icono" tabIndex={0} onPointerMove={inclinar} onPointerLeave={soltar}>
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
        {estado === "error" && <p className="aviso error" role="alert">No se pudo enviar. Inténtalo de nuevo en un momento.</p>}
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
