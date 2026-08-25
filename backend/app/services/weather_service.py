import os
import requests
from dotenv import load_dotenv

load_dotenv()

OPENWEATHER_API_KEY = os.getenv("OPENWEATHER_API_KEY")

WEATHER_URL = "https://api.openweathermap.org/data/2.5/weather"


def fetch_weather(city: str = "Wardha"):

    if not OPENWEATHER_API_KEY:
        raise ValueError(
            "OPENWEATHER_API_KEY is not configured in .env"
        )

    params = {
        "q": f"{city},IN",
        "appid": OPENWEATHER_API_KEY,
        "units": "metric",
    }

    response = requests.get(
        WEATHER_URL,
        params=params,
        timeout=10
    )

    # Give us the actual OpenWeather error
    if response.status_code != 200:
        try:
            error_data = response.json()
            message = error_data.get("message", "Unknown OpenWeather error")
        except Exception:
            message = response.text

        raise ValueError(
            f"OpenWeather API error ({response.status_code}): {message}"
        )

    data = response.json()

    weather = data.get("weather", [{}])[0]
    main = data.get("main", {})
    wind = data.get("wind", {})
    coordinates = data.get("coord", {})

    return {
        "city": data.get("name"),
        "country": data.get("sys", {}).get("country"),
        "latitude": coordinates.get("lat"),
        "longitude": coordinates.get("lon"),
        "temperature": main.get("temp"),
        "feels_like": main.get("feels_like"),
        "humidity": main.get("humidity"),
        "pressure": main.get("pressure"),
        "weather": weather.get("main"),
        "description": weather.get("description"),
        "wind_speed": wind.get("speed"),
        "source": "OpenWeather",
    }