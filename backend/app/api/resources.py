from fastapi import APIRouter, Query

from app.schemas.resource import ResourceResponse
from app.services.resource_service import ResourceService

router = APIRouter(
    prefix="/resources",
    tags=["Resources"],
)


@router.get(
    "/nearby",
    response_model=ResourceResponse,
)
def nearby_resources(
    lat: float,
    lon: float,
    type: str = "hospital",
    radius: int = 10000,
):
    return ResourceService.nearby_resources(
        lat=lat,
        lon=lon,
        resource_type=type,
        radius=radius,
    )


@router.get("/search-city")
def search_city(
    q: str = Query(..., min_length=2),
):
    return ResourceService.search_city(q)