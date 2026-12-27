"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    static schoolName = "SISTEC";
    studentName;
    static totalStudents = 0;
    constructor(name) {
        this.studentName = name;
        Student.totalStudents += 1;
    }
    static showschoolDetails() {
        console.log("Name of School : ", Student.schoolName);
        console.log("Total students: ", Student.totalStudents);
    }
}
var kanak = new Student("kanak");
var priya = new Student("priya");
var Riya = new Student("Riya");
Student.showschoolDetails();
