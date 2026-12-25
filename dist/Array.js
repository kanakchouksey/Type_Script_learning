"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let numbers = [1, 2, 3, 4, 5, 67, 8, 99];
console.log(numbers);
let names = ["sachin", "rahul", "dhoni"];
names.push("virat");
console.log(names);
let readonlyfruits = ["apple", "banana", "mango"];
console.log(readonlyfruits);
readonlyfruits.push("grapes"); //error readonly array cannot be modified
