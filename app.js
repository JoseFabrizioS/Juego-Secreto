let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 100;

console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);

    console.log(intentos);
    if (numeroDeUsuario === numeroSecreto) {
      asignarTextoElemento('p',`Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
      document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
      if (numeroDeUsuario > numeroSecreto) {
        asignarTextoElemento('p','El número seccreto es menor');
      } else {
        asignarTextoElemento('p','El número secreto es mayor');
      }
      intentos++;
      limpiarCaja();
    }
    return;
}

function limpiarCaja() {
  document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //Si ya sorteamos todos los números
    if (listaNumerosSorteados.length == numeroMaximo) {
      asignarTextoElemento('p','Ya se sortearon todos los números posibles');
    } else {
      //Si el número generado esta en la lista hacemos operación
      if (listaNumerosSorteados.includes(numeroGenerado)) {
        return generarNumeroSecreto();
      } else {
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
      }
    }
}

function condicionesIniciales() {
  asignarTextoElemento('h1', 'Juego del número secreto!');
  asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}`);
  numeroSecreto = generarNumeroSecreto();
  intentos = 1;
}

function reiniciarJuego() {
  //Limpiar Caja
  limpiarCaja();
  //Indicar mensaje de intervalo de números
  //Generar el número aleatorio
  //Inicializar el número de intentos
  condicionesIniciales();
  //Deshabilitar el boton de nuevo juego
  document.querySelector('#reiniciar').setAttribute('disabled','true');
}

condicionesIniciales();

/*
let titulo = document.querySelector('h1');
titulo.innerHTML = 'Juego del número secreto';

let parrafo = document.querySelector('p');
parrafo.innerHTML = 'Indica un número del 1 al 10';

function intentoDeUsuario() {
    alert('Click desde el botón');
}
*/

/*
// 1. Función que muestra "¡Hola, mundo!"
function holaMundo() {
  console.log("¡Hola, mundo!");
}

// 2. Función que recibe un nombre y muestra "¡Hola, [nombre]!"
function saludar(nombre) {
  console.log(`¡Hola, ${nombre}!`);
}

// 3. Función que devuelve el doble de un número
function doble(numero) {
  return numero * 2;
}

// 4. Función que devuelve el promedio de tres números
function promedio(num1, num2, num3) {
  return (num1 + num2 + num3) / 3;
}

// 5. Función que devuelve el mayor de dos números
function mayor(num1, num2) {
  return num1 > num2 ? num1 : num2;
}

// 6. Función que devuelve el cuadrado de un número
function cuadrado(numero) {
  return numero * numero;
}

// Ejemplos de uso:
holaMundo();
saludar("Carlos");
console.log(doble(5));            // 10
console.log(promedio(4, 8, 12));  // 8
console.log(mayor(7, 3));         // 7
console.log(cuadrado(6));         // 36
*/

/*
let numeroSecreto = generarNumeroSecreto();

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    console.log(typeof(numeroDeUsuario));
    console.log(numeroSecreto);
    console.log(typeof(numeroSecreto));
    console.log(numeroDeUsuario);
    console.log(numeroDeUsuario === numeroSecreto);
    return;
}

function generarNumeroSecreto() {
    return Math.floor(Math.random() * 100) + 1;
}

asignarTextoElemento('h1', 'Juego del número secreto!');
asignarTextoElemento('p', 'Indica un número del 1 al 100');
*/

/*
1.Crea una función que calcule el índice de masa corporal (IMC) de una persona a partir de su altura en metros y peso en kilogramos, que se recibirán como parámetros.

function calcularIMC(altura, peso) {
  var imc = peso / (altura * altura);
  return imc;
}
2.Crea una función que calcule el valor del factorial de un número pasado como parámetro.

function calcularFactorial(numero) {
  if (numero === 0 || numero === 1) {
    return 1;
  } else {
    return numero * calcularFactorial(numero - 1);
  }
}
// Ejemplo de uso
let numero = 5;
let resultado = calcularFactorial(numero);
console.log(`El factorial de ${numero} es ${resultado}`);
3.Crea una función que convierta un valor en dólares, pasado como parámetro, y devuelva el valor equivalente en reales. Para esto, considera la cotización del dólar igual a R$4,80.

function convertirDolaresAReales(dolares) {
  var cotizacionDolar = 4.80;
  var reales = dolares * cotizacionDolar;
  return reales;
}
// Ejemplo de uso
let valorEnDolar = 50;
let valorEnReales = convertirDolaresAReales(valorEnDolar);
console.log(`${valorEnDolar} dólares  es R$ ${valorEnReales}`);
4.Crea una función que muestre en pantalla el área y el perímetro de una sala rectangular, utilizando la altura y la anchura que se proporcionarán como parámetros.

function calcularAreaYPerimetroRectangular(altura, anchura) {
  var area = altura * anchura;
  var perimetro = 2 * (altura + anchura);
  console.log("Área: " + area);
  console.log("Perímetro: " + perimetro);
}
// Ejemplo de uso
let altura = 3; // en metros
let anchura = 5; // en metros
calcularAreaYPerimetroRectangular(altura, anchura);
5.Crea una función que muestre en pantalla el área y el perímetro de una sala circular, utilizando su radio que se proporcionará como parámetro. Considera Pi = 3,14.

function calcularAreaYPerimetroCircular(radio) {
  var pi = 3.14;
  var area = pi * radio * radio;
  var perimetro = 2 * pi * radio;
  console.log("Área: " + area);
  console.log("Perímetro: " + perimetro);
}
// Ejemplo de uso
let radio = 4; // en metros
calcularAreaYPerimetroCircular(radio);
6.Crea una función que muestre en pantalla la tabla de multiplicar de un número dado como parámetro.

function mostrarTablaDeMultiplicar(numero) {
  for (var i = 1; i <= 10; i++) {
    var resultado = numero * i;
    console.log(numero + " x " + i + " = " + resultado);
  }
}
// Ejemplo de uso
let numero = 7;
mostrarTablaDeMultiplicar(numero);
*/

/*
// 1. Crear lista vacía llamada "listaGenerica"
let listaGenerica = [];

// 2. Crear lista de lenguajes de programación
let lenguagesDeProgramacion = ['JavaScript', 'C', 'C++', 'Kotlin', 'Python'];

// 3. Agregar 'Java', 'Ruby' y 'GoLang' a la lista
lenguagesDeProgramacion.push('Java');
lenguagesDeProgramacion.push('Ruby');
lenguagesDeProgramacion.push('GoLang');

// 4. Función que muestra todos los elementos de la lista
function imprimirLenguajes(lista) {
  for (let i = 0; i < lista.length; i++) {
    console.log(lista[i]);
  }
}

// 5. Función que muestra los elementos en orden inverso
function imprimirLenguajesReverso(lista) {
  lista.slice().reverse().forEach(lenguaje => console.log(lenguaje));
}

// 6. Función que calcula el promedio de una lista de números
function obtenerPromedio(numeros) {
  let suma = 0;
  for (let num of numeros) {
    suma += num;
  }
  return suma / numeros.length;
}

// 7. Función que muestra el número más grande y el más pequeño en una lista
function mostrarExtremos(numeros) {
  let max = Math.max(...numeros);
  let min = Math.min(...numeros);
  console.log("Número mayor:", max);
  console.log("Número menor:", min);
}

// 8. Función que devuelve la suma de todos los elementos en una lista
function sumarLista(numeros) {
  return numeros.reduce((total, valor) => total + valor, 0);
}

// 9. Función que devuelve la posición de un elemento en la lista o -1 si no existe
function posicionElemento(lista, elemento) {
  return lista.indexOf(elemento);
}

// 10. Función que recibe dos listas del mismo tamaño y devuelve una lista con la suma elemento a elemento
function sumarListas(lista1, lista2) {
  return lista1.map((valor, i) => valor + lista2[i]);
}

// 11. Función que recibe una lista y devuelve una nueva con el cuadrado de cada número
function cuadrados(lista) {
  let resultado = [];
  for (let i = 0; i < lista.length; i++) {
    resultado.push(lista[i] ** 2);
  }
  return resultado;
}
*/