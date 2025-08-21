// variable de tipo "any" con valor numerico
let valor: any = 3000;
// Asignación de tipo
let valorStr = valor as string;
// pero,  Type Assertion ≠ Conversión real
console.log(
  `entonces, esto nos devuelve ${valorStr.length}, ya que no modifica el valor en tiempo de ejecución.`
);
