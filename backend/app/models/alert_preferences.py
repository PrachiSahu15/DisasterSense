from sqlalchemy import (
    Boolean,
    Column,
    Float,
    ForeignKey,
    Integer,
    JSON,
    String,
)

from app.database.base import Base


class AlertPreference(Base):
    __tablename__ = "alert_preferences"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False,
        unique=True,
    )

    city = Column(String, nullable=True)

    latitude = Column(Float, nullable=True)

    longitude = Column(Float, nullable=True)

    radius = Column(Integer, default=10)

    disaster_types = Column(JSON, default=list)

    notification_methods = Column(JSON, default=dict)

    severity = Column(JSON, default=list)

    quiet_hours = Column(JSON, default=dict)

    is_active = Column(Boolean, default=True)