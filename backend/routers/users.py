from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from schemas import UserCreate, UserResponse, UserUpdate
from models import User
from typing import Optional
from auth.dependencies import get_current_user


router = APIRouter(prefix="/users", tags=["Users"])


@router.get("/me", response_model=UserResponse)
def get_me(current_user: User = Depends(get_current_user)):
    return current_user


@router.patch("/me", response_model=UserResponse)
def update_user(updated: UserUpdate, db: Session= Depends(get_db), current_user: User = Depends(get_current_user)):
    updated_data= updated.model_dump(exclude_unset = True)
    for key, value in updated_data.items():
        if value is not None:
            setattr(current_user, key,value)

    db.commit()
    db.refresh(current_user)
    return current_user
    

@router.delete("/", status_code=204)
def delete_user(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    db.delete(current_user)
    db.commit()