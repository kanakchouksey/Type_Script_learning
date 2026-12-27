class Student{
    static schoolName:string="SISTEC"
    studentName:string
    static totalStudents:number=0

    constructor(name:string){
        this.studentName=name
        Student.totalStudents += 1
    }


static showschoolDetails(){
    console.log("Name of School : ",Student.schoolName)
    console.log("Total students: ",Student.totalStudents)
}


}

var kanak= new Student("kanak")
var priya=new Student("priya")
var Riya = new Student("Riya")

Student.showschoolDetails()