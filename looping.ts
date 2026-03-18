// Array of balances for 5 bank accounts
let balances: number[] = [1000, 2500, 3000, 1500, 2000];

console.log("=== Using For Loop ===");
for (let i = 0; i < balances.length; i++) {
    console.log(`Account ${i + 1}: ₹${balances[i]}`);
}

console.log("\n=== Using For...of Loop ===");
let accNum = 1;
for (let balance of balances) {
    console.log(`Account ${accNum}: ₹${balance}`);
    accNum++;
}

console.log("\n=== Using For...in Loop ===");
for (let index in balances) {
    console.log(`Account ${Number(index) + 1}: ₹${balances[index]}`);
}

console.log("\n=== Using While Loop ===");
let i = 0;
while (i < balances.length) {
    console.log(`Account ${i + 1}: ₹${balances[i]}`);
    i++;
}

console.log("\n=== Using Do...While Loop ===");
let j = 0;
do {
    console.log(`Account ${j + 1}: ₹${balances[j]}`);
    j++;
} while (j < balances.length);