// Prompt the user for a score
let score = parseInt(prompt("Enter a number between 1 and 100:"));

// Validate the input
if (score < 1 || score > 100) {
    console.log("Only numbers between 1 and 100 are accepted.");
    document.write("Only numbers between 1 and 100 are accepted.");
} else if (score >= 90) {
    console.log("You received an A");
    document.write("You received an A");
} else if (score >= 80) {
    console.log("You received a B");
    document.write("You received a B");
} else if (score >= 70) {
    console.log("You received a C");
    document.write("You received a C");
} else if (score >= 60) {
    console.log("You received a D");
    document.write("You received a D");
} else {
    console.log("You received an F");
    document.write("You received an F");
}

