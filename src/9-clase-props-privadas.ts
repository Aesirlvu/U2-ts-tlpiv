export class Car {
  private make!: string;

  constructor(make: string) {
    this.make = make;
  }

  getMake(): string {
    return `${this.make} 👀`;
  }

  drive(): string {
    return `Driving a ${this.make} 😎`;
  }
}
const fitito = new Car("fiat 600");
console.log(`modelo: ${fitito.getMake()}`);
