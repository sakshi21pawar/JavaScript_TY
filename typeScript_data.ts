// Bank Account Class
class BankAccount {

   
    accountHolderName: string;
    accountNumber: number;
    balance: number;


    constructor(name: string, accNo: number, initialBalance: number) {
        this.accountHolderName = name;
        this.accountNumber = accNo;
        this.balance = initialBalance;
    }


    deposit(amount: number): void {
        this.balance += amount;
        console.log("Amount Deposited:", amount);
    }

  
    withdraw(amount: number): void {
        if (amount <= this.balance) {
            this.balance -= amount;
            console.log("Amount Withdrawn:", amount);
        } else {
            console.log("Insufficient Balance!");
        }
    }

  
    displayDetails(): void {
        console.log("Account Holder:", this.accountHolderName);
        console.log("Account Number:", this.accountNumber);
        console.log("Current Balance:", this.balance);
    }
}


let account1 = new BankAccount("Sakshi Pawar", 123456789, 5000);


account1.displayDetails();
account1.deposit(2000);
account1.withdraw(3000);
account1.displayDetails();