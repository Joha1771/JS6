let n1 = 1323579;

let toq1 = 0;     
let toqEmas = 0;  

while (n1 > 0) {
    let number = n1 % 10;
    console.log(number);

    if (number % 2 === 1) {
        toq1++;     
    } else {
        toqEmas++; 
    }

    n1 = parseInt(n1 / 10);
}

console.log("Toq " + toq1);
console.log("Emas = " + toqEmas);
// 22 

let n2 = 245;

    if(n2 / 2){
        console.log("N1 soni tub sonlar")
    }else{
        console.log("N1 soni jub sonlar");
    }

// 23

let a = 24;
let b = 54;


while (b !== 0) {
    let natija23 = a % b;    
    a = b; 
    b = natija23; 
}


console.log("Eng katta bolinuvchi ", a); 



// 24

let n24 = 34; 

let a24 = 1;
let b24 = 1;
let isFib = false;

while (b24 <= n24) {
    if (b24 === n24) {
        isFib = true;
        break;
    }
    let next24 = a24 + b24;
    a24 = b24;
    b24 = next24;
}

if (isFib) {
    console.log(n24 + " — Fibonacci soni");
} else {
    console.log(n24 + " — Fibonacci soni EMAS");
}

// 25

let n25 = 50; 

let a25 = 1;
let b25 = 1;

while (b25 <= n25) {
    let next25 = a25 + b25;
    a25 = b25;
    b25 = next25;
}

console.log("n dan katta birinchi Fibonacci soni = " + b25);

// 26

let n26 = 58; 

let a26 = 1;
let b26 = 1;

while (b26 < n26) {
    let next26 = a26 + b26;
    a26 = b26;
    b26 = next26;
}

let prev26 = a26;
let next26 = a26 + b26;

console.log("Oldingi Fibonacci soni = " + prev26);
console.log("Keyingi Fibonacci soni = " + next26);

// 27

let n27 = 34;

let a27 = 1;
let b27 = 1;
let k27 = 2; 

while (b27 < n27) {
    let next27 = a27 + b27;
    a27 = b27;
    b27 = next27;
    k27++;
}

if (b27 === n27) {
    console.log(n27 + " — Fibonacci ketma-ketligining " + k27 + "-xadi");
} else {
    console.log("Bu son Fibonacci emas");
}