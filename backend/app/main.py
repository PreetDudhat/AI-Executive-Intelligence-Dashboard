from fastapi import FastAPI
from backend.app.database.connection import engine

app = FastAPI(
    title="AI Executive Intelligence Dashboard"
)

@app.get("/")
def root():
    return {
        "message": "AI Executive Intelligence Dashboard Backend Running"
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