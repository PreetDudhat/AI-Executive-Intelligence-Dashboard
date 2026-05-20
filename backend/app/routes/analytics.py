from fastapi import APIRouter, Depends
from app.core.dependencies import get_current_user_optional

router = APIRouter()

@router.get("/overview")
# def get_dashboard_overview(user = Depends(get_current_user)):
def get_dashboard_overview(user = Depends(get_current_user_optional)):
    return {
        "revenue": 2400000,
        "profit": 720000,
        "active_users": 18492,
        "meetings_today": 5,
        "ai_alerts": 3,
        "revenue_growth": 12.4,
        "profit_growth": 7.8
    }

@router.get("/revenue-chart")
def revenue_chart():

    return [

        {"month": "Jan", "revenue": 120000},

        {"month": "Feb", "revenue": 180000},

        {"month": "Mar", "revenue": 240000},

        {"month": "Apr", "revenue": 280000},

        {"month": "May", "revenue": 320000},

        {"month": "Jun", "revenue": 400000}
    ]