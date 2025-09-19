from sqlalchemy import Column, Integer, String, Float, DateTime
from .database import Base

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    role = Column(String, default="user")

class SalesData(Base):
    __tablename__ = "sales_data"
    
    id = Column(Integer, primary_key=True, index=True)
    product = Column(String)
    category = Column(String)
    amount = Column(Float)
    quantity = Column(Integer)
    date = Column(DateTime)
    region = Column(String)
