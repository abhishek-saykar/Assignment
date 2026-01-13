//1.number ==> number is represents number with decimals and without decimals.(without quotes)

let marks:number=99;

let percentage:number=99.8;
console.log("Marks",marks);
console.log("Percentage",Number);

//2.String ==> string represents text data(with quotes)

let name1:string ="Abhishek";  //double quotes
let name2:string='Abhishek'; //single quotes
let name3:string=`Abhishek` //backticks

console.log(name1);
console.log(name2);
console.log(name3);


//3 boolean==> boolean represnts only two values true or false

let visaStatus:boolean=true;
let isGraduated:boolean=false;
console.log(visaStatus);
console.log(isGraduated);

//union of types (|) ==> variable can hold more than one type of data

let empadress:string|number|boolean;
empadress="Pune";
empadress=6954;
console.log(empadress);


//4.undefined represents a variable that is declared but not assigned with any value

let empSalary: undefined|number;
empSalary=67777;

console.log(empSalary);



//Non - Primitive data Types

//1.array =>array represents a collection of similar data types

let fruits:string[]=["Apple","Banana","Mango","Orange"];
console.log(fruits);

let scores:number[]=[98,99,100,95];
console.log(scores);

//fruits name along with their price in array

let fruitsDetails:(string|number)[]=["Apple",100,"Banana",200,"Mango",300,"Orange",500];
console.log(fruitsDetails);



//Object=> object represents a collection of key value pairs

interface empDetails {

    empId:number,
    empName:string,
    havingVisa:boolean,
    address:{
        city:string,
        zipCode:number,
        state:string,
        country:string
            }
    }

let emp: empDetails = {
    empId: 101,
    empName: "Abhishek",
    havingVisa: true,
    address: {
        city: "Pune",
        zipCode: 411001,
        state: "Maharashtra",
        country: "India"
    }
};

console.log(emp.empName);
console.log(emp.address.state);


//tuple ==>tuple represents a collection of different data type in a specific order.

let address :[string,string,number]=["2223344 baker Street","London",56588];

console.log(address);

//Function ==> function represents a block of code that perform a specific task

function launchTheApplication(browserName:string, url:string):void {
    console.log(browserName);
    console.log(url); 
    
}
console.log(launchTheApplication("Chrome","https://fb.com"));


function sumOfData(num1:number,num2:number):number {

    let num3=num1+num2;
    return num3;
    
}

console.log(sumOfData(20,2));

function getFullName(firstName:string,LastName:string):string {

    let fullName:string=firstName+" "+LastName;
    return fullName;
    
}
console.log(getFullName("Abhishek","Saykar"));


//Map

let employeeMap:Map<String,string>=new Map();