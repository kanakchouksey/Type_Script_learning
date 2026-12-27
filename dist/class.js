"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Employee {
    name;
    salary;
    employeeid;
    constructor(name, salary, employeeid) {
        this.name = name;
        this.salary = salary;
        this.employeeid = employeeid;
    }
    get getDetails() {
        return {
            name: this.name,
            salary: this.salary
        };
    }
}
class Manager extends Employee {
    department;
    constructor(department, name, salary, employeeid) {
        super(name, salary, employeeid);
        this.department = department;
    }
    showManagerDetails() {
        console.log("Name: ", this.name);
        console.log("Department: ", this.department);
        console.log("Salary", this.salary);
    }
}
var manager = new Manager("development", "kanak", 5000, 101);
manager.showManagerDetails();
