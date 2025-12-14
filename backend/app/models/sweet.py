
from sqlalchemy import Column, Integer, String, Float
from ..database import Base

# Co-authored-by: Antigravity <AI@users.noreply.github.com>

class Sweet(Base):
    __tablename__ = "sweets"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    category = Column(String, index=True)
    price = Column(Float)
    quantity = Column(Integer, default=0)
