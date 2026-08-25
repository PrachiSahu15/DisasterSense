import requests

EONET_URL = "https://eonet.gsfc.nasa.gov/api/v3/events"


def fetch_natural_events(limit: int = 20):
    params = {
        "status": "open",
        "limit": limit,
    }

    response = requests.get(
        EONET_URL,
        params=params,
        timeout=10
    )

    response.raise_for_status()

    data = response.json()

    events = []

    for event in data.get("events", []):
        categories = event.get("categories", [])
        geometry = event.get("geometry", [])

        latest_geometry = geometry[-1] if geometry else {}

        coordinates = latest_geometry.get("coordinates")

        events.append({
            "id": event.get("id"),
            "title": event.get("title"),
            "description": event.get("description"),
            "category": (
                categories[0].get("title")
                if categories
                else None
            ),
            "date": latest_geometry.get("date"),
            "longitude": (
                coordinates[0]
                if isinstance(coordinates, list) and len(coordinates) >= 2
                else None
            ),
            "latitude": (
                coordinates[1]
                if isinstance(coordinates, list) and len(coordinates) >= 2
                else None
            ),
            "source": "NASA EONET",
        })

    return events