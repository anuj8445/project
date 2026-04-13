from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from src.models.user import User
from src.core.security import create_access_token, verify_password, hash_password
from src.core.logger import logger
from src.core.exceptions import InvalidCredentialsException
from src.core.token_blacklist import blacklisted_tokens

class AuthService:

    def login(self, data, db: Session):
        user = db.query(User).filter(User.email == data.email).first()
        
        if not user:
            raise InvalidCredentialsException()
            
        if not verify_password(data.password, user.hashed_password):
            raise InvalidCredentialsException()

        token = create_access_token({"sub": user.email})

        logger.info(f"User logged in successfully: {user.email}")

        return {
            "access_token": token,
            "token_type": "bearer"
        }

    def logout(self, token: str):
        blacklisted_tokens.add(token)
        return {"message": "Logged out successfully"}