/* 

Your task: Make a dog age calculator with Node.js!

Follow the instructions in the README.md file in this repo.

Run this file with the node command:
node dogAgeCalculator.js

*/
// Get the command-line arguments.
// process.argv is an array containing:
// [0] = Node.js executable path
// [1] = JavaScript file path
// [2] = Dog's name
// [3] = Dog's age
const dogName = process.argv[2];
const humanAge = Number(process.argv[3]);

// Check if the user entered both a name and a valid number for the age. 
if (!dogName || isNaN(humanAge)) {
  console.log("Please enter a dog's name and a number for the dog's age.");
  process.exit();
}

// Declare a variable to store the dog's age in dog years.
let dogYears;

// Convert the human age to dog years.
if (humanAge === 1) {
 // A 1-year-old dog is equivalent to 15 dog years.
  dogYears = 15;

} else if (humanAge === 2) {
  // A 2-year-old dog is equivalent to 24 dog years.
  dogYears = 24;

} else {
   // For dogs older than 2 years:
  // Start with 24 dog years, then add 5 for each additional human year.
  dogYears = 24 + (humanAge - 2) * 5;
}

// Display the result using a template literal.
console.log(
  `Your dog, ${dogName}, is ${humanAge} years old, but that's ${dogYears} years old in dog years!`
);