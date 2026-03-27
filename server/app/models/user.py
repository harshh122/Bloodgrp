from sqlalchemy import Column, Integer, String
from app.core.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String, nullable=False)  # keep this same as your API
    email = Column(String, unique=True, index=True, nullable=False)
    age = Column(Integer, nullable=False)

    gender = Column(String, nullable=False, index=True)  # ✅ added index for faster queries
    password = Column(String, nullable=False)