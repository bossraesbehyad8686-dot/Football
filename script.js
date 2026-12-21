
// ARMOND FOOTBALL

console.log("ARMOND FOOTBALL loaded!");

function searchFootball() {
    const input = document.getElementById("footballSearch");
    const result = document.getElementById("searchResult");

    const query = input.value.trim().toLowerCase();

    if (!query) {
        result.textContent = "نام تیم یا بازیکن را وارد کن!";
        return;
    }

    const footballData = [
        "Arsenal",
        "Liverpool",
        "Real Madrid",
        "Barcelona",
        "Esteghlal",
        "Persepolis",
        "Cristiano Ronaldo",
        "Lionel Messi",
        "Kylian Mbappe",
        "Erling Haaland"
    ];

    const matches = footballData.filter(item =>
        item.toLowerCase().includes(query)
    );

    result.textContent = matches.length
        ? "نتایج: " + matches.join("، ")
        : "موردی پیدا نشد!";
}
