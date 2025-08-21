class Car {
  make: string;

  constructor(make: string) {
    this.make = make;
  }

  drive(): string {
    return `Driving a ${this.make} 😎`;
  }
}
const fitito = new Car("Fiat 600");

console.log(fitito.drive());
