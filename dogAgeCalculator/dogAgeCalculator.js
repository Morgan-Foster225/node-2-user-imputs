/* 

Your task: Make a dog age calculator with Node.js!

Follow the instructions in the README.md file in this repo.

Run this file with the node command:
node dogAgeCalculator.js

*/
// Get command-line arguments
const dogName = process.argv[2];
const humanAge = Number(process.argv[3]);

// Optional error handling
if (!dogName || isNaN(humanAge)) {
  console.log("Please enter a dog's name and a number for the dog's age.");
  process.exit();
}

let dogYears;

// Calculate dog years
if (humanAge === 1) {
  dogYears = 15;
} else if (humanAge === 2) {
  dogYears = 24;
} else {
  dogYears = 24 + (humanAge - 2) * 5;
}

// Print result
console.log(
  `Your dog, ${dogName}, is ${humanAge} years old, but that's ${dogYears} years old in dog years!`
);