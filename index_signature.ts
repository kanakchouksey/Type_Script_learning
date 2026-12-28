type USerDataType={
    // mobile:number,
    // id:number,
    // marks:number,
    // age:number,
    // semester:number
  readonly  name:string;
     id:number;
    mobile:number;
    readonly [key:string]:number|string
}


var userData:USerDataType={
    mobile:9933,
    id:10,
    marks:90,
    age:40,
    semester:3,
    name:"kanak"
}

userData.id=101