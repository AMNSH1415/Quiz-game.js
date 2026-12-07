
const readline = require("readline-sync");
const chalk = require("chalk");

// Quiz Questions
const questions = [
    {
        question: "1. HTML stands for?",
        options: [
            "A. Hyper Text Markup Language",
            "B. High Text Machine Language",
            "C. Hyper Tool Multi Language",
            "D. Home Text Markup Language"
        ],
        answer: "A"
    },
    {
        question: "2. CSS is used for?",
        options: [
            "A. Programming",
            "B. Styling",
            "C. Database",
            "D. Networking"
        ],
        answer: "B"
    },
    {
        question: "3. Which language is used for web interactivity?",
        options: [
            "A. HTML",
            "B. CSS",
            "C. JavaScript",
            "D. SQL"
        ],
        answer: "C"
    },
    {
        question: "4. Which tag is used for a paragraph?",
        options: [
            "A. <h1>",
            "B. <p>",
            "C. <div>",
            "D. <br>"
        ],
        answer: "B"
    },
    {
        question: "5. Which symbol is used for comments in JavaScript?",
        options: [
            "A. <!-- -->",
            "B. ##",
            "C. //",
            "D. **"
        ],
        answer: "C"
    },
    {
        question: "6. Which keyword declares a variable?",
        options: [
            "A. let",
            "B. print",
            "C. show",
            "D. write"
        ],
        answer: "A"
    },
    {
        question: "7. Which method displays output in the console?",
        options: [
            "A. alert()",
            "B. console.log()",
            "C. prompt()",
            "D. input()"
        ],
        answer: "B"
    },
    {
        question: "8. Which operator is used for addition?",
        options: [
            "A. -",
            "B. *",
            "C. +",
            "D. /"
        ],
        answer: "C"
    },
    {
        question: "9. Which keyword is used for a condition?",
        options: [
            "A. if",
            "B. for",
            "C. function",
            "D. return"
        ],
        answer: "A"
    },
    {
        question: "10. Which method adds an item to the end of an array?",
        options: [
            "A. pop()",
            "B. push()",
            "C. shift()",
            "D. slice()"
        ],
        answer: "B"
    }
];

// Score
let score = 0;

// Welcome Message
console.log(chalk.blue.bold("\n===== DIGITAL QUIZ GAME ====="));
console.log(chalk.yellow("Welcome to the Quiz Game!\n"));

// Ask Questions One by One
for (let i = 0; i < questions.length; i++) {

    console.log(chalk.cyan("\n" + questions[i].question));

    // Display Options
    questions[i].options.forEach(option => {
        console.log(option);
    });


    // Take Student Answer
    let userAnswer = readline
        .question("Enter your answer (A/B/C/D): ")
        .trim()
        .toUpperCase();

    // Check Answer
    if (userAnswer === questions[i].answer) {
        console.log(chalk.green("Correct Answer!"));
        score++;
    } else {
        console.log(chalk.red("Wrong Answer!"));
        console.log("Correct Answer: " + questions[i].answer);
    }
}

// Final Result
console.log(chalk.blue.bold("\n===== QUIZ RESULT ====="));

console.log(chalk.yellow("Total Questions: " + questions.length));
console.log(chalk.green("Correct Answers: " + score));
console.log(chalk.red("Wrong Answers: " + (questions.length - score)));
console.log(chalk.cyan("Final Score: " + score + "/" + questions.length));

// Result Message
if (score >= 8) {
    console.log(chalk.green.bold("Excellent! You did a great job!"));
} else if (score >= 5) {
    console.log(chalk.yellow.bold("Good! Keep practicing."));
} else {
    console.log(chalk.red.bold("Need more practice. Try again!"));
}
