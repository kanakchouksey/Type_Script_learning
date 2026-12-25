"use strict";

function getInfo() {
    console.log("getInfo function is called");
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const ageInput = document.getElementById("age");
    console.log(nameInput.value, emailInput.value, ageInput.value);
}
