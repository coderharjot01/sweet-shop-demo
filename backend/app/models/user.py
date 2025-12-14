
from sqlalchemy import Column, Integer, String
from ..database import Base

# Co-authored-by: Antigravity <AI@users.noreply.github.com>

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    password_hash = Column(String)
    role = Column(String) # "admin" or "user"
