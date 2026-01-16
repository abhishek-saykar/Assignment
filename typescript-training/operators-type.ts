const x:number=10;
const y:number=20;

for (let i = 0; i < 3; ++i) {
  console.log(i);
}


for (let i = 0; i < 3; i++) {
  console.log(i);
}


let a = 5;
console.log(a++ + ++a);


/* 
| Feature                  | Pre-Increment (`++x`)                    | Post-Increment (`x++`)             |
| ------------------------ | ---------------------------------------- | ---------------------------------- |
| Increment happens        | Before use                               | After use                          |
| Value used in expression | Incremented value                        | Original value                     |
| Changes variable         | Yes                                      | Yes                                |
| Common use               | When updated value is needed immediately | When current value is needed first |
 */


//1:- if-else conditional statement when we dont know the result of condition before itself

let percentage:number=85;
if (percentage>=85) {
    console.log("Grade A")
    if (percentage>=90) {
        console.log("Distinction");
        console.log("Congratulations! You will get gold medal.");
    } else {
        console.log("You just missed distinction by"+(90-percentage)+"marks j6t5q3s 9l8k7j6y5t4r3edws");
        
    }
}


//2:-switch-case conditional statement: when we know the result , now up need to choose
//    one option multiple then switch -case will be used


let age:number=18;

let canVote:string=(age>=18)?"Yes,you can vote." : "No you can't vote.";
console.log("can vote :-",canVote);



