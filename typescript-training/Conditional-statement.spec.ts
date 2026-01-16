//Switch statement
let browser: string = "chrome";

switch (browser) {
  case "chrome":
    console.log("Launching Chrome");
    break;

  case "firefox":
    console.log("Launching Firefox");
    break;

  case "edge":
    console.log("Launching Edge");
    break;

  default:
    console.log("Browser not supported");
}


//1️⃣ for Loop

//Used when you know how many times to run.

for (let i: number = 1; i <= 5; i++) {
  console.log(i);
}

//2️⃣ while Loop

//Runs while the condition is true.

let i: number = 1;

while (i <= 5) {
  console.log(i);
  i++;
}

//3️⃣ do...while Loop

//Runs at least once, then checks condition.

let j: number = 1;

do {
  console.log(i);
  j++;
} while (j <= 5);

//4️⃣ for...of Loop (For Arrays, Strings)

//Best for iterating values.

let fruits: string[] = ["Apple", "Banana", "Mango"];

for (let fruit of fruits) {
  console.log(fruit);
}

//5️⃣ for...in Loop (For Object Keys / Index)

//Used for indexes or object keys.

let fruits1: string[] = ["Apple", "Banana", "Mango"];

for (let index in fruits1) {
  console.log(index, fruits1[index]);
}

//6️⃣ forEach Loop (Array Method)
let numbers: number[] = [1, 2, 3, 4];

numbers.forEach((num) => {
  console.log(num);
});

//7️⃣ Loop with break and continue
//break → stops the loop
//continue → skips current iteration
for (let i = 1; i <= 5; i++) {
  if (i === 3) continue;
  if (i === 5) break;
  console.log(i);
}