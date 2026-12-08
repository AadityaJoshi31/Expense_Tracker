from database import Base
from sqlalchemy import Column, Integer, Boolean, String, DateTime, ForeignKey, Numeric
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship


class User(Base):
    __tablename__ = "user"

    id= Column(Integer, primary_key=True)
    name= Column(String(100), nullable=False)
    email= Column(String(100), nullable= False, unique=True)
    hashed_password= Column(String(255), nullable= False)
    created_at= Column(DateTime, server_default= func.now())
    updated_at= Column(DateTime, server_default= func.now(), onupdate= func.now())

    expenses= relationship("Expense", back_populates= "user", cascade="all, delete-orphan")
    categories= relationship("Categories", back_populates= "user", cascade="all, delete-orphan")


class Expense(Base):
    __tablename__ = "expense"

    id= Column(Integer, primary_key= True, index= True)
    user_id= Column(Integer, ForeignKey("user.id"), nullable= False)
    amount= Column(Numeric, nullable= False)
    description= Column(String(255), nullable= False)
    category_id= Column(Integer, ForeignKey("categories.id"), nullable= False)
    date= Column(DateTime, nullable= False)
    created_at= Column(DateTime, server_default= func.now())
    updated_at= Column(DateTime, server_default= func.now(), onupdate= func.now())

    user= relationship("User", back_populates= "expenses")
    category= relationship("Categories", back_populates= "expenses")


class Categories(Base):
    __tablename__ = "categories"

    id= Column(Integer, primary_key= True, index= True)
    name= Column(String(50), nullable= False)
    description= Column(String(255), nullable= True)
    color= Column(String(7))
    icon= Column(String(50))
    user_id= Column(Integer, ForeignKey("user.id"), nullable= False)

    user= relationship("User", back_populates= "categories")
    expenses= relationship("Expense", back_populates= "category", cascade="all, delete-orphan")
