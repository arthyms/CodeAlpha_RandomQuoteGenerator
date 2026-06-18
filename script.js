function generateQuote() {

const quotes = [
{
text:"Success is not final, failure is not fatal.",
author:"Winston Churchill"
},
{
text:"Dream big and dare to fail.",
author:"Norman Vaughan"
},
{
text:"Stay hungry, stay foolish.",
author:"Steve Jobs"
}
];

let random = Math.floor(Math.random() * quotes.length);

document.getElementById("quote").innerText =
quotes[random].text;

document.getElementById("author").innerText =
"- " + quotes[random].author;
}