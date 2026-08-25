from datetime import datetime, timedelta

from app.models.disaster_feed import DisasterFeed
from app.services.weather_service import fetch_weather


def calculate_weather_risk(weather):
    """
    Convert current weather conditions into a
    disaster-risk contribution.
    """

    if not weather:
        return {
            "score": 0,
            "signals": []
        }

    score = 0
    signals = []

    description = (
        weather.get("description") or ""
    ).lower()

    # Heavy rainfall
    if any(word in description for word in [
        "heavy rain",
        "very heavy rain",
        "extreme rain",
        "thunderstorm"
    ]):
        score += 20
        signals.append(
            "Heavy rainfall or severe weather detected"
        )

    # Moderate rainfall
    elif "rain" in description:
        score += 10
        signals.append(
            "Rainfall detected"
        )

    # Extreme heat
    temperature = weather.get("temperature")

    if temperature is not None:

        if temperature >= 45:
            score += 20
            signals.append(
                "Extreme temperature detected"
            )

        elif temperature >= 40:
            score += 10
            signals.append(
                "High temperature detected"
            )

    # Strong wind
    wind_speed = weather.get("wind_speed")

    if wind_speed is not None:

        if wind_speed >= 20:
            score += 20
            signals.append(
                "Very strong wind detected"
            )

        elif wind_speed >= 12:
            score += 10
            signals.append(
                "Strong wind detected"
            )

    return {
        "score": min(score, 30),
        "signals": signals
    }

def calculate_early_detection(db, city: str = "Wardha"):
    """
    Calculate an early-disaster risk score using
    historical disaster intelligence.
    """

    now = datetime.utcnow()

    last_24_hours = now - timedelta(hours=24)
    last_7_days = now - timedelta(days=7)
    last_30_days = now - timedelta(days=30)

    # --------------------------------------------------
    # FETCH HISTORICAL EVENTS
    # --------------------------------------------------

    events_24h = (
        db.query(DisasterFeed)
        .filter(
            DisasterFeed.created_at >= last_24_hours
        )
        .all()
    )

    events_7d = (
        db.query(DisasterFeed)
        .filter(
            DisasterFeed.created_at >= last_7_days
        )
        .all()
    )

    events_30d = (
        db.query(DisasterFeed)
        .filter(
            DisasterFeed.created_at >= last_30_days
        )
        .all()
    )

    # --------------------------------------------------
    # CITY FILTER
    # --------------------------------------------------

    city_lower = city.lower()

    def city_match(event):
        if not event.location:
            return False

        return city_lower in event.location.lower()

    city_events_7d = [
        event
        for event in events_7d
        if city_match(event)
    ]

    city_events_30d = [
        event
        for event in events_30d
        if city_match(event)
    ]

    # --------------------------------------------------
    # EVENT COUNTS
    # --------------------------------------------------

    recent_count = len(city_events_7d)

    previous_count = max(
        len(city_events_30d) - recent_count,
        0
    )

    # --------------------------------------------------
    # FREQUENCY SCORE
    # --------------------------------------------------

    frequency_score = min(
        recent_count * 8,
        30
    )

    # --------------------------------------------------
    # TREND SCORE
    # --------------------------------------------------

    if previous_count == 0:
        trend_score = 20 if recent_count > 0 else 0

    else:
        growth_ratio = (
            recent_count / previous_count
        )

        if growth_ratio >= 2:
            trend_score = 25

        elif growth_ratio >= 1.5:
            trend_score = 18

        elif growth_ratio >= 1:
            trend_score = 10

        else:
            trend_score = 5

    # --------------------------------------------------
    # SEVERITY SCORE
    # --------------------------------------------------

    severity_values = {
        "Low": 5,
        "Moderate": 10,
        "High": 18,
        "Critical": 25,
    }

    severity_score = 0

    for event in city_events_7d:

        severity_score += severity_values.get(
            event.severity,
            0
        )

    severity_score = min(
        severity_score,
        25
    )

    # --------------------------------------------------
    # DISASTER TYPE FREQUENCY
    # --------------------------------------------------

    disaster_types = {}

    for event in city_events_7d:

        disaster_type = event.disaster_type

        if disaster_type:

            disaster_types[disaster_type] = (
                disaster_types.get(
                    disaster_type,
                    0
                ) + 1
            )

    dominant_disaster = None

    if disaster_types:

        dominant_disaster = max(
            disaster_types,
            key=disaster_types.get
        )

    # --------------------------------------------------
    # WEATHER RISK
    # --------------------------------------------------

    weather = fetch_weather(city)
    weather_risk = calculate_weather_risk(weather)

    # --------------------------------------------------
    # TOTAL RISK SCORE
    # --------------------------------------------------

    weather_score = weather_risk["score"]

    risk_score = min(
        frequency_score
        + trend_score
        + severity_score
        + weather_score,
        100
    )

    # --------------------------------------------------
    # RISK LEVEL
    # --------------------------------------------------

    if risk_score >= 75:
        risk_level = "Critical"

    elif risk_score >= 50:
        risk_level = "High"

    elif risk_score >= 25:
        risk_level = "Moderate"

    else:
        risk_level = "Low"

    # --------------------------------------------------
    # EARLY WARNING
    # --------------------------------------------------

    if risk_level == "Critical":

        warning = (
            f"Critical disaster risk detected in {city}. "
            f"Recent activity indicates a significant increase "
            f"in {dominant_disaster or 'disaster'} events."
        )

    elif risk_level == "High":

        warning = (
            f"High disaster risk detected in {city}. "
            f"Recent disaster activity requires increased "
            f"monitoring and preparedness."
        )

    elif risk_level == "Moderate":

        warning = (
            f"Moderate disaster risk detected in {city}. "
            f"Continue monitoring disaster and weather conditions."
        )

    else:

        warning = (
            f"Low disaster risk detected in {city}. "
            f"No significant increase in recent disaster activity."
        )

    # --------------------------------------------------
    # RESPONSE
    # --------------------------------------------------

    return {
        "city": city,

        "risk_score": round(
            risk_score,
            2
        ),

        "risk_level": risk_level,

        "dominant_disaster": dominant_disaster,

        "events_last_24_hours": len(
            [
                event
                for event in events_24h
                if city_match(event)
            ]
        ),

        "events_last_7_days": recent_count,

        "events_last_30_days": len(
            city_events_30d
        ),

        "frequency_score": frequency_score,

        "trend_score": trend_score,

        "severity_score": severity_score,
        "weather_score": weather_score,

        "weather_signals": weather_risk[
         "signals"
         ],

        "weather": {
           "description": (
               weather.get("description")
           if weather
           else None
    ),
    "temperature": (
           weather.get("temperature")
        if weather
        else None
    ),
    "humidity": (
        weather.get("humidity")
        if weather
        else None
    ),
    "wind_speed": (
        weather.get("wind_speed")
        if weather
        else None
    ),
},

        "disaster_type_frequency": (
            disaster_types
        ),

        "early_warning": warning,

        "generated_at": now.isoformat(),
    }