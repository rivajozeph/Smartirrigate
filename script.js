function showInfo(text) {
    const infoBox = document.getElementById("info-box");

    if (infoBox) {
        infoBox.innerHTML = text;
    }
}

function searchBOM() {
    const searchInput = document.getElementById("search");

    if (!searchInput) return;

    const input = searchInput.value.toLowerCase();
    const rows = document.querySelectorAll("#bom-table tbody tr");

    rows.forEach((row) => {
        const text = row.innerText.toLowerCase();

        row.style.display = text.includes(input) ? "" : "none";
    });
}