// Cada tema: [nombre, explicación, conceptos, horizonte 2027+, código, resultado]
const temas = [
["JavaScript","El lenguaje que da vida a la web. Responde a las acciones del usuario, valida formularios, actualiza datos sin recargar la página y crea menús y notificaciones. Corre en el navegador y, con Node.js, en servidores; también sirve para apps móviles y de escritorio.","Eventos|DOM|Asincronía|APIs","Interfaces más rápidas, IA ejecutándose en el propio navegador con WebGPU y asistentes que escriben y prueban código contigo.",`const horas = [2, 3, 5];
const total = horas.reduce((a, b) => a + b, 0);
console.log("Horas de estudio:", total);`,"Horas de estudio: 10"],
["TypeScript","JavaScript con tipos estáticos. Detecta errores antes de ejecutar y ordena proyectos grandes y equipos. Se transforma en JavaScript para funcionar en los mismos entornos.","Interfaces|Genéricos|Inferencia|Tipos propios","Los tipos sirven de red de seguridad para el código generado por IA, y el compilador nativo en Go acelera mucho las revisiones.",`interface Usuario { nombre: string; edad: number; }
const u: Usuario = { nombre: "Ana", edad: "veinte" };`,"Error: el tipo 'string' no se puede asignar a 'number'."],
["React","Biblioteca para crear interfaces con componentes reutilizables: menú, cursos, estudiantes, calificaciones o formularios. Las propiedades transmiten datos, el estado guarda lo que cambia y los Hooks reutilizan lógica.","Componentes|Props|Estado|Hooks","Componentes de servidor, optimización automática con React Compiler e interfaces que se adaptan a cada persona.",`function Saludo({ nombre }) {
  return <h1>Hola, {nombre}</h1>;
}
<Saludo nombre="Ana" />`,"Hola, Ana"],
["Node.js","Entorno que ejecuta JavaScript fuera del navegador. Su modelo de eventos y entrada/salida asíncrona atiende muchas solicitudes. Se usa en servidores, APIs, chats, microservicios y automatización; npm aporta miles de paquetes.","Servidores|Tiempo real|Microservicios|npm","Funciones en el borde de la red, ejecución directa de TypeScript y servicios que coordinan agentes de IA.",`import http from "node:http";
http.createServer((req, res) => res.end("Tienda activa")).listen(3000);`,"Servidor en http://localhost:3000 responde: Tienda activa"],
["Java","Lenguaje orientado a objetos, robusto y multiplataforma gracias a la JVM. Ofrece tipado estático, memoria automática, excepciones y concurrencia. Con Spring y Spring Boot impulsa banca y sistemas empresariales.","JVM|POO|Concurrencia|Spring Boot","Hilos virtuales para millones de tareas, arranque más rápido en la nube e integración de IA en sistemas empresariales.",`record Curso(String nombre, int creditos) {}
var c = new Curso("Java", 3);
System.out.println(c);`,"Curso[nombre=Java, creditos=3]"],
["Python","Sintaxis legible y enorme variedad de usos: web, automatización, datos, IA y ciencia. NumPy opera matrices, Pandas analiza datos, Matplotlib grafica, Scikit-learn, PyTorch y TensorFlow construyen modelos.","NumPy|Pandas|Matplotlib|Scikit-learn|PyTorch|TensorFlow","Lenguaje central para agentes de IA y robótica, con ejecución en paralelo real mediante el modo sin GIL.",`notas = [4.0, 4.5, 5.0]
print(f"Promedio: {sum(notas) / len(notas)}")`,"Promedio: 4.5"],
["R","Especializado en estadística y visualización científica: descriptiva, regresión, modelos predictivos y series de tiempo. Se usa en economía, biología, ingeniería y negocios.","ggplot2|dplyr|tidyr|Shiny","Tableros interactivos con asistentes de IA y análisis reproducibles que combinan R con Python.",`ventas <- c(10, 20, 30)
mean(ventas)`,"[1] 20"],
["PHP","Lenguaje del lado del servidor para contenido dinámico: formularios, sesiones, usuarios, archivos, APIs y bases de datos. En un inicio de sesión recibe las credenciales, las verifica y responde. Mueve gestores de contenido y tiendas en línea.","Formularios|Sesiones|APIs|Comercio","Tipado más estricto, compilación JIT, tareas asíncronas y modernización de millones de sitios.",`<?php
$nombre = "Ana";
echo "Bienvenida, $nombre";`,"Bienvenida, Ana"],
["Laravel","Framework de PHP con patrón MVC: los modelos manejan datos, las vistas la interfaz y los controladores las solicitudes. Incluye rutas, autenticación, autorización, validación, colas, correo y Eloquent ORM. Ideal para inventarios e informes.","MVC|Eloquent|Autenticación|Colas","Aplicaciones en tiempo real, despliegue en la nube y herramientas que conectan el proyecto con asistentes de IA.",`Route::get('/productos', function () {
    return Producto::where('stock', '>', 0)->get();
});`,"Devuelve en JSON los productos con existencias."],
["MySQL","Sistema gestor de bases de datos relacional. Organiza usuarios, productos, pedidos, pagos e inventario en tablas, con permisos, índices, transacciones y restricciones. Se integra con PHP, Laravel, Python, Java y Node.js.","Tablas|Índices|Permisos|Transacciones","Alta disponibilidad en la nube, búsqueda vectorial para IA y optimización automática de consultas.",`CREATE TABLE productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(80) NOT NULL
);`,"Tabla productos creada."],
["SQL","Lenguaje estructurado para definir, consultar y controlar datos. DDL (CREATE, ALTER, DROP) crea estructuras; DML (INSERT, UPDATE, DELETE) modifica; DQL (SELECT) consulta; DCL (GRANT, REVOKE) da permisos; TCL (COMMIT, ROLLBACK) controla transacciones.","DDL|DML|DQL|DCL|TCL","Consultas en lenguaje natural traducidas a SQL: saber leerlo seguirá siendo clave para verificarlas.",`SELECT nombre, correo
FROM usuarios
WHERE estado = 'activo';`,"Ana | ana@correo.com"],
["Bases de datos relacionales","Tablas conectadas por identificadores y reglas de integridad, que evitan duplicados. Un sistema académico relaciona estudiantes, profesores, asignaturas, matrículas y calificaciones.","Clave primaria|Clave foránea|Normalización|Índices|Transacciones","Servicios administrados, replicación, alta disponibilidad y bases distribuidas que escalan sin perder consistencia.",`SELECT e.nombre, m.nota
FROM estudiantes e
JOIN matriculas m ON m.estudiante_id = e.id;`,"Ana | 4.8"],
["Bases de datos NoSQL","Modelos flexibles y escalables. Documentales como MongoDB guardan datos tipo JSON; clave-valor como Redis asocian una clave a un valor; columnares agrupan familias de columnas; de grafos usan nodos y conexiones. Sirven en redes sociales, tiempo real y recomendaciones.","Documentos|Clave-valor|Columnas|Grafos","Bases multimodelo y vectoriales que dan memoria a los sistemas de IA.",`db.usuarios.insertOne({ nombre: "Ana", cursos: ["React", "SQL"] })`,"Documento insertado correctamente."],
["Android","Sistema operativo móvil basado en Linux. Da acceso a cámara, GPS, sensores, Bluetooth, Wi-Fi, notificaciones y ubicación. Se programa con Android Studio, el SDK y bibliotecas oficiales, en Kotlin o Java, para educación, salud y comercio.","Android Studio|SDK|Sensores|Biometría","IA en el dispositivo, dispositivos conectados, plegables, gafas inteligentes e identificación biométrica.",`Toast.makeText(context, "Clase guardada", Toast.LENGTH_SHORT).show()`,"Aviso en pantalla: Clase guardada"],
["Kotlin","Lenguaje moderno de JetBrains, conciso, tipado y seguro ante nulos. Admite objetos, funciones, extensiones y corrutinas, e interopera con Java. Se usa en Android, backend y multiplataforma.","Null safety|Corrutinas|Jetpack Compose|Multiplatform","Kotlin Multiplatform comparte lógica entre Android, iOS, web y escritorio, con interfaces declarativas.",`val nombre: String? = null
println(nombre ?: "Invitado")`,"Invitado"],
["APIs REST","Permiten que aplicaciones se comuniquen mediante recursos con URL y métodos HTTP: GET consulta, POST crea, PUT reemplaza, PATCH modifica y DELETE elimina. Usan JSON con autenticación y autorización.","GET|POST|PUT|PATCH|DELETE","APIs bien documentadas que también consumen agentes de IA, protegidas con permisos mínimos.",`const r = await fetch("/api/productos");
const productos = await r.json();`,'200 OK  [{"id":1,"nombre":"Teclado"}]'],
["GraphQL","Lenguaje de consulta para APIs y entorno que lo ejecuta. El cliente pide exactamente los campos que necesita; en una sola operación trae usuario, pedidos y productos.","Schema|Query|Mutation|Subscription","Federación de servicios en un solo grafo y esquemas que la IA puede explorar.",`query {
  usuario(id: 1) { nombre pedidos { total } }
}`,'{"usuario":{"nombre":"Ana","pedidos":[{"total":90}]}}'],
["Desarrollo frontend","La parte con la que interactúa el usuario. HTML estructura, CSS presenta, JavaScript da interacción, TypeScript añade tipos y React crea componentes; el diseño y la accesibilidad completan la experiencia, cuidando rendimiento y seguridad.","HTML|CSS|JavaScript|Accesibilidad|PWA","Interfaces inteligentes, personalizadas y multimodales: voz, texto, gestos e imagen.",`<button aria-label="Guardar cambios">Guardar</button>`,"Botón accesible para lectores de pantalla."],
["Desarrollo backend","Procesa solicitudes, valida datos, aplica reglas de negocio, gestiona sesiones y permisos, consulta bases de datos, integra servicios, registra operaciones y protege la información. En una compra verifica existencias y registra el pedido.","Validación|Autenticación|Reglas|Registros","Microservicios, nube sin servidor, automatización, APIs inteligentes y arquitecturas distribuidas.",`if (stock < cantidad) throw new Error("Sin existencias");
guardarPedido();`,"Pedido registrado."],
["Diseño y desarrollo de interfaces web","Une diseño visual, programación, experiencia de usuario y accesibilidad: jerarquía, tipografía, color, menús, botones, formularios, animaciones y componentes que funcionan en computador, tableta y móvil.","Jerarquía|Tipografía|Color|Responsive|Componentes","Diseños adaptativos, voz, accesibilidad avanzada e IA que ayuda a crear y evaluar prototipos.",`.tarjetas {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
}`,"Las tarjetas se reorganizan según el ancho de la pantalla."]
];

const $ = (id) => document.getElementById(id);
const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const limpiar = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

$("lista").innerHTML = temas.map(([nombre, texto, chips, futuro, codigo], i) => `
<article class="modulo">
  <button class="titulo" aria-expanded="false">${nombre}</button>
  <div class="panel"><div><div class="contenido">
    <p>${texto}</p>
    <div class="chips">${chips.split("|").map((c) => `<span>${c}</span>`).join("")}</div>
    <p class="futuro"><strong>Horizonte 2027:</strong> ${futuro}</p>
    <pre><code>${esc(codigo)}</code></pre>
    <button class="boton ejecutar" data-i="${i}">Ver resultado</button>
    <p class="salida" hidden></p>
  </div></div></div>
</article>`).join("");

const modulos = [...document.querySelectorAll(".modulo")];
function abrir(m, si) {
  m.classList.toggle("abierto", si);
  m.querySelector(".titulo").setAttribute("aria-expanded", si);
}

$("lista").addEventListener("click", (e) => {
  const titulo = e.target.closest(".titulo");
  if (titulo) {
    const m = titulo.parentElement;
    abrir(m, !m.classList.contains("abierto"));
  }
  const boton = e.target.closest(".ejecutar");
  if (boton) {
    const salida = boton.nextElementSibling;
    salida.hidden = !salida.hidden;
    salida.textContent = temas[boton.dataset.i][5];
    boton.textContent = salida.hidden ? "Ver resultado" : "Ocultar resultado";
  }
});

$("todos").addEventListener("click", () => {
  const si = modulos.some((m) => !m.classList.contains("abierto"));
  modulos.forEach((m) => abrir(m, si));
  $("todos").textContent = si ? "Cerrar todas" : "Abrir todas";
});

$("buscar").addEventListener("input", (e) => {
  const q = limpiar(e.target.value);
  modulos.forEach((m) => (m.hidden = !limpiar(m.textContent).includes(q)));
  $("vacio").hidden = modulos.some((m) => !m.hidden);
});

const pasos = [...document.querySelectorAll("#flujo li")];
const mensajes = ["La persona hace clic en Comprar.", "La API recibe la petición.", "El backend valida y aplica las reglas.", "La base de datos guarda el pedido."];
$("enviar").addEventListener("click", () => {
  $("enviar").disabled = true;
  pasos.forEach((p, i) => setTimeout(() => {
    pasos.forEach((x) => x.classList.toggle("activo", x === p));
    $("estado").textContent = mensajes[i];
    if (i === pasos.length - 1) $("enviar").disabled = false;
  }, i * 1100));
});

const frases = ["Aplicaciones web y móviles", "Datos e inteligencia artificial", "Código que construye el futuro"];
let frase = 0, letra = 0, paso = 1;
(function escribir() {
  letra += paso;
  $("escritura").textContent = frases[frase].slice(0, letra);
  let espera = paso > 0 ? 70 : 35;
  if (letra === frases[frase].length) { paso = -1; espera = 1600; }
  if (letra === 0) { paso = 1; frase = (frase + 1) % frases.length; }
  setTimeout(escribir, espera);
})();

addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("progreso").style.width = (scrollY / max) * 100 + "%";
});
