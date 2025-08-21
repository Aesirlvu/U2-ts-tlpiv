interface Shape {
  area: () => number;
}
class Circle implements Shape {
  constructor(private width: number, private height: number) {}

  area(): number {
    return this.width * this.height;
  }
}
const circle = new Circle(10, 20);
console.log(`Area del circulo: ${circle.area()}`);
