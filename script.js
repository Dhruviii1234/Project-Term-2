

const flowerLayer = document.querySelector(".flowers");

for (let i = 0; i < 20; i++) {
    let f = document.createElement("div");
    f.classList.add("emoji-flower");
    f.textContent = "🌸";

    f.style.left = Math.random() * 100 + "vw";
    f.style.top = Math.random() * 60 + "vh";
    f.style.animationDelay = Math.random() * -20 + "s";

    let size = 40 + Math.random() * 40;
    f.style.fontSize = size + "px";

    flowerLayer.appendChild(f);
}


let quotes = JSON.parse(localStorage.getItem("quotes")) || [];

const quoteInput = document.getElementById("quoteInput");
const quoteList = document.getElementById("quoteList");
const addBtn = document.getElementById("addQuote");

function renderQuotes() {
    quoteList.innerHTML = "";

    quotes.forEach((q, index) => {
        let div = document.createElement("div");
        div.classList.add("quote-card");

        div.innerHTML = `
            <span>${q}</span>
            <button class="delete-btn" onclick="deleteQuote(${index})">×</button>
        `;

        quoteList.appendChild(div);
    });
}

addBtn.addEventListener("click", () => {
    let text = quoteInput.value.trim();
    if (!text) return;

    quotes.push(text);
    localStorage.setItem("quotes", JSON.stringify(quotes));

    quoteInput.value = "";
    renderQuotes();
});


function deleteQuote(i) {
    quotes.splice(i, 1);
    localStorage.setItem("quotes", JSON.stringify(quotes));
    renderQuotes();
}

renderQuotes();
