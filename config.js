// Hilvania: tienda de moda FICTICIA. Todos los datos son inventados.
// Es el único archivo que hay que tocar para adaptar la web a una tienda real.
window.NEGOCIO = {
  demo: true, // muestra la nota "datos ficticios" y desactiva el salto a Google
  nombre: "Hilvania",
  lema: "Ropa bien cosida, en colores que apetece repetir. Pruébatela sin prisa en la tienda.",
  ciudad: "Burgos",
  direccion: "Calle del Hilván 12, Burgos",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Burgos",
  resenaUrl: "",
  telefono: "947 000 000",
  // Vacío a propósito: WhatsApp abre el mensaje ya escrito y deja elegir
  // contacto, así la demo nunca escribe al número de un desconocido.
  whatsapp: "",
  instagram: "",
  urlPublica: "https://meziane-ouakli.github.io/moda-hilvania",

  // base: fondo de las bandas; claro: texto que va encima (oscuro, porque el rosa es claro)
  colores: { base: "#f8c3d5", acento: "#b8245a", claro: "#3b0f22" },

  horario: [
    { dias: "Lunes a viernes", d: [1, 2, 3, 4, 5], h: ["10:00", "20:30"] },
    { dias: "Sábado", d: [6], h: ["10:30", "14:30"] },
    { dias: "Domingo", d: [0], h: null },
  ],

  aviso: "",
  hoja: { servicios: "", horario: "", datos: "" },

  servicios: [
    { categoria: "Arreglos", servicio: "Bajo de pantalón o falda", descripcion: "Listo en dos días", minutos: 0, precio: 9 },
    { categoria: "Arreglos", servicio: "Ajuste de cintura", descripcion: "Con prueba en tienda", minutos: 0, precio: 14 },
    { categoria: "Con cita", servicio: "Asesoría de armario", descripcion: "Te preparamos un probador con tu talla", minutos: 45, precio: 25 },
    { categoria: "Con cita", servicio: "Look para un evento", descripcion: "De la prenda a los complementos", minutos: 60, precio: 35 },
  ],

  // dibujo: una de las siluetas de assets/prendas.js
  productos: [
    { id: "alba", nombre: "Vestido Alba", categoria: "Vestidos", dibujo: "vestido", detalle: "Viscosa con caída, largo midi", precio: 69, tallas: ["XS", "S", "M", "L"], colores: [["Frambuesa", "#c4315f"], ["Azul tinta", "#28407f"], ["Verde salvia", "#7f9f86"]], destacado: true },
    { id: "nora", nombre: "Vestido Nora", categoria: "Vestidos", dibujo: "vestido", detalle: "Punto fino, corte evasé", precio: 59, tallas: ["S", "M", "L", "XL"], colores: [["Mostaza", "#d79a1e"], ["Negro", "#2b2b30"]] },
    { id: "bruma", nombre: "Americana Bruma", categoria: "Chaquetas", dibujo: "americana", detalle: "Mezcla de lana, corte recto", precio: 95, tallas: ["S", "M", "L", "XL"], colores: [["Azul tinta", "#28407f"], ["Gris", "#8a9098"]], destacado: true },
    { id: "norte", nombre: "Abrigo Norte", categoria: "Chaquetas", dibujo: "abrigo", detalle: "Paño con forro, bolsillos hondos", precio: 139, tallas: ["S", "M", "L"], colores: [["Mostaza", "#d79a1e"], ["Verde botella", "#1f5a4b"], ["Negro", "#2b2b30"]], destacado: true },
    { id: "lago", nombre: "Camisa Lago", categoria: "Partes de arriba", dibujo: "camisa", detalle: "Popelín de algodón", precio: 39, tallas: ["XS", "S", "M", "L", "XL"], colores: [["Celeste", "#9cc3e0"], ["Rosa", "#eeb3c4"]] },
    { id: "trama", nombre: "Jersey Trama", categoria: "Partes de arriba", dibujo: "jersey", detalle: "Punto grueso, cuello redondo", precio: 49, tallas: ["S", "M", "L", "XL"], colores: [["Rosa", "#eeb3c4"], ["Verde salvia", "#7f9f86"], ["Azul tinta", "#28407f"]], destacado: true },
    { id: "ribera", nombre: "Pantalón Ribera", categoria: "Partes de abajo", dibujo: "pantalon", detalle: "Tiro alto, pierna ancha", precio: 55, tallas: ["36", "38", "40", "42", "44"], colores: [["Gris", "#8a9098"], ["Negro", "#2b2b30"], ["Verde botella", "#1f5a4b"]] },
    { id: "duna", nombre: "Falda Duna", categoria: "Partes de abajo", dibujo: "falda", detalle: "Plisada, cintura elástica", precio: 45, tallas: ["S", "M", "L"], colores: [["Verde salvia", "#7f9f86"], ["Frambuesa", "#c4315f"]] },
    { id: "plaza", nombre: "Bolso Plaza", categoria: "Complementos", dibujo: "bolso", detalle: "Asa corta y bandolera", precio: 42, tallas: ["Única"], colores: [["Frambuesa", "#c4315f"], ["Negro", "#2b2b30"]] },
    { id: "enero", nombre: "Bufanda Enero", categoria: "Complementos", dibujo: "bufanda", detalle: "Suave, con flecos", precio: 24, tallas: ["Única"], colores: [["Mostaza", "#d79a1e"], ["Celeste", "#9cc3e0"], ["Rosa", "#eeb3c4"]] },
  ],
};
