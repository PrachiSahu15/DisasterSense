from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database.db import engine
from app.database.base import Base
from app.models.user import User
from app.models.incident import Incident
from app.models.resource import Resource
from app.models.disaster_feed import DisasterFeed
from app.models.alert_preferences import AlertPreference
from app.models.disaster_feed import DisasterFeed
from app.api import dashboard
from app.api import users, auth, incidents
from app.api import ai
from app.api import vision
from app.services.scheduler import start_scheduler
from app.api import resources
from app.api import news
from app.api import weather
from app.api import alerts
from app.api.intelligence import router as intelligence_router
from app.services.usgs_service import fetch_earthquakes
from app.services.news_service import fetch_disaster_news
from fastapi import APIRouter, HTTPException


app = FastAPI(title="DisasterSense")
start_scheduler()
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(ai.router)
app.include_router(auth.router)
app.include_router(users.router)
app.include_router(incidents.router)
app.include_router(vision.router)
app.include_router(dashboard.router)
app.include_router(resources.router)
app.include_router(news.router)
app.include_router(weather.router)
app.include_router(alerts.router)
app.include_router(intelligence_router)
# engine.echo = True

print("Tables:", Base.metadata.tables.keys())

Base.metadata.create_all(bind=engine)

@app.get("/")
def home():
    return {"message": "DisasterSense API Running"}