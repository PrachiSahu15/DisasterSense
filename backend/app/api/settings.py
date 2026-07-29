from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.deps import get_db
from app.models.settings_schema import (
    SettingsResponse,
    SettingsUpdate,
)
from app.services.settings_service import (
    get_or_create_settings,
    update_settings,
)

router = APIRouter(
    prefix="/settings",
    tags=["Settings"],
)


# ---------------------------------------------------------
# TEMPORARY USER
# Replace with JWT authentication later
# ---------------------------------------------------------
def get_current_user_id():
    return 1


@router.get(
    "",
    response_model=SettingsResponse,
)
def get_settings(
    db: Session = Depends(get_db),
):
    user_id = get_current_user_id()

    settings = get_or_create_settings(
        db=db,
        user_id=user_id,
    )

    return settings


@router.put(
    "",
    response_model=SettingsResponse,
)
def save_settings(
    settings: SettingsUpdate,
    db: Session = Depends(get_db),
):
    user_id = get_current_user_id()

    db_settings = get_or_create_settings(
        db=db,
        user_id=user_id,
    )

    return update_settings(
        db=db,
        db_settings=db_settings,
        settings=settings,
    )