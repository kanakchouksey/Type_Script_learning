namespace Customer {
    export function getDetails() {
        console.log("Customer Details");
    }
}

namespace Admin {
    export function getDetails() {
        console.log("Admin Details");
    }
}

Customer.getDetails();

Admin.getDetails();