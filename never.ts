function throwError(a:string):never{
    throw new Error(a);
    
}

throwError("something went wrong")