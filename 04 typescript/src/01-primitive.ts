// string, number, boolean など

export {}

let name: string = "shige";
let grade: number = 4;
let graduateSchool: boolean = true;

let age = 30;

let value: unknown = "hello";

function hello (value: unknown) {
if (typeof value === "string") {
    return value.toUpperCase();
}
}

console.log(value);

class Person {
    name: string = '';
    age: number = 4;

    toString(): string {
        return `Person: ${this.name} (${this.age})`;
    }
}