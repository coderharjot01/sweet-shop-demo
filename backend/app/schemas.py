
from pydantic import BaseModel
from typing import Optional

# Co-authored-by: Antigravity <AI@users.noreply.github.com>

class UserBase(BaseModel):
    username: str

class UserCreate(UserBase):
    password: str
    role: str = "user"

class UserOut(UserBase):
    id: int
    role: str

    class Config:
        orm_mode = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None
    role: Optional[str] = None

class SweetBase(BaseModel):
    name: str
    category: str
    price: float
    quantity: int

class SweetCreate(SweetBase):
    pass

class SweetOut(SweetBase):
    id: int

    class Config:
        orm_mode = True

class RestockRequest(BaseModel):
    amount: int
