"use strict";
//withtype
Object.defineProperty(exports, "__esModule", { value: true });
function complexlogic() {
    return new Promise((resolved) => {
        setTimeout(() => {
            resolved({
                name: "kanak",
                age: 22
            });
        }, 2000);
    });
}
function test2() {
    console.log("another function");
}
complexlogic().then((data) => {
    console.log(data);
    test2();
});
