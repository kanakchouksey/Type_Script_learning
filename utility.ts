type Order={
    orderId:number;
    customerName:string;
    productName:string;
    quantity:number;
    totalAmount:number;
    deliveryAddress?:string;
    trackingid?:string;
}

type updateOrder=Partial<Order>

var obj:updateOrder={
    quantity:34
}

var obj2:updateOrder={
    trackingid:"45B45",
    deliveryAddress:"narmada road indore near shimla park"
}


type CompleteOrder=Required<Order>

var order:CompleteOrder={
    orderId:101,
    customerName:"kanak",
    productName:"laptop",
    quantity:1,
    totalAmount:2300,
    deliveryAddress:"narmada road",
    trackingid:"45bg45"

}

type ConfirmOrder=Readonly<Order>

var order1:ConfirmOrder={
     orderId:101,
    customerName:"kanak",
    productName:"laptop",
    quantity:1,
    totalAmount:2300,
    deliveryAddress:"narmada road",
    trackingid:"45bg45"
}

type OrderSummary=Pick<Order,"orderId"|"customerName"|"totalAmount">;

const summary:OrderSummary={
    orderId:101,
    customerName:"kanak",
    totalAmount:5000

}

type OrderWithoutAddress = Omit<Order,"deliverAddress"|"TrackingID">

var obj5:OrderWithoutAddress={
    orderId:101,
    customerName:"harsh",
    productName:"mouse",
    quantity:4,
    totalAmount:1000,


}


type OrderStatus=
    "pending"|
    "processing"|
    "shipped"|
    "delivered"|
    "cancelled"


    type ActiveOrderStatus=Exclude<OrderStatus,"cancelled"|"deliverd">

    var status:ActiveOrderStatus="pending"


    //Extract

    type FinalOrderStatus=Extract<OrderStatus,"delivered"|"cancelled">

    var o1:FinalOrderStatus="delivered"

  

type Subject = "maths" | "science" | "english";
type StudentMarks = Record<Subject, number>;

const marks: StudentMarks = {
    maths: 90,
    science: 85,
    english: 95
};

type TrackingInfo =
    string | number | null | undefined;


    type ValidTrackingInfo = NonNullable<TrackingInfo>;

    //this becomes type ValidTrackingInfo = string | number; this 