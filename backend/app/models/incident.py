from datetime import datetime

from sqlalchemy import (
    Column,
    Integer,
    String,
    Float,
    ForeignKey,
    DateTime,
)

from sqlalchemy.orm import relationship

from app.database.base import Base


class Incident(Base):
    __tablename__ = "incidents"

    id = Column(Integer, primary_key=True, index=True)

    disaster_type = Column(String)
    description = Column(String)

    latitude = Column(Float)
    longitude = Column(Float)

    severity = Column(String)
    status = Column(String)

    summary = Column(String)
    recommendation = Column(String)

    image_path = Column(String)

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )

    # NEW FIELDS

    city = Column(String)
    state = Column(String)
    country = Column(String)
    source = Column(String)
    confidence = Column(Float)

    user_id = Column(
        Integer,
        ForeignKey("users.id")
    )

    owner = relationship(
        "User",
        back_populates="incidents"
    )