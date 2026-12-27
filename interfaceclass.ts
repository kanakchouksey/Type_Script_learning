interface Accountholder{
    accountholder:string;
    balance:number;

    deposit(amount:number):void


}

class SavingAcount implements Accountholder{
    accountholder: string;
    balance: number=0;
    initialbalance:number=0;

    constructor(name:string,balance:number){
        this.accountholder=name;
        this.balance=balance
    }

    deposit(amount: number): void {
        this.initialbalance=this.balance
        this.balance += amount

    }

    showDetails(){
        console.log("Acount Holder: ",this.accountholder,"\n","Initial Balance",this.initialbalance,"\n",
            "After Balance : ",this.balance
        )
    }
}

var holder= new SavingAcount ("kanak",5000)
holder.deposit(600)
holder.showDetails()