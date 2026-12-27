interface info{
    name:string,
    age:number,
    college:string,
    email?:string
}

interface teachertype extends info{
    subject:string
}

var student1:info={
    name:"kanak",
    age:20,
    college:"sistec"
}

var teacher:teachertype={
    name:"sujata",
    age:30,
    college:"MIT",
    subject:"biology"
}


console.log(student1)
console.log(teacher)