import requests

USGS_URL = "https://earthquake.usgs.gov/fdsnws/event/1/query"


def fetch_earthquakes(limit: int = 20):
    params = {
        "format": "geojson",
        "orderby": "time",
        "limit": limit,
    }

    response = requests.get(
        USGS_URL,
        params=params,
        timeout=10
    )

    response.raise_for_status()

    data = response.json()

    earthquakes = []

    for feature in data.get("features", []):
        properties = feature.get("properties", {})
        geometry = feature.get("geometry", {})

        coordinates = geometry.get("coordinates", [None, None, None])

        earthquakes.append({
            "id": feature.get("id"),
            "title": properties.get("title"),
            "magnitude": properties.get("mag"),
            "place": properties.get("place"),
            "time": properties.get("time"),
            "url": properties.get("url"),
            "longitude": coordinates[0],
            "latitude": coordinates[1],
            "depth": coordinates[2],
            "source": "USGS",
        })

    return earthquakes