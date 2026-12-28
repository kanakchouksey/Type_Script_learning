"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Customer;
(function (Customer) {
    function getDetails() {
        console.log("Customer Details");
    }
    Customer.getDetails = getDetails;
})(Customer || (Customer = {}));
var Admin;
(function (Admin) {
    function getDetails() {
        console.log("Admin Details");
    }
    Admin.getDetails = getDetails;
})(Admin || (Admin = {}));
Customer.getDetails();
Admin.getDetails();
