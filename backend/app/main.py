
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, Base
from .routers import auth, sweets
from .models import user, sweet # Import models to register them with Base

# Co-authored-by: Antigravity <AI@users.noreply.github.com>

# Create the database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Sweet Shop Management System")

# CORS configuration for Frontend (React)
origins = [
    "http://localhost:3000",
    "http://localhost:5173", # Vite
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(sweets.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to Sweet Shop API"}
