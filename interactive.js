
const searchInput = document.getElementById("searchInput");
const clearButton = document.getElementById("clearButton");
const micButton = document.getElementById("micButton");
const suggestionsBox = document.getElementById("suggestions");
const searchForm = document.getElementById("searchForm");
const luckyButton = document.getElementById("luckyButton");


// 1. Dynamic API search suggestions

let debounceTimer;

searchInput.addEventListener("input", function () {

    const query = searchInput.value.trim();

    suggestionsBox.innerHTML = "";

    // Show or hide clear button
    clearButton.style.display = query ? "block" : "none";

    if (query.length < 2) {
        suggestionsBox.style.display = "none";
        return;
    }

    // Wait until the user pauses typing
    clearTimeout(debounceTimer);

    debounceTimer = setTimeout(function () {
        getSuggestions(query);
    }, 300);

});


// Fetch suggestions from Wikipedia API

async function getSuggestions(query) {

    const apiURL =
        `https://en.wikipedia.org/w/api.php?action=opensearch&search=${encodeURIComponent(query)}&limit=6&namespace=0&format=json&origin=*`;

    try {

        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error("API request failed");
        }

        const data = await response.json();

        const suggestions = data[1];

        // Avoid displaying results for an outdated query
        if (searchInput.value.trim() !== query) {
            return;
        }

        displaySuggestions(suggestions);

    } catch (error) {

        console.error("Error fetching suggestions:", error);

        suggestionsBox.style.display = "none";

    }

}


// Display suggestions in the dropdown

function displaySuggestions(suggestions) {

    suggestionsBox.innerHTML = "";

    if (suggestions.length === 0) {
        suggestionsBox.style.display = "none";
        return;
    }

    suggestions.forEach(function (item) {

        const suggestion = document.createElement("div");

        const icon = document.createElement("i");
        icon.className = "fa-solid fa-magnifying-glass";

        suggestion.appendChild(icon);
        suggestion.append(" " + item);

        suggestion.addEventListener("click", function () {

            searchInput.value = item;

            suggestionsBox.style.display = "none";

            searchForm.requestSubmit();

        });

        suggestionsBox.appendChild(suggestion);

    });

    suggestionsBox.style.display = "block";

}


// 2. Clear search button

clearButton.addEventListener("click", function () {

    searchInput.value = "";

    clearTimeout(debounceTimer);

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

        clearTimeout(debounceTimer);

        suggestionsBox.style.display = "none";

        clearButton.style.display = "block";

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
