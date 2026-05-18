from fastapi import FastAPI

from app.database.connection import engine
from app.database.base import Base

from app.models.user import User
from app.models.meeting import Meeting
from app.models.notification import Notification
from app.routes.auth import router as auth_router

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Executive Intelligence Dashboard"
)

app.include_router(
    auth_router,
    prefix="/auth",
    tags=["Authentication"]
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