//withtype

type data={
    name:string;
    age:number;
}

function complexlogic():Promise<data>{
    return new Promise((resolved)=>{
        setTimeout(()=>{
            resolved({
                name:"kanak",
                age:22
            })
        },2000)
    })
}

function test2(){
    console.log("another function")
}

complexlogic().then((data:data)=>{
    console.log(data)
    test2()
})
