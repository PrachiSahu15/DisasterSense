from sqlalchemy import Column, Integer, String, Float, DateTime
from sqlalchemy.sql import func

from app.database.base import Base


class Resource(Base):
    __tablename__ = "resources"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String, nullable=False)

    type = Column(String, nullable=False)

    driver_name = Column(String)

    phone = Column(String)

    vehicle_number = Column(String)

    capacity = Column(Integer)

    state = Column(String)

    district = Column(String)

    latitude = Column(Float)

    longitude = Column(Float)

    status = Column(String, default="Available")

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )