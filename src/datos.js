// Todo el contenido de la página vive aquí: cambiar un texto no toca el diseño.

export const CONTACTO = {
  github: "https://github.com/CristianValdez1",
  workana: "https://www.workana.com/",
};

export const DESTACADO = {
  nombre: "AgroCaja",
  tipo: "Sistema de punto de venta para agrotiendas",
  resumen:
    "Una tienda agropecuaria lo usa todos los días para vender, cobrar, facturar y controlar su stock. Lo hice de punta a punta: base de datos, servidor, pantallas, pruebas e instalación.",
  demo: "https://agroventas-demo.netlify.app/",
  repo: "https://github.com/CristianValdez1/agroventas-demo",
  tecnologias: [".NET", "React", "PostgreSQL", "Docker"],
  pantallas: [
    { id: "tablero", nombre: "Tablero", img: "/img/05-agro-tablero-admin.png", texto: "El dueño ve en una pantalla lo que vendió, lo que ganó y lo que necesita su atención." },
    { id: "venta", nombre: "Venta", img: "/img/02-agro-venta.png", texto: "Hasta 4 ventas a la vez. El saco va en dorado, lo suelto en verde, con 3 precios por producto." },
    { id: "cobro", nombre: "Cobro", img: "/img/03-agro-cobro.png", texto: "Cobro en 3 pasos: cliente, forma de pago y vuelto. Efectivo, Yape, tarjeta o crédito." },
    { id: "ticket", nombre: "Comprobante", img: "/img/04-agro-ticket.png", texto: "Boleta o factura electrónica con QR y el total en letras, lista para SUNAT." },
    { id: "plata", nombre: "Dinero", img: "/img/06-agro-plata-admin.png", texto: "Dónde está cada sol: caja, banco, Yape y caja fuerte, con cada movimiento registrado." },
  ],
  puntos: [
    "Caja por turnos con cuadre al cerrar",
    "Inventario con kardex y costo promedio",
    "Boleta y factura electrónica",
    "Créditos con tope y vencimiento",
    "Compras y deudas con proveedores",
    "Reportes de ventas y ganancia",
  ],
};

export const OTROS = [
  {
    nombre: "ParqueTI · Gestión de equipos TI",
    texto: "Parque informático de una institución: cada equipo con su historial completo, asignaciones, mantenimientos con cambio de piezas y tickets de soporte.",
    img: "/img/09-gestion-ti.png",
    tecnologias: [".NET", "React", "PostgreSQL"],
    demo: "https://gestiontidemo.netlify.app/",
    repo: "https://github.com/CristianValdez1/gestion-ti-demo",
  },
  {
    nombre: "Préstamos y aportes",
    texto: "App que se instala en el celular para pedir apoyo, registrar quién aportó y confirmar cada devolución.",
    img: "/img/10-prestamos.png",
    tecnologias: ["JavaScript", "PWA"],
    demo: "https://prestamo-demo.netlify.app/",
    repo: "https://github.com/CristianValdez1/prestamos-demo",
  },
];

// El código para revisar: el mismo patrón del sistema real, aplicado a un módulo.
export const CODIGO = {
  nombre: "AgroCaja · Arquitectura en capas",
  texto: "Así estructuro mis proyectos en .NET y React. Un módulo completo de punta a punta, con el mismo patrón que uso en los sistemas reales, que son privados.",
  repo: "https://github.com/CristianValdez1/agrocaja-arquitectura",
  tecnologias: ["C#", ".NET", "PostgreSQL", "React", "Docker", "xUnit"],
  puntos: [
    "Capas separadas: Api, Negocio, Dominio y Datos",
    "Inicio de sesión con JWT, roles y permisos",
    "Errores claros con Result Pattern, sin excepciones",
    "Pruebas automáticas con xUnit",
    "Compila y prueba solo en cada cambio (GitHub Actions)",
    "Se levanta completo con Docker",
  ],
};

// Cómo trabajo: el sistema avanza por módulos, y cada módulo pasa por el mismo ciclo.
export const CICLO = [
  { titulo: "Conversamos", texto: "Te pregunto cómo trabajas y tú me preguntas lo que quieras." },
  { titulo: "Programo", texto: "Solo ese módulo, con las reglas de tu negocio." },
  { titulo: "Pruebo", texto: "Pruebas automáticas para que el dinero y el stock cuadren." },
  { titulo: "Te muestro", texto: "Lo usas funcionando, no en diapositivas." },
  { titulo: "Ajustamos", texto: "Corregimos lo que haga falta y recién pasamos al siguiente." },
];

export const MODULOS = [
  { nombre: "Seguridad", texto: "Usuarios, roles y permisos: cada quien ve solo lo que le toca." },
  { nombre: "Inventario", texto: "Productos, presentaciones, precios y stock mínimo." },
  { nombre: "Kardex", texto: "Cada entrada y salida registrada, con costo promedio." },
  { nombre: "Ventas y caja", texto: "Venta rápida, cobro con vuelto y caja por turnos." },
  { nombre: "Facturación", texto: "Boletas y facturas electrónicas enviadas a SUNAT." },
  { nombre: "Reportes", texto: "Lo vendido, lo ganado y dónde está cada sol." },
];

export const DATOS = [
  { valor: "1500+", texto: "pruebas automáticas en mi sistema principal" },
  { valor: "Diario", texto: "uso real en una tienda, con dinero de verdad" },
  { valor: "SUNAT", texto: "boletas y facturas electrónicas" },
];

export const TECNOLOGIAS = ["C#", ".NET", "ASP.NET Core", "Entity Framework", "PostgreSQL", "React", "JavaScript", "Vite", "Docker", "Linux", "Git", "Kotlin", "Android"];
