from pydantic import BaseModel
from typing import Optional

class IncidentCreate(BaseModel):
    description: str
    latitude: float
    longitude: float
    status: str

    disaster_type: Optional[str] = None
    severity: Optional[str] = None
    summary: Optional[str] = None
    recommendation: Optional[str] = None
    image_path: Optional[str] = None

class IncidentUpdate(BaseModel):
    disaster_type: Optional[str] = None
    description: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    severity: Optional[str] = None
    status: Optional[str] = None    