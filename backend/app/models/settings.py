from sqlalchemy import (
    Boolean,
    Column,
    Float,
    ForeignKey,
    Integer,
    String,
    JSON,
)

from sqlalchemy.orm import relationship

from ..database import Base


class Settings(Base):
    __tablename__ = "settings"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        unique=True,
        nullable=False,
    )

    # ---------------- Profile ---------------- #

    name = Column(String, nullable=False)

    email = Column(String, nullable=False)

    phone = Column(String)

    # ---------------- Alert Preferences ---------------- #

    disaster_types = Column(JSON, default=[])

    notification_methods = Column(JSON, default=[])

    alert_radius = Column(Integer, default=20)

    quiet_hours = Column(Boolean, default=False)

    # ---------------- Location ---------------- #

    city = Column(String)

    latitude = Column(Float)

    longitude = Column(Float)

    # ---------------- Appearance ---------------- #

    theme = Column(String, default="System")

    language = Column(String, default="English")

    # ---------------- Privacy ---------------- #

    two_factor = Column(Boolean, default=False)

    location_sharing = Column(Boolean, default=True)

    analytics_sharing = Column(Boolean, default=True)

    user = relationship(
        "User",
        back_populates="settings",
    )