// Array of balances for 5 bank accounts
var balances = [1000, 2500, 3000, 1500, 2000];
console.log("=== Using For Loop ===");
for (var i_1 = 0; i_1 < balances.length; i_1++) {
    console.log("Account ".concat(i_1 + 1, ": \u20B9").concat(balances[i_1]));
}
console.log("\n=== Using For...of Loop ===");
var accNum = 1;
for (var _i = 0, balances_1 = balances; _i < balances_1.length; _i++) {
    var balance = balances_1[_i];
    console.log("Account ".concat(accNum, ": \u20B9").concat(balance));
    accNum++;
}
console.log("\n=== Using For...in Loop ===");
for (var index in balances) {
    console.log("Account ".concat(Number(index) + 1, ": \u20B9").concat(balances[index]));
}
console.log("\n=== Using While Loop ===");
var i = 0;
while (i < balances.length) {
    console.log("Account ".concat(i + 1, ": \u20B9").concat(balances[i]));
    i++;
}
console.log("\n=== Using Do...While Loop ===");
var j = 0;
do {
    console.log("Account ".concat(j + 1, ": \u20B9").concat(balances[j]));
    j++;
} while (j < balances.length);
