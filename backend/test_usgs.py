from app.services.usgs_service import USGSService

events = USGSService.fetch_earthquakes()

print(f"Found {len(events)} earthquakes\n")

for event in events[:10]:
    print(event)