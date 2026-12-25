"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getInfo() {
    console.log("getInfo function is called");
    const nameInput = document.getElementById("name");
    const name = nameInput.value;
    const emailInput = document.getElementById("email");
    const email = emailInput.value;
    const ageInput = document.getElementById("age");
    const age = ageInput.valueAsNumber;
    console.log(name, email, age);
}
