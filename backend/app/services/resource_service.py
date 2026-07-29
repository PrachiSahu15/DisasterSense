from app.services.geoapify_service import GeoapifyService


class ResourceService:

    @staticmethod
    def nearby_resources(
        lat: float,
        lon: float,
        resource_type: str,
        radius: int = 10000,
    ):

        resources = GeoapifyService.search(
            latitude=lat,
            longitude=lon,
            resource_type=resource_type,
            radius=radius,
        )

        location = GeoapifyService.reverse_geocode(
            latitude=lat,
            longitude=lon,
        )

        return {
            "success": True,
            "city": location["city"],
            "state": location["state"],
            "country": location["country"],
            "latitude": lat,
            "longitude": lon,
            "resource_type": resource_type,
            "count": len(resources),
            "radius": radius,
            "data": resources,
        }

    @staticmethod
    def search_city(query: str):
        return GeoapifyService.search_city(query)