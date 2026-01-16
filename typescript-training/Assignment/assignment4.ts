let transactions: number[] = [50000, -2000, 3000, -15000, -200, -300, 4000, -3000];

let creditCount: number = 0;
let debitCount: number = 0;

let totalCredit: number = 0;
let totalDebit: number = 0;

let balance: number = 0;
let suspiciousCount: number = 0;

for (let amount of transactions) {

    // Credit or Debit check
    if (amount > 0) {
        creditCount++;
        totalCredit =totalCredit+ amount;
    } else {
        debitCount++;
        totalDebit =totalDebit+ amount;
    }

    // Balance update
    balance =balance+ amount;

    // Suspicious transaction check
    if (amount > 10000 || amount < -10000) {
        console.log("Suspicious credit/debit Transaction with Amount:", amount);
        suspiciousCount++;
    }
}

console.log("Total Credit Transactions:", creditCount);
console.log("Total Debit Transactions:", debitCount);
console.log("Total Amount Credited:", totalCredit);
console.log("Total Amount Debited:", totalDebit);
console.log("Final Bank Balance:", balance);
console.log("Total Suspicious Transactions:", suspiciousCount);
