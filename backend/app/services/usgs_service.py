import requests

USGS_URL = (
    "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_month.geojson"
)

INDIA_REGION = {
    "min_lat": 5,
    "max_lat": 38,
    "min_lon": 67,
    "max_lon": 98,
}

class USGSService:

    @staticmethod
    def fetch_earthquakes():
     try:
        response = requests.get(USGS_URL, timeout=10)
        response.raise_for_status()

        data = response.json()

        earthquakes = []

        for feature in data.get("features", []):

            props = feature.get("properties", {})
            geometry = feature.get("geometry", {})

            coords = geometry.get("coordinates", [])

            if len(coords) < 2:
                continue

            # Extract coordinates
            lon = coords[0]
            lat = coords[1]

            # Keep only India and nearby countries
            if not (
                INDIA_REGION["min_lat"] <= lat <= INDIA_REGION["max_lat"]
                and INDIA_REGION["min_lon"] <= lon <= INDIA_REGION["max_lon"]
            ):
                continue

            earthquakes.append(
                {
                    "title": props.get("title"),
                    "magnitude": props.get("mag"),
                    "latitude": lat,
                    "longitude": lon,
                    "depth": coords[2] if len(coords) > 2 else None,
                    "time": props.get("time"),
                }
            )

        return earthquakes

     except Exception as e:
        print("USGS Error:", e)
        return []