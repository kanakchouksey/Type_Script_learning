"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getStudentInfo(obj, key) {
    return obj[key];
}
function updateStudent(obj, key, value) {
    obj[key] = value;
}
const student = {
    id: 101,
    name: 'kanak',
    age: 20,
    course: "CSE",
    isEnrolled: true
};
console.log(getStudentInfo(student, "name"));
console.log(getStudentInfo(student, "age"));
console.log(getStudentInfo(student, "isEnrolled"));
updateStudent(student, "age", 21);
updateStudent(student, "name", "Rahul");
updateStudent(student, "course", "IT");
console.log("After updating");
console.log(getStudentInfo(student, "name"));
console.log(getStudentInfo(student, "age"));
console.log(getStudentInfo(student, "isEnrolled"));
