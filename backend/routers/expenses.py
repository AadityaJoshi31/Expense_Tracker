from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import extract
from database import get_db
from models import Expense, Categories, User
from schemas import ExpenseCreate, ExpenseResponse, ExpenseUpdate, ExpensePage
from typing import List, Optional
from auth.dependencies import get_current_user

router = APIRouter(prefix="/expenses", tags=["Expenses"])

@router.post("/", response_model=ExpenseResponse, status_code=201)
def create_expense(expense: ExpenseCreate, db: Session = Depends(get_db), current_user: User  = Depends(get_current_user)):
    category = db.query(Categories).filter(Categories.id == expense.category_id, Categories.user_id == current_user.id).first()
    if not category:
        raise HTTPException(status_code=404, detail= "Category Not Found For The User")
    new_expense = Expense(**expense.model_dump(), user_id= current_user.id)
    db.add(new_expense)
    db.commit()
    db.refresh(new_expense)
    return new_expense

@router.get("/", response_model=ExpensePage)
def get_expenses(
    month: Optional[int] = Query(None, ge=1, le=12),
    year: Optional[int] = None,
    category_id: Optional[int] = None,
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    query = db.query(Expense).filter(Expense.user_id == current_user.id)

    if month:
        query = query.filter(extract("month", Expense.date) == month)
    if year:
        query = query.filter(extract("year", Expense.date) == year)
    if category_id:
        query = query.filter(Expense.category_id == category_id)

    total = query.count()
    items = (
        query.order_by(Expense.date.desc(), Expense.id.desc())
        .offset((page - 1) * limit)
        .limit(limit)
        .all()
    )
    return {"items": items, "total": total, "page": page, "limit": limit}
    return expenses


@router.patch("/{expense_id}", response_model=ExpenseResponse)
def update_expense(expense_id: int, updated: ExpenseUpdate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    expense = db.query(Expense).filter(Expense.id == expense_id, Expense.user_id == current_user.id).first()
    if not expense:
        raise HTTPException(status_code=404, detail="Expense Not Found")
    if updated.category_id is not None:
        category = db.query(Categories).filter(Categories.user_id == current_user.id, Categories.id == updated.category_id).first()
        if not category:
            raise HTTPException(status_code=404, detail= "Category Not Found For The User")
    updated_data = updated.model_dump(exclude_unset=True)
    for key, value in updated_data.items():
        setattr(expense, key, value)
    db.commit()
    db.refresh(expense)
    return expense

@router.delete("/{expense_id}", status_code=204)
def delete_expense(expense_id: Optional[int] = None, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    expense = db.query(Expense).filter(Expense.id == expense_id, Expense.user_id == current_user.id).first()
    if not expense:
        raise HTTPException(status_code=404, detail= "Expense Not Found")
    db.delete(expense)
    db.commit()