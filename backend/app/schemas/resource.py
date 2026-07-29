from pydantic import BaseModel


class Resource(BaseModel):
    name: str
    type: str
    latitude: float
    longitude: float
    address: str
    phone: str
    source: str


class ResourceResponse(BaseModel):
    success: bool
    city: str
    state: str
    country: str
    latitude: float
    longitude: float
    resource_type: str
    count: int
    radius: int
    data: list[Resource]