"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Car {
    make;
    model;
    year;
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log("car engine stated");
    }
}
const myCar = new Car("bmw", "1996", 1996);
myCar.start();
//# sourceMappingURL=index.js.map