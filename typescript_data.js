// Bank Account Class
var BankAccount = /** @class */ (function () {
    // Constructor
    function BankAccount(name, accNo, initialBalance) {
        this.accountHolderName = name;
        this.accountNumber = accNo;
        this.balance = initialBalance;
    }
    // Deposit Method
    BankAccount.prototype.deposit = function (amount) {
        this.balance += amount;
        console.log("Amount Deposited:", amount);
    };
    // Withdraw Method
    BankAccount.prototype.withdraw = function (amount) {
        if (amount <= this.balance) {
            this.balance -= amount;
            console.log("Amount Withdrawn:", amount);
        }
        else {
            console.log("Insufficient Balance!");
        }
    };
    // Display Account Details
    BankAccount.prototype.displayDetails = function () {
        console.log("Account Holder:", this.accountHolderName);
        console.log("Account Number:", this.accountNumber);
        console.log("Current Balance:", this.balance);
    };
    return BankAccount;
}());
// Create Object
var account1 = new BankAccount("Ravi Kumar", 123456789, 5000);
// Perform Operations
account1.displayDetails();
account1.deposit(2000);
account1.withdraw(3000);
account1.displayDetails();
