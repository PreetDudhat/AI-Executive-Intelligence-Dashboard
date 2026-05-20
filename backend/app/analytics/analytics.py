from fastapi import APIRouter, Depends
from app.core.dependencies import get_current_user

router = APIRouter()

@router.get("/overview")
def get_dashboard_overview(user = Depends(get_current_user)):

    return {
        "revenue": 2400000,
        "profit": 720000,
        "active_users": 18492,
        "meetings_today": 5,
        "ai_alerts": 3,
        "revenue_growth": 12.4,
        "profit_growth": 7.8
    }