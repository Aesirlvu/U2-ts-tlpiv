// crear una clase básica Car sin un constructor
class Car {
  make!: string;

  drive(make: string): string {
    return `Driving a ${make} 👌`;
  }
}
const car = new Car();

// luego de instanciar pasamos el modelo al metodo drive
console.log(car.drive("mclaren"));
