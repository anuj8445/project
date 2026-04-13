from src.databases.session import engine
from src.databases.database import Base
from src.models.user import User

print("Dropping all tables...")
Base.metadata.drop_all(bind=engine)
print("Creating all tables...")
Base.metadata.create_all(bind=engine)
print("Done!")
