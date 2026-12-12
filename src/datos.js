// Todo el contenido de la página vive aquí: cambiar un texto no toca el diseño.

export const CONTACTO = {
  correo: "cristianeloyvaldez@gmail.com",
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
    nombre: "Gestión de equipos TI",
    texto: "Inventario tecnológico de una institución: equipos, asignación al personal, mantenimientos y tickets de soporte.",
    img: "/img/09-gestion-ti.png",
    tecnologias: [".NET", "React", "PostgreSQL"],
    repo: "https://github.com/CristianValdez1/gestion-ti-demo",
  },
  {
    nombre: "Préstamos en familia",
    texto: "App que se instala en el celular para pedir apoyo, registrar quién aportó y confirmar cada devolución.",
    img: "/img/10-prestamos.png",
    tecnologias: ["JavaScript", "PWA"],
    repo: "https://github.com/CristianValdez1/prestamos-demo",
  },
];

export const PASOS = [
  { titulo: "Entiendo tu negocio", texto: "Antes de programar, veo cómo trabajas hoy y qué te quita tiempo o dinero." },
  { titulo: "Diseño las pantallas", texto: "Pantallas claras, pensadas para quien las usa todo el día, aunque no sepa de computadoras." },
  { titulo: "Programo y pruebo", texto: "Cada regla importante lleva pruebas automáticas, para que el dinero y el stock siempre cuadren." },
  { titulo: "Te muestro avances", texto: "Ves el sistema funcionando cada pocos días y lo ajustamos sobre la marcha." },
  { titulo: "Instalo y acompaño", texto: "Lo dejo funcionando en tu servidor o en la nube, y te acompaño en los primeros días." },
];

export const DATOS = [
  { valor: "1500+", texto: "pruebas automáticas en mi sistema principal" },
  { valor: "Diario", texto: "uso real en una tienda, con dinero de verdad" },
  { valor: "SUNAT", texto: "boletas y facturas electrónicas" },
];

export const TECNOLOGIAS = ["C#", ".NET", "ASP.NET Core", "Entity Framework", "PostgreSQL", "React", "JavaScript", "Vite", "Docker", "Linux", "Git", "Kotlin", "Android"];
