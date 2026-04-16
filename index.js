// Conditional Statements

let num = 10;

// if statement
if (num > 0) {
    console.log("Number is positive");
}

// if-else statement
if (num % 2 === 0) {
    console.log("Number is even");
} else {
    console.log("Number is odd");
}

// switch statement
let day = 3;
switch(day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    default:
        console.log("Invalid day");
}


// Looping Constructs

// for loop
console.log("For Loop:");
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// while loop
console.log("While Loop:");
let i = 1;
while (i <= 5) {
    console.log(i);
    i++;
}

// do-while loop
console.log("Do-While Loop:");
let j = 1;
do {
    console.log(j);
    j++;
} while (j <= 5);