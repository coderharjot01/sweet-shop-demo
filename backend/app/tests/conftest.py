
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

# Assuming the app structure from the prompt
# These imports might fail until Phase 2 is implemented
try:
    from app.main import app
    from app.database import Base, get_db
except ImportError:
    app = None
    Base = None
    get_db = None

# Co-authored-by: Antigravity <AI@users.noreply.github.com>

SQLALCHEMY_DATABASE_URL = "sqlite:///./test_sweetshop.db"

@pytest.fixture(scope="session")
def db_engine():
    engine = create_engine(
        SQLALCHEMY_DATABASE_URL, 
        connect_args={"check_same_thread": False},
        poolclass=StaticPool 
    )
    return engine

@pytest.fixture(scope="session")
def db_testing_session_local(db_engine):
    return sessionmaker(autocommit=False, autoflush=False, bind=db_engine)

@pytest.fixture(scope="function")
def db(db_engine, db_testing_session_local):
    if Base is None:
        yield None
    else:
        # Create the tables
        Base.metadata.create_all(bind=db_engine)
        db = db_testing_session_local()
        try:
            yield db
        finally:
            db.close()
            # Drop the tables
            Base.metadata.drop_all(bind=db_engine)

@pytest.fixture(scope="function")
def client(db):
    if app is None:
        yield None
    else:
        def override_get_db():
            try:
                yield db
            finally:
                pass
        
        app.dependency_overrides[get_db] = override_get_db
        with TestClient(app) as c:
            yield c
        app.dependency_overrides.clear()
