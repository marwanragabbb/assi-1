let x="123";
let y=Number(x);
console.log(y);
console.log(y+7);
// q2
const checkvalue=(value)=> !value ? "Invalid":value;
console.log(checkvalue(0));
// q3
for(let i=1;i<=10;i+=2){
    console.log(i);
}
// q4
const numbers=[1,2,3,4,5];
let number = numbers[1];
console.log(number);
 number = numbers[3];
console.log(number);
// q5
const num1=["1","2","3"];
const num2=["4","5","6"];

const merged=num1.concat(num2);
console.log(merged);
//q6
function getDayOfWeek(num) {
let day;
switch (num) {
  case 1:
    day = "Sunday";
    break;
  case 2:
    day = "Monday";
    break;
  case 3:
     day = "Tuesday";
    break;
  case 4:
    day = "Wednesday";
    break;
  case 5:
    day = "Thursday";
    break;
  case 6:
    day = "Friday";
    break;
  case 7:
    day = "Saturday";
}
return day;    

}
console.log(getDayOfWeek(2));      ;

//q7
const arr = ["a","ab","abc"];
const lengths = arr.map(str => str.length);
console.log(lengths);
//q8
function checkDivisibility(num) {
    if (num % 3 === 0 && num % 5 === 0) {
      return "Divisible by both";
    } else if (num % 3 === 0) {
      return "Divisible by 3";
    } else if (num % 5 === 0) {
      return "Divisible by 5";
    } else {
      return "Not divisible by 3 or 5";
    }
    }
console.log(checkDivisibility(15));
//q9
const square=(n)=> n*n;
console.log(square(5));
//q10
function formatperson(person) {
    const{name,age}=person;
    return name + "is " + age + " years old";
    }
const person={name:"John",age:25};
console.log(formatperson(person));
//q11
function sum(...numbers) {
    let total = 0;
    for (let num of numbers) {
        total += num;
    } 
    return total;  
    }
console.log(sum(1,2,3,4,5));
//q12
function  waitforsuccess() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Success");
        }, 3000);
    });

    

}waitforsuccess().then((message) => {
    console.log(message);
});
//q13
const numbersArray=[1,3,7,2,4];
let numberArray=numbersArray[2];
console.log(numberArray);
//q14
function createperson(name,age) {
    return { name: name, age: age };
    }
constperson = { name: "john", age: 30  };
console.log(createperson("john",30));
//q15
function splitText(str) {
let text="the quick brown fox";
return str.split(" ");
}
console.log(splitText("the quick brown fox"));





