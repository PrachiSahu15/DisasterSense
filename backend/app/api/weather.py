from fastapi import APIRouter
from dotenv import load_dotenv
import requests
import os
router = APIRouter(
    prefix="/ai",
    tags=["AI Weather"]
)



load_dotenv()

API_KEY = os.getenv("OPENWEATHER_API_KEY")

CITY = "Nagpur"


@router.get("/weather")
def get_weather():

    url = (
        "https://api.openweathermap.org/data/2.5/weather"
        f"?q={CITY}"
        f"&appid={API_KEY}"
        "&units=metric"
    )

    response = requests.get(url)
    data = response.json()

    if response.status_code != 200:
        return {
            "success": False,
            "error": data
        }

    rain = data.get("rain", {}).get("1h", 0)
    humidity = data["main"]["humidity"]
    temp = data["main"]["temp"]

    if humidity > 90 or rain > 10:
        risk = "High"
    elif humidity > 80:
        risk = "Moderate"
    else:
        risk = "Low"

    return {
        "success": True,
        "temperature": temp,
        "humidity": humidity,
        "rain": rain,
        "risk": risk,
        "city": data["name"],
        "description": data["weather"][0]["description"]
    }