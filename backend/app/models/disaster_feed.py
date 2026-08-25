from sqlalchemy import Column, Integer, String, Text, Float, DateTime
from datetime import datetime

from app.database.base import Base


class DisasterFeed(Base):
    __tablename__ = "disaster_feeds"

    id = Column(Integer, primary_key=True, index=True)

    source = Column(String(100), nullable=False)

    type = Column(String(100), nullable=True)

    disaster_type = Column(String(100), nullable=True)

    title = Column(Text, nullable=True)

    description = Column(Text, nullable=True)

    location = Column(String(255), nullable=True)

    latitude = Column(Float, nullable=True)

    longitude = Column(Float, nullable=True)

    severity = Column(String(50), nullable=True)

    confidence = Column(Float, nullable=True)

    summary = Column(Text, nullable=True)

    recommendation = Column(Text, nullable=True)

    timestamp = Column(DateTime, nullable=True)

    url = Column(Text, nullable=True)

    image = Column(Text, nullable=True)

    created_at = Column(
        DateTime,
        default=datetime.utcnow,
        nullable=False
    )