    const passwordOutput =
    document.getElementById("password-output");
    const generatebtn =
    document.getElementById("generate-btn");

    generatebtn.addEventListener("click", function () {
        const length =
    parseInt(document.getElementById("length-input").value);


    const uppercase = document.getElementById("uppercase-input").checked;
    const lowercase = document.getElementById("lowercase-input").checked;
    const numbers = document.getElementById("numbers-input").checked;
    const symbols = document.getElementById("symbols-input").checked;

    const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowerChars = "abcdefghijklmnopqrstuvwxyz";
    const numberChars = "0123456789";
    const symbolChars = "!@#$%^&*()_+-=[]{}|;:,.<>?";

    let allchars = "";

    if (uppercase){
        allchars += upperChars;
    }
    if (lowercase){
        allchars += lowerChars;
    }
    if (numbers){
        allchars += numberChars;
    }
    if (symbols){
        allchars += symbolChars;
    }
    if (!length || length < 1) {
        passwordOutput.textContent = "Enter 8-32";
        return;
    }

    if (allchars === "") {
        passwordOutput.textContent = "Select an option";
        return;
    }

    let password = "";

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allchars.length);
        password += allchars[randomIndex];
    }
    passwordOutput. textContent = password;

    });