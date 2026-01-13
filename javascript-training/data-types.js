/*
Data types are two diffrent categories
Primitive data types and Non-primitive data types
*/


//1
let num=123;
let floatNum=12.34;
console.log(typeof num);
console.log(typeof floatNum);


//2
let str1="Hello WOrld!";
let str2="javaScript is fun";
console.log(typeof str1);
console.log(typeof str2);

//3. boolean
let isJavaScriptFun=true;
let isSkyGreen=false;
console.log(typeof isJavaScriptFun);
console.log(typeof isSkyGreen);


//4.undefined
let undefVar;
console.log(typeof undefVar);

//5. null
let nullVar=null;
console.log(typeof nullVar);

//6.Symbol :-used to create uniue identifier

var countryName=Symbol();

let productDetails={
    mobName:'One Plus',
    mobId:1212,
    [countryName]:'china'
};

console.log(productDetails);
console.log(productDetails[countryName]);




//Non-primitive data types

//1.object
let empDetails={
    empId:101,
    name:"John Doe",
    havingVisa:true,
    address:{
        city:"New York",
        zipCode:10001,
        state:"NY",
        country:"USA"
    }
};

console.log(empDetails.name);
console.log(empDetails.address.zipCode);
console.log(empDetails);


//2.array

let fruits=["Apple","Banana","Mango","Orange"];
let fruitsAndPrices=["Apple",40,"Banana",50,"Mango",60,"Orange",70];
let fruitsAndPricesAndAvailability=["Apple",40,true,"Banana",50,true,"Mango",60,false,"Orange",70,false];


//print banan

console.log(fruits[1]);








