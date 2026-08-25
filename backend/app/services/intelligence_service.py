from datetime import datetime, timezone

from app.models.disaster_feed import DisasterFeed
from app.database.base import Base
from app.services.news_service import fetch_disaster_news
from app.services.usgs_service import fetch_earthquakes
from app.services.eonet_service import fetch_natural_events
from app.services.weather_service import fetch_weather
from app.services.nlp_service import (
    analyze_text,
    is_disaster_relevant,
)
from app.services.gemini_service import analyze_intelligence_item

def build_intelligence_feed(city: str = "Wardha"):
    feed = []

    # -----------------------------
    # NEWS API
    # -----------------------------
    try:
        articles = fetch_disaster_news()

        for article in articles:
            feed.append({
                "source": "NewsAPI",
                "type": "News",
                "title": article.get("title"),
                "description": article.get("description"),
                "location": None,
                "severity": None,
                "latitude": None,
                "longitude": None,
                "timestamp": article.get("published_at"),
                "url": article.get("url"),
                "image": article.get("image"),
            })

    except Exception as e:
        print(f"NewsAPI error: {e}")

    # -----------------------------
    # USGS
    # -----------------------------
    try:
        earthquakes = fetch_earthquakes()

        for earthquake in earthquakes:

            magnitude = earthquake.get("magnitude")

            if magnitude is None:
                severity = "Unknown"
            elif magnitude >= 6:
                severity = "Critical"
            elif magnitude >= 5:
                severity = "High"
            elif magnitude >= 4:
                severity = "Moderate"
            else:
                severity = "Low"

            feed.append({
                "source": "USGS",
                "type": "Earthquake",
                "title": earthquake.get("title"),
                "description": earthquake.get("place"),
                "location": earthquake.get("place"),
                "severity": severity,
                "latitude": earthquake.get("latitude"),
                "longitude": earthquake.get("longitude"),
                "timestamp": earthquake.get("time"),
                "url": earthquake.get("url"),
                "image": None,
                "magnitude": magnitude,
                "depth": earthquake.get("depth"),
            })

    except Exception as e:
        print(f"USGS error: {e}")

    # -----------------------------
    # NASA EONET
    # -----------------------------
    try:
        events = fetch_natural_events()

        for event in events:
            feed.append({
                "source": "NASA EONET",
                "type": event.get("category") or "Natural Event",
                "title": event.get("title"),
                "description": event.get("description"),
                "location": None,
                "severity": None,
                "latitude": event.get("latitude"),
                "longitude": event.get("longitude"),
                "timestamp": event.get("date"),
                "url": None,
                "image": None,
            })

    except Exception as e:
        print(f"NASA EONET error: {e}")

    # -----------------------------
    # OPENWEATHER
    # -----------------------------
    try:
        weather = fetch_weather(city)

        feed.append({
            "source": "OpenWeather",
            "type": "Weather",
            "title": f"Weather conditions in {weather.get('city')}",
            "description": weather.get("description"),
            "location": weather.get("city"),
            "severity": None,
            "latitude": weather.get("latitude"),
            "longitude": weather.get("longitude"),
            "timestamp": None,
            "url": None,
            "image": None,
            "temperature": weather.get("temperature"),
            "feels_like": weather.get("feels_like"),
            "humidity": weather.get("humidity"),
            "pressure": weather.get("pressure"),
            "wind_speed": weather.get("wind_speed"),
        })

    except Exception as e:
        print(f"OpenWeather error: {e}")

    return feed

def analyze_intelligence_feed(city: str = "Wardha"):
    feed = build_intelligence_feed(city)

    analyzed_feed = []

    for item in feed:

        title = item.get("title") or ""
        description = item.get("description") or ""

        text = f"{title}. {description}".strip()

        # --------------------------------------------------
        # FILTER ONLY NEWS
        # --------------------------------------------------

        if item.get("source") == "NewsAPI":

            if not is_disaster_relevant(text):
                continue

        # --------------------------------------------------
        # NLP ANALYSIS
        # --------------------------------------------------

        if not text:
            item["nlp_analysis"] = {
                "disaster_types": [],
                "locations": [],
                "keywords": [],
                "entities": [],
            }

            analyzed_feed.append(item)
            continue

        nlp_result = analyze_text(text)

        item["nlp_analysis"] = {
            "disaster_types": nlp_result.get(
                "disaster_types",
                []
            ),

            "locations": nlp_result.get(
                "locations",
                []
            ),

            "keywords": nlp_result.get(
                "keywords",
                []
            ),

            "entities": nlp_result.get(
                "entities",
                []
            ),
        }

        analyzed_feed.append(item)

    return analyzed_feed
def analyze_feed_with_ai(city: str = "Wardha"):
    feed = analyze_intelligence_feed(city)

    analyzed_feed = []

    gemini_requests = 0
    MAX_GEMINI_REQUESTS = 5

    for item in feed:

        nlp_analysis = item.get(
            "nlp_analysis",
            {}
        )

        disaster_types = nlp_analysis.get(
            "disaster_types",
            []
        )

        locations = nlp_analysis.get(
            "locations",
            []
        )

        keywords = nlp_analysis.get(
            "keywords",
            []
        )

        title = item.get("title") or ""
        description = item.get("description") or ""

        text = f"{title}. {description}".strip()

        # --------------------------------------------------
        # DEFAULT NLP RESULT
        # --------------------------------------------------

        item["ai_analysis"] = {
            "disaster_type": (
                disaster_types[0]
                if disaster_types
                else "Other"
            ),
            "severity": item.get(
                "severity"
            ) or "Unknown",
            "confidence": 0.0,
            "summary": description,
            "recommendation": (
                "Verify this information "
                "through an official emergency source."
            )
        }

        # --------------------------------------------------
        # ONLY SEND RELEVANT DISASTER ITEMS TO GEMINI
        # --------------------------------------------------

        if (
            text
            and disaster_types
            and gemini_requests < MAX_GEMINI_REQUESTS
        ):

            try:

                ai_result = analyze_intelligence_item(
                    text=text,
                    disaster_types=disaster_types,
                    locations=locations,
                    keywords=keywords,
                )

                item["ai_analysis"] = ai_result

                gemini_requests += 1

            except Exception as e:

                print(
                    f"Gemini analysis error: {e}"
                )

        analyzed_feed.append(item)

    print(
        f"Gemini requests used: "
        f"{gemini_requests}/{MAX_GEMINI_REQUESTS}"
    )

    return analyzed_feed

def save_intelligence_item(db, item):
    nlp_analysis = item.get("nlp_analysis", {})
    ai_analysis = item.get("ai_analysis") or {}

    source = item.get("source")
    url = item.get("url")
    title = item.get("title")

    # --------------------------------------------------
    # DUPLICATE CHECK
    # --------------------------------------------------

    existing = None

    if url:
        existing = db.query(DisasterFeed).filter(
            DisasterFeed.source == source,
            DisasterFeed.url == url
        ).first()

    if not existing and title:
        existing = db.query(DisasterFeed).filter(
            DisasterFeed.source == source,
            DisasterFeed.title == title
        ).first()

    if existing:
        return existing

    # --------------------------------------------------
    # TIMESTAMP CONVERSION
    # --------------------------------------------------

    timestamp = item.get("timestamp")

    if timestamp is not None:

        # USGS timestamp
        if isinstance(timestamp, (int, float)):
            try:
                timestamp = datetime.fromtimestamp(
                    timestamp / 1000,
                    tz=timezone.utc
                ).replace(tzinfo=None)

            except (ValueError, OverflowError, OSError):
                timestamp = None

        # NewsAPI / NASA timestamp
        elif isinstance(timestamp, str):
            try:
                timestamp = datetime.fromisoformat(
                    timestamp.replace("Z", "+00:00")
                )

                if timestamp.tzinfo:
                    timestamp = timestamp.replace(
                        tzinfo=None
                    )

            except ValueError:
                timestamp = None

    # --------------------------------------------------
    # DISASTER TYPE
    # --------------------------------------------------

    detected_types = nlp_analysis.get(
        "disaster_types",
        []
    )

    disaster_type = ai_analysis.get(
        "disaster_type"
    )

    if not disaster_type and detected_types:
        disaster_type = detected_types[0]

    # --------------------------------------------------
    # LOCATION
    # --------------------------------------------------

    locations = nlp_analysis.get(
        "locations",
        []
    )

    location = item.get("location")

    if not location and locations:
        location = locations[0]

    # --------------------------------------------------
    # CREATE DATABASE RECORD
    # --------------------------------------------------

    disaster_feed = DisasterFeed(
        source=source,
        type=item.get("type"),
        disaster_type=disaster_type,
        title=title,
        description=item.get("description"),
        location=location,
        latitude=item.get("latitude"),
        longitude=item.get("longitude"),
        severity=(
            ai_analysis.get("severity")
            or item.get("severity")
        ),
        confidence=ai_analysis.get("confidence"),
        summary=ai_analysis.get("summary"),
        recommendation=ai_analysis.get(
            "recommendation"
        ),
        timestamp=timestamp,
        url=url,
        image=item.get("image"),
    )

    db.add(disaster_feed)

    return disaster_feed

def sync_intelligence_feed(db, city: str = "Wardha"):
    """
    Fetch, analyze and store disaster intelligence.
    """

    feed = analyze_feed_with_ai(city)

    saved_count = 0
    duplicate_count = 0

    saved_items = []

    for item in feed:

        before = db.query(DisasterFeed).filter(
            DisasterFeed.source == item.get("source"),
            DisasterFeed.title == item.get("title")
        ).first()

        saved_item = save_intelligence_item(
            db,
            item
        )

        if before:
            duplicate_count += 1
        else:
            saved_count += 1

        saved_items.append(saved_item)

    db.commit()

    return {
    "total_processed": len(feed),
    "saved": saved_count,
    "duplicates": duplicate_count,
    "items": [
        disaster_feed_to_dict(item)
        for item in saved_items
    ],
}

def disaster_feed_to_dict(item):
    return {
        "id": item.id,
        "source": item.source,
        "type": item.type,
        "disaster_type": item.disaster_type,
        "title": item.title,
        "description": item.description,
        "location": item.location,
        "latitude": item.latitude,
        "longitude": item.longitude,
        "severity": item.severity,
        "confidence": item.confidence,
        "summary": item.summary,
        "recommendation": item.recommendation,
        "timestamp": item.timestamp,
        "url": item.url,
        "image": item.image,
        "created_at": item.created_at,
    }