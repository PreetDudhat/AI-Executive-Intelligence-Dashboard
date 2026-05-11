from sqlalchemy import create_engine
from dotenv import load_dotenv
import os
from pathlib import Path

# Get the directory where connection.py is located
# Then go up to find the .env file in the backend folder
env_path = Path(__file__).resolve().parent.parent.parent / '.env'
load_dotenv(dotenv_path=env_path)

DATABASE_URL = os.getenv("DATABASE_URL")

if DATABASE_URL is None:
    raise ValueError("DATABASE_URL not found. Check if .env exists at " + str(env_path))

engine = create_engine(DATABASE_URL)