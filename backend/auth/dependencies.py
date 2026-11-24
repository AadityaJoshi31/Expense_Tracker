from fastapi import Depends, HTTPException
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from database import get_db
from models import User
from auth.utils import decode_access_token

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")

def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)) -> User:
    credential_error = HTTPException(status_code=401, detail="Credentials Unavailable", headers={"WWW-Authenticate":"Bearer"})
    payload = decode_access_token(token)
    if payload is None:
        raise credential_error

    user_id: int = payload.get("sub")
    if user_id is None:
        raise credential_error

    user = db.query(User).filter(User.id == user_id).first()
    if user is None:
        raise credential_error

    return user