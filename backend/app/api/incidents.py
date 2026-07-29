from fastapi import APIRouter, Depends
from fastapi import HTTPException
from sqlalchemy.orm import Session
from app.services.gemini_service import analyze_disaster
from app.database.deps import get_db
from app.models.incident import Incident
from app.models.incident_schema import IncidentCreate, IncidentUpdate
from app.models.user import User
from app.utils.jwt import verify_token
from typing import Optional

router = APIRouter()


@router.post("/incidents")
def create_incident(
    incident: IncidentCreate,
    db: Session = Depends(get_db)
):
    ai = analyze_disaster(incident.description)

    new_incident = Incident(
        disaster_type=incident.disaster_type or ai["disaster_type"],
        description=incident.description,
        latitude=incident.latitude,
        longitude=incident.longitude,
        severity=incident.severity or ai["severity"],
        summary=incident.summary or ai["summary"],
        recommendation=incident.recommendation or ai["recommendation"],
        status=incident.status,
        image_path=incident.image_path,
        user_id=1   # Temporary for development
    )

    db.add(new_incident)
    db.commit()
    db.refresh(new_incident)

    return {
        "message": "Incident Created Successfully",
        "incident": new_incident
    }


@router.get("/incidents")
def get_incidents(
    db: Session = Depends(get_db)
):
    return db.query(Incident).all()


@router.get("/incidents/{incident_id}")
def get_incident(
    incident_id: int,
    db: Session = Depends(get_db)
):
    incident = db.query(Incident).filter(
        Incident.id == incident_id
    ).first()

    if not incident:
        return {"message": "Incident not found"}

    return incident


@router.delete("/incidents/{incident_id}")
def delete_incident(
    incident_id: int,
    current_user=Depends(verify_token),
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(
        User.email == current_user["sub"]
    ).first()

    if not user:
        return {"message": "User not found"}

    incident = db.query(Incident).filter(
        Incident.id == incident_id
    ).first()

    if not incident:
        return {"message": "Incident not found"}

    if incident.user_id != user.id:
        return {
            "message": "You are not authorized to delete this incident."
        }

    db.delete(incident)
    db.commit()

    return {
        "message": "Incident Deleted Successfully"
    }

@router.put("/incidents/{incident_id}")
def update_incident(
    incident_id: int,
    incident: IncidentUpdate,
    current_user=Depends(verify_token),
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(
        User.email == current_user["sub"]
    ).first()

    db_incident = db.query(Incident).filter(
        Incident.id == incident_id
    ).first()

    if not db_incident:
        raise HTTPException(status_code=404, detail="Incident not found")

    if db_incident.user_id != user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    db_incident.disaster_type = incident.disaster_type
    db_incident.description = incident.description
    db_incident.latitude = incident.latitude
    db_incident.longitude = incident.longitude
    db_incident.severity = incident.severity
    db_incident.status = incident.status

    db.commit()
    db.refresh(db_incident)

    return {
        "message": "Incident updated successfully",
        "incident": db_incident
    }

@router.get("/dashboard")
def dashboard(
    db: Session = Depends(get_db)
):
    total = db.query(Incident).count()

    reported = db.query(Incident).filter(
        Incident.status == "Reported"
    ).count()

    resolved = db.query(Incident).filter(
        Incident.status == "Resolved"
    ).count()

    high = db.query(Incident).filter(
        Incident.severity == "High"
    ).count()

    critical = db.query(Incident).filter(
        Incident.severity == "Critical"
    ).count()

    flood = db.query(Incident).filter(
        Incident.disaster_type == "Flood"
    ).count()

    fire = db.query(Incident).filter(
        Incident.disaster_type == "Fire"
    ).count()

    earthquake = db.query(Incident).filter(
        Incident.disaster_type == "Earthquake"
    ).count()

    return {
        "total_incidents": total,
        "reported": reported,
        "resolved": resolved,
        "high_severity": high,
        "critical": critical,
        "flood_cases": flood,
        "fire_cases": fire,
        "earthquake_cases": earthquake
    }

@router.get("/search")
def search_incidents(
    disaster_type: Optional[str] = None,
    severity: Optional[str] = None,
    status: Optional[str] = None,
    db: Session = Depends(get_db)
):
    query = db.query(Incident)

    if disaster_type:
        query = query.filter(
            Incident.disaster_type == disaster_type
        )

    if severity:
        query = query.filter(
            Incident.severity == severity
        )

    if status:
        query = query.filter(
            Incident.status == status
        )

    return query.all()

@router.get("/my-incidents")
def my_incidents(
    current_user=Depends(verify_token),
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(
        User.email == current_user["sub"]
    ).first()

    incidents = db.query(Incident).filter(
        Incident.user_id == user.id
    ).all()

    return incidents