"use strict";
// function classFruits(constructor:Function){
//     console.log(constructor.name)
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
// }
// function propertyDecorator(target:any,key:any){
//     console.log(key)
// }
// @classFruits
// class Fruit{
//     @propertyDecorator
//    private name:string;
//     @propertyDecorator
//     color:string;
//     constructor(name:string,color:string){
//         this.name=name;
//         this.color=color
//     }
// }
// var fruit1= new Fruit("Apple","red")
//override function through decorator
function updateSum(target, key, decriptor) {
    decriptor.value = function add(a, b) {
        return "the sum of  " + a + " & " + b + " is " + (a + b);
    };
}
class Sum {
    add(a, b) {
        return a + b;
    }
}
__decorate([
    updateSum
], Sum.prototype, "add", null);
var obj1 = new Sum();
console.log(obj1.add(33, 22));
