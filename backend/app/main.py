from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from typing import Optional

from app.database import engine, get_db
from app import models, schemas, auth
from app.auth import get_current_user

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Analytics Dashboard API")

# Configuración de CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4200"],  # Angular por defecto
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/token")
async def login_for_access_token(form_data: OAuth2PasswordRequestForm  = Depends(), db: Session = Depends(get_db)):
    user = auth.authenticate_user(db, form_data.username, form_data.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token_expires = timedelta(minutes=auth.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = auth.create_access_token(
        data={"sub": user.username}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

@app.get("/sales/summary")
async def get_sales_summary(
    start_date: Optional[datetime] = None,
    end_date: Optional[datetime] = None,
    category: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    from sqlalchemy import func, and_
    
    query = db.query(
        func.sum(models.SalesData.amount).label("total_sales"),
        func.sum(models.SalesData.quantity).label("total_quantity"),
        func.count(models.SalesData.id).label("transaction_count")
    )
    
    if start_date:
        query = query.filter(models.SalesData.date >= start_date)
    if end_date:
        query = query.filter(models.SalesData.date <= end_date)
    if category:
        query = query.filter(models.SalesData.category == category)
    
    result = query.first()
    
    return {
        "total_sales": result.total_sales or 0,
        "total_quantity": result.total_quantity or 0,
        "transaction_count": result.transaction_count or 0
    }

@app.get("/sales/by-category")
async def get_sales_by_category(
    start_date: Optional[datetime] = None,
    end_date: Optional[datetime] = None,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    from sqlalchemy import func
    
    query = db.query(
        models.SalesData.category,
        func.sum(models.SalesData.amount).label("total_sales"),
        func.sum(models.SalesData.quantity).label("total_quantity")
    )
    
    if start_date:
        query = query.filter(models.SalesData.date >= start_date)
    if end_date:
        query = query.filter(models.SalesData.date <= end_date)
    
    results = query.group_by(models.SalesData.category).all()
    
    return [{
        "category": r.category,
        "total_sales": r.total_sales or 0,
        "total_quantity": r.total_quantity or 0
    } for r in results]

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
