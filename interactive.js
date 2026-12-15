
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
// 7. WALLHAVEN WALLPAPER ELEMENTS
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
// 9. SEARCH WALLPAPERS USING WALLHAVEN API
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
    `http://127.0.0.1:3000/api/wallpapers?q=${encodeURIComponent(query)}`;

    try {

        const response = await fetch(apiURL);

        if (!response.ok) {

            throw new Error("Unable to fetch wallpapers. Please try again.");

        }

        const data = await response.json();

        // Ignore outdated search responses

        if (currentRequest !== wallpaperRequestNumber) {
            return;
        }

        wallpaperResults = data.data || [];

        if (wallpaperResults.length === 0) {
            wallpaperGallery.textContent = "No wallpapers found. Try another search.";
            return;
        }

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

        // Wallhaven provides thumbnail and original image URLs
        image.src = wallpaper.thumbs?.large || wallpaper.path;
        image.alt = wallpaper.category || "Wallpaper";
        image.loading = "lazy";

        const title = document.createElement("p");

        title.textContent =
            wallpaper.category + " | " +
            wallpaper.resolution;

        const applyButton = document.createElement("button");

        applyButton.textContent = "Apply Wallpaper";

        applyButton.addEventListener("click", function () {

            // Convert Wallhaven data into our existing format
            const selectedWallpaper = {
                url: wallpaper.path,
                title: wallpaper.category + " Wallpaper",
                creator: wallpaper.uploader?.username || "Wallhaven contributor",
                creatorUrl: wallpaper.uploader?.username
                    ? "https://wallhaven.cc/user/" + encodeURIComponent(wallpaper.uploader.username)
                    : "",
                license: "",
                licenseUrl: "",
                foreign_landing_url: wallpaper.url
            };

            applyWallpaper(selectedWallpaper);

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

// =====================================
// 1. LIVE CLOCK AND DATE
// =====================================

const liveTime = document.getElementById("liveTime");
const liveDate = document.getElementById("liveDate");

function updateClock() {
    const now = new Date();

    liveTime.textContent = now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false 
    });

    liveDate.textContent = now.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

updateClock();
setInterval(updateClock, 1000);


// =====================================
// 2. WEATHER WIDGET
// =====================================

const weatherForm = document.getElementById("weatherForm");
const weatherCity = document.getElementById("weatherCity");
const weatherResult = document.getElementById("weatherResult");
const weatherStatus = document.getElementById("weatherStatus");


// Convert weather codes into descriptions and emojis

function getWeatherDescription(code) {
    const weatherConditions = {
        0: ["☀️", "Clear sky"],
        1: ["🌤️", "Mainly clear"],
        2: ["⛅", "Partly cloudy"],
        3: ["☁️", "Overcast"],
        45: ["🌫️", "Fog"],
        48: ["🌫️", "Depositing rime fog"],
        51: ["🌦️", "Light drizzle"],
        53: ["🌦️", "Moderate drizzle"],
        55: ["🌧️", "Dense drizzle"],
        61: ["🌧️", "Slight rain"],
        63: ["🌧️", "Moderate rain"],
        65: ["🌧️", "Heavy rain"],
        71: ["🌨️", "Slight snowfall"],
        73: ["🌨️", "Moderate snowfall"],
        75: ["❄️", "Heavy snowfall"],
        80: ["🌦️", "Rain showers"],
        81: ["🌧️", "Moderate rain showers"],
        82: ["⛈️", "Violent rain showers"],
        95: ["⛈️", "Thunderstorm"],
        96: ["⛈️", "Thunderstorm with hail"],
        99: ["⛈️", "Heavy thunderstorm with hail"]
    };

    return weatherConditions[code] || ["🌡️", "Unknown conditions"];
}


// Search weather when the form is submitted

weatherForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const city = weatherCity.value.trim();

    if (!city) {
        weatherStatus.textContent = "Please enter a city name.";
        return;
    }

    weatherStatus.textContent = "Fetching weather...";
    weatherResult.textContent = "";

    try {
        // STEP 1: Convert city name into coordinates

        const geoURL =
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=5&language=en&format=json`;

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("Unable to search for this city.");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found. Try another name.");
        }

        const location = geoData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;

        // STEP 2: Fetch current weather

        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`;

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Unable to fetch weather data.");
        }

        const weatherData = await weatherResponse.json();

        const current = weatherData.current;

        // STEP 3: Display weather information

        const [icon, description] =
            getWeatherDescription(current.weather_code);

        const locationName = [
            location.name,
            location.admin1,
            location.country
        ].filter(Boolean).join(", ");

        weatherResult.textContent =
            `${icon} ${description}\n` +
            `🌡️ Temperature: ${current.temperature_2m}°C\n` +
            `🤗 Feels like: ${current.apparent_temperature}°C\n` +
            `💧 Humidity: ${current.relative_humidity_2m}%\n` +
            `💨 Wind speed: ${current.wind_speed_10m} km/h\n` +
            `📍 ${locationName}`;

        weatherStatus.textContent = "Weather updated successfully!";

    } catch (error) {
        weatherResult.textContent = "";
        weatherStatus.textContent = error.message;
        console.error("Weather error:", error);
    }
});

// =====================================
// 17. PERSONALIZED GREETING
// =====================================

const greetingTitle = document.getElementById("greetingTitle");
const greetingMessage = document.getElementById("greetingMessage");

function updateGreeting() {

    const currentHour = new Date().getHours();

    if (currentHour >= 5 && currentHour < 12) {

        greetingTitle.textContent = "Good morning, Pari!";
        greetingMessage.textContent =
            "Start your day with purpose. Make every moment count!";

    } else if (currentHour >= 12 && currentHour < 17) {

        greetingTitle.textContent = "Good afternoon, Pari!";
        greetingMessage.textContent =
            "Keep pushing forward. Your goals are closer than you think!";

    } else if (currentHour >= 17 && currentHour < 21) {

        greetingTitle.textContent = "Good evening, Pari!";
        greetingMessage.textContent =
            "Reflect, recharge and keep moving towards your dreams!";

    } else {

        greetingTitle.textContent = "Good night, Pari!";
        greetingMessage.textContent =
            "Rest well. Tomorrow is another opportunity to grow!";

    }

}

// Display greeting immediately
updateGreeting();
// Check the time every 60 seconds
setInterval(updateGreeting, 60000);


// =====================================
// 18. QUICK ACCESS SHORTCUTS
// =====================================

// Default website shortcuts
const defaultShortcuts = [
    {
        name: "YouTube",
        url: "https://www.youtube.com",
        icon: "https://www.google.com/s2/favicons?domain=youtube.com&sz=128"
    },
    {
        name: "GitHub",
        url: "https://github.com",
        icon: "https://www.google.com/s2/favicons?domain=github.com&sz=128"
    },
    {
        name: "ChatGPT",
        url: "https://chatgpt.com",
        icon: "https://www.google.com/s2/favicons?domain=chatgpt.com&sz=128"
    },
    {
        name: "Gemini",
        url: "https://gemini.google.com",
        icon: "https://www.google.com/s2/favicons?domain=gemini.google.com&sz=128"
    },
    {
        name: "Claude",
        url: "https://claude.ai",
        icon: "https://www.google.com/s2/favicons?domain=claude.ai&sz=128"
    },
    {
        name: "Gmail",
        url: "https://mail.google.com",
        icon: "https://www.google.com/s2/favicons?domain=mail.google.com&sz=128"
    },
    {
        name: "LeetCode",
        url: "https://leetcode.com",
        icon: "https://www.google.com/s2/favicons?domain=leetcode.com&sz=128"
    },
    {
        name: "Classroom",
        url: "https://classroom.google.com",
        icon: "https://www.google.com/s2/favicons?domain=classroom.google.com&sz=128"
    }
];


// Get the shortcuts container
const shortcutsContainer = document.getElementById("shortcutsContainer");

// Function to display shortcuts

function displayShortcuts(shortcuts) {

    shortcutsContainer.innerHTML = "";

    shortcuts.forEach(function(shortcut, index) {

        // Main shortcut wrapper
        const shortcutItem = document.createElement("div");
        shortcutItem.classList.add("shortcut-item");

        // Website link
        const shortcutCard = document.createElement("a");

        shortcutCard.classList.add("shortcut-card");
        shortcutCard.href = shortcut.url;
        shortcutCard.target = "_blank";
        shortcutCard.rel = "noopener noreferrer";

        // Website icon
        const shortcutIcon = document.createElement("img");

        shortcutIcon.src = shortcut.icon;
        shortcutIcon.alt = shortcut.name;

        // Website name
        const shortcutName = document.createElement("span");

        shortcutName.textContent = shortcut.name;

        shortcutCard.appendChild(shortcutIcon);
        shortcutCard.appendChild(shortcutName);

        // Action buttons container
        const actions = document.createElement("div");
        actions.classList.add("shortcut-actions");

        // Edit button
        const editBtn = document.createElement("button");
        editBtn.textContent = "✏️";
        editBtn.title = "Edit shortcut";

        editBtn.addEventListener("click", function(event) {

    event.preventDefault();

    // Store which shortcut is being edited
    editingShortcutIndex = index;

    // Change modal title
    modalTitle.textContent = "Edit Shortcut";

    // Fill inputs with existing shortcut details
    shortcutNameInput.value = shortcut.name;
    shortcutURLInput.value = shortcut.url;

    // Open the modal
    openShortcutModal();

});

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑️";
        deleteBtn.title = "Delete shortcut";

        deleteBtn.addEventListener("click", function(event) {

    event.preventDefault();

    // Remember which shortcut is selected
    deletingShortcutIndex = index;

    // Display its name in the confirmation modal
    deleteShortcutName.textContent = shortcut.name;

    // Open the delete modal
    deleteModal.classList.add("active");

});

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        shortcutItem.appendChild(shortcutCard);
        shortcutItem.appendChild(actions);

        shortcutsContainer.appendChild(shortcutItem);

    });
}


// Store shortcuts in a separate editable array
// Load saved shortcuts or use defaults
let shortcuts = JSON.parse(
    localStorage.getItem("quickAccessShortcuts")
) || [...defaultShortcuts];
// Save shortcuts in browser storage
function saveShortcuts() {
    localStorage.setItem("quickAccessShortcuts", JSON.stringify(shortcuts));
}

// =====================================
// WEBSITE URL VALIDATION
// =====================================

function validateWebsiteURL(input) {

    let url = input.trim();

    if (!url) {
        throw new Error("Please enter a website URL.");
    }

    // Add HTTPS if protocol is missing
    if (!/^https?:\/\//i.test(url)) {
        url = "https://" + url;
    }

    let parsedURL;

    try {
        parsedURL = new URL(url);
    } catch {
        throw new Error("Please enter a valid website URL.");
    }

    // Only allow HTTP and HTTPS
    if (!["http:", "https:"].includes(parsedURL.protocol)) {
        throw new Error("Only HTTP and HTTPS websites are allowed.");
    }

    // Validate domain format
    const domainRegex =
        /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i;

    if (!domainRegex.test(parsedURL.hostname)) {
        throw new Error("Please enter a valid website domain.");
    }

    return parsedURL.href;
}

// Display shortcuts
displayShortcuts(shortcuts);

// Modal elements
const shortcutModal = document.getElementById("shortcutModal");
const modalTitle = document.getElementById("modalTitle");

const shortcutForm = document.getElementById("shortcutForm");
const shortcutNameInput = document.getElementById("shortcutNameInput");
const shortcutURLInput = document.getElementById("shortcutURLInput");

const closeModalBtn = document.getElementById("closeModalBtn");
const cancelModalBtn = document.getElementById("cancelModalBtn");

// Track which shortcut is being edited
let editingShortcutIndex = null;

// Delete modal elements
const deleteModal = document.getElementById("deleteModal");
const deleteShortcutName = document.getElementById("deleteShortcutName");

const cancelDeleteBtn = document.getElementById("cancelDeleteBtn");
const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");

// Store which shortcut is being deleted
let deletingShortcutIndex = null;


// Close delete modal
function closeDeleteModal() {
    deleteModal.classList.remove("active");
    deletingShortcutIndex = null;
}

// Cancel deletion
cancelDeleteBtn.addEventListener("click", function() {
    closeDeleteModal();
});

// Confirm deletion
confirmDeleteBtn.addEventListener("click", function() {

    if (deletingShortcutIndex === null) return;

    // Remove selected shortcut
    shortcuts.splice(deletingShortcutIndex, 1);

    // Save updated shortcuts
    saveShortcuts();

    // Refresh Quick Access
    displayShortcuts(shortcuts);

    // Show success notification
    showToast("Shortcut deleted successfully!", "success");

    // Close modal
    closeDeleteModal();

});

// Open modal
function openShortcutModal() {
    shortcutModal.classList.add("active");
}

// Close modal
function closeShortcutModal() {
    shortcutModal.classList.remove("active");
    shortcutForm.reset();

    // Reset editing mode
    editingShortcutIndex = null;
}

// Close using buttons
closeModalBtn.addEventListener("click", closeShortcutModal);
cancelModalBtn.addEventListener("click", closeShortcutModal);

// Close when clicking outside the modal
shortcutModal.addEventListener("click", function(event) {
    if (event.target === shortcutModal) {
        closeShortcutModal();
    }
});

// Handle shortcut form submission

shortcutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get input values
    const name = shortcutNameInput.value.trim();
    let url = shortcutURLInput.value.trim();

    // Check empty fields
    if (!name || !url) {
        showToast("Please fill in both fields!", "error");
        return;
    }

    // Validate URL
    try {
        url = validateWebsiteURL(url);
    } catch (error) {
        showToast(error.message, "error");
        return;
    }

    // Create shortcut
    const parsedURL = new URL(url);

    const newShortcut = {
        name: name,
        url: parsedURL.href,
        icon: "https://www.google.com/s2/favicons?domain=" +
            encodeURIComponent(parsedURL.hostname) + "&sz=128"
    };

    // Add or update shortcut
    if (editingShortcutIndex !== null) {
        shortcuts[editingShortcutIndex] = newShortcut;
    } else {
        shortcuts.push(newShortcut);
    }

    // Save and refresh
    saveShortcuts();
    displayShortcuts(shortcuts);

    // Show success notification
    if (editingShortcutIndex !== null) {
        showToast("Shortcut updated successfully!", "info");
    } else {
        showToast("Shortcut added successfully!", "success");
    }

    // Close modal
    closeShortcutModal();

});




addShortcutBtn.addEventListener("click", function() {

    // Make sure we are in Add mode
    editingShortcutIndex = null;

    // Set modal title
    modalTitle.textContent = "Add Shortcut";

    // Clear previous input values
    shortcutForm.reset();

    // Open modal
    openShortcutModal();

});



// =====================================
// TOAST NOTIFICATION SYSTEM
// =====================================

const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");

let toastTimeout;

function showToast(message, type = "success") {

    // Clear previous notification timer
    clearTimeout(toastTimeout);

    // Set notification message
    toastMessage.textContent = message;

    // Set notification type
    toast.className = "toast " + type;

    // Show notification
    toast.classList.add("show");

    // Automatically hide after 3 seconds
    toastTimeout = setTimeout(function() {
        toast.classList.remove("show");
    }, 3000);

}

// =====================================
// DAILY MOTIVATIONAL QUOTE API
// =====================================

const dailyQuote = document.getElementById("dailyQuote");
const quoteAuthor = document.getElementById("quoteAuthor");
const newQuoteBtn = document.getElementById("newQuoteBtn");

const QUOTE_API =
    "https://quoteslate.vercel.app/api/quotes/random?tags=motivation";

// Get today's date
function getTodayDate() {
    return new Date().toLocaleDateString("en-CA");
}

// Display quote
function displayQuote(quote, author) {
    dailyQuote.textContent = quote;
    quoteAuthor.textContent = "— " + author;
}

// Fetch a new quote
async function fetchMotivationalQuote() {

    try {

        dailyQuote.textContent = "Finding some inspiration...";
        quoteAuthor.textContent = "";

        const response = await fetch(QUOTE_API);

        if (!response.ok) {
            throw new Error("Failed to fetch quote");
        }

        const data = await response.json();

        const quoteData = {
            quote: data.quote,
            author: data.author,
            date: getTodayDate()
        };

        // Save quote in localStorage
        localStorage.setItem(
            "dailyMotivationalQuote",
            JSON.stringify(quoteData)
        );

        displayQuote(data.quote, data.author);

    } catch (error) {

        console.error("Quote API Error:", error);

        dailyQuote.textContent =
            "Keep going. Your hard work will pay off.";

        quoteAuthor.textContent = "— Unknown";

        showToast("Unable to load a new quote. Try again!", "error");
    }
}

// Load saved quote or fetch a new one
function loadDailyQuote() {

    const savedQuote = localStorage.getItem(
        "dailyMotivationalQuote"
    );

    if (savedQuote) {

        const quoteData = JSON.parse(savedQuote);

        if (quoteData.date === getTodayDate()) {
            displayQuote(quoteData.quote, quoteData.author);
            return;
        }
    }

    fetchMotivationalQuote();
}

// Load quote when webpage opens
loadDailyQuote();

// Fetch another quote when button is clicked
newQuoteBtn.addEventListener("click", fetchMotivationalQuote);
