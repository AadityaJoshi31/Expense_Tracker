from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models import Categories, User
from schemas import CategoryCreate, CategoryResponse, CategoryUpdate
from typing import List, Optional
from auth.dependencies import get_current_user

router = APIRouter(prefix="/categories", tags=["Categories"])

@router.post("/", response_model=CategoryResponse, status_code=201)
def create_category(category: CategoryCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    new_category = Categories(**category.model_dump(), user_id = current_user.id)
    db.add(new_category)
    db.commit()
    db.refresh(new_category)
    return new_category


@router.get("/", response_model=List[CategoryResponse])
def get_categories(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    categories = db.query(Categories).filter(Categories.user_id == current_user.id).all()
    return categories


@router.patch("/{category_id}", response_model=CategoryResponse)
def update_category(category_id: int, updated: CategoryUpdate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    category = db.query(Categories).filter(Categories.id == category_id, Categories.user_id == current_user.id).first()
    if not category:
        raise HTTPException(status_code=404, detail= "Category Not Found")
    update_data = updated.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        if value is not None:
            setattr(category, key, value)

    db.commit()
    db.refresh(category)
    return category


@router.delete("/{categpry_id}", status_code=204)
def delete_category(category_id: Optional[int] = None, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    category = db.query(Categories).filter(Categories.id == category_id, Categories.user_id == current_user.id).first()
    if not category:
        raise HTTPException(status_code=404, detail="Category Not Found")
    db.delete(category)
    db.commit()