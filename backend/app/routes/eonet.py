from fastapi import APIRouter
from services.eonet_service import fetch_eonet_events

router = APIRouter(
    prefix="/eonet",
    tags=["NASA EONET"]
)


@router.get("/events")
def get_events():
    return fetch_eonet_events()