class DataBox<T>{

    Data:T;
    constructor(data:T){
        this.Data=data
    }


       get getData():T{
        return this.Data

       }

       updataedata(newData:T){
        this.Data=newData


       }
}

var data1= new DataBox("Hello this is kanak")
var data2= new DataBox("100")
var data3= new DataBox([10,20,40])


console.log(data1.getData)
console.log(data2.getData)
console.log(data3.getData)
