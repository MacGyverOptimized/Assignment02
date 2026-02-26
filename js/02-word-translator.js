// Prompt the user for a language code
let code = prompt("Enter a language code (es, de, en, fr):").toLowerCase();

// Variables for language name and translation
let languageName;
let translation;

// Determine the translation and language name
if (code === "es") {
    languageName = "Spanish";
    translation = "Hola Mundo";
} else if (code === "de") {
    languageName = "German";
    translation = "Hallo Welt";
} else if (code === "fr") {
    languageName = "French";
    translation = "Bonjour le monde";
} else {
    languageName = "English";
    translation = "Hello World";
}

// Output to the console
console.log("Hello World translated in " + languageName + " is: " + translation);

// Output to the HTML page
document.write("Hello World translated in " + languageName + " is: " + translation);
