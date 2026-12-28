// function classFruits(constructor:Function){
//     console.log(constructor.name)

// }


// function propertyDecorator(target:any,key:any){
//     console.log(key)
// }

// @classFruits
// class Fruit{

//     @propertyDecorator
//    private name:string;
//     @propertyDecorator
//     color:string;
//     constructor(name:string,color:string){
//         this.name=name;
//         this.color=color

//     }
// }

// var fruit1= new Fruit("Apple","red")


//override function through decorator
function updateSum(target:any,key:string,decriptor:PropertyDescriptor){

    decriptor.value=function add(a:number,b:number){
        return "the sum of  "+a +" & "+b +" is "+(a+b)

    }

}

class Sum{

    @updateSum
    add(a:number,b:number):number{
        return a+b

    }
}


var obj1= new Sum()
console.log(obj1.add(33,22))