class Employee{
    name:string;
    protected salary:number;
    private employeeid:number;


    constructor(name:string,salary:number,employeeid:number){
        this.name=name;
        this.salary=salary;
        this.employeeid=employeeid;
    }

    get getDetails():{name:string;salary:number
    }
    {
        return  {
            name:this.name,
            salary:this.salary
        }
        
    }
}


class Manager extends Employee{
    department:string
    constructor(department:string,name:string,salary:number,employeeid:number){
       
        super(name,salary,employeeid)
         this.department=department
    }


    showManagerDetails(){
        console.log("Name: ",this.name)
        console.log("Department: ",this.department)
        console.log("Salary",this.salary)
        

    }
}

var manager= new Manager("development","kanak",5000,101)
manager.showManagerDetails()