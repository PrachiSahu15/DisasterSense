import requests

EONET_URL = "https://eonet.gsfc.nasa.gov/api/v3/events"

# India's approximate bounding box
INDIA = {
    "min_lat": 0,
    "max_lat": 40,
    "min_lon": 60,
    "max_lon": 105,
}


class EONETService:

    @staticmethod
    def fetch_events():
        try:
            response = requests.get(EONET_URL, timeout=10)
            response.raise_for_status()

            data = response.json()

            incidents = []

            for event in data.get("events", []):

                geometry = event.get("geometry", [])

                if not geometry:
                    continue

                latest = geometry[-1]

                coordinates = latest.get("coordinates", [])

                if len(coordinates) != 2:
                    continue

                ...

                lat = coordinates[1]
                lon = coordinates[0]

                if not (
                INDIA["min_lat"] <= lat <= INDIA["max_lat"]
                and INDIA["min_lon"] <= lon <= INDIA["max_lon"]
                 ):
                    continue

                incidents.append({
                    "title": event.get("title"),
                    "category": event.get("categories", [{}])[0].get("title"),
                    "latitude": coordinates[1],
                    "longitude": coordinates[0],
                    "date": latest.get("date"),
                })

            return incidents

        except Exception as e:
            print("NASA API Error:", e)
            return []