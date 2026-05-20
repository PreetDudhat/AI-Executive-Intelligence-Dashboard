from fastapi import FastAPI

from app.database.connection import engine
from app.database.base import Base

from app.models.user import User
from app.models.meeting import Meeting
from app.models.notification import Notification
from app.routes.auth import router as auth_router
from app.routes.analytics import router as analytics_router
from app.routes.meetings import router as meetings_router
from fastapi.middleware.cors import CORSMiddleware
import logging

logging.basicConfig(
    level=logging.DEBUG,
    format="%(asctime)s [%(levelname)s] %(name)s — %(message)s"
)
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Executive Intelligence Dashboard"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    auth_router,
    prefix="/auth",
    tags=["Authentication"]
)

app.include_router(
    meetings_router,
    prefix="/meetings",
    tags=["Meetings"]
)

app.include_router(
    analytics_router,
    prefix="/analytics",
    tags=["Analytics"]
)

@app.get("/")
def root():

    return {
        "message": "Backend Running"
    }

@app.get("/health")
def health():

    return {
        "status": "healthy"
    }

@app.get("/db-health")
def db_health():

    connection = engine.connect()

    connection.close()

    return {
        "database": "connected"
    }