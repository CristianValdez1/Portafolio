import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Mail, Github, Play, ShieldCheck, Receipt, Sparkles, Menu, X } from "lucide-react";
import { CONTACTO, DESTACADO, OTROS, PASOS, DATOS, TECNOLOGIAS } from "./datos.js";

// Aparece suave cuando entra en pantalla. Sin JavaScript o con movimiento reducido, todo se ve igual.
function useAparecer() {
  useEffect(() => {
    const els = document.querySelectorAll(".aparece");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((e) => e.classList.add("visto"));
      return;
    }
    const io = new IntersectionObserver(
      (entradas) => entradas.forEach((en) => en.isIntersecting && (en.target.classList.add("visto"), io.unobserve(en.target))),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

function Navegador({ src, alt, className = "" }) {
  return (
    <div className={"navegador " + className}>
      <div className="barra-nav">
        <i /><i /><i />
        <span>agroventas-demo.netlify.app</span>
      </div>
      <img src={src} alt={alt} loading="lazy" />
    </div>
  );
}

function Encabezado() {
  const [abierto, setAbierto] = useState(false);
  const [bajo, setBajo] = useState(false);
  useEffect(() => {
    const f = () => setBajo(scrollY > 24);
    f();
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  const links = [["#proyectos", "Proyectos"], ["#como-trabajo", "Cómo trabajo"], ["#contacto", "Contacto"]];
  return (
    <header className={"encabezado" + (bajo ? " bajo" : "")}>
      <a href="#inicio" className="marca" aria-label="Inicio">
        <span className="monograma">cv</span>
        <span>Cristian Valdez</span>
      </a>
      <nav className={abierto ? "abierto" : ""}>
        {links.map(([h, t]) => (
          <a key={h} href={h} onClick={() => setAbierto(false)}>{t}</a>
        ))}
        <a className="boton oro chico" href={`mailto:${CONTACTO.correo}`}>Hablemos</a>
      </nav>
      <button className="hamburguesa" aria-label="Abrir menú" aria-expanded={abierto} onClick={() => setAbierto(!abierto)}>
        {abierto ? <X /> : <Menu />}
      </button>
    </header>
  );
}

function Portada() {
  const escena = useRef(null);
  // Inclinación suave del tablero según el mouse (solo en pantallas con mouse).
  useEffect(() => {
    const el = escena.current;
    if (!el || !matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    let raf = 0;
    const mover = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${(x * 8).toFixed(2)}deg`);
      });
    };
    const salir = () => { el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); };
    el.addEventListener("pointermove", mover);
    el.addEventListener("pointerleave", salir);
    return () => { el.removeEventListener("pointermove", mover); el.removeEventListener("pointerleave", salir); };
  }, []);

  return (
    <section className="portada" id="inicio">
      <div className="portada-texto">
        <p className="sello-disponible"><span className="punto" /> Disponible para proyectos freelance</p>
        <h1>
          Sistemas que un negocio <em>usa todos los días.</em>
        </h1>
        <p className="bajada">
          Soy Cristian Valdez, desarrollador Full Stack con .NET y React. Hago sistemas de venta, caja, inventario y facturación electrónica que funcionan con dinero real.
        </p>
        <div className="acciones">
          <a className="boton oro" href={DESTACADO.demo} target="_blank" rel="noreferrer"><Play size={18} /> Probar la demo</a>
          <a className="boton fantasma" href="#proyectos">Ver proyectos <ArrowUpRight size={18} /></a>
        </div>
      </div>

      <div className="escena" ref={escena}>
        <div className="halo-oro" />
        <div className="inclina">
          <Navegador src="/img/05-agro-tablero-admin.png" alt="Tablero del sistema AgroCaja" className="principal" />
          <div className="ficha f1"><Receipt size={18} /><div><b>S/ 456.00</b><small>Venta cobrada</small></div></div>
          <div className="ficha f2"><ShieldCheck size={18} /><div><b>Enviado a SUNAT</b><small>Boleta B001-001533</small></div></div>
          <div className="ficha f3"><Sparkles size={18} /><div><b>1500+ pruebas</b><small>automáticas, en verde</small></div></div>
        </div>
      </div>
    </section>
  );
}

function Cinta() {
  const lista = [...TECNOLOGIAS, ...TECNOLOGIAS];
  return (
    <div className="cinta" aria-label="Tecnologías">
      <div className="cinta-pista">
        {lista.map((t, i) => (
          <span key={i} aria-hidden={i >= TECNOLOGIAS.length}>{t}<i>✦</i></span>
        ))}
      </div>
    </div>
  );
}

function Destacado() {
  const [actual, setActual] = useState(DESTACADO.pantallas[0].id);
  const p = DESTACADO.pantallas.find((x) => x.id === actual);
  return (
    <section className="seccion" id="proyectos">
      <div className="titulo-seccion aparece">
        <p className="antetitulo">Proyecto principal</p>
        <h2>{DESTACADO.nombre}: <em>{DESTACADO.tipo.toLowerCase()}</em></h2>
        <p className="bajada">{DESTACADO.resumen}</p>
      </div>

      <div className="destacado aparece">
        <div className="pestanas" role="tablist" aria-label="Pantallas del sistema">
          {DESTACADO.pantallas.map((x) => (
            <button key={x.id} role="tab" aria-selected={x.id === actual} className={x.id === actual ? "on" : ""} onClick={() => setActual(x.id)}>
              {x.nombre}
            </button>
          ))}
        </div>
        <div className="vitrina">
          <Navegador key={p.id} src={p.img} alt={`Pantalla ${p.nombre} de AgroCaja`} className="cambia" />
          <aside className="vitrina-lado">
            <p className="explica" key={p.id + "t"}>{p.texto}</p>
            <ul className="puntos">
              {DESTACADO.puntos.map((t) => (
                <li key={t}><Check size={16} />{t}</li>
              ))}
            </ul>
            <div className="etiquetas">{DESTACADO.tecnologias.map((t) => <span key={t}>{t}</span>)}</div>
            <div className="acciones">
              <a className="boton oro" href={DESTACADO.demo} target="_blank" rel="noreferrer"><Play size={18} /> Probar la demo</a>
              <a className="boton fantasma" href={DESTACADO.repo} target="_blank" rel="noreferrer"><Github size={18} /> Ver detalles</a>
            </div>
          </aside>
        </div>
      </div>

      <div className="datos aparece">
        {DATOS.map((d) => (
          <div key={d.valor}><b>{d.valor}</b><span>{d.texto}</span></div>
        ))}
      </div>

      <div className="otros">
        {OTROS.map((o) => (
          <a key={o.nombre} className="tarjeta-proyecto aparece" href={o.repo} target="_blank" rel="noreferrer">
            <div className="foto"><img src={o.img} alt={o.nombre} loading="lazy" /></div>
            <div className="tarjeta-texto">
              <h3>{o.nombre} <ArrowUpRight size={20} /></h3>
              <p>{o.texto}</p>
              <div className="etiquetas">{o.tecnologias.map((t) => <span key={t}>{t}</span>)}</div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function ComoTrabajo() {
  return (
    <section className="seccion claro" id="como-trabajo">
      <div className="titulo-seccion aparece">
        <p className="antetitulo">Cómo trabajo</p>
        <h2>De la idea al sistema funcionando, <em>sin sorpresas.</em></h2>
      </div>
      <ol className="pasos">
        {PASOS.map((p, i) => (
          <li key={p.titulo} className="aparece" style={{ transitionDelay: `${i * 90}ms` }}>
            <span className="numero">{i + 1}</span>
            <h3>{p.titulo}</h3>
            <p>{p.texto}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Contacto() {
  return (
    <section className="seccion contacto" id="contacto">
      <div className="contacto-caja aparece">
        <h2>¿Tu negocio necesita <em>un sistema propio?</em></h2>
        <p className="bajada">Cuéntame cómo trabajas hoy y te digo cómo lo resolvería, cuánto tiempo toma y qué necesitas. Sin compromiso.</p>
        <div className="acciones centro">
          <a className="boton oro grande" href={`mailto:${CONTACTO.correo}`}><Mail size={20} /> {CONTACTO.correo}</a>
          <a className="boton fantasma grande" href={CONTACTO.github} target="_blank" rel="noreferrer"><Github size={20} /> GitHub</a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  useAparecer();
  return (
    <>
      <Encabezado />
      <main>
        <Portada />
        <Cinta />
        <Destacado />
        <ComoTrabajo />
        <Contacto />
      </main>
      <footer className="pie">
        <span>© {new Date().getFullYear()} Cristian Valdez</span>
        <span>Hecho con React</span>
      </footer>
    </>
  );
}
