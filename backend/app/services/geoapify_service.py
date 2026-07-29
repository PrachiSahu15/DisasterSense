import os
import requests
from dotenv import load_dotenv

load_dotenv()

BASE_URL = "https://api.geoapify.com/v2/places"
REVERSE_GEOCODE_URL = "https://api.geoapify.com/v1/geocode/reverse"
SEARCH_GEOCODE_URL = "https://api.geoapify.com/v1/geocode/search"

API_KEY = os.getenv("GEOAPIFY_API_KEY")


class GeoapifyService:

    CATEGORY_MAP = {
        "hospital": "healthcare.hospital",
        "police": "service.police",
        "fire_station": "service.fire_station",
        "pharmacy": "healthcare.pharmacy",
        "doctor": "healthcare.doctor",
        "clinic": "healthcare.clinic",
        "shelter": "accommodation.shelter",
        "fuel": "service.vehicle.fuel",
        "bank": "commercial.bank",
        "atm": "commercial.atm",
        "supermarket": "commercial.supermarket",
        "school": "education.school",
        "ambulance": "healthcare.hospital",
    }

    @staticmethod
    def reverse_geocode(latitude: float, longitude: float):

        params = {
            "lat": latitude,
            "lon": longitude,
            "apiKey": API_KEY,
        }

        try:

            response = requests.get(
                REVERSE_GEOCODE_URL,
                params=params,
                timeout=20,
            )

            response.raise_for_status()

            data = response.json()

            if not data.get("features"):
                return {
                    "city": "Unknown",
                    "state": "Unknown",
                    "country": "Unknown",
                }

            props = data["features"][0]["properties"]

            return {
                "city": props.get("city")
                or props.get("county")
                or "Unknown",

                "state": props.get("state")
                or "Unknown",

                "country": props.get("country")
                or "Unknown",
            }

        except Exception as e:

            print("Reverse Geocode Error:", e)

            return {
                "city": "Unknown",
                "state": "Unknown",
                "country": "Unknown",
            }

    @staticmethod
    def search(
        latitude: float,
        longitude: float,
        resource_type: str,
        radius: int = 10000,
    ):

        category = GeoapifyService.CATEGORY_MAP.get(
            resource_type,
            resource_type,
        )

        params = {
            "categories": category,
            "filter": f"circle:{longitude},{latitude},{radius}",
            "bias": f"proximity:{longitude},{latitude}",
            "limit": 30,
            "apiKey": API_KEY,
        }

        try:

            response = requests.get(
                BASE_URL,
                params=params,
                timeout=30,
            )

            response.raise_for_status()

            data = response.json()

        except requests.RequestException as e:

            print("Geoapify API Error:", e)

            return []

        resources = []

        for feature in data.get("features", []):

            props = feature.get("properties", {})

            contact = props.get("contact", {})

            phone = ""

            if isinstance(contact, dict):
                phone = str(contact.get("phone", ""))
            else:
                phone = ""

            resources.append(
                {
                    "name": str(
                        props.get(
                            "name",
                            "Unknown",
                        )
                    ),
                    "type": resource_type,
                    "latitude": float(
                        props.get("lat", 0)
                    ),
                    "longitude": float(
                        props.get("lon", 0)
                    ),
                    "address": str(
                        props.get(
                            "formatted",
                            "",
                        )
                    ),
                    "phone": phone,
                    "source": "Geoapify",
                }
            )

        return resources

    @staticmethod
    def search_city(query: str):

        params = {
            "text": query,
            "format": "json",
            "limit": 5,
            "apiKey": API_KEY,
        }

        try:

            response = requests.get(
                SEARCH_GEOCODE_URL,
                params=params,
                timeout=20,
            )

            response.raise_for_status()

            data = response.json()

        except requests.RequestException as e:

            print("City Search Error:", e)
            return []

        cities = []

        for city in data.get("results", []):

            cities.append(
                {
                    "city": city.get("city", ""),
                    "state": city.get("state", ""),
                    "country": city.get("country", ""),
                    "lat": city.get("lat"),
                    "lon": city.get("lon"),
                }
            )

        return cities