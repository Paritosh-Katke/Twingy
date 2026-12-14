
const searchInput = document.getElementById("searchInput");
const clearButton = document.getElementById("clearButton");
const micButton = document.getElementById("micButton");
const suggestionsBox = document.getElementById("suggestions");
const searchForm = document.getElementById("searchForm");
const luckyButton = document.getElementById("luckyButton");

// Sample search suggestions
const searchSuggestions = [
    "HTML tutorials",
    "CSS Flexbox",
    "JavaScript for beginners",
    "React JS",
    "Python programming",
    "Full stack development",
    "Artificial Intelligence",
    "Machine Learning",
    "Web development roadmap",
    "Google homepage clone"
];

// 1. Show suggestions while typing

searchInput.addEventListener("input", function () {

    const query = searchInput.value.toLowerCase().trim();

    suggestionsBox.innerHTML = "";

    // Show or hide clear button
    clearButton.style.display = query ? "block" : "none";

    if (query === "") {
        suggestionsBox.style.display = "none";
        return;
    }

    const filteredSuggestions = searchSuggestions.filter(function (item) {
        return item.toLowerCase().includes(query);
    });

    if (filteredSuggestions.length === 0) {
        suggestionsBox.style.display = "none";
        return;
    }

    filteredSuggestions.forEach(function (item) {

        const suggestion = document.createElement("div");

        const icon = document.createElement("i");
icon.className = "fa-solid fa-magnifying-glass";

suggestion.appendChild(icon);
suggestion.append(" " + item);

        suggestion.addEventListener("click", function () {
            searchInput.value = item;
            searchForm.requestSubmit();
        });

        suggestionsBox.appendChild(suggestion);

    });

    suggestionsBox.style.display = "block";

});


// 2. Clear search button

clearButton.addEventListener("click", function () {

    searchInput.value = "";

    suggestionsBox.style.display = "none";

    clearButton.style.display = "none";

    searchInput.focus();

});


// 3. Hide suggestions when clicking outside

document.addEventListener("click", function (event) {

    if (!event.target.closest(".search-wrapper")) {
        suggestionsBox.style.display = "none";
    }

});


// 4. Voice search

const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    micButton.addEventListener("click", function () {

        recognition.start();

    });

    recognition.onresult = function (event) {

        const transcript = event.results[0][0].transcript;

        searchInput.value = transcript;

        searchForm.requestSubmit();

    };

    recognition.onerror = function (event) {

        alert("Voice search error: " + event.error);

    };

} else {

    micButton.addEventListener("click", function () {
        alert("Voice search is not supported in this browser.");
    });

}


// 5. I'm Feeling Lucky button

luckyButton.addEventListener("click", function () {

    const query = searchInput.value.trim();

    if (query) {

        const url =
            "https://www.google.com/search?q=" +
            encodeURIComponent(query) +
            "&btnI=I";

        window.location.href = url;

    } else {

        searchInput.focus();

    }

});
