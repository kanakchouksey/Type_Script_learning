"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class DataBox {
    Data;
    constructor(data) {
        this.Data = data;
    }
    get getData() {
        return this.Data;
    }
    updataedata(newData) {
        this.Data = newData;
    }
}
var data1 = new DataBox("Hello this is kanak");
var data2 = new DataBox("100");
var data3 = new DataBox([10, 20, 40]);
console.log(data1.getData);
console.log(data2.getData);
console.log(data3.getData);
