from src.databases.session import SessionLocal

def get_db():
    db = SessionLocal()
    try:
        yield db   # 🔥 yahan se db route me jayega
    finally:
        db.close() # 🔥 automatically close