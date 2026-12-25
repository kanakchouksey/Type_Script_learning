function greet():void{  

const nameinput=document.getElementById('name') as HTMLInputElement;
const name:string=nameinput.value;

console.log("hello "+name+" welcome to the world of typescript");
}