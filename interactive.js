
// ==========================================
// 1. GOOGLE SEARCH ELEMENTS
// ==========================================

const searchInput = document.getElementById("searchInput");
const clearButton = document.getElementById("clearButton");
const micButton = document.getElementById("micButton");
const suggestionsBox = document.getElementById("suggestions");
const searchForm = document.getElementById("searchForm");
const luckyButton = document.getElementById("luckyButton");


// ==========================================
// 2. WIKIPEDIA DYNAMIC SEARCH SUGGESTIONS
// ==========================================

let debounceTimer;

searchInput.addEventListener("input", function () {

    const query = searchInput.value.trim();

    suggestionsBox.innerHTML = "";

    clearButton.style.display = query ? "block" : "none";

    if (query.length < 2) {
        clearTimeout(debounceTimer);
        suggestionsBox.style.display = "none";
        return;
    }

    clearTimeout(debounceTimer);

    debounceTimer = setTimeout(function () {
        getSuggestions(query);
    }, 300);

});


async function getSuggestions(query) {

    const apiURL =
        `https://en.wikipedia.org/w/api.php?action=opensearch&search=${encodeURIComponent(query)}&limit=6&namespace=0&format=json&origin=*`;

    try {

        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error("API request failed");
        }

        const data = await response.json();

        if (searchInput.value.trim() !== query) {
            return;
        }

        displaySuggestions(data[1]);

    } catch (error) {

        console.error("Error fetching suggestions:", error);

        suggestionsBox.style.display = "none";

    }

}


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


// ==========================================
// 3. CLEAR SEARCH BUTTON
// ==========================================

clearButton.addEventListener("click", function () {

    searchInput.value = "";

    clearTimeout(debounceTimer);

    suggestionsBox.style.display = "none";

    clearButton.style.display = "none";

    searchInput.focus();

});


// ==========================================
// 4. HIDE SUGGESTIONS WHEN CLICKING OUTSIDE
// ==========================================

document.addEventListener("click", function (event) {

    if (!event.target.closest(".search-wrapper")) {
        suggestionsBox.style.display = "none";
    }

});


// ==========================================
// 5. VOICE SEARCH
// ==========================================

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


// ==========================================
// 6. I'M FEELING LUCKY BUTTON
// ==========================================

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


// ==========================================
// 7. OPENVERSE WALLPAPER ELEMENTS
// ==========================================

const wallpaperButton = document.getElementById("wallpaperButton");
const wallpaperPanel = document.getElementById("wallpaperPanel");
const closeWallpaper = document.getElementById("closeWallpaper");

const wallpaperSearch = document.getElementById("wallpaperSearch");
const wallpaperSearchButton = document.getElementById("wallpaperSearchButton");

const wallpaperGallery = document.getElementById("wallpaperGallery");
const wallpaperAttribution = document.getElementById("wallpaperAttribution");

const resetWallpaper = document.getElementById("resetWallpaper");

const categoryButtons = document.querySelectorAll(".category-button");

let wallpaperResults = [];
let wallpaperRequestNumber = 0;


// ==========================================
// 8. OPEN AND CLOSE WALLPAPER GALLERY
// ==========================================

wallpaperButton.addEventListener("click", function () {

    wallpaperPanel.classList.add("active");

});

closeWallpaper.addEventListener("click", function () {

    wallpaperPanel.classList.remove("active");

});


// ==========================================
// 9. SEARCH WALLPAPERS USING OPENVERSE API
// ==========================================

async function searchWallpapers(query) {

    query = query.trim();

    if (!query) {
        return;
    }

    const currentRequest = ++wallpaperRequestNumber;

    wallpaperGallery.textContent = "Searching for wallpapers...";

    wallpaperAttribution.textContent = "";

    const apiURL =
        `https://api.openverse.org/v1/images/?q=${encodeURIComponent(query)}&page_size=12&aspect_ratio=wide&filter_dead=true`;

    try {

        const response = await fetch(apiURL);

        if (!response.ok) {

            if (response.status === 429) {
                throw new Error("API limit reached. Please try again later.");
            }

            throw new Error("Unable to fetch wallpapers.");

        }

        const data = await response.json();

        // Ignore outdated search responses

        if (currentRequest !== wallpaperRequestNumber) {
            return;
        }

        wallpaperResults = data.results || [];

        displayWallpapers(wallpaperResults);

    } catch (error) {

        if (currentRequest !== wallpaperRequestNumber) {
            return;
        }

        console.error("Wallpaper API error:", error);

        wallpaperGallery.textContent = error.message;

    }

}


// ==========================================
// 10. DISPLAY WALLPAPER RESULTS
// ==========================================

function displayWallpapers(results) {

    wallpaperGallery.innerHTML = "";

    if (results.length === 0) {

        wallpaperGallery.textContent = "No wallpapers found. Try another search.";

        return;

    }

    results.forEach(function (wallpaper) {

        const card = document.createElement("div");
        card.className = "wallpaper-card";

        const image = document.createElement("img");

        image.src = wallpaper.thumbnail || wallpaper.url;
        image.alt = wallpaper.title || "Wallpaper";
        image.loading = "lazy";

        const title = document.createElement("p");

        title.textContent = wallpaper.title || "Untitled image";

        const applyButton = document.createElement("button");

        applyButton.textContent = "Apply Wallpaper";

        applyButton.addEventListener("click", function () {

            applyWallpaper(wallpaper);

        });

        card.appendChild(image);
        card.appendChild(title);
        card.appendChild(applyButton);

        wallpaperGallery.appendChild(card);

    });

}


// ==========================================
// 11. APPLY SELECTED WALLPAPER
// ==========================================

function applyWallpaper(wallpaper) {

    if (!wallpaper.url) {
        alert("This image is unavailable.");
        return;
    }

    document.body.style.backgroundImage =
        `url("${wallpaper.url}")`;

    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.backgroundRepeat = "no-repeat";
    document.body.style.backgroundAttachment = "fixed";

    const savedWallpaper = {
        url: wallpaper.url,
        title: wallpaper.title,
        creator: wallpaper.creator,
        creatorUrl: wallpaper.creator_url,
        license: wallpaper.license,
        licenseUrl: wallpaper.license_url,
        originalUrl: wallpaper.foreign_landing_url
    };

    try {

        localStorage.setItem(
            "selectedWallpaper",
            JSON.stringify(savedWallpaper)
        );

    } catch (error) {

        console.error("Unable to save wallpaper:", error);

    }

    displayAttribution(savedWallpaper);

    wallpaperAttribution.textContent = "Wallpaper applied successfully!";

}


// ==========================================
// 12. DISPLAY IMAGE ATTRIBUTION
// ==========================================

function displayAttribution(wallpaper) {

    wallpaperAttribution.innerHTML = "";

    const credit = document.createElement("div");

    credit.className = "wallpaper-credit";

    const creatorText = document.createElement("span");

    creatorText.textContent =
        wallpaper.creator
            ? "Photo by " + wallpaper.creator
            : "Photo creator not listed";

    credit.appendChild(creatorText);

    if (wallpaper.creatorUrl) {

        const creatorLink = document.createElement("a");

        creatorLink.href = wallpaper.creatorUrl;
        creatorLink.target = "_blank";
        creatorLink.rel = "noopener noreferrer";
        creatorLink.textContent = "Creator profile";

        credit.appendChild(creatorLink);

    }

    if (wallpaper.license) {

        const licenseLink = document.createElement("a");

        licenseLink.href =
            wallpaper.licenseUrl || "https://creativecommons.org/licenses/";

        licenseLink.target = "_blank";
        licenseLink.rel = "noopener noreferrer";

        licenseLink.textContent =
            "License: " + wallpaper.license.toUpperCase();

        credit.appendChild(licenseLink);

    }

    if (wallpaper.originalUrl) {

        const originalLink = document.createElement("a");

        originalLink.href = wallpaper.originalUrl;
        originalLink.target = "_blank";
        originalLink.rel = "noopener noreferrer";
        originalLink.textContent = "Original image";

        credit.appendChild(originalLink);

    }

    wallpaperAttribution.appendChild(credit);

}


// ==========================================
// 13. WALLPAPER SEARCH BUTTON
// ==========================================

wallpaperSearchButton.addEventListener("click", function () {

    searchWallpapers(wallpaperSearch.value);

});

wallpaperSearch.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        event.preventDefault();

        searchWallpapers(wallpaperSearch.value);

    }

});


// ==========================================
// 14. WALLPAPER CATEGORY BUTTONS
// ==========================================

categoryButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const query = button.dataset.query;

        wallpaperSearch.value = query;

        searchWallpapers(query);

    });

});


// ==========================================
// 15. RESTORE DEFAULT BACKGROUND
// ==========================================

resetWallpaper.addEventListener("click", function () {

    document.body.style.backgroundImage = "none";
    document.body.style.backgroundColor = "white";

    localStorage.removeItem("selectedWallpaper");

    wallpaperAttribution.textContent = "";

    wallpaperPanel.classList.remove("active");

});


// ==========================================
// 16. LOAD PREVIOUSLY SELECTED WALLPAPER
// ==========================================

function loadSavedWallpaper() {

    try {

        const savedWallpaper =
            JSON.parse(localStorage.getItem("selectedWallpaper"));

        if (!savedWallpaper || !savedWallpaper.url) {
            return;
        }

        document.body.style.backgroundImage =
            `url("${savedWallpaper.url}")`;

        document.body.style.backgroundSize = "cover";
        document.body.style.backgroundPosition = "center";
        document.body.style.backgroundRepeat = "no-repeat";
        document.body.style.backgroundAttachment = "fixed";

        displayAttribution(savedWallpaper);

    } catch (error) {

        console.error("Unable to load saved wallpaper:", error);

    }

}

loadSavedWallpaper();
