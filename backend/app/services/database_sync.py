from sqlalchemy.orm import Session
from app.services.geocoder_service import GeocoderService
from app.database.db import SessionLocal
from app.models import User, Incident


class DatabaseSync:

    @staticmethod
    def save_incident(data):

        db: Session = SessionLocal()

        try:

            # Check for duplicates
            existing = (
                db.query(Incident)
                .filter(
                    Incident.disaster_type == data["type"],
                    Incident.description == data["summary"],
                )
                .first()
            )

            if existing:
                print("Duplicate incident skipped.")
                return False
            
            lat, lon = GeocoderService.get_coordinates(
                data.get("city", ""),
                data.get("state", "")
           )

            incident = Incident(
    disaster_type=data.get("type"),

    severity=data.get("severity"),

    status="Reported",

    latitude=data.get("latitude", 0),

    longitude=data.get("longitude", 0),

    description=data.get("summary"),

    summary=data.get("summary"),

    recommendation=data.get("recommendation"),

    image_path=data.get("image_path"),

    city=data.get("city"),

    state=data.get("state"),

    country=data.get("country"),

    source=data.get("source"),

    confidence=data.get("confidence", 0.0),
)

            db.add(incident)
            db.commit()

            print(f"Saved: {data['type']}")

            return True

        except Exception as e:
            db.rollback()
            print("Database Error:", e)
            return False

        finally:
            db.close()