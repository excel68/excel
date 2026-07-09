// Get the HTML elements
const quote = document.getElementById("quote");
const author = document.getElementById("author");
const newQuoteBtn = document.getElementById("new-quote");
const twitterBtn = document.getElementById("twitter");

// Array of quote objects
const quotes = [
    {
        text: "Success is not final, failure is not fatal. It is the courage to continue that counts.",
        author: "Winston Churchill"
    },
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },
    {
        text: "The future depends on what you do today.",
        author: "Mahatma Gandhi"
    },
    {
        text: "Do something today that your future self will thank you for.",
        author: "Sean Patrick Flanery"
    },
    {
        text: "The harder you work, the luckier you become.",
        author: "Gary Player"
    }
];

// Function to display a random quote
function showRandomQuote() {

    // Generate a random index
    let randomIndex = Math.floor(Math.random() * quotes.length);

    // Get one quote from the array
    let randomQuote = quotes[randomIndex];

    // Display the quote and author
    quote.textContent = randomQuote.text;
    author.textContent = randomQuote.author;
}

// Show a new quote when the button is clicked
newQuoteBtn.addEventListener("click", showRandomQuote);

// Open Twitter when the Twitter button is clicked
twitterBtn.addEventListener("click", function () {

    let tweet =
        "https://twitter.com/intent/tweet?text=" +
        quote.textContent +
        " - " +
        author.textContent;

    window.open(tweet, "_blank");
});

// Display a quote when the page first loads
showRandomQuote();