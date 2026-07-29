from typing import List, Optional

from pydantic import BaseModel, ConfigDict


class NotificationMethods(BaseModel):
    push: bool
    email: bool
    sms: bool


class QuietHours(BaseModel):
    enabled: bool
    start: str
    end: str
    allowCritical: bool


class AlertPreferenceBase(BaseModel):
    city: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None

    radius: int

    disaster_types: List[str]

    notification_methods: NotificationMethods

    severity: List[str]

    quiet_hours: QuietHours

    is_active: bool = True


class AlertPreferenceCreate(AlertPreferenceBase):
    pass


class AlertPreferenceUpdate(AlertPreferenceBase):
    pass


class AlertPreferenceResponse(AlertPreferenceBase):
    id: int
    user_id: int

    model_config = ConfigDict(from_attributes=True)