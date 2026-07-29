from app.services.eonet_service import EONETService

events = EONETService.fetch_events()

print(f"Found {len(events)} events")

for event in events[:5]:
    print(event)