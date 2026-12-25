function getInfo() {
    console.log("getInfo function is called");
    const nameInput= document.getElementById("name") as HTMLInputElement;
    const name:String = nameInput.value;
    const emailInput = document.getElementById("email") as HTMLInputElement;
    const email:String = emailInput.value;
    const ageInput = document.getElementById("age") as HTMLInputElement;
    const age:number= ageInput.valueAsNumber;
    console.log(name, email, age);
}
