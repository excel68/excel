// Get all the HTML elements
const passwordOutput = document.getElementById("password-output");
const lengthInput = document.getElementById("length-input");
const uppercaseInput = document.getElementById("uppercase-input");
const lowercaseInput = document.getElementById("lowercase-input");
const numbersInput = document.getElementById("numbers-input");
const symbolsInput = document.getElementById("symbols-input");
const generateBtn = document.getElementById("generate-btn");

// Character groups
const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+-={}[]<>?";

// When the Generate button is clicked
generateBtn.addEventListener("click", function () {

    // Get the password length from the input box
    let length = Number(lengthInput.value);

    // Variable to store all selected characters
    let characters = "";

    // Add selected character groups
    if (uppercaseInput.checked) {
        characters += uppercase;
    }

    if (lowercaseInput.checked) {
        characters += lowercase;
    }

    if (numbersInput.checked) {
        characters += numbers;
    }

    if (symbolsInput.checked) {
        characters += symbols;
    }

    // Check if at least one option is selected
    if (characters === "") {
        alert("Please select at least one character type.");
        return;
    }

    // Check if a valid length is entered
    if (length < 8 || length > 32) {
        alert("Password length must be between 8 and 32.");
        return;
    }

    // Variable to store the final password
    let password = "";

    // Generate the password
    for (let i = 0; i < length; i++) {

        // Generate a random index
        let randomIndex = Math.floor(Math.random() * characters.length);

        // Add a random character to the password
        password += characters[randomIndex];
    }

    // Display the password
    passwordOutput.textContent = password;
});