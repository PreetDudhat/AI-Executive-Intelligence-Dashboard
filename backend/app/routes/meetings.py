from fastapi import APIRouter

router = APIRouter()

@router.get("/")
def get_meetings():

    return [

        {
            "title": "Board Meeting",
            "time": "10:00 AM",
            "status": "Pending"
        },

        {
            "title": "Sales Strategy",
            "time": "1:00 PM",
            "status": "Accepted"
        },

        {
            "title": "Investor Call",
            "time": "4:00 PM",
            "status": "Pending"
        }
    ]