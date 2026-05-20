from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer
from fastapi.security.http import HTTPAuthorizationCredentials
from jose import jwt, JWTError
from app.core.config import SECRET_KEY, ALGORITHM
import logging

logger = logging.getLogger(__name__)

# ✅ auto_error=False — won't 401 on missing header, passes None instead
security = HTTPBearer(auto_error=False)

def get_current_user_optional(
    credentials: HTTPAuthorizationCredentials | None = Depends(security)
):
    # No token provided at all (unauthenticated request)
    if credentials is None:
        logger.info("[auth] No credentials provided — guest access")
        return None

    try:
        token = credentials.credentials
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user = payload.get("sub")
        logger.info(f"[auth] Optional auth succeeded: user={user!r}")
        return user

    except JWTError as e:
        logger.warning(f"[auth] JWT decode failed: {e} — treating as guest")
        return None  # bad token → guest, not 401

    except Exception as e:
        logger.error(f"[auth] Unexpected auth error: {e}")
        return None


def get_current_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(security)
):
    # Required auth — missing token should 401
    if credentials is None:
        logger.warning("[auth] Required auth: no credentials provided")
        raise HTTPException(status_code=401, detail="Not authenticated")

    try:
        token = credentials.credentials
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user = payload.get("sub")

        if user is None:
            logger.warning("[auth] JWT decoded but 'sub' claim missing")
            raise HTTPException(status_code=401, detail="Invalid token payload")

        logger.info(f"[auth] Required auth succeeded: user={user!r}")
        return user

    except JWTError as e:
        logger.warning(f"[auth] JWT error on required route: {e}")
        raise HTTPException(status_code=401, detail=f"Token error: {str(e)}")

    except HTTPException:
        raise  # re-raise our own HTTPExceptions, don't swallow them

    except Exception as e:
        logger.error(f"[auth] Unexpected error on required route: {e}")
        raise HTTPException(status_code=401, detail="Not authenticated")