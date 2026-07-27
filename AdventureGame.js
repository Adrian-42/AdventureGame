/*
Adventure Game
This game will be a text-based game where the player will be able
to make choices that affect the outcome of the game.
The player will be able to choose their own path and the story will change
based on their decisions.
*/
const readline = require("readline-sync");

let playerName = readline.question();
let health = 100;
let gold = 20;
let location = "village";
let gameRunning = true;
let inventory = [];

// Display the game title
console.log("Welcome to the Adventure Game " + playerName);

// Add a welcome message
console.log("Prepare yourself for an epic journey!");
console.log(`Starting gold:` + gold);
