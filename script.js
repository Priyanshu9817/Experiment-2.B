function filterProducts() {
    const filter = document.getElementById("categoryFilter").value;
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        if (filter === "all" || card.dataset.category === filter) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}
