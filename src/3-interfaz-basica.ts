// Interfaz básica - person
interface Person {
  firstName: string;
  lastName: string;
}

const person: Person = {
  firstName: "Ramiro",
  lastName: "Sanchez",
};

console.log(`nombre: ${person.firstName}, apellido: ${person.lastName}`);
