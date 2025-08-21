enum Color {
  Red = "Red",
  Green = "Green",
  Blue = "Blue",
}
function getColorName(color: Color): Color {
  return color;
}
console.log(`el color seleccionado es: ${getColorName(Color.Green)}`);
