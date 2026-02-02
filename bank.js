class BankAccount{
    constructor (name,accountNumber,balance){
        this.name=name;
        this.accountNumber=accountNumber;
        this.balance=balance;
    }
    deposite(amount){
        if(amount>0){
            this.balance+=amount;
        }else{
            alert("enter valid amount!");
        }
    }
    withdraw(amount){
        if(amount>0 && amount<=this.balance){
            this.balance-=amount;
        }else{
            alert("Insufficient balance or invalid amount!");
        }
    }

    displayDetails(){
        document.getElementById("name").innerText=this.name;
        document.getElementById("accNo").innerText=this.accountNumber;
        document.getElementById("balance").innerText=this.balance;

    }
}

let a=new BankAccount("Sakshi","12378965",1000);
a.displayDetails();

function depositeMoney(){
    let amount=Number(document.getElementById("amount").value);
    a.deposite(amount);a.displayDetails();
}
function withdrawMoney() {
  let amount = Number(document.getElementById("amount").value);
  a.withdraw(amount);
  a.displayDetails(); 
}