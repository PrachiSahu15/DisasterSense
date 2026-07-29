from sqlalchemy.orm import Session

from app.models.alert_preferences import AlertPreference
from app.schemas.alert_preferences import (
    AlertPreferenceCreate,
    AlertPreferenceUpdate,
)


def get_preferences(db: Session, user_id: int):
    """
    Fetch alert preferences for a specific user.
    """
    return (
        db.query(AlertPreference)
        .filter(AlertPreference.user_id == user_id)
        .first()
    )


def create_preferences(
    db: Session,
    user_id: int,
    preferences: AlertPreferenceCreate,
):
    """
    Create alert preferences for a new user.
    """

    db_preferences = AlertPreference(
        user_id=user_id,
        city=preferences.city,
        latitude=preferences.latitude,
        longitude=preferences.longitude,
        radius=preferences.radius,
        disaster_types=preferences.disaster_types,
        notification_methods=preferences.notification_methods.model_dump(),
        severity=preferences.severity,
        quiet_hours=preferences.quiet_hours.model_dump(),
        is_active=preferences.is_active,
    )

    db.add(db_preferences)
    db.commit()
    db.refresh(db_preferences)

    return db_preferences


def update_preferences(
    db: Session,
    db_preferences: AlertPreference,
    preferences: AlertPreferenceUpdate,
):
    """
    Update an existing user's alert preferences.
    """

    db_preferences.city = preferences.city
    db_preferences.latitude = preferences.latitude
    db_preferences.longitude = preferences.longitude
    db_preferences.radius = preferences.radius
    db_preferences.disaster_types = preferences.disaster_types
    db_preferences.notification_methods = (
        preferences.notification_methods.model_dump()
    )
    db_preferences.severity = preferences.severity
    db_preferences.quiet_hours = (
        preferences.quiet_hours.model_dump()
    )
    db_preferences.is_active = preferences.is_active

    db.commit()
    db.refresh(db_preferences)

    return db_preferences


def save_preferences(
    db: Session,
    user_id: int,
    preferences: AlertPreferenceCreate,
):
    """
    Create preferences if they don't exist,
    otherwise update the existing record.
    """

    existing = get_preferences(db, user_id)

    if existing:
        return update_preferences(
            db,
            existing,
            AlertPreferenceUpdate(**preferences.model_dump()),
        )

    return create_preferences(
        db,
        user_id,
        preferences,
    )