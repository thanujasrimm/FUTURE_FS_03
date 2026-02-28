

function filterMenu(category) {
    let items = document.querySelectorAll(".menu-item");

    items.forEach(item => {
        if (category === "all") {
            item.style.display = "block";
        } else {
            if (item.classList.contains(category)) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        }
    });
}
const quotes = [
    "Life happens, coffee helps.",
    "Good food = Good mood.",
    "Freshly brewed happiness.",
    "Where every sip tells a story."
];

let index = 0;

function rotateQuotes() {
    const quoteElement = document.querySelector(".quote");
    if (quoteElement) {
        quoteElement.textContent = quotes[index];
        index = (index + 1) % quotes.length;
    }
}

setInterval(rotateQuotes, 3000);