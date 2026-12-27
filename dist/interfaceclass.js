"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class SavingAcount {
    accountholder;
    balance = 0;
    initialbalance = 0;
    constructor(name, balance) {
        this.accountholder = name;
        this.balance = balance;
    }
    deposit(amount) {
        this.initialbalance = this.balance;
        this.balance += amount;
    }
    showDetails() {
        console.log("Acount Holder: ", this.accountholder, "\n", "Initial Balance", this.initialbalance, "\n", "After Balance : ", this.balance);
    }
}
var holder = new SavingAcount("kanak", 5000);
holder.deposit(600);
holder.showDetails();
