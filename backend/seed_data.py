
from sqlalchemy.orm import Session
from app.database import SessionLocal, engine, Base
from app.models.user import User
from app.models.sweet import Sweet
from app.dependencies import get_password_hash

# Co-authored-by: Antigravity <AI@users.noreply.github.com>

def seed_data():
    # Create tables
    Base.metadata.create_all(bind=engine)
    
    db = SessionLocal()

    # 1. Create Users
    # Admin
    admin_user = db.query(User).filter(User.username == "admin").first()
    if not admin_user:
        print("Creating admin user...")
        admin = User(
            username="admin", 
            password_hash=get_password_hash("admin123"), 
            role="admin"
        )
        db.add(admin)
    
    # Standard User
    normal_user = db.query(User).filter(User.username == "user").first()
    if not normal_user:
        print("Creating standard user...")
        user = User(
            username="user", 
            password_hash=get_password_hash("user123"), 
            role="user"
        )
        db.add(user)

    # 2. Create Sweets
    existing_sweets = db.query(Sweet).count()
    if existing_sweets == 0:
        print("Seeding sweets...")
        sweets_data = [
            {"name": "Galaxy Swirl Lollipop", "category": "Lollipop", "price": 2.50, "quantity": 50},
            {"name": "Midnight Dark Chocolate", "category": "Chocolate", "price": 5.99, "quantity": 20},
            {"name": "Neon Gummy Bears", "category": "Gummy", "price": 3.50, "quantity": 100},
            {"name": "Fizzy Strawberry Poppers", "category": "Hard Candy", "price": 1.50, "quantity": 30},
            {"name": "Golden Caramel Bar", "category": "Chocolate", "price": 4.50, "quantity": 15},
            {"name": "Rainbow Sour Belts", "category": "Gummy", "price": 2.99, "quantity": 0}, # Out of stock example
        ]
        
        for data in sweets_data:
            sweet = Sweet(**data)
            db.add(sweet)
    
    db.commit()
    db.close()
    print("Database seeded successfully!")

if __name__ == "__main__":
    seed_data()
