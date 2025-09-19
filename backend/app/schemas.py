from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class UserBase(BaseModel):
    username: str
    role: Optional[str] = "user"

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    
    class Config:
        orm_mode = True

class Token(BaseModel):
    access_token: str
    token_type: str

class SalesDataBase(BaseModel):
    product: str
    category: str
    amount: float
    quantity: int
    date: datetime
    region: str

class SalesData(SalesDataBase):
    id: int
    
    class Config:
        orm_mode = True

class SalesSummary(BaseModel):
    total_sales: float
    total_quantity: int
    transaction_count: int
