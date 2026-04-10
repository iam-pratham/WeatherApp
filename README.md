# 🌦️ WeatherApp — Premium Weather Dashboard

A beautiful, high-performance weather monitoring dashboard inspired by modern SaaS designs and the Apple Weather app. Built with **React**, **Vite**, and **Recharts**.

![WeatherApp Dashboard](https://raw.githubusercontent.com/iam-pratham/WeatherApp/main/public/preview.png) *(Note: Placeholder for your own screenshot)*

## ✨ Features

- **Dynamic Atmospheric Background**: Ambient orbs and sky gradients that shift based on real-time weather conditions.
- **Floating Pill Navigation**: A sleek, modern floating navbar with location search.
- **Premium Bento-box UI**: Glassmorphism cards with backdrop blur and soft shadows.
- **Interactive Analytics**:
  - **Temperature Trends**: 24-hour area chart with "Feels Like" comparison.
  - **Precipitation Data**: 8-day bar chart showing rainfall volume and probability.
- **Real-time Search**: Global location search using Geocoding APIs.
- **Advanced Metrics**: UV Index, Wind Compass, Humidity progress bars, Visibility, and Pressure.
- **Responsive Design**: Optimized for desktops, tablets, and mobile devices.

## 🚀 How to Use

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### 1. Installation
Clone the repository and install the dependencies:
```bash
git clone https://github.com/iam-pratham/WeatherApp.git
cd WeatherApp
npm install
```

### 2. Run Development Server
Start the local development server:
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### 3. Usage
- **Search**: Use the search bar in the navbar to find any city worldwide.
- **Refresh**: Hover over the refresh icon in the navbar to update data instantly.
- **Interactivity**: Hover over charts to see detailed time-specific weather data.

## 🛠️ Built With
- **Frontend**: [React](https://reactjs.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Charts**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **API**: [Open-Meteo](https://open-meteo.com/) (Free, no API Key required)

## 📂 Project Structure
```text
src/
├── api/             # Weather API integration
├── components/      # UI components (Bento cards, Nav, Charts)
├── App.jsx          # Main dashboard logic & Layout
├── index.css        # Global styles & Design Tokens
└── main.jsx         # Entry point
```

---
*Created with ❤️ by [iam-pratham](https://github.com/iam-pratham)*
