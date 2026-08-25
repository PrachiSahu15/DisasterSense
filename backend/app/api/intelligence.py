from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session

from app.database.deps import get_db

from app.services.news_service import fetch_disaster_news
from app.services.usgs_service import fetch_earthquakes
from app.services.eonet_service import fetch_natural_events
from app.services.weather_service import fetch_weather

from app.services.intelligence_service import (
    build_intelligence_feed,
    analyze_intelligence_feed,
    analyze_feed_with_ai,
    sync_intelligence_feed,
)

from app.services.nlp_service import analyze_text

from app.services.early_detection_service import (
    calculate_early_detection,
)
from sqlalchemy.orm import Session

from app.database.deps import get_db

router = APIRouter(
    prefix="/intelligence",
    tags=["Disaster Intelligence"]
)


# --------------------------------------------------
# NEWS API
# --------------------------------------------------

@router.get("/news")
def get_disaster_news():
    try:
        news = fetch_disaster_news()

        return {
            "success": True,
            "count": len(news),
            "articles": news
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to fetch disaster news: {str(e)}"
        )


# --------------------------------------------------
# USGS EARTHQUAKES
# --------------------------------------------------

@router.get("/earthquakes")
def get_earthquakes():
    try:
        earthquakes = fetch_earthquakes()

        return {
            "success": True,
            "count": len(earthquakes),
            "earthquakes": earthquakes
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to fetch earthquake data: {str(e)}"
        )


# --------------------------------------------------
# NASA EONET
# --------------------------------------------------

@router.get("/natural-events")
def get_natural_events():
    try:
        events = fetch_natural_events()

        return {
            "success": True,
            "count": len(events),
            "events": events
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to fetch NASA EONET data: {str(e)}"
        )

# --------------------------------------------------
# OPENWEATHER
# --------------------------------------------------

@router.get("/weather")
def get_weather(city: str = "Wardha"):
    try:
        weather = fetch_weather(city)

        return {
            "success": True,
            "weather": weather
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to fetch weather data: {str(e)}"
        )
# --------------------------------------------------
# UNIFIED DISASTER INTELLIGENCE FEED
# --------------------------------------------------

@router.get("/feed")
def get_intelligence_feed(city: str = "Wardha"):
    try:
        feed = build_intelligence_feed(city)

        return {
            "success": True,
            "count": len(feed),
            "city": city,
            "feed": feed
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to build intelligence feed: {str(e)}"
        )
# --------------------------------------------------
# NLP TEXT ANALYSIS
# --------------------------------------------------

@router.post("/analyze-text")
def analyze_disaster_text(text: str):
    try:
        result = analyze_text(text)

        return {
            "success": True,
            "analysis": result
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"NLP analysis failed: {str(e)}"
        )
# --------------------------------------------------
# NLP ANALYZED INTELLIGENCE FEED
# --------------------------------------------------

@router.get("/analyze-feed")
def get_analyzed_intelligence_feed(
    city: str = "Wardha"
):
    try:
        feed = analyze_intelligence_feed(city)

        return {
            "success": True,
            "count": len(feed),
            "city": city,
            "feed": feed
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to analyze intelligence feed: {str(e)}"
        )
# --------------------------------------------------
# AI ANALYZED INTELLIGENCE FEED
# --------------------------------------------------

@router.get("/ai-feed")
def get_ai_intelligence_feed(
    city: str = "Wardha"
):
    try:
        feed = analyze_feed_with_ai(city)

        return {
            "success": True,
            "count": len(feed),
            "city": city,
            "feed": feed
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"AI intelligence analysis failed: {str(e)}"
        )
# --------------------------------------------------
# SYNC INTELLIGENCE TO DATABASE
# --------------------------------------------------

@router.post("/sync")
def sync_intelligence(
    city: str = "Wardha",
    db: Session = Depends(get_db)
):
    try:

        result = sync_intelligence_feed(
            db=db,
            city=city
        )

        return {
            "success": True,
            "message": "Disaster intelligence synchronized successfully",
            "city": city,
            **result
        }

    except Exception as e:

        db.rollback()

        raise HTTPException(
            status_code=500,
            detail=f"Intelligence synchronization failed: {str(e)}"
        )
# --------------------------------------------------
# EARLY DETECTION
# --------------------------------------------------

@router.get("/early-detection")
def get_early_detection(
    city: str = "Wardha",
    db: Session = Depends(get_db)
):
    try:

        result = calculate_early_detection(
            db=db,
            city=city
        )

        return {
            "success": True,
            "result": result
        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=f"Early detection failed: {str(e)}"
        )