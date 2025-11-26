# Weather Lookup App - React Native Assignment

A simple React Native weather app built with Expo that fetches and displays current weather information for any city using the OpenWeatherMap API.

## Features

- 🔍 Search weather by city name
- 🌡️ Display current temperature and weather conditions
- ⏳ Loading indicator while fetching data
- ❌ Error handling for network failures and invalid cities
- 📱 Clean and modern UI

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (installed globally or via npx)
- No API key required! This app uses Open-Meteo API (free, no registration needed)

## Installation

1. Clone the repository or navigate to the project directory:
   ```bash
   cd weather-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. That's it! No API key setup needed. The app uses Open-Meteo API which is free and requires no registration.

## Running the App

### Start the Expo development server:
```bash
npm start
# or
npx expo start
```

### Run on different platforms:

- **iOS Simulator**: Press `i` in the terminal or run `npm run ios`
- **Android Emulator**: Press `a` in the terminal or run `npm run android`
- **Web Browser**: Press `w` in the terminal or run `npm run web`
- **Expo Go App**: Scan the QR code with Expo Go app on your device

## Project Structure

```
weather-app/
├── src/
│   ├── api/
│   │   └── weather.js          # Weather API service
│   └── screens/
│       └── Home.js              # Main weather screen
├── App.js                       # Root component
├── package.json
└── README.md
```

## Dependencies

- **expo**: ~54.0.25
- **react**: 19.1.0
- **react-native**: 0.81.5
- **expo-status-bar**: ~3.0.8

## How to Use

1. Open the app
2. Enter a city name in the input field (e.g., "London", "New York", "Tokyo")
3. Tap the "Search" button or press Enter
4. View the weather information including:
   - City name and country
   - Current temperature in Celsius
   - Weather description
   - Feels like temperature
   - Humidity percentage
   - Wind speed

## API Information

This app uses the Open-Meteo API (completely free, no API key required):
- API Documentation: https://open-meteo.com/en/docs
- Geocoding API: https://geocoding-api.open-meteo.com/v1/search
- Weather API: https://api.open-meteo.com/v1/forecast
- No registration or API key needed
- Free for unlimited use

## Troubleshooting

### App won't start
- Make sure all dependencies are installed: `npm install`
- Check that Node.js version is 14 or higher

### API errors
- Ensure you have an active internet connection
- Try again after a few seconds if the API is temporarily unavailable

### City not found
- Make sure the city name is spelled correctly
- Try using the city name in English
- Some cities may require country code (e.g., "London, UK")

## Assignment Checklist

✅ App fetches and shows weather for a valid city  
✅ Handles loading states with activity indicator  
✅ Handles error states with friendly error messages  
✅ Clean folder structure as specified  
✅ Uses fetch API for network requests  
✅ Displays city name, temperature, and weather description  


