// async function apicalling(){
//     const result = await fetch("https://jsonplaceholder.typicode.com/posts/2")
//     const data=await result.json()
//     console.log(data)

// }


// apicalling()


//with type

type apitype={userId: number,
id: number,
title: string,
body:string


}

async function apicalling():Promise<apitype>{
    const result = await fetch("https://jsonplaceholder.typicode.com/posts/2")
    const data=await result.json()

    return data

}


apicalling().then((data:apitype)=>{
    console.log(data)
})
