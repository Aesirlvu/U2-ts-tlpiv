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

class ElectricCar extends Car {
  private batteryLife: number;

  constructor(make: string, batteryLife: number) {
    super(make);
    this.batteryLife = batteryLife;
  }

  charge(): string {
    return `Charging...🔋, actual: ${this.batteryLife} `;
  }
}

const electricCar = new ElectricCar("Tesla Model S", 55);

console.log(`modelo: ${electricCar.getMake()}, ${electricCar.charge()}`);
