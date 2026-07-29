from app.services.geocoder_service import GeocoderService

lat, lon = GeocoderService.get_coordinates(
    "Mumbai",
    "Maharashtra"
)

print(lat, lon)