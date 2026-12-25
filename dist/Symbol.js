"use strict";
// var an=Symbol();
// var Sym2=Symbol();
// console.log(an===Sym2);
Object.defineProperty(exports, "__esModule", { value: true });
const dId = Symbol('id');
const obj = {
    [dId]: 100,
    name: 'kanak chouksey'
};
console.log(obj[dId]);
