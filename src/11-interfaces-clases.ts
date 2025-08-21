interface Shape {
  area: () => number;
}
class Circle implements Shape {
  constructor(private radius: number) {}

  area(): number {
    return Math.PI * this.radius * this.radius;
  }
}
const circle = new Circle(10);
console.log(`Area del circulo: ${circle.area()}`);
