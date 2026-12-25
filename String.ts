var str:string="kanak chouksey";
// thier are three ways to write a string 
// var str1:string='Hello, TypeScript!';
// var str2:string=`Hello, TypeScript!`;

var age :number=25;

var com:string=`${str} is ${age} years old.`;

console.log(com);

//converstion number to string


// var stringNumber:string=age.toString();
var stringNumber = ""+age;
console.log(stringNumber);

//converstion of bool data to string
var boolData =true;
var stringBool = boolData.toString();
console.log(stringBool);
