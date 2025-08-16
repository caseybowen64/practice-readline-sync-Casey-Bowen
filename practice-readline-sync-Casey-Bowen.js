const readline = require('readline-sync');

//This application quizzes students on knowledge from the Values, Data Types and Operations module for launchcode.

/*
Structure of this quiz:
- Ask what the user to list data types they know
- Ask what the difference is between implicit and explicit type conversion
- Ask what data type question() receives
- Ask how they would transform a string to a boolean
- Ask if they know about common mistakes that occur when one isn't aware of implicit conversion
- Ask for a number
*/

let dataTypes = readline.question("List the data types you know: ");
console.log("You know these data types: " + dataTypes );

let conversion = readline.question("What's the difference between explicit and implicit type conversion? ");
console.log("You responded: " + conversion);

let questionType = readline.question("When a user inputs a number into the function question(), what data type is that anser? ");
console.log("You said the data type is: " + questionType);

let transform =readline.question("How woud you transform a string to a boolean? ");
console.log("You said: " + transform + " would transform a string into a boolean.");

let mistakes = readline.question("What common mistakes can occur if you aren't aware of implicit conversion? ");
console.log("You mentioned these common mistakes: " + mistakes)

let num = readline.questionInt("Input a number: ")
console.log("your number times 2 is: " + (num*2));