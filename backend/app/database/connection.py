from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker
from sqlalchemy.exc import OperationalError
from dotenv import load_dotenv
import os

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")

# Create the engine
engine = create_engine(DATABASE_URL)

# Configure the session factory
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

def check_db_health():
    """
    Attempts to connect to the database and execute a simple query.
    """
    try:
        # Attempt to establish a connection
        with engine.connect() as connection:
            # We use text("SELECT 1") as a universal ping for most SQL databases
            connection.execute(text("SELECT 1"))
        print("✅ Database connection successful: Health Status OK")
        return True
    except OperationalError as e:
        print(f"❌ Database connection failed!")
        print(f"Error Details: {e}")
        return False
    except Exception as e:
        print(f"⚠️ An unexpected error occurred: {e}")
        return False

# Execute the health check
if __name__ == "__main__":
    check_db_health()