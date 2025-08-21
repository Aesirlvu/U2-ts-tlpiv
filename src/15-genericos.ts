function identity<T>(arg: T): T {
  return arg;
}
console.log(`La identidad de ${identity(5)} es ${typeof identity(5)}`);

console.log(
  `\nAhora, el valor es ${identity("Hola")} y su tipo es ${typeof identity(
    "Hola"
  )}`
);
