// Ask the user for their choice
let choice = prompt("Choose Heads or Tails").toLowerCase();

// Flip the coin: 0 = heads, 1 = tails
let coinFlip = Math.round(Math.random());

// Nested conditionals for the game logic
if (coinFlip === 0) {
    // Heads
    if (choice === "heads") {
        alert("The flip was heads and you chose heads...you win!");
    } else {
        alert("The flip was heads but you chose tails...you lose!");
    }
} else {
    // Tails
    if (choice === "tails") {
        alert("The flip was tails and you chose tails...you win!");
    } else {
        alert("The flip was tails but you chose heads...you lose!");
    }
}
