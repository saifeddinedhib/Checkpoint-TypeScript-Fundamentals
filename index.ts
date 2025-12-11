interface vehicle {
    make: string;
    model: string;
    year: number;
    start(): void;
}

class Car implements vehicle {
    make: string;
    model: string;
    year: number;

    constructor(make: string, model: string, year: number){
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start(): void {
        console.log("car engine stated");
    }
}

const myCar =new Car("bmw","1996",1996)
myCar.start()