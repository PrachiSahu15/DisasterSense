from datetime import datetime
from typing import Optional

from pydantic import BaseModel


class DisasterFeedBase(BaseModel):
    source: str

    type: Optional[str] = None

    disaster_type: Optional[str] = None

    title: Optional[str] = None

    description: Optional[str] = None

    location: Optional[str] = None

    latitude: Optional[float] = None

    longitude: Optional[float] = None

    severity: Optional[str] = None

    confidence: Optional[float] = None

    summary: Optional[str] = None

    recommendation: Optional[str] = None

    timestamp: Optional[datetime] = None

    url: Optional[str] = None

    image: Optional[str] = None


class DisasterFeedCreate(DisasterFeedBase):
    pass


class DisasterFeedResponse(DisasterFeedBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True