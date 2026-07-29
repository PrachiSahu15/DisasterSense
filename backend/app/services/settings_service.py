from sqlalchemy.orm import Session

from app.models.settings import Settings
from app.models.settings_schema import SettingsCreate, SettingsUpdate


def get_settings(db: Session, user_id: int):
    return (
        db.query(Settings)
        .filter(Settings.user_id == user_id)
        .first()
    )


def create_settings(
    db: Session,
    user_id: int,
    settings: SettingsCreate,
):
    db_settings = Settings(
        user_id=user_id,
        **settings.model_dump(),
    )

    db.add(db_settings)
    db.commit()
    db.refresh(db_settings)

    return db_settings


def update_settings(
    db: Session,
    db_settings: Settings,
    settings: SettingsUpdate,
):
    update_data = settings.model_dump()

    for key, value in update_data.items():
        setattr(db_settings, key, value)

    db.commit()
    db.refresh(db_settings)

    return db_settings


def get_or_create_settings(
    db: Session,
    user_id: int,
):
    settings = get_settings(db, user_id)

    if settings:
        return settings

    default_settings = SettingsCreate(
        name="",
        email="",
    )

    return create_settings(
        db=db,
        user_id=user_id,
        settings=default_settings,
    )