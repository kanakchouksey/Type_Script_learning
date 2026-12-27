function calculateDiscount(a:number,b:number):number{
    let dis=(a*(b/100))
    return (a-dis)
}

console.log(calculateDiscount(2000,20))