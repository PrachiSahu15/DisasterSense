from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database.db import get_db
from app.models.incident import Incident

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


# ---------------- Dashboard Stats ---------------- #

@router.get("/stats")
def dashboard_stats(db: Session = Depends(get_db)):

    incidents = db.query(Incident).all()

    return {
        "total": len(incidents),

        "active": len([
            i for i in incidents
            if i.status == "Reported"
        ]),

        "resolved": len([
            i for i in incidents
            if i.status == "Resolved"
        ]),

        "high": len([
            i for i in incidents
            if i.severity in [
                "High",
                "Critical"
            ]
        ])
    }


# ---------------- Recent Incidents ---------------- #

@router.get("/recent")
def get_recent_incidents(db: Session = Depends(get_db)):

    incidents = (
        db.query(Incident)
        .order_by(Incident.created_at.desc())
        .limit(5)
        .all()
    )

    return incidents


# ---------------- Severity Analysis ---------------- #

@router.get("/severity")
def severity_analysis(db: Session = Depends(get_db)):

    data = (
        db.query(
            Incident.severity,
            func.count(Incident.id)
        )
        .group_by(Incident.severity)
        .all()
    )

    return [
        {
            "severity": severity,
            "count": count
        }
        for severity, count in data
    ]


# ---------------- Disaster Distribution ---------------- #

@router.get("/disaster-types")
def disaster_types(db: Session = Depends(get_db)):

    data = (
        db.query(
            Incident.disaster_type,
            func.count(Incident.id)
        )
        .group_by(Incident.disaster_type)
        .all()
    )

    return [
        {
            "name": disaster_type,
            "value": count
        }
        for disaster_type, count in data
    ]