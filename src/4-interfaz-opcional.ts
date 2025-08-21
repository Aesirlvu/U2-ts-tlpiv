// hacer que "lastName" sea opcional.

interface Person {
  firstName: string;
  lastName?: string;
}
const person: Person = {
  firstName: "Ramiro",
};

console.log(`[lastName OPCIONAL]`);
console.log(`\nNombre: ${person.firstName}`);
