/**
 * Weather API service
 * Uses Open-Meteo Geocoding API + Weather API (no API key required)
 * Alternative: Can use OpenWeatherMap API (requires free API key)
 */

// Open-Meteo Geocoding API to get coordinates from city name
const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';

// Open-Meteo Weather API to get weather from coordinates
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';

/**
 * Fetches current weather data for a given city
 * @param {string} cityName - Name of the city
 * @returns {Promise<Object>} Weather data object
 */
export const fetchWeather = async (cityName) => {
  if (!cityName || cityName.trim() === '') {
    throw new Error('City name is required');
  }

  try {
    // Step 1: Get coordinates for the city
    const geocodingUrl = `${GEOCODING_URL}?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`;
    const geocodingResponse = await fetch(geocodingUrl);

    if (!geocodingResponse.ok) {
      throw new Error('Failed to find city location');
    }

    const geocodingData = await geocodingResponse.json();

    if (!geocodingData.results || geocodingData.results.length === 0) {
      throw new Error('City not found. Please check the city name and try again.');
    }

    const location = geocodingData.results[0];
    const { latitude, longitude, name, country } = location;

    // Step 2: Get weather data using coordinates
    const weatherUrl = `${WEATHER_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`;
    const weatherResponse = await fetch(weatherUrl);

    if (!weatherResponse.ok) {
      throw new Error('Failed to fetch weather data');
    }

    const weatherData = await weatherResponse.json();
    const current = weatherData.current;

    // Map weather code to description
    const weatherDescriptions = {
      0: 'clear sky',
      1: 'mainly clear',
      2: 'partly cloudy',
      3: 'overcast',
      45: 'foggy',
      48: 'depositing rime fog',
      51: 'light drizzle',
      53: 'moderate drizzle',
      55: 'dense drizzle',
      56: 'light freezing drizzle',
      57: 'dense freezing drizzle',
      61: 'slight rain',
      63: 'moderate rain',
      65: 'heavy rain',
      66: 'light freezing rain',
      67: 'heavy freezing rain',
      71: 'slight snow fall',
      73: 'moderate snow fall',
      75: 'heavy snow fall',
      77: 'snow grains',
      80: 'slight rain showers',
      81: 'moderate rain showers',
      82: 'violent rain showers',
      85: 'slight snow showers',
      86: 'heavy snow showers',
      95: 'thunderstorm',
      96: 'thunderstorm with slight hail',
      99: 'thunderstorm with heavy hail',
    };

    return {
      city: name,
      country: country || 'N/A',
      temperature: Math.round(current.temperature_2m),
      description: weatherDescriptions[current.weather_code] || 'unknown',
      feelsLike: Math.round(current.temperature_2m), // Open-Meteo doesn't provide feels_like in free tier
      humidity: current.relative_humidity_2m,
      windSpeed: Math.round(current.wind_speed_10m * 10) / 10, // Already in m/s, round to 1 decimal
    };
  } catch (error) {
    if (error.message.includes('Network request failed') || error.message.includes('fetch')) {
      throw new Error('Network error. Please check your internet connection.');
    }
    throw error;
  }
};

