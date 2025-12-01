
/*🧩 Ejercicio 1: Frase a partir de un arreglo de palabras
Usa los elementos del arreglo para construir una frase coherente y completa.
Utiliza alert() para mostrar la frase resultante.
Puedes agregar conectores o palabras que no estén en el arreglo (por ejemplo, "en", "el", etc.).*/

function fraseUno() {
    let palabras = ["Juan ", "corre ", "rápidamente ", "feliz ", "parque "];
    alert(${ palabras[0]} esta ${ palabras[3]} en el ${ palabras[4]} y ${ palabras[1]} ${ palabras[2]});
}

/*🧩 Ejercicio 2: Construir frase con número, verbo, adverbio, adjetivo y sustantivo
Accede a los elementos necesarios y ordénalos para formar una frase correcta y completa.
Concátalos con espacios y muestra la frase con alert().
Puedes incluir artículos o conectores ("Los", "y", etc.) según sea necesario.*/

let datos = [3, "gatos", "negros", "duermen", "tranquilamente"];

/*🧩 Ejercicio 3: Suma de dos elementos en una matriz de dos dimensiones
Accede a dos valores específicos dentro de la matriz utilizando sus posiciones.
Realiza la suma de ambos valores.
Muestra el resultado mediante alert() con un mensaje explicativo.*/

let matriz = [
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90]
];

/*🧩 Ejercicio 4: Suma de dos valores en una matriz de tres niveles
Accede a un número del primer subarreglo y a otro número que esté en la tercera dimensión (nivel más profundo).
Suma los dos valores accedidos.
Muestra el resultado con alert().*/

let dato = [
    [1, 2, 3, 4],
    [5, 6, [7, 8, [9, 10]]]
];

/*🧩 Ejercicio 5: Construir frase usando datos de arreglo + matriz
Accede a un sujeto del arreglo y una acción correspondiente desde la matriz.
Une ambos con un espacio para construir una frase con sentido completo.
Muestra la frase mediante alert().*/

let sujeto = ["El perro", "El gato"];
let acciones = [
    ["ladra", "corre"],
    ["duerme", "salta"]
];