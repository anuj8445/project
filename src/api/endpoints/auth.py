from fastapi import APIRouter, Request, Depends, Header
from sqlalchemy.orm import Session
from src.schemas.auth import LoginRequest, LoginResponse
from src.services.auth_service import AuthService
from src.core.limiter import limiter  
from src.dependencies.auth_dependencies import get_db

router = APIRouter()
auth_service = AuthService()

@router.post("/login", response_model=LoginResponse)
@limiter.limit("5/minute")   
def login(request: Request, data: LoginRequest, db: Session = Depends(get_db)):
    return auth_service.login(data, db)

@router.post("/logout")
def logout(authorization: str = Header()):
    token = authorization.split(" ")[1]
    return auth_service.logout(token)