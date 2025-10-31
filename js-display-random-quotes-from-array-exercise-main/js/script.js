"use strict";

const quotes = [
    {quote: "It's a beautiful day outside. birds are singing, flowers are blooming … on days like these, kids like you … Should be burning in hell."},
    {quote: "that promise I made to her … you know what would have happened if she hadn’t said anything? … buddy. … You’d be dead where you stand."},
    {quote: "But nobody came"},
    {quote: "You’re not really human, are you? No. You’re empty inside. Just like me."},
    {quote: "Despite everything, it's still you."}
];

function getRandomQuote() {
    if (quotes.length === 0) {
        return 'No quotes available';
    }

    const randomIndex = Math.floor(Math.random()*quotes.length);
    return quotes[randomIndex];
};


function displayRandomQuote() {
    const randomQuote = getRandomQuote();

    const quoteElement = document.getElementById("quotes")
    quoteElement.textContent = randomQuote.quote;
};


const displayQuoteBtn = document.getElementById("displayQuoteBtn");
displayQuoteBtn.addEventListener("click", displayRandomQuote);
