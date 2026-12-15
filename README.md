# Google Homepage Clone – Personal Productivity Dashboard

A modern, personalized Google-inspired homepage built using **HTML, CSS, and JavaScript**, enhanced with productivity features, live information, customizable shortcuts, and a dynamic wallpaper gallery.

The project combines a clean search experience with a personalized dashboard designed to make everyday browsing more productive.

## ✨ Features

### 🔍 Search Experience
- Google-powered search functionality.
- Search suggestions using Wikipedia OpenSearch API.
- Voice search using the Web Speech API.
- Clear search functionality.
- "I'm Feeling Lucky" feature.

### 👋 Personalized Greeting
- Dynamic greeting based on the current time.
- Personalized greeting with the user's name.
- Motivational messages throughout the day.

### ⚡ Quick Access Shortcuts
- Default shortcuts for popular websites.
- Add custom website shortcuts.
- Edit and delete existing shortcuts.
- Website favicons displayed automatically.
- Shortcuts saved using Local Storage.

### 💬 Daily Motivational Quotes
- Fetches motivational quotes using the QuoteSlate API.
- Displays a daily quote.
- Option to generate a new quote.
- Saves the daily quote using Local Storage.

### 🖼️ Dynamic Wallpaper Gallery
- Search wallpapers using the Wallhaven API.
- Categories include:
  - Robotics
  - Artificial Intelligence
  - Cyberpunk
  - Futuristic Cities
  - Space
  - AMOLED
- Preview and apply wallpapers.
- Wallpaper selection persists using Local Storage.
- Displays wallpaper creator information when available.

### 🌤️ Weather Widget
- Fetches weather information using the Open-Meteo API.
- Location search through geocoding.
- Displays current weather information.

### 🕒 Live Clock and Date
- Real-time digital clock.
- Current date display.
- Automatically updates without refreshing the page.

### 🎨 Modern UI
- Premium dark glassmorphism-inspired interface.
- Gradient backgrounds and smooth transitions.
- Responsive design.
- Custom-styled widgets, buttons, and modals.
- Toast notifications for user feedback.

---

## 🛠️ Tech Stack

**Frontend**
- HTML5
- CSS3
- JavaScript (Vanilla JS)

**Backend**
- Node.js
- Native HTTP module
- Fetch API

**APIs**
- Wallhaven API – Wallpaper search
- Open-Meteo API – Weather information
- Wikipedia OpenSearch API – Search suggestions
- QuoteSlate API – Motivational quotes
- Google Search – Search functionality

**Storage**
- Browser Local Storage

**Development Tools**
- Visual Studio Code
- Git
- GitHub
- Node.js
- Live Server Extension

---

## 📁 Project Structure

```text
google_page/
│
├── google.html
├── style.css
├── interactive.js
│
├── backend/
│   ├── package.json
│   └── server.js
│
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd google_page
```

### 3. Start the Backend Server

Open a terminal:

```bash
cd backend
node server.js
```

The backend server will run at:

```text
http://127.0.0.1:3000
```

### 4. Start the Frontend

- Open the project in Visual Studio Code.
- Open `google.html`.
- Run it using the Live Server extension.
- Open the local development URL in your browser.

**Important:** Keep the backend terminal running while using the wallpaper search functionality.

---

## 🔌 Backend API

The project uses a small Node.js backend to communicate with the Wallhaven API and avoid browser-side CORS restrictions.

### Wallpaper Search Endpoint

```http
GET /api/wallpapers?q=robotics
```

Example:

```text
http://127.0.0.1:3000/api/wallpapers?q=robotics
```

The backend fetches wallpaper results and returns the API response to the frontend.

---

## 💾 Data Persistence

Browser Local Storage is used to preserve:
- Custom shortcuts.
- Selected wallpaper.
- Daily motivational quote.

This allows selected preferences to remain available after refreshing the page.

---

## 📌 Future Improvements

- Random wallpaper generator.
- Infinite scrolling or Load More functionality.
- Enhanced wallpaper preview.
- Improved gallery animations.
- Additional productivity widgets.
- Further UI and performance improvements.

---

## 👨‍💻 Author

Developed as a personal frontend development project to explore web technologies, JavaScript functionality, API integration, and backend development.

**Built with curiosity, creativity, and a passion for learning.**

---

⭐ If you like this project, consider giving the repository a star!