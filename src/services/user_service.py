from sqlalchemy.orm import Session
from src.models.user import User
from sqlalchemy.exc import IntegrityError
from src.core.exceptions import EmailAlreadyExistsException
from src.core.security import hash_password

class UserService:

    def create_user(self, data, db: Session):
        new_user = User(
            first_name=data.first_name,
            last_name=data.last_name,
            email=data.email,
            hashed_password=hash_password(data.password)
        )

        db.add(new_user)
        try:
            db.commit()
            db.refresh(new_user)
        except IntegrityError:
            db.rollback()
            raise EmailAlreadyExistsException()

        return {"message": "User created successfully"}