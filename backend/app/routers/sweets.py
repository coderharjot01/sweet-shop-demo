
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from .. import dependencies, schemas
from ..database import get_db
from ..models.sweet import Sweet
from ..models.user import User

# Co-authored-by: Antigravity <AI@users.noreply.github.com>

router = APIRouter(
    prefix="/api/sweets",
    tags=["sweets"]
)

# Public: View all sweets
@router.get("/", response_model=List[schemas.SweetOut])
def read_sweets(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    sweets = db.query(Sweet).offset(skip).limit(limit).all()
    return sweets

# Public: Search sweets
@router.get("/search", response_model=List[schemas.SweetOut])
def search_sweets(q: Optional[str] = None, db: Session = Depends(get_db)):
    if q:
        return db.query(Sweet).filter(
            (Sweet.name.ilike(f"%{q}%")) | (Sweet.category.ilike(f"%{q}%"))
        ).all()
    return []

# Admin: Create Sweet
@router.post("/", response_model=schemas.SweetOut)
def create_sweet(
    sweet: schemas.SweetCreate, 
    db: Session = Depends(get_db), 
    current_user: User = Depends(dependencies.get_current_admin)
):
    db_sweet = Sweet(**sweet.model_dump())
    db.add(db_sweet)
    db.commit()
    db.refresh(db_sweet)
    return db_sweet

# Admin: Update Sweet (Bonus, not explicitly strictly required by test list but good for CRUD)
@router.put("/{sweet_id}", response_model=schemas.SweetOut)
def update_sweet(
    sweet_id: int, 
    sweet: schemas.SweetCreate, 
    db: Session = Depends(get_db),
    current_user: User = Depends(dependencies.get_current_admin)
):
    db_sweet = db.query(Sweet).filter(Sweet.id == sweet_id).first()
    if not db_sweet:
        raise HTTPException(status_code=404, detail="Sweet not found")
    
    for key, value in sweet.model_dump().items():
        setattr(db_sweet, key, value)
    
    db.commit()
    db.refresh(db_sweet)
    return db_sweet

# Admin: Delete Sweet
@router.delete("/{sweet_id}")
def delete_sweet(
    sweet_id: int, 
    db: Session = Depends(get_db),
    current_user: User = Depends(dependencies.get_current_admin)
):
    db_sweet = db.query(Sweet).filter(Sweet.id == sweet_id).first()
    if not db_sweet:
        raise HTTPException(status_code=404, detail="Sweet not found")
    db.delete(db_sweet)
    db.commit()
    return {"message": "Sweet deleted successfully"}

# User: Purchase (Decrement)
@router.post("/{sweet_id}/purchase", response_model=schemas.SweetOut)
def purchase_sweet(
    sweet_id: int, 
    db: Session = Depends(get_db),
    current_user: User = Depends(dependencies.get_current_user)
):
    db_sweet = db.query(Sweet).filter(Sweet.id == sweet_id).first()
    if not db_sweet:
        raise HTTPException(status_code=404, detail="Sweet not found")
    
    if db_sweet.quantity <= 0:
        raise HTTPException(status_code=400, detail="Out of stock")
    
    db_sweet.quantity -= 1
    db.commit()
    db.refresh(db_sweet)
    return db_sweet

# Admin: Restock (Increment)
@router.post("/{sweet_id}/restock", response_model=schemas.SweetOut)
def restock_sweet(
    sweet_id: int, 
    restock: schemas.RestockRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(dependencies.get_current_admin)
):
    db_sweet = db.query(Sweet).filter(Sweet.id == sweet_id).first()
    if not db_sweet:
        raise HTTPException(status_code=404, detail="Sweet not found")
    
    db_sweet.quantity += restock.amount
    db.commit()
    db.refresh(db_sweet)
    return db_sweet
