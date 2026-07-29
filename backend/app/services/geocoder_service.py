from geopy.geocoders import Nominatim
from geopy.exc import GeocoderTimedOut


class GeocoderService:

    geolocator = Nominatim(
        user_agent="disastersense"
    )

    @staticmethod
    def get_coordinates(city, state):

        try:

            location = GeocoderService.geolocator.geocode(
                f"{city}, {state}, India",
                timeout=10
            )

            if location:

                return (
                    location.latitude,
                    location.longitude
                )

        except GeocoderTimedOut:
            pass

        except Exception as e:
            print("Geocoder Error:", e)

        return (
            20.5937,
            78.9629
        )