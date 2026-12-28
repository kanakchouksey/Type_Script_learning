type Student={
    id:number;
    name:string;
    age:number;
    course:string;
    isEnrolled:boolean;
}

type StudentKeys=keyof Student



function getStudentInfo<T,K extends keyof T>(obj:T,key:K):T[K]{
    return obj[key]

}

function updateStudent<T,K extends keyof T>(obj:T,key:K,value:T[K]):void{
    obj[key]=value
}


const student:Student={
    id:101,
    name:'kanak',
    age:20,
    course:"CSE",
    isEnrolled:true
}

console.log(getStudentInfo(student,"name"))
console.log(getStudentInfo(student,"age"))
console.log(getStudentInfo(student,"isEnrolled"))


updateStudent(student,"age",21)
updateStudent(student,"name","Rahul")
updateStudent(student,"course","IT")

console.log("After updating")
console.log(getStudentInfo(student,"name"))
console.log(getStudentInfo(student,"age"))
console.log(getStudentInfo(student,"isEnrolled"))