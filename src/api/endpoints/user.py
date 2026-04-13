from fastapi import Depends,APIRouter
from src.dependencies.auth_dependencies import get_db

from src.schemas.user import UserCreate        
from src.services.user_service import UserService   

router=APIRouter()

user_service = UserService()   


@router.post("/create")
def create_user(data: UserCreate, db=Depends(get_db)):
    return user_service.create_user(data, db)   