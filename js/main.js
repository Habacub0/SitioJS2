// ============================================================
// GESTOR DE ESTUDIANTES — AHD2
// Participante  : [Escribe tu nombre aqui]
// Fecha         : [Escribe la fecha de hoy]
// Instructor    : Ing. Guilmar Urizar — Intecap CQH
// Descripcion   : Sistema web para registrar estudiantes,
//                 calcular su estado y mostrar estadisticas.
// ============================================================


// ============================================================
// SECCION 1: CONSTANTES DEL SISTEMA
// Las constantes son valores que NO cambian durante el programa.
// Se escriben en UPPER_SNAKE_CASE por convencion.
// ============================================================

// Nota minima para que un estudiante sea considerado aprobado
// TODO ★ Declara una constante llamada NOTA_MINIMA con el valor 60
const NOTA_MINIMA = 60;


// Nota a partir de la cual el estudiante obtiene mencion de honor
// TODO ★ Declara una constante llamada NOTA_EXCELENTE con el valor 90
const NOTA_EXCELENTE = 90;


// Nombre del sistema (se muestra en mensajes y alertas)
const NOMBRE_SISTEMA = 'Gestor de Estudiantes';


// ============================================================
// SECCION 2: VARIABLES GLOBALES
// Las variables con 'let' pueden cambiar su valor.
// Estas dos variables las usa todo el programa.
// ============================================================

// Array vacio que guardara todos los objetos estudiante.
// Cada vez que se registra uno, se agrega aqui.
// TODO ★ Declara una variable llamada 'estudiantes' como array vacio
let estudiantes = [];

// Guarda el filtro activo actualmente: 'todos', 'aprobados' o 'reprobados'
// Empieza en 'todos' porque al inicio se muestran todos.
let filtroActual = 'todos';


// ============================================================
// SECCION 3: SELECCION DE ELEMENTOS DEL DOM
// Aqui "enganchamos" los elementos del HTML para poder
// leerlos y modificarlos desde JavaScript.
// document.getElementById('id') busca el elemento por su id.
// ============================================================

// --- Elementos del formulario ---
const formEstudiante = document.getElementById('formEstudiante');
const inputNombre    = document.getElementById('inputNombre');
const selectSeccion  = document.getElementById('selectSeccion');
const inputNota      = document.getElementById('inputNota');
const btnLimpiar     = document.getElementById('btnLimpiar');

// --- Elementos de mensajes de error (debajo de cada campo) ---
const errorNombre  = document.getElementById('errorNombre');
const errorSeccion = document.getElementById('errorSeccion');
const errorNota    = document.getElementById('errorNota');

// --- Elementos de estadisticas (las tarjetas de arriba) ---
const statTotal      = document.getElementById('statTotal');
const statPromedio   = document.getElementById('statPromedio');
const statAprobados  = document.getElementById('statAprobados');
const statReprobados = document.getElementById('statReprobados');

// --- Otros elementos ---
const contadorTotal  = document.getElementById('contadorTotal');  // Badge en header
const cuerpoTabla    = document.getElementById('cuerpoTabla');     // <tbody> de la tabla
const mensajeVacio   = document.getElementById('mensajeVacio');    // Parrafo cuando no hay datos
const barraProgreso  = document.getElementById('barraProgreso');   // Barra de % aprobados
const textoProgreso  = document.getElementById('textoProgreso');   // Texto "XX% aprobados"


// ============================================================
// SECCION 4: FUNCIONES PRINCIPALES
// Cada funcion hace UNA sola cosa. Esto facilita leerlas
// y encontrar errores.
// ============================================================


// ------------------------------------------------------------
// FUNCION 1: calcularEstado(nota)
// Recibe la nota de un estudiante (numero entre 0 y 100).
// Devuelve un OBJETO con dos propiedades:
//   - texto:  el texto a mostrar ('Aprobado', 'Reprobado' o 'Mencion de Honor')
//   - clase:  la clase CSS a aplicar ('badge-aprobado' o 'badge-reprobado')
// ------------------------------------------------------------
function calcularEstado(nota) {

  // Si la nota es mayor o igual a NOTA_EXCELENTE (90),
  // el estudiante tiene Mencion de Honor (tambien esta aprobado)
  if (nota >= NOTA_EXCELENTE) {
    return {
      texto: 'Mencion de Honor',
      clase: 'badge-aprobado'     // Usa el mismo estilo verde que aprobado
    };
  }else if (nota>=NOTA_MINIMA){
    return {
      texto: 'Aprobado',
      clase: 'badge-aprobado'
    };
  } else {
    return {
      texto: 'Reprobado',
      clase: 'badge-reprobado'
    };
  }

  }

  // TODO ★★ Si la nota es mayor o igual a NOTA_MINIMA (60),
  // devuelve un objeto con texto 'Aprobado' y clase 'badge-aprobado'


  // Si no cumple ninguna de las condiciones anteriores, esta reprobado.
  // TODO ★ Devuelve un objeto con texto 'Reprobado' y clase 'badge-reprobado'
  // Pista: return { texto: '...', clase: '...' };



// ------------------------------------------------------------
// FUNCION 2: crearFilaHTML(estudiante, numero)
// Recibe un objeto estudiante y el numero de fila.
// Devuelve el HTML completo de una fila <tr> para la tabla.
// Esta funcion NO modifica el DOM, solo GENERA texto HTML.
// ------------------------------------------------------------
function crearFilaHTML(estudiante, numero) {

  // Calculamos el estado del estudiante usando la funcion anterior
  const estado = calcularEstado(estudiante.nota);

  // Construimos el HTML de la fila usando template literals (backticks)
  // Cada dato del objeto estudiante se inserta con ${}
  return `
    <tr>
      <td>${numero}</td>
      <td>${estudiante.nombre}</td>
      <td>${estudiante.seccion}</td>
      <td><strong>${estudiante.nota}</strong></td>
      <td>
        <span class="${estado.clase}">${estado.texto}</span>
      </td>
    </tr>
  `;
  // No hay TODO aqui, esta completo. Observa como funciona.
}


// ------------------------------------------------------------
// FUNCION 3: renderizarTabla()
// Lee el array 'estudiantes' y el 'filtroActual',
// filtra los datos y genera todas las filas de la tabla HTML.
// Se llama cada vez que cambia algo (nuevo registro, filtro, etc.)
// ------------------------------------------------------------
function renderizarTabla() {

  // PASO 1: Filtrar el array segun el filtro activo.
  // filter() crea un NUEVO array con los elementos que pasan la condicion.
  let estudiantesFiltrados;

  if (filtroActual === 'aprobados') {
    // TODO ★★ Filtra el array 'estudiantes' para quedarte solo
    // con los que tienen nota >= NOTA_MINIMA.
    // Pista: estudiantesFiltrados = estudiantes.filter(est => est.nota ...);
    estudiantesFiltrados = estudiantes.filter(est => est.nota >= NOTA_MINIMA);

  } else if (filtroActual === 'reprobados') {
    // TODO ★★ Filtra el array 'estudiantes' para quedarte solo
    // con los que tienen nota < NOTA_MINIMA.
    estudiantesFiltrados = estudiantes.filter(est => est.nota < NOTA_MINIMA);

  } else {
    // filtroActual === 'todos': no filtra nada, usa el array completo
    estudiantesFiltrados = estudiantes;
  }

  // PASO 2: Verificar si hay datos para mostrar.
  if (estudiantesFiltrados.length === 0) {
    // No hay datos: muestra el parrafo de aviso y limpia la tabla
    cuerpoTabla.innerHTML  = '';
    mensajeVacio.style.display = 'block';
    return; // Sale de la funcion, no hay nada mas que hacer
  }

  // PASO 3: Hay datos. Oculta el mensaje y construye las filas.
  mensajeVacio.style.display = 'none';

  // map() transforma cada estudiante en su fila HTML.
  // join('') une todas las filas en un solo string.
  // El parametro 'i' es el indice (0, 1, 2...), sumamos 1 para que empiece en 1.
  // TODO ★★★ Usa map() y join('') sobre estudiantesFiltrados para generar todas las filas
  // y asignar el resultado a cuerpoTabla.innerHTML
  // Pista: cuerpoTabla.innerHTML = estudiantesFiltrados.map((est, i) => crearFilaHTML(est, i + 1)).join('');
  cuerpoTabla.innerHTML = estudiantesFiltrados.map((est, i) => crearFilaHTML(est, i + 1)).join('');

}


// ------------------------------------------------------------
// FUNCION 4: actualizarEstadisticas()
// Lee el array 'estudiantes' y actualiza las 4 tarjetas
// de estadisticas, la barra de progreso y el badge del header.
// ------------------------------------------------------------
function actualizarEstadisticas() {

  // Cuantos estudiantes hay en total
  const total = estudiantes.length;

  // Cuantos estan aprobados (nota >= NOTA_MINIMA)
  // TODO ★★ Usa filter() para contar los aprobados.
  // Guarda el RESULTADO DE .length en una variable llamada 'totalAprobados'.
  // Pista: const totalAprobados = estudiantes.filter(est => ...).length;
    const totalAprobados = estudiantes.filter(est => est.nota >= NOTA_MINIMA).length;

  // Cuantos estan reprobados: es el total menos los aprobados
  // TODO ★ Calcula los reprobados restando totalAprobados de total.
  // Guarda el resultado en 'totalReprobados'.
  const totalReprobados = total - totalAprobados;


  // Promedio del grupo: suma de todas las notas dividida entre el total
  // Si no hay estudiantes, el promedio es 0 (para no dividir entre 0)
  let promedio = 0;
  if (total > 0) {
    // reduce() acumula los valores: empieza en 0 y suma cada nota
    const sumaNotas = estudiantes.reduce((acumulador, est) => acumulador + est.nota, 0);
    // TODO ★ Calcula el promedio dividiendo sumaNotas entre total
    // Asigna el resultado a la variable 'promedio' (ya declarada arriba)
    // Pista: promedio = sumaNotas / total;
    promedio = sumaNotas / total;

  }

  // Porcentaje de aprobados para la barra de progreso
  // Si no hay estudiantes, el porcentaje es 0
  // TODO ★★ Calcula el porcentaje: (totalAprobados / total) * 100
  // Usa Math.round() para que sea un numero entero sin decimales.
  // Si total es 0, el porcentaje debe ser 0.
  // Guarda el resultado en 'porcentaje'.
  // Pista: const porcentaje = total > 0 ? Math.round(...) : 0;
  const porcentaje = total > 0 ? Math.round((totalAprobados / total) * 100) : 0;


  // --- Actualizar el DOM con los valores calculados ---

  // Tarjeta de total
  // TODO ★ Asigna el valor de 'total' al textContent de statTotal
  statTotal.textContent = total;

  // Tarjeta de promedio (con 2 decimales usando .toFixed(2))
  // TODO ★ Asigna el valor de promedio (con .toFixed(2)) al textContent de statPromedio
  statPromedio.textContent = promedio.toFixed(2);

  // Tarjeta de aprobados
  // TODO ★ Asigna el valor de 'totalAprobados' al textContent de statAprobados
  statAprobados.textContent = totalAprobados;

  // Tarjeta de reprobados
  // TODO ★ Asigna el valor de 'totalReprobados' al textContent de statReprobados
  statReprobados.textContent = totalReprobados; 

  // Badge del header (numero grande arriba a la derecha)
  // TODO ★ Asigna el valor de 'total' al textContent de contadorTotal
  contadorTotal.textContent = total;

  // Barra de progreso: cambia el ancho con style.width
  // Ejemplo: si porcentaje es 75, el ancho sera '75%'
  // TODO ★★ Asigna el porcentaje como string al style.width de barraProgreso
  // Pista: barraProgreso.style.width = porcentaje + '%';
    barraProgreso.style.width = porcentaje + '%';

  // Texto encima de la barra: muestra "XX% aprobados"
  // TODO ★ Actualiza el textContent de textoProgreso con el porcentaje
  // Pista: textoProgreso.textContent = porcentaje + '% aprobados';
    textoProgreso.textContent = porcentaje + '% aprobados';


}


// ------------------------------------------------------------
// FUNCION 5: limpiarErrores()
// Quita los mensajes de error y clases visuales de los campos.
// Se llama al iniciar una nueva validacion para empezar limpio.
// ------------------------------------------------------------
function limpiarErrores() {
  // Quita el texto de error de cada campo
  errorNombre.textContent  = '';
  errorSeccion.textContent = '';
  errorNota.textContent    = '';

  // Quita la clase visual de error de los inputs
  inputNombre.classList.remove('campo-error', 'campo-ok');
  inputNota.classList.remove('campo-error', 'campo-ok');
  // No hay TODO aqui, esta completo.
}


// ------------------------------------------------------------
// FUNCION 6: validarFormulario()
// Valida que todos los campos esten correctos antes de guardar.
// Devuelve TRUE si todo esta bien, FALSE si hay algun error.
// ------------------------------------------------------------
function validarFormulario() {

  // Primero limpiamos cualquier error anterior
  limpiarErrores();

  // Esta variable nos dira si encontramos algun error
  let esValido = true;

  // --- Validar nombre ---
  // .trim() quita espacios al inicio y al final
  const nombre = inputNombre.value.trim();

  if (nombre === '') {
    // El nombre esta vacio: mostrar error
    errorNombre.textContent = 'El nombre es obligatorio.';
    inputNombre.classList.add('campo-error');
    esValido=false;
    // TODO ★ Cambia esValido a false porque hay un error

  } else if (nombre.length < 3) {
    // El nombre es muy corto
    errorNombre.textContent = 'El nombre debe tener al menos 3 caracteres.';
    inputNombre.classList.add('campo-error');
    // TODO ★ Cambia esValido a false
    esValido=false;

  } else {
    // El nombre esta bien: mostrar borde verde
    inputNombre.classList.add('campo-ok');
  }

  // --- Validar seccion ---
  if (selectSeccion.value === '') {
    errorSeccion.textContent = 'Debes seleccionar una seccion.';
    // TODO ★ Cambia esValido a false
    esValido=false;


  }

  // --- Validar nota ---
  // parseFloat convierte el texto del input en numero decimal
  const nota = parseFloat(inputNota.value);
  if (!isNaN(nota) && nota >= 0 && nota <= 100) {
    return true; // La nota es valida
    inputNota.classList.add('campo-ok');

  } else {
    // La nota no es valida
    errorNota.textContent = 'La nota debe ser un numero entre 0 y 100.';
    inputNota.classList.add('campo-error');
    esValido=false;
  }
  // Si la nota SI es valida:
  //   - Agrega la clase 'campo-ok' a inputNota


  // Devuelve true si todo esta bien, false si hay algun error
  // TODO ★ Escribe: return esValido;

}


// ------------------------------------------------------------
// FUNCION 7: agregarEstudiante()
// Lee los valores del formulario, crea un objeto estudiante
// y lo agrega al array. Luego actualiza la tabla y estadisticas.
// Es la funcion PRINCIPAL que conecta todo.
// ------------------------------------------------------------
function agregarEstudiante() {

  // PASO 1: Validar el formulario.
  // Si validarFormulario() devuelve false, salimos sin hacer nada.
  if (!validarFormulario()) {
    return; // Sale de la funcion inmediatamente
  }

  // PASO 2: Leer los valores validados de cada campo.
  // .trim() elimina espacios innecesarios del nombre.
  const nombre  = inputNombre.value.trim();
  // TODO ★ Lee el valor de selectSeccion y guardalo en 'seccion'
  const seccion = selectSeccion.value;

  // parseFloat convierte el string del input en numero decimal
  // TODO ★ Lee el valor de inputNota con parseFloat() y guardalo en 'nota'
  const nota = parseFloat(inputNota.value);

  // PASO 3: Crear el objeto estudiante con los datos leidos.
  // Este objeto tiene 3 propiedades: nombre, seccion y nota.
  // TODO ★★ Crea un objeto llamado 'nuevoEstudiante' con las propiedades:
  //   nombre, seccion y nota (usando las variables del paso anterior)
  // Pista: const nuevoEstudiante = { nombre: nombre, seccion: seccion, nota: nota };
  // Forma corta (ES6): const nuevoEstudiante = { nombre, seccion, nota };
    const nuevoEstudiante = { nombre, seccion, nota };

  // PASO 4: Agregar el objeto al array 'estudiantes'.
    estudiantes.push(nuevoEstudiante);
  // push() agrega el elemento al final del array.
  // TODO ★ Agrega 'nuevoEstudiante' al array 'estudiantes' con push()


  // PASO 5: Actualizar la interfaz con los nuevos datos.
  // Estas dos funciones redibujaran la tabla y las estadisticas.
  renderizarTabla();        // Actualiza la tabla HTML
  actualizarEstadisticas(); // Actualiza las tarjetas de stats

  // PASO 6: Limpiar el formulario para el siguiente registro.
  // .reset() vacia todos los campos del formulario de una vez.
  // TODO ★ Llama a formEstudiante.reset() para limpiar el formulario
    formEstudiante.reset();


  // PASO 7: Enfocar el cursor en el campo nombre para facilitar
  // el ingreso del siguiente estudiante sin hacer clic.
  inputNombre.focus();

  // Mensaje en la consola para confirmar que funciono
  console.log('Estudiante registrado:', nuevoEstudiante);
  console.log('Total en el array:', estudiantes.length);
}


// ============================================================
// SECCION 5: REGISTRO DE EVENTOS
// Aqui conectamos las acciones del usuario (clicks, submit)
// con las funciones que deben ejecutarse.
// ============================================================


// EVENTO 1: Envio del formulario
// Se dispara cuando el usuario hace clic en el boton 'Registrar'
// o presiona Enter dentro del formulario.
formEstudiante.addEventListener('submit', function(e) {

  // e.preventDefault() evita que la pagina se recargue.
  // Sin esto, el formulario recargaria la pagina al enviarse.
  // TODO ★ Escribe e.preventDefault(); en esta linea
    e.preventDefault();


  // Llamamos a la funcion principal que procesa el registro
  agregarEstudiante();
});


// EVENTO 2: Boton Limpiar
// Se dispara cuando el usuario hace clic en el boton 'Limpiar'.
btnLimpiar.addEventListener('click', function() {
  // Limpia todos los campos del formulario
  formEstudiante.reset();
  // Quita mensajes de error y clases visuales
  limpiarErrores();
  // Pone el cursor en el campo nombre automaticamente
  inputNombre.focus();
  // Muestra en consola que se ejecuto correctamente
  console.log('Formulario limpiado.');
});


// EVENTO 3: Botones de Filtro
// Se dispara cuando el usuario hace clic en 'Todos', 'Aprobados' o 'Reprobados'.
// document.querySelectorAll() selecciona TODOS los elementos con esa clase.
document.querySelectorAll('.btn-filtro').forEach(function(boton) {

  boton.addEventListener('click', function() {

    // Quitamos la clase 'activo' de TODOS los botones de filtro
    // para que solo uno quede resaltado a la vez.
    document.querySelectorAll('.btn-filtro').forEach(function(btn) {
      btn.classList.remove('activo');
    });

    // Agregamos la clase 'activo' solo al boton que se hizo clic.
    // 'this' hace referencia al elemento que disparo el evento.
    // TODO ★ Agrega la clase 'activo' a 'this' con classList.add()
    this.classList.add('activo');


    // Leemos el valor del atributo data-filtro del boton clickeado.
    // En el HTML cada boton tiene data-filtro="todos" etc.
    // TODO ★ Lee el atributo 'filtro' de this.dataset y guardalo en filtroActual
    // Pista: filtroActual = this.dataset.filtro;
    filtroActual = this.dataset.filtro;


    // Actualizamos la tabla con el nuevo filtro aplicado.
    // TODO ★ Llama a renderizarTabla()
    renderizarTabla();

  });
});


// ============================================================
// SECCION 6: INICIALIZACION
// Este bloque se ejecuta UNA SOLA VEZ cuando la pagina carga.
// Prepara el sistema con datos de ejemplo para que no aparezca
// vacio la primera vez.
// ============================================================

(function inicializar() {
  console.log(NOMBRE_SISTEMA + ': iniciando...');

  // Datos de ejemplo para que la tabla no aparezca vacia
  // (Puedes cambiar los nombres y notas si quieres)
  const datosEjemplo = [
    { nombre: 'Ana Garcia Lopez',    seccion: 'A', nota: 92 },
    { nombre: 'Carlos Mendez Ruiz',  seccion: 'B', nota: 55 },
    { nombre: 'Maria Perez Castro',  seccion: 'A', nota: 78 },
    { nombre: 'Pedro Gomez Reyes',   seccion: 'C', nota: 43 },
    { nombre: 'Lucia Torres Blanco', seccion: 'B', nota: 88 },
  ];

  // Agrega cada objeto del array de ejemplo al array 'estudiantes'
  // usando el metodo push() dentro de un forEach.
  datosEjemplo.forEach(function(datos) {
    // TODO ★ Agrega cada objeto 'datos' al array 'estudiantes' con push()
    estudiantes.push(datos);    
  });

  // Muestra la tabla y estadisticas con los datos de ejemplo
  renderizarTabla();
  actualizarEstadisticas();

  // Enfoca el primer campo para que el usuario pueda escribir de inmediato
  inputNombre.focus();

  console.log(NOMBRE_SISTEMA + ': listo. Estudiantes cargados:', estudiantes.length);

})(); // Los () al final ejecutan la funcion de inmediato