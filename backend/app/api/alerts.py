from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.db import get_db
from app.utils.jwt import verify_token
token_data = Depends(verify_token)
from app.models.user import User
from app.schemas.alert_preferences import (
    AlertPreferenceCreate,
    AlertPreferenceResponse,
)
from app.services.alert_preferences import (
    get_preferences,
    save_preferences,
)

router = APIRouter(
    prefix="/alerts",
    tags=["Alerts"],
)


@router.post("/preferences")
def save_user_preferences(
    preferences: AlertPreferenceCreate,
    token_data: dict = Depends(verify_token),
    db: Session = Depends(get_db),
):
    user_id = token_data["user_id"]

    return save_preferences(
        db=db,
        user_id=user_id,
        preferences=preferences,
    )


@router.get(
    "/preferences",
    response_model=AlertPreferenceResponse,
)
def get_user_preferences(
    token_data: dict = Depends(verify_token),
    db: Session = Depends(get_db),
):
    """
    Retrieve the authenticated user's
    saved alert preferences.
    """

    user_id = token_data["user_id"]  # Update this key if your JWT uses a different field

    preferences = get_preferences(
        db=db,
        user_id=user_id,
    )

    if preferences is None:
        return AlertPreferenceResponse(
            id=0,
            user_id=user_id,
            city=None,
            latitude=None,
            longitude=None,
            radius=10,
            disaster_types=[],
            notification_methods={
                "push": True,
                "email": False,
                "sms": False,
            },
            severity=[],
            quiet_hours={
                "enabled": False,
                "start": "22:00",
                "end": "06:00",
                "allowCritical": True,
            },
            is_active=True,
        )

    return preferences