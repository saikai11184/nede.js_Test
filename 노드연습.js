let chan = "찬영";
const age = 25;
console.log(chan,"의 나이는?", age);

chan = "서아";
console.log(chan, "님");

function greet(sam) {
    console.log("안녕하세요, " + sam + "님!");
}
greet("찬영");

let gimchi = 85;
if(gimchi >= 60) {
    console.log("합격");
} else {
    console.log("불합격");
}

for(let i = 0; i < 3; i++) {
    console.log(i);
}




let name1 = "민수";
const age1 = 30;
let job = "개발자";
console.log(name1, age1, job);

function reverseText(str) {
    console.log(str.split('').reverse().join(''));
}
reverseText("hello")

function sara(sun) {
    return sun.split('').reverse().join('');
}

let sa = sara("hello");
console.log(sa);


for (let i = 0; i < 6; i++) {    
    console.log(i);
}



function checkNumber(num) {
    if(num % 2 == 1)
        console.log("Odd");
    else 
        console.log("Even");
}

checkNumber(4);


function checkNumber2(num2) {
    if (num2 % 2 === 1) {
        console.log("Odd");
    } else {
        console.log("Even");
    }
}

checkNumber2(4);