from sqlalchemy import Column, Integer, String, DateTime
from app.database.base import Base

class Meeting(Base):

    __tablename__ = "meetings"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String)

    description = Column(String)

    organizer_email = Column(String)

    meeting_link = Column(String)

    status = Column(String, default="pending")