"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function calculateDiscount(a, b) {
    let dis = (a * (b / 100));
    return (a - dis);
}
console.log(calculateDiscount(2000, 20));
