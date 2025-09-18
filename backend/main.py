from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from sqlalchemy import create_engine, Column, Integer, String, Float, DateTime, func
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
from passlib.context import CryptContext
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime, timedelta
import jwt
import requests

#Configuration

DATABASE_URL = "postgresql://user:password@localhost:5432/analytics_db"
SECRET_KEY = "your-secret-key"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

#Initialization

app = FastAPI(title="Analytics Dashboard API")
engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

#Model Database

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    role = Column(String, default="user") #user its admin

    class SalesData(Base):
        __tablename = "sales_data"
        id = Column(Integer, primary_key=True, index=True)
        product = Column(String)
        category = Column(String)
        amount = Column(Float)
        quantity = Column(Integer)
        date = Column(DateTime)
        region = Column(String)

        #Pydantic
        
class UserCreate(BaseModel):
    username: str
    password: str
    role : Optional[str] = "user"

    class UserInDB(UserCreate):
        hashed_password: str
        Class Token(BaseModel):
        access_token: str
        token_type: str

        class SalesDataBase(BaseModel):
            product: str
            category: str
            amount: float
            quantity: int
            date: datetime
            region: str

        class Config:
            orm_mode = True

        # utilities

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def authenticate_user(db, username: str, password: str):
    user = db.query(User).filter(User.username == username). first()
    if not user or not verify_password(password, user.hashed_password):
        return False
    return user

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

# Endpoints auth

@app.post("/token", response_model=Token)
def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends
(get_db)):
       user = authenticate_user(db, form_data.username, form_data.password)
       if not user:
           raise HTTPException(
               status_code=status.HTTP_401_UNATHORIZED,
               detail="Incorrect username or password",
               headers={"WWW-Authenticate": "Bearer"},
           )
        access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
       access_token = create_access_token(
           data={"sub": user.username, "role": user.role}, expires_delta=access_token_expires
       )
       return {"access_token": access_token, "token_type": "bearer"}

# Endpoints data

@app.get("/sales/summary")
def get_sales_summary(
    start_date:Optional[datetime] = None,
    end_date: Optional[datetime] = None,
    category: Optional[str] = None,
    db: Session = Depends(get_db),
    token: str = Depends(oauth2_scheme)
):
    
    # Verify token and permissions

    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username = payload.get("sub")
        role = payload.get("role")
    except jwt.PyJWTError:
        raise HTTPException(status_code=491, detail="Invalid token")
    
    # Build consulte base

    query = db.query(
        func.sum(SalesData.amount).label("total_sales"),
        func.sum(SalesData.quantity).label("total_quantity"),
        func.count(SalesData.id).label("transaction_count")
    )

    # Apply filters

    if start_date:
        query = query.filter(SalesData.date >= start_date)
    if end_date:
        query = query.filter(SalesData.date <= end_date)
    if category:
        query = query.filter(SalesData.category == category)

    result = query.first()

    return {
        "total_sales": result.total_sales or 0,
        "total_quantity": result.total_quantity or 0
        "transaction_count": result.transaction_count or 0
    }

@app.get("sales/by-category")
def get_sales_by_category(
    start_date: Optional[datetime] = None,
    end_date: Optional[datetime] = None,
    db: Session = Depends(get_db),
    token: str = Depends(oauth2_scheme)
):
    
    # Verify token

    query = db.query(
        SalesData.category,
        func.sum(SalesData.amount).label("total_sales"),
        func.sum(SalesData.quantity).label("total_quantity")
    )

    if start_date:
        query = query.filter(SalesData.date >= start_date)
    if end_date:
        query = query.filter(SalesData.date <= end_date)

    results = query.group_by(SalesData.category). all()

    return [{
        "category": r.category,
        "total_sales": r.total_sales or 0,
        "total_quantity": r.total_quantity or 0
    } for r in results]

    #More endpoints

    if __name__ == "__main__":
        import uvicorn
        uvicorn.run(app, host="0.0.0.0", port=8080)
    
       

                        