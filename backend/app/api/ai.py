from fastapi import APIRouter

router = APIRouter(
    prefix="/ai",
    tags=["AI"]
)


@router.get("/summary")
def get_summary():

    return {
        "threat": "High",
        "region": "Mumbai, Maharashtra",
        "disaster": "Heavy Rain",
        "summary":
            "Heavy rainfall has increased flood risk in Mumbai. "
            "Emergency services should remain on alert.",
        "recommendations": [
            "Deploy rescue teams",
            "Alert local authorities",
            "Monitor rivers",
            "Issue public advisory"
        ]
    }