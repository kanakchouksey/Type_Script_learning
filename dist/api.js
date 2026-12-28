"use strict";
// async function apicalling(){
//     const result = await fetch("https://jsonplaceholder.typicode.com/posts/2")
//     const data=await result.json()
//     console.log(data)
Object.defineProperty(exports, "__esModule", { value: true });
async function apicalling() {
    const result = await fetch("https://jsonplaceholder.typicode.com/posts/2");
    const data = await result.json();
    return data;
}
apicalling().then((data) => {
    console.log(data);
});
