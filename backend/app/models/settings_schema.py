from typing import List, Optional

from pydantic import BaseModel, ConfigDict


class SettingsBase(BaseModel):
    # ---------------- Profile ---------------- #

    name: str
    email: str
    phone: Optional[str] = None

    # ---------------- Alert Preferences ---------------- #

    disaster_types: List[str] = []
    notification_methods: List[str] = []

    alert_radius: int = 20
    quiet_hours: bool = False

    # ---------------- Location ---------------- #

    city: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None

    # ---------------- Appearance ---------------- #

    theme: str = "System"
    language: str = "English"

    # ---------------- Privacy ---------------- #

    two_factor: bool = False
    location_sharing: bool = True
    analytics_sharing: bool = True


class SettingsCreate(SettingsBase):
    pass


class SettingsUpdate(SettingsBase):
    pass


class SettingsResponse(SettingsBase):
    id: int
    user_id: int

    model_config = ConfigDict(from_attributes=True)